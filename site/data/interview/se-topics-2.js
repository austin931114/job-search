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
      why: "46 of the 76 reports have a round called technical interview, and in at least 13 of them people wrote code, so ask which kind yours is. [[tally]] Clear explaining counts as much as knowing: the wrong balance between technical depth and selling is among the reasons for a no that come up most in our second count, though every count there is small. [[tally_se]]",
      terms: ["rest-api", "http-status-code", "join-fan-out", "webhook"],
      see: "web#t-web-open design#t-basics web#t-web-status",
      what: "For about an hour, a future colleague asks how systems work. You explain, compare and find faults out loud. Nobody writes code.",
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
        "The wrong balance between technical depth and selling. With a missing experience and weak answers about yourself, it is among the reasons for a no that come up most in our second count, though every count there is small. [[tally_se]] One Google customer engineer was told by the recruiter that they did well on the technical questions but were a bit lacking on the sales ones. [[c_gce19]] Another, replying in a 2020 thread, was turned down as too technical in the role-related round, and thought that the interviewers wanted messages for executives, with depth only when needed. [[c_gce20]]",
        "Talking about a model and never about the code around it. In one report, an OpenAI candidate was asked if they had used its API, and was turned down for showing too little backend work. [[qb2_oai_be]]"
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
        { q: "\"Which one would you choose?\"", a: "Choose. Then say what would change your mind." },
        { q: "\"Have you called a model provider's API? What did your code do around that call?\"", a: "Name the guard rails, not only the prompt. A timeout on every call. A retry on 429 (too many requests) and on 5xx server errors, with a wait that grows each time. The answer checked against a schema, the fields and types that it must have. The key in a secret store. Tokens and cost logged for each call. [[qb2_oai_be qb2_rfc429 qb2_backoff]]" },
        { q: "\"The answer does not match your schema. What happens then?\"", a: "The code rejects it and asks once more, with the error in the prompt. If it fails again, the record goes to a list for a person, and the job goes on. Count those records: a rising count means that the prompt, the data or the model has changed." },
        { q: "\"How do you know that a new prompt did not make it worse?\"", a: "Keep a small test set: real inputs, each with the answer you expect. Run the old and the new prompt on it, and compare the score and the cost. The new one goes live only if it is not worse on either. The topic Testing an AI feature goes further. [[evals]]" },
        { q: "\"What is hard about remote work, and what is good about it?\"", a: "One real example of each. Hard: a question that waits a day, or a decision lost in a chat. What you do: write the decision where the team can find it, and say what you need by when. Good: long hours of focus, and notes that a new person can read. All-remote GitLab asks this in its technical round. [[gl_peer]]" }
      ],
      q: "A customer clicks Buy. How does that order get into a dashboard, and what do you check if it is missing?",
      a: "The browser sends a request to the shop's API. The API checks who the user is and what they sent, and then writes the order into a database. That's the moment when the order is real. The dashboard usually doesn't read that database, because big reports would slow the shop down. So the order gets copied. Either a job copies new rows every few minutes or hours, or the app sends an event to a queue, and another program loads it within seconds. In the warehouse the data is cleaned and joined, and the dashboard reads the result. If the order is missing, I walk the same path. Is it in the shop's database? Did the copy run? Was the row rejected on the way? Is the dashboard showing an old saved result? And I'd ask the customer one more thing: how fresh does it have to be? Five minutes is cheap. Five seconds is a different system, and somebody has to pay for it.",
      short: "The browser sends the order to the shop's API, which checks it and writes it to a database. The dashboard usually doesn't read that database, so a job, or a program reading a queue, copies the order to a warehouse, where it's cleaned and joined. If it's missing, I walk the same path: is it in the database, did the copy run, was the row rejected, or is the dashboard showing an old saved result?",
      points: ["**The write.** Browser to the shop's API, which checks it and writes it to a database.", "**The copy.** A job every few minutes or hours, or an event on a queue within seconds.", "**The warehouse.** Data is cleaned and joined, and the dashboard reads the result.", "**Walk the path.** In the database? Copy ran? Row rejected? An old saved result?", "**Ask about freshness.** Five minutes is cheap; five seconds is a different system."],
      basis: "know",
      s: "gl_peer dbx_pdf tally"
    },
    {
      id: "coding",
      group: "tech",
      imp: "more",
      title: "Coding on messy data",
      why: "It is common for forward deployed engineers: at least 14 of their 45 reports have live or timed coding. Databricks prints live coding for solutions engineers and architects. [[tally dbx_post dbx_arch]] The questions are part of the task: a Cresta candidate had working code in 30 minutes and was turned down, because the task called for questions and a comparison of options first. [[cresta]]",
      terms: ["live-coding", "clarifying-question", "happy-path", "edge-case", "pagination", "set-lookup"],
      see: "support#t-r-code devops#t-coding web#t-code-write linux#t-textlogs coding#t-classes web#t-code-js",
      what: "You get 30 to 60 minutes for something practical: read a file, call an API, clean and join records, count something. Whether a solutions engineer gets this round depends on the company, so ask.",
      ex: {
        label: "A typical small task: the latest city for each customer",
        code: "rows = [\n    {\"id\": \"7\", \"city\": \"Reston\", \"seen\": \"2026-11-03\"},\n    {\"id\": \"7 \", \"city\": \"Herndon\", \"seen\": \"2026-12-01\"},\n    {\"id\": \"\", \"city\": \"Vienna\", \"seen\": \"2026-12-02\"},\n]\n\ndef latest_by_customer(rows):\n    latest, bad = {}, []\n    for row in rows:\n        value = row.get(\"id\")\n        key = \"\" if value is None else str(value).strip()\n        if not key or not row.get(\"seen\"):\n            bad.append(row)\n        elif key not in latest or row[\"seen\"] > latest[key][\"seen\"]:\n            latest[key] = row\n    return latest, bad\n\nlatest, bad = latest_by_customer(rows)\nprint(latest[\"7\"][\"city\"], len(bad))   # Herndon 1",
        note: "The space after the second 7 is the trap. A row without an id or a date goes into a list of its own, so it does not vanish without a word. `get` and `str` are there for the rows that an interviewer tries next: no id at all, or an id that is a number. Dates written like this sort correctly as text."
      },
      more: [
        "**Why this tag.** At least 14 of 45 forward deployed reports have live or timed coding. None of the 24 for solutions architects does, but do not count on that: Databricks prints live coding for solutions engineers and architects. [[tally dbx_post dbx_arch]] One person with a forward deployed offer there called the coding round practical, and not an absurd puzzle. [[c_dbx]] Other loops do use puzzles. The topic When the coding round is a puzzle is about those.",
        "**Tasks that grow.** At Anthropic and OpenAI, prep guides describe one task in several steps, and each step adds something new. [[ac_anth ac_openai]] So write small functions with clear names, and keep the old tests running.",
        "**Which language.** Python is in 79% of forward deployed postings. TypeScript, JavaScript or React is in 51%, so be able to read and fix a small web page as well. [[tally]] For Stripe, a prep guide tells you to review how these behave in the browser. [[ac_stripe]] At ClickHouse it is SQL, live and without AI tools. [[clickhouse]]",
        "**Front-end tasks.** Less important in general, and More important when the posting names React or front-end work. In the question bank of 2026-12-23, two rows go past reading a page. Mistral applied AI engineers were asked to build a chat website in React, with a question on whether setState is synchronous, in reports from June and August 2026. The June candidate advises practicing simple chat apps without AI, and React basics rather than architecture. At Stripe, a forward deployed task with AI tools allowed showed data from an API in a page, and grew in the onsite. [[qb5_mis_react qb5_mis_react2 c_stripe]] On the Scenarios page, \"Orders on a page: loading, error, empty, then a filter\" practices that in plain JavaScript, and \"A chat page in React: send, wait, then stream the answer\" practices the Mistral task in React, with a colleague's bug that the setState question explains. The setState answer is also under What they ask next, in this topic.",
        "**Shapes that come back.** In the question bank of 2026-12-23, 21 of 417 rows are practical coding, the largest technical cluster. [[qb2_bank]] Three shapes repeat. A rule simulation, with players, rounds and a winner: each player lays one card a round, and you count the wins. Palantir asked it in three reports, and in one the interviewer wanted a working answer, not the fastest one. [[qb2_pal_card qb2_pal_card2]] A few classes, and then a rule changes: a class diagram at Palantir, and at Scale AI a scored hand of cards, then a joker that can stand for any card. [[qb2_pal_class qb2_scale_poker]] A small service that grows: three food delivery APIs, then an extra part, at Rippling. [[qb2_rippling]] On the Scenarios page, three tasks practice these shapes: \"Dice rounds: count the wins\", \"A tile hand, then a joker\" and \"A parking garage, then monthly passes\".",
        "**At data and AI vendors, expect a data frame.** A data frame is a table in memory with named columns, as in pandas or Spark. Databricks' interview guide lists a coding assignment with a feature to build and data frame work in Python or Scala. [[dbx_pdf]] Three more formats rest on one report each. Databricks resident architects had a challenge with Spark and MLflow, a tool that records each training run and keeps versions of models. Arize had live pandas, then a past project and a demo. Datadog had two coding tasks and Linux questions about its product, in a terminal. [[qb2_dbx_rsa qb2_mlflow qb2_arize qb2_dd_term]] For these employers, practice with a data frame too: Practical Python in the data and AI study guide, Spark: how a job runs and why it fails in the support study guide, and the Linux guide for the terminal."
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
        "Use one language only, and know its dictionaries, lists and strings without looking them up.",
        "For a data or AI vendor, do the same tasks once more with pandas, and read Spark: how a job runs and why it fails. For a test in a terminal, practice finding a pattern in a log file with the commands of the Linux guide."
      ],
      next: [
        { q: "\"What if the file is larger than the memory?\"", a: "Read it line by line and keep only the dictionary. If that is too large as well, let a database do it." },
        { q: "\"How slow is this?\"", a: "One pass over the rows. It needs memory for each customer, not for each row." },
        { q: "\"What would you do with the bad rows?\"", a: "Count them, show them to the customer, and agree on a limit where the job stops." },
        { q: "\"Which classes would you make, and why?\"", a: "One class for each thing that keeps state and has rules: a Game with its players and rounds, a Player with a hand. A step without state, such as scoring one hand, stays a plain function. Say which object owns which rule. [[qb2_pal_class]]" },
        { q: "\"Draw the class diagram before you code.\"", a: "A box for each class, in three parts: its name, its fields, which hold its data, and its methods, which act on it. Then a line for each link, with how many: one Game has two to six Players. Say each line as a sentence before you draw it, and start coding once the interviewer agrees. [[qb5_uml qb2_pal_class]]" },
        { q: "\"Is that link an is-a or a has-a?\"", a: "Is-a is inheritance: the child class is a kind of the parent, and code that expects the parent accepts the child, as a Book is a Publication. Has-a is composition: one object keeps another in a field, as a Game has a Deck. Test it in words: if \"every X is a Y\" sounds wrong, it is has-a. [[qb5_isa qb5_uml]]" },
        { q: "\"Why not let every class inherit from one big base class?\"", a: "Composition is usually the safer default. A child class is tied to how its parent works inside, so a change there can break it, and it gets every public method of the parent, wanted or not. With has-a, I swap one part, such as the scoring rule, and leave the rest alone. Keep inheritance for a true is-a. [[qb5_gamma qb5_isa]]" },
        { q: "\"Good. Now a joker can stand for any card. What do you touch?\"", a: "Only the scoring, if the rules live in one place. The simplest correct way: try each value that the joker could take, and keep the best score. Then say the cost: with two jokers, it is every pair of values. The old tests must still pass. [[qb2_scale_poker]]" },
        { q: "\"Our office manager joins the call. Why did you build it this way?\"", a: "The goal in one sentence, one choice and what it costs, and when you would change it: \"I keep a list of what I've already seen, so I read the file once. That uses some memory, which is fine at this size. With a hundred times more, I'd let the database do it.\" [[qb2_pal_explain]]" },
        { q: "\"Now do it with a data frame.\"", a: "The same steps: split the rows into groups, apply a sum or a count to each group, and combine the results. In pandas that is a group by with an aggregation. Clean the key first, because a key with a space at the end makes a group of its own. [[qb2_pandas]]" },
        { q: "\"And when it no longer fits on one machine? In Spark?\"", a: "The code looks almost the same. Spark only plans the steps until an action, such as a count or a write, needs the result. The group by moves rows between machines in a shuffle, which is the slow part, so filter the rows and drop columns before it. [[qb2_spark]]" },
        { q: "\"Now show the result to the user in a small page.\"", a: "A page that calls the API and has three states besides the list: \"Loading\" while it waits, an error with a way to try again, and a clear sentence when the list is empty. Then add the next part, such as a search box, in the same way. [[c_stripe]]" },
        { q: "\"Is setState synchronous?\"", a: "No, it is a request. React queues the update, so the running code still sees the old value, and the new one shows on the next render. React batches one event's updates into one render, since React 18 also in timers and promises. To build on the old value, pass a function: `setCount(c => c + 1)`. [[qb5_react_state qb5_react_class qb5_react18]]" }
      ],
      q: "What do you ask before you write any code?",
      a: "I ask only what would change the code. First, the goal: \"Who uses the result, and what do they do with it?\" It sounds slow, but it often tells me which mistakes matter. Then the data. \"Can an id be missing or repeated? Which record wins, the newest or the first? Are the dates all in one format?\" Then the size. \"Is this a thousand rows or a hundred million?\" Then the rules of the round: may I look things up, and are AI tools allowed? That takes two minutes. After that I say my plan and one alternative. \"I could sort first and take the last row for each customer. I'd rather go through once with a dictionary, because it's simpler and it needs one pass. Is that fine for you?\" Then I write the smallest version, run it on three rows, and only then make it better. If I run out of time, there's still something that works, and I can say what's missing.",
      short: "I ask only what would change the code, starting with the goal: who uses the result, and what do they do with it? Then the data: can an id be missing or repeated, which record wins, and are the dates in one format? Then the size, and the rules: may I look things up, and are AI tools allowed? Then I say my plan and one alternative.",
      points: ["**The goal.** Who uses the result, and what they do with it.", "**The data.** Missing or repeated ids, which record wins, one date format?", "**Size and rules.** A thousand rows or a hundred million; lookups and AI tools allowed?", "**Plan and alternative.** Say your approach and one other, and why you pick yours.", "**Small first.** Write the smallest version, run it on three rows, then improve."],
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
      why: "Less important in general. More important for forward deployed jobs at Palantir and Scale AI, for AI engineers at Decagon, and for timed online tests such as the one at ElevenLabs. In the question bank of 2026-12-23 (research note 45), 8 of 417 rows ask for an algorithm problem, and 4 more are online tests that include one. [[qb2_bank]] At Palantir it was the first technical screen in one report, and two more had grid problems, one of them hard and in 30 minutes. [[c_palinf qb2_pal_grid qb2_pal_grid2]] Another Palantir loop had \"medium-hard\" problems, and an online test had three problems that hidden tests decided. [[qb2_pal_mh qb2_pal_hr]] Scale AI's online test was one hard problem. [[c_scale]] Decagon's screen had a medium one, and ElevenLabs starts with an algorithm test online. [[qb2_decagon qb2_eleven]] Earlier counts found an easy one at OpenAI and a medium one at Cresta, where the candidate did not get through and says that more practice was needed. [[tally c_openai c_cresta]] Collected reports add one person with two hard ones at Databricks, and a medium one at Google in July 2026. [[fastprep fdeprep]] Other jobs have them too. A TikTok solutions engineer loop had two LeetCode interviews (one search summary). [[qb2_tiktok]] One implementation employer, Tennr, runs what is close to a full software engineer loop. In a 2025 report, its implementation engineers had two algorithm rounds, with words that use the same letters and a binary search, and a rate limiter design. In 2026, another had the same word puzzle with a peer. [[qb2_tennr qb2_tennr2]] An AWS Professional Services associate had a medium problem in the phone screen. [[qb2_pro_blind]] Many loops print no puzzle, and GrowthBook promises none. [[tally_se growthbook]] That tells you nothing about your own loop, so ask the recruiter.",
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
        "On the Scenarios page, \"Write a small program\" has tasks for these patterns, from easy to harder. Six are at the level of the harder screens: \"A robot on the warehouse floor\", \"The ten busiest bike stations\", \"Fill the van\", \"Two parcels to a crate\", \"Group the codes that use the same letters\" and \"Rainwater in the dips of a field\".",
        "Give each task 25 minutes. After ten minutes without an idea, open the hint and go on.",
        "After each task, write one line: which words in the text should have told me the pattern?",
        "For a timed online test, practice two medium tasks back to back with a timer, from an empty file and without help."
      ],
      next: [
        { q: "\"Can you make it faster?\"", a: "Say what your code does again and again: \"For each order I search the whole list.\" Then say what would remember it." },
        { q: "\"What does it cost?\"", a: "Give time and memory in words: \"One pass over the orders, and one entry for each customer in memory.\"" },
        { q: "\"What if there are a hundred million rows?\"", a: "Ask if they fit into memory. If not, read them in order and keep only a little, or let a database sort them first." },
        { q: "\"Group these words: the ones that use the same letters go together.\"", a: "Give each word a key that all words with the same letters share: its letters in sorted order, or a count of each of the 26 letters. Keep a dictionary of lists under that key. For n words of length k, sorting costs n times k log k, and counting costs n times k. [[qb2_tennr qb2_tennr2]]" },
        { q: "\"Are there other ways? Which one would you pick?\"", a: "In one report this came before the code was finished, so have two ready. Comparing every pair of words works, but costs n times n comparisons. Sorting each word is short to write and fine for short words. The 26 counts, kept as a tuple to be a key, win for long words. Pick one, and say why. [[qb2_tennr2]]" },
        { q: "\"This one is hard, and the timer says 70 minutes.\"", a: "Five minutes on small examples. Then the slow version that passes them, and keep those tests. Then name the family: a shortest path where steps cost different amounts, dynamic programming over a grid or a text, or a heap over intervals. When hidden tests decide, a slow answer that passes some beats a fast one that does not run. [[c_scale qb2_pal_hr]]" }
      ],
      q: "You get a problem that you have never seen. Talk me through your first minutes.",
      a: "First I say it back in my own words, and I make a tiny example, maybe four rows. I solve it by hand and write down the result that I expect. That shows me very early if I've misunderstood something. Then I ask one or two questions. Can the list be empty? Can two entries be equal, and what should happen then? After that I say the slow solution out loud, even if it's ugly. \"I could compare each booking with every other one. For ten thousand bookings, that's fifty million comparisons.\" Then I look for what it does again and again. Often one of a few old friends helps: remember things in a dictionary, sort first, or keep a window that only moves forward. I say which one I try, and why. Then I write it, and I go through my tiny example line by line before I say that it's done. If I find nothing better in about ten minutes, I write the slow version. A slow answer that works is worth more than a fast one that's half there, and I can still say where I'd go on.",
      short: "I say it back and solve a tiny example by hand, so I know the result to expect. I ask one or two questions, such as whether the list can be empty. Then I say the slow solution out loud, look for what it repeats, and try a dictionary, sorting or a window. If nothing better comes in about ten minutes, I write the slow version.",
      points: ["**Say it back.** In your own words, with a tiny example solved by hand.", "**One or two questions.** Can the list be empty? Can two entries be equal?", "**Slow idea aloud.** Say the slow solution, then look for what it does again and again.", "**Old friends.** A dictionary, sorting first, or a window; say which and why.", "**Working beats clever.** After about ten minutes with nothing better, write the slow version."],
      basis: "know",
      s: "pal_solve",
      deep: [
        "**Count the steps, not the seconds.** For 100,000 rows, one pass is 100,000 steps, sorting is about 1.7 million, and every pair is 5 billion. Only the last one is a problem.",
        "Palantir asks you to know what your code costs, in memory as well as in time. It also asks what a faster version would change in real life. [[pal_eff]]",
        "Its page on problems says that a new problem is rarely unique: take away the details, and it is often one that you have solved before. So the story in the task is there to be taken off. [[pal_solve]]",
        "One person with a Palantir loop behind them gives this advice: a working solution first, not a clever one that is unfinished. [[c_palfde]]",
        "**One hard case, walked through.** The fewest steps across a grid, where some cells cost two steps instead of one. Plain breadth-first search counts moves, not cost, so it gives a wrong answer here. Keep a heap of pairs, the cost so far and the cell, and always take the cheapest pair next. The first time you take the goal, its cost is the answer. This is Dijkstra's method. A heap always gives back its smallest item first. [[qb2_heapq]] A grid of r rows and c columns costs about r times c times log(r times c) steps.",
        "**When a queue and when a heap.** Steps that all cost the same: a queue, in Python a `deque`, which adds and takes at both ends in about the same short time. [[qb2_deque]] Steps with different costs, or \"the ten largest\" as items stream in: a heap. [[qb2_heapq]]"
      ]
    },
    {
      id: "aicoding",
      group: "tech",
      imp: "more",
      title: "Coding with an AI assistant",
      terms: ["unit-test", "agentic-loop", "edge-case"],
      see: "design#t-verify devops#t-ai support#t-y-ai",
      what: "Some employers now let you use an AI coding tool in the interview, or even expect it. Then they watch how you split the work, check the result and explain it.",
      why: "More important. In the question bank of 2026-12-23 (research note 45), 8 of 417 rows are rounds where AI tools were allowed, expected or asked about. [[qb2_bank]] OpenAI's screen allowed them on an easy problem, then asked for time and memory. [[c_openai]] At Mistral, four reports from August to October 2026 describe a small app built with AI tools, then questions on every choice. [[qb2_mis_vibe qb2_mis_vibe2]] At Stripe, the candidate was judged on breaking the work down, catching the model when it went wrong and reviewing its output. [[c_stripe]] Sierra's engineering loops ask how you used AI when you walk through your own work, and a prep guide for Google describes a round with a loose task that changes midway. [[sierra qb1_ac_goog]] The rules change from round to round, even at one employer: a Mistral code review round allowed no AI at all. [[qb2_mis_rev]] So ask before each round what it allows.",
      table: {
        head: ["The rule", "Who"],
        rows: [
          ["Not in live interviews and not at home", "Anthropic, unless it says otherwise [[anth_ai]]. Snowflake, also not in the answers on its form [[snow_ai]]"],
          ["Not in interviews", "Google [[google]]. Two prep guides say the same about Amazon and Palantir [[ac_aws ac_pal]]. In January 2026, Amazon said its technical assessments for software development engineers now let candidates work with an AI assistant [[amz_ai]], so ask what your own round allows"],
          ["Not live, unless the interview is announced as AI coding", "Datadog [[dd_ai]]"],
          ["It depends on the round", "OpenAI's notes say which [[openai]]. Stripe allows them in the last coding round, says a prep guide [[ac_stripe]]"],
          ["Expected, and judged", "Provectus, when you plan a solution for 90 minutes [[provectus]]"],
          ["Welcome", "WorkOS [[workos]]. Sierra, for software engineers [[sierra]]. Algolia, if you understand every setting [[algolia]]. Clicks Health, if you say how you used them [[clicks]]"]
        ]
      },
      more: ["**In our first count.** Three of the 76 reports mention AI tools, and in one of them the use was judged. [[tally c_stripe]] Published exercises go further. Several allow AI or expect it, and some ask for a record of how you used it. [[cassi matic coframe polar]]",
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
        { q: "\"Before you run it: what do you expect it to do, and why?\"", a: "Say the input, the output that you expect, and the one case that would show the code is wrong. One Mistral candidate was asked what they expected to happen, and why. [[qb2_mis_vibe]]" },
        { q: "\"It got this part wrong. How did you notice?\"", a: "Name the check that caught it: a test case that failed, a field that the API does not have, or output that did not match my small example. Then say what I changed: the request to the tool, or the code by hand. [[c_stripe]]" },
        { q: "\"The requirement changes now. Do you ask the tool, or write it yourself?\"", a: "A small, local change I write myself, because explaining it takes longer. For a larger one, I first say the change and the case that it must pass, then ask for that one piece. Then I run the old tests and the new case." },
        { q: "\"What would you not use it for?\"", a: "Name one thing, such as secrets, customer data without permission, or a decision that a person has to answer for." },
        { q: "\"How do you think about AI agents in software delivery?\"", a: "Name steps where an agent can act and be checked: fixing a failed pipeline, a first fix for a security finding, a first review of a change. Then what a buyer asks: which permissions it has, who approves its changes, what each run costs, and where its actions are logged. GitLab's technical round asks how you think about this. [[gl_peer]]" }
      ],
      q: "How do you work with AI tools when you code?",
      a: "I treat the tool like a fast new colleague who never says \"I'm not sure\". So I do the thinking first. I write down what the code has to do, and three cases that it must pass. Then I ask for one piece at a time, not for the whole program. When it comes back, I read it before I run it. I look for the usual problems: a field that doesn't exist, an error that is swallowed, a query that reads too much. Then I run my three cases. If something fails twice, I stop asking and find the cause myself, because the third answer is usually a longer version of the second. I also decide what stays out of it. I don't paste customer data unless the customer and my company allow it. What I like about working this way is the time it leaves for the other half of the job. I can talk to the user in the morning and show them something in the afternoon.",
      short: "I treat the tool like a fast new colleague who never says \"I'm not sure\", so I do the thinking first: what the code must do, and three cases it must pass. I ask for one piece at a time and read it before I run it. If something fails twice, I find the cause myself. And I don't paste customer data unless the customer and my company allow it.",
      points: ["**Think first.** Write what the code must do and three cases it must pass.", "**Small pieces.** Ask for one piece at a time, never the whole program.", "**Read, then run.** Look for made-up fields, swallowed errors and queries that read too much.", "**Stop after two fails.** Find the cause yourself; the third answer is usually a longer second one.", "**Keep data out.** No customer data unless the customer and your company allow it."],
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
      why: "19 of the 76 reports have a take-home, 12 of them for forward deployed jobs, and 14 of the 54 jobs that print their steps name work at home. [[tally]] In one OpenAI report, much of the grading seemed to be about explaining decisions and tying them to what the customer needs. [[c_openai]]",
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
        "**Why this tag.** 19 of the 76 reports have a take-home: 12 forward deployed, 4 customer success and 3 solutions architect. Of the 54 jobs that print their steps, 14 name work at home. [[tally]] Published exercises run from 90 minutes to about four hours. [[cassi ethyca matic]] ClickHouse says three to four hours, and gives you three working days. [[clickhouse]] OpenAI gives about a week to hand it in, but a prep guide says that the building may take only a few hours. [[ac_openai]] In the question bank of 2026-12-23 (research note 45), 25 of 417 rows are a take-home or a build task and its defense. [[qb2_bank]]",
        "**Optional parts and a running copy can count.** In one Glean report, the hiring manager called the coding bar low, but the reviewer expected the optional bonus part and a copy running in the cloud. A 2026 report from Glean adds a 90-minute presentation of the work. These are two reports, so ask your own recruiter what counts. [[qb2_glean qb2_glean2]]",
        "**A take-home exam is another form.** One Salesforce AI engineer got two coding questions, one question to answer in writing, and theory questions with choices to pick from, all at home. [[qb2_sf_exam]] Prepare it like a timed test, with the method in the topic Online tests.",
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
        "Ask how long they expect it to take, who reviews it, and whether the optional parts count. Then stop near that time, and write down what you would do next.",
        "Start the readme with four lines: what it does, how to run it, what you chose, what you left out.",
        "Ask a friend to run it with nothing but the readme.",
        "Read some exercises that employers have published, to see the form: Polar, Ethyca, Diagrid, Cassi, Matic. The last three also print what they grade. [[polar ethyca diagrid cassi matic]] If a page asks you not to do the task before your interview, respect that. WorkOS's does. [[workos]]"
      ],
      next: [
        { q: "\"Why did you build it this way?\"", a: "The user, the option you turned down, and the reason. In that order." },
        { q: "\"What breaks first with real customers?\"", a: "Have an honest answer ready: the slowest part, the part without tests, the part you copied." },
        { q: "\"Please change it now.\"", a: "Expect this. Keep the project open, know how to run it, and say your plan before you type." },
        { q: "\"There was an optional bonus part. Why did you leave it out?\"", a: "Give the reason in one line, and what it would take. Better still, ask before you start if optional parts count. In one Glean report, the reviewer expected the bonus part, so if time allows, hand in a small version of it. [[qb2_glean]]" },
        { q: "\"Can we try it on our side, right now?\"", a: "Have a link that works, or one command in the readme that starts it on a clean computer. The same Glean reviewer expected a copy running in the cloud. A working link says more about real use than one more feature. [[qb2_glean]]" }
      ],
      q: "Present your take-home in three minutes.",
      a: "\"The question was how to help a travel company answer booking questions faster. I chose one kind of question, changes to a booking, because it was the largest group in the sample. Here's the result: on 40 test questions it gave the right answer to 34, and it passed 4 on to a person. Two were wrong, and I'll show you both. It works in three steps. It finds the booking, it checks the change rules in plain code, and only then does a model write the reply. I kept the rules out of the model on purpose, because a wrong fee costs money. I also tried one big prompt that did everything. It was quicker to build, but it got nine wrong. What I left out: refunds, other languages and a login. With two more weeks I'd do refunds first, because they're the second largest group. It took me about five hours. Would you like to see it run, or the two wrong answers?\"",
      short: "The question was how to help a travel company answer booking questions faster, and I chose booking changes, the largest group. On 40 test questions it got 34 right, passed 4 to a person and got 2 wrong. It finds the booking, checks the change rules in plain code, and only then lets a model write the reply, because a wrong fee costs money. I left out refunds, other languages and a login.",
      points: ["**The question and choice.** One kind of question, chosen because it was the largest group.", "**The number.** 34 of 40 right, 4 passed to a person, 2 wrong and shown.", "**How it works.** Rules in plain code; the model only writes the reply.", "**Option turned down.** One big prompt was quicker to build but got nine wrong.", "**What is missing.** Refunds next, about five hours spent, then offer to run it."],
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
      why: "Debugging is in the loops of 5 of 10 named forward deployed employers, and at 3 of them it is in code that somebody else wrote. [[tally_fde]] Palantir gives several hundred lines with faults in them, says a prep guide. [[ac_pal]] A Scale AI candidate debugged a very large code base. [[c_scale]] Honeycomb described a take-home in existing code, then a talk about your pull request, in a 2018 blog post that is no longer online. [[honeycomb]] Ramp checks debugging as a bar to pass. [[ramp]] Anthropic checks debugging inside its coding round, in code that you write as the task grows, says a prep guide. [[ac_anth]] It is also in at least 6 of 45 forward deployed reports. [[tally]] In the question bank of 2026-12-23 (research note 45), 8 of 417 rows are this round. [[qb2_bank]] Solutions engineer loops name it less often: none of the 20 loops that print their steps has it, and none of the 24 solutions architect reports. [[tally_se]] That is a lack of reports, not proof. Four reports from Mistral's applied AI engineers describe a review of a messy pull request, where speed counted more than difficulty. In one of them, no AI tools were allowed. [[qb2_mis_rev qb2_mis_rev2]]",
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
      more: ["**Why it matters in the job.** Palantir says that its people spend far more time on existing code than on new code. [[pal_exist]] The five steps follow an open guide. [[dg_fde]]",
        "**Three more shapes.** A very large code base, where you have to find your way before you can fix anything. [[c_scale]] A fix, and then a feature to add and its output to show. [[qb2_pal_debug]] A review or a refactoring of someone else's Python, where one interviewer asked a candidate whether they knew what async was. [[qb2_mis_ref]] For reviews in general, read Code review: giving it, taking it, and AI-written code, in the posting skills study guide.",
        "**Faults that search code often has.** In one Palantir report, code that searched a graph gave a wrong answer. [[qb2_pal_graph]] Look first for a stack where a queue is needed, so that the first path found is not the shortest. Then a cell marked as seen only when it is taken out, so that it is added twice. Then no check for loops, and a step count that is off by one.",
        "**Async faults in a review.** A coroutine that is called without `await` never runs, and Python warns that it was never awaited. A blocking call inside async code, such as `time.sleep`, stops every other task. Python's guide to asyncio describes both, and how to fix them. [[qb2_py_async]]"],
      breaks: [
        "Reading everything from the first line to the last.",
        "Changing three things at once.",
        "\"This should all be rewritten.\" Palantir tells people to reject that urge. [[pal_exist]]",
        "Stopping when the test is green, without a word about the customer."
      ],
      checks: [
        "Take a small open project. Ask a friend to break one thing in it, and find it with a timer.",
        "Practice reading from the place where a request comes in, along one path to the end.",
        "Say your guess before you test it. A wrong guess that you test well still counts.",
        "On the Scenarios page, do \"The route finder that takes the long way\", \"Review a pull request without AI\" and \"Fix it, then add a feature\"."
      ],
      next: [
        { q: "\"Who was hit by this?\"", a: "Say how you would count them: which customers, since when, and which numbers they saw." },
        { q: "\"How do you clean up?\"", a: "Fix the code first. Then repair the stored results, and compare the totals before and after." },
        { q: "\"The repository has 300 files, and you have 40 minutes. Where do you start?\"", a: "Run it and its tests, to see what works. Then find the entry point, such as the main file or the route that a request hits. Search for words from the error, read the data model, and look at the recent history of the files I will touch. I read one path, not the whole tree. [[c_scale]]" },
        { q: "\"How does this part decide which record wins? You have read only half of it.\"", a: "Say what you know and what you guess: \"These two lines keep the newest one. I haven't read the merge step, so I'd check there.\" Then prove it with one small case, instead of reading everything first." },
        { q: "\"The bug is fixed. Now add a feature, and show us the output.\"", a: "Say the change in one sentence, and where it goes. Name two ways to add it, and pick one. Write a test for the feature, run the old tests and the new one, and show what the code prints. [[qb2_pal_debug]]" },
        { q: "\"Do you know what async is? When would you keep the code sync?\"", a: "Async lets one program wait for many slow calls at once, such as network requests, by doing other work while one waits. It helps only if the slow calls are async too: one blocking call stops every task while it runs, unless you move it to a thread. For code that mostly computes, or calls one service after another, I keep it sync. [[qb2_mis_ref qb2_py_async]]" },
        { q: "\"Review this pull request. Use a timer, and no AI.\"", a: "Read the description, then the diff once for its shape and once line by line. Comment first on what breaks: a missing `await`, a blocking call in async code, an error that is swallowed, a wrong call to the company's API. Then names and typos, one short line each. [[qb2_mis_rev qb2_mis_rev2]]" }
      ],
      q: "You have 45 minutes and code that you have never seen. A customer says that the last day of every month is missing from their report. Where do you start?",
      a: "I start by seeing it myself. I run the report for one month and compare the days with the source table. Say the 31st is in the source and not in the report. Now I know that the data arrives and gets lost on the way. My first guess is the date range. Many bugs like this come from an end date without a time. \"Up to the 31st\" then means midnight at the start of the 31st, and the whole day falls out. I search the code for the place where the range is built. I don't read the rest yet. To prove it, I make a tiny case with two orders, one at 00:00 and one at 15:00 on the last day. If only the first one shows up, that's my cause. The fix is to ask for everything before the first day of the next month. Then I run February, a normal month and December, because the ends are where this breaks. Last, I tell the customer which months were wrong and by how much, since they may have used those numbers.",
      short: "I see it myself first: I run one month and compare it with the source table. My first guess is an end date without a time: \"up to the 31st\" then means midnight at the start of the 31st. I find where the range is built and prove it with two orders on the last day, at 00:00 and 15:00. Then I fix it and tell the customer which months were wrong.",
      points: ["**See it fail.** Run one month and compare the report with the source table.", "**One guess.** An end date without a time drops the whole last day.", "**Read only that.** Search for where the range is built, not the whole code.", "**Prove it small.** Two orders on the last day, at 00:00 and 15:00.", "**Fix, test, tell.** Everything before the next month's first day; test February and December; tell the customer."],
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
      why: "10 of the 76 reports have a design round, half of them for solutions architects, and Databricks prints a design and architecture interview for solutions engineers. [[tally dbx_post]] It shows how you decide: a former AWS hiring manager turned down lists of services even when they were correct, because they showed no decision. [[exaws]]",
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
        { q: "\"What does it cost?\"", a: "Name the biggest part and what drives it. Give a rough range, and say how you would check it." },
        { q: "\"A staff member got an answer from a document that they may not open. How?\"", a: "Then the access filter ran too late, after the model had read the passages, or a passage was stored without its group. Follow one case from end to end: the passage, its group in the index, and the groups of that person. Fix it at the search step, and check every passage stored before the fix." },
        { q: "\"The model provider is down for an hour. What do the users see?\"", a: "A timeout on the call, then a clear message with the source documents that the search found, so that people can still read them. Count each failure in the log. If an hour matters to them, keep a second model ready behind the same interface. [[qb2_backoff]]" },
        { q: "\"What would you build in the first two weeks?\"", a: "One team, one kind of question, read only: the search with the access filter, the model, the source under every answer, and a log of questions without a good answer. At the end, the share of correct answers on a test set of 50 real questions. [[evals]]" }
      ],
      q: "A company wants an assistant that answers staff questions from 10,000 internal documents. What do you draw first?",
      a: "Before I draw, I ask four things. Who asks, and what do they do with the answer? Are all staff allowed to see all documents? How often do the documents change? And what happens today when somebody gets a wrong answer? The second one matters most, because access rules shape everything. Then I draw one line from left to right: a person, a small app, a search step, a model, an answer with its source. Below it I draw how documents get in. We split them into passages, store them for search, and keep the owner and the access group with each passage. The search looks only at passages which that person may read. The rule is applied before the model sees anything. My three decisions are these. Answers always show their source. If the search finds nothing good, the assistant says so. And we start with one department and its 500 documents, not with all 10,000. The risk I'd name is old documents. The first two weeks would be 50 real questions with known answers, so that we can measure it.",
      short: "Before I draw, I find out who asks, whether all staff may see all documents, how often they change, and what happens today after a wrong answer. Access matters most. Then I draw one line: person, app, search, model, answer with its source, and below it, passages stored with their access group, filtered before the model sees anything. I'd start with one department's 500 documents.",
      points: ["**Ask first.** Who asks, who may see what, how often documents change, what a wrong answer does today.", "**Access shapes it.** Keep each passage's access group, and filter before the model sees anything.", "**One line.** Person, app, search, model, answer with its source.", "**Three decisions.** Show the source, admit when nothing good is found, start with one department.", "**Measure it.** Name old documents as the risk; test 50 real questions in two weeks."],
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
      imp: "more",
      title: "Online tests",
      terms: ["edge-case", "big-o"],
      see: "web#t-code-cs oa#t-likely oa#t-hackerrank oa#t-ccat oa#t-amazon",
      what: "This is a test that you take alone, before or after the first call. It can be a personality test, work situations, multiple choice about the cloud, or timed code. Most of the ones we found are at a few employers.",
      why: "19 of the 76 reports have one, and 8 of those are at Amazon or AWS. [[tally]] For forward deployed jobs, 3 of 10 named employers use a timed coding test: ElevenLabs, Palantir and Salesforce. [[tally_fde]] None of the 20 solutions engineer loops that print their steps has one. But Veeva requires a personality test in every one of its presales consultant postings that print their steps, 19 of its 32 on 2026-12-23. [[tally_se veeva]] The question bank of 2026-12-23 (research note 45) has 12 of 417 rows on these tests, at AWS, Shopify, ElevenLabs, Palantir, Scale AI, Epic, Ramp and Govini. [[qb2_bank]] Where one is required, it comes before every interview and can end the process. So it is More important: ask the recruiter early whether your job has one, and which kind.",
      table: {
        head: ["Kind", "What it checks", "Where we saw it"],
        rows: [
          ["Personality", "How you like to work. About 30 minutes, done within 3 days of getting the link, before any interview", "Veeva, required [[veeva]]"],
          ["Work style", "Which of two statements fits you. 10 to 20 minutes", "AWS [[aws_hire]]"],
          ["Work situations", "Decisions with a chart, a customer or a queue of tasks. 20 to 60 minutes", "AWS [[aws_hire]]"],
          ["Cloud knowledge", "Short cases on computing, networks, storage and security. Harder than the Associate exam, easier than the Professional one", "AWS [[raj ac_aws]]"],
          ["Timed code", "Algorithm tasks, sometimes with SQL or an API call", "Scale AI, Palantir [[c_scale ac_pal]]. ElevenLabs, 60 minutes on CodeSignal [[ac_eleven]]. Salesforce, on HackerRank in one report [[sc_sf]]"],
          ["An online assessment, then a craft assessment", "The posting does not describe the online test. The craft assessment looks at your path toward mastery of your craft, and how you could grow broader and deeper", "Shopify, for partner solutions architects [[shopify_psa]]"],
          ["Timed code with hidden tests", "Three problems in about 105 minutes: SQL, an API task and a coding problem, decided by tests that you cannot see. An intern test had one problem in three growing parts", "Palantir, two reports [[qb2_pal_hr qb2_pal_hr3]]"],
          ["Aptitude", "Quick math, logic and coding. The candidate says that it carried about 95% of the decision", "Epic, for integration engineers, one report [[qb2_epic]]"],
          ["A take-home exam", "Two coding questions, one question to answer in writing, and theory questions with choices", "Salesforce, for AI engineers, one report [[qb2_sf_exam]]"]
        ]
      },
      more: [
        "**Each test in more depth.** The guide Online tests and screens takes the platforms one at a time. Start with The five tests most likely to reach you. For timed code, read HackerRank: credit per hidden test case, and CodeSignal: the general coding test and the data tests. For a speed test, read Criteria CCAT and its shorter forms. For AWS, read Amazon's work style survey and work simulation."
      ],
      breaks: [
        "Starting it in the evening, tired, because it looked short.",
        "Answering as you think they want. The questions repeat in other words, and the answers then do not fit together.",
        "Reading the chart before the question."
      ],
      checks: [
        "Read the invitation for the length, the kind and the deadline. Then choose a quiet hour.",
        "For Amazon, read the Leadership Principles first, and practice with the work situations on this site.",
        "For timed code, do two practice tests with a clock in the same week, not a month of puzzles.",
        "Before you submit code, run your own edge cases: an empty input, one item, two equal items, the largest size in the task. Hidden tests decide many of these tests. [[qb2_pal_hr]]",
        "Split the time before you start. With three problems in 105 minutes, give each about 30 minutes and keep 15 to check. Move on when one is stuck.",
        "For an aptitude test, do one free practice set of number and logic questions with a timer, to learn the pace. Do not try to learn the questions.",
        "Ask the recruiter whether a test comes, and which kind. Both 2026 Amazon architect reports on one prep site had one: an online assessment on how you approach a problem, customers and behavior, and a test where you pick which of two statements fits you better. [[qb2_amz_cloud]]"
      ],
      next: [
        { q: "\"May I use notes or AI?\"", a: "Read the rules of that test. If they say nothing, ask the recruiter in writing." },
        { q: "\"How did you check your code before you sent it?\"", a: "I wrote my own small cases first: an empty input, one item, two equal items, the largest size in the task. I worked out each answer by hand and compared. Passing the visible examples proves little when hidden tests decide. [[qb2_pal_hr]]" },
        { q: "\"You ran out of time on the last problem. What did you hand in?\"", a: "The simple version that passes the small cases, with a comment on the faster idea and its cost. A slow answer that passes some hidden cases scores points. A fast one that is half written scores nothing." },
        { q: "\"Part two: the same task, with more rules.\"", a: "Keep the code and the tests of part one. Add the new rule in one place, and run the old cases before the new ones. One Palantir intern test had a single problem in three growing parts, the last one about speed under limits. [[qb2_pal_hr3]]" }
      ],
      q: "In a work situation, two of the answers look good. How do you choose?",
      a: "I ask who is hurt if I choose wrong. If a customer is affected right now, the answer that helps them first usually wins, even if it isn't perfect. Then I look for the answer where I do something myself. \"Tell my manager\" is rarely the best one, unless there is a danger, or a rule that says so. Then I check what each answer leaves out. One often fixes the problem but tells nobody. The other tells people but fixes nothing. The better one does both, even in a small way. I also watch for answers that wait for more data when a decision is easy to undo. In that case I act, and I look again later. If it's hard to undo, I take the slower one. And I try to stay the same person through the whole test. The questions come back in other words, and I can only be consistent if I answer honestly.",
      short: "I ask who is hurt if I choose wrong: if a customer is affected now, the answer that helps them first usually wins. I prefer the answer where I act myself, and one that both fixes the problem and tells people. If the decision is easy to undo, I act and look again later; if not, I take the slower one. And I answer honestly, so I stay consistent.",
      points: ["**Who is hurt.** If a customer is affected now, the answer that helps them first usually wins.", "**Act yourself.** \"Tell my manager\" is rarely best, unless there is danger or a rule.", "**Fix and tell.** The better answer does both, even in a small way.", "**Undo or not.** Easy to undo: act and check later. Hard to undo: take the slower one.", "**Stay consistent.** Questions return in other words, so answer honestly."],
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
      why: "Evals are named in 23% of forward deployed postings, by 12 employers. In solutions engineer postings it is 11%, and most of those are at Anthropic and OpenAI. [[tally]] Nine of the 76 reports have questions on running AI for real, such as agents, evals or the choice of a model. [[tally]] None of the 20 solutions engineer loops that print their steps tests it. [[tally_se]] That is a lack of reports, not proof. So for a solutions engineer job it can come after the other topics, unless the employer sells AI.",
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
      short: "I turn \"sometimes\" into a list of real wrong answers and sort them: the wrong document, the right one read badly, or it should have said \"I don't know\". Each kind has its own fix. Then I build about thirty real questions with the answers we want, agree on the bar with the customer, and change one thing at a time, adding every new mistake to the set.",
      points: ["**Make a list.** Collect the last wrong answers, or sit with a user and collect them.", "**Sort by kind.** Wrong document, document read badly, or a missing \"I don't know\".", "**A small set.** About thirty real questions with wanted answers, some it already gets right.", "**Agree on the bar.** The customer decides: perhaps one mistake in twenty for opening hours, none for prices.", "**Change one thing.** Rerun the set after each change, and add every new mistake to it."],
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
      why: "It is the round that forward deployed interviews are known for: 14 of the 25 forward deployed jobs that print their steps have a vague problem or a case, and people who had it at Databricks and Palantir call it the most important or the most distinctive round. [[tally c_dbx c_palds]] Interviewers watch how you find the person, the goal, the data and the first step.",
      terms: ["decomposition", "problem-statement", "work-and-waiting-time", "bottleneck", "starting-value", "first-version", "riskiest-assumption"],
      see: "design#t-structure design#t-clarify bi#t-case",
      what: "You get one open sentence from a made-up customer, and about an hour, at some companies up to two. There is no single right answer.",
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
        "**Why this tag.** 11 of 45 forward deployed reports have a vague problem or a case, and 14 of the 25 forward deployed jobs that print their steps have one. [[tally]] Palantir publishes a page about open-ended questions. [[pal_open]] People who had it at Databricks and Palantir call it the most important or the most distinctive round. [[c_dbx c_palds]] Solutions engineer loops name it less often, so for those jobs put discovery and the demo first.",
        "**Shapes in recent reports.** In the question bank of 2026-12-23 (research note 45), 17 of 417 rows are this round. [[qb2_bank]] Besides a customer's problem, five shapes come back. A tool for the company's own staff, then a function that does the matching, in a coding part of about 25 minutes. [[qb2_pal_staff qb2_pal_staff2]] \"Does this feature work?\", with the data and the tables that you would ask for. [[qb2_pal_feat]] A problem with no customer at all, such as a base on Mars: you choose the goal, sort the needs by how urgent they are, and plan in phases. [[qb2_pal_mars]] A launch in a new country. [[qb2_stripe_launch]] A case that starts from a dataset and asks what it can do for one group of users within a week. [[qb2_pal_taxi]] A prep guide's list adds detection problems, such as money laundering or tax fraud. [[ac_palds]] The same list has city problems, such as traffic on a highway or a subway system to improve, and a business whose main product AI has replaced. [[ac_palds]]",
        "**Practice each shape.** On the Scenarios page: \"Shift swaps for nurses\", \"Does the reorder button work?\", \"A research station in Antarctica\", \"Meal kits in a new country\", \"A year of parking data\" and \"Fake returns\". Less important, for the shapes in the prep guide's list: \"When AI tools do what your product did\" and \"A subway line too full to board\"."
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
        { q: "\"How do you know that it worked?\"", a: "Name the number from the start, compare it with before, and say what else could have moved it." },
        { q: "\"Give me three causes that could explain this, and how you would rule each one out.\"", a: "Name three, each with the data that would show it. \"If photos are the hold-up, dogs with an early photo leave sooner. If it is the vet, the wait sits between intake and the vet check. If it is the season, last year looks the same.\" Then test the cheapest one first. [[c_palds]]" },
        { q: "\"Which tables would you need, and which column links them?\"", a: "Say each table and what one row is: intake, one row per animal; events, one row per step with its time; adoptions, one row per adoption. They link on the animal's id. Ask early whether that id is the same in every system. [[c_palds qb2_pal_feat]]" },
        { q: "\"Write the query that shows whether you are right.\"", a: "One query for one cause: the median days to adoption, for animals with and without a photo in their first two days. If the gap is small, drop that cause and test the next. Say what the query cannot show, such as why some dogs got their photo first. [[c_palds]]" },
        { q: "\"How would you show that the change works, and not something else?\"", a: "Hold some back: a random part, say one in ten, keeps the old way. Compare one main number and one guardrail, a number that must not get worse. Decide before you look which result means stop, keep or widen it. [[qb2_pal_feat]]" },
        { q: "\"Now write the function that does the matching.\"", a: "Say the rule first, then the shape: a dictionary from what each side needs to the requests that wait, so that each new request is one lookup. Then handle no match, and two matches at once. [[qb2_pal_staff]]" }
      ],
      q: "\"Our county's animal shelter is always full. Help us.\" How do you start?",
      a: "\"Let me say it back. More animals come in than leave, and you'd like fewer full days. Is that right?\" Then I ask who feels it most. Say it's the shelter manager, who turns people away on weekends. I choose a number with them. \"Full\" has two sides: how many come in, and how long each one stays. We can't change the first quickly, so I'd take the average days until adoption. Then I ask what happens to one dog, step by step, from the door to a new home. Check by a vet, photo, listing, visits, papers. How long does each step take? Suppose we learn that a dog waits nine days for the first photo, because one volunteer does all of them. Then I don't need a clever system. The first version is a list on a tablet. It shows each animal without a photo or a vet check, oldest first, and staff take the top five every morning. The data is the intake record, if somebody fills it in, so I'd check that first. In two weeks we'd see if nine days becomes three. I leave out predicting who will adopt. It's interesting, but it doesn't free a single place this month.",
      short: "I say it back and ask who feels it most, say the shelter manager. With them I pick one number: average days until adoption. Then I walk one dog from the door to a new home to find the slow step, such as nine days waiting for a photo. The first version is a simple list, oldest first, and in two weeks we'd see if nine days becomes three.",
      points: ["**Say it back.** One sentence, then ask if it is right.", "**One person, one number.** The shelter manager, and average days until adoption.", "**Today, step by step.** Follow one dog from the door to a new home to find the slow step.", "**Small first version.** A list on a tablet, oldest first; check the intake data.", "**Measure and cut.** In two weeks, see if nine days becomes three; leave out predicting adoptions."],
      basis: "sample",
      s: "pal_open dg_fde fde_decomp",
      deep: [
        "Palantir's page asks you to lay out the alternatives and their trade-offs, but to stay pragmatic enough to arrive at a concrete approach. It says to deliver a working idea first and to expand it afterwards. [[pal_open]]",
        "An open guide says that such rounds grade five things: a clear breakdown, care for a named user, thinking about data, a first version that can be built in weeks, and changing the plan when a limit changes. [[dg_fde]]",
        "It can end in code. Be ready to write a table layout, a query or a short function when they ask. [[fde_decomp]]",
        "**A worked ending in code.** Case: nurses want an app to swap shifts. Tables: `nurses(id, ward, skill)` and `requests(id, nurse_id, gives_day, wants_day, made_at, matched_at)`, linked on the nurse's id. The guess to test is that requests in some wards rarely find a match. The query: `SELECT n.ward, AVG(CASE WHEN r.matched_at IS NULL THEN 1.0 ELSE 0 END) AS share_unmatched FROM requests r JOIN nurses n ON n.id = r.nurse_id GROUP BY n.ward ORDER BY share_unmatched DESC`. The matching function: two requests fit when each gives the day that the other wants, and both nurses have the same skill. Keep the open requests in a dictionary under `(skill, gives_day, wants_day)`. For a new request, look up `(skill, wants_day, gives_day)`. That is one lookup per request, instead of comparing every pair.",
        "Some prep sites print a pass rate for this round. One site that checks its claims found no source for it. [[fde_decomp]] Do not let the number scare you."
      ]
    },
    {
      id: "fit",
      group: "fde",
      imp: "less",
      title: "What fits into two weeks",
      terms: ["scope-creep", "first-version"],
      see: "design#t-productize design#t-golive",
      what: "You get a list of wishes that is too long, and a short, fixed time. They watch what you cut, how you explain it, and how you say it to the customer.",
      why: "Less important. A prep guide describes it at Stripe: you get a list of requests and choose what a team can deliver in two weeks. [[ac_stripe]] That is 1 of 10 named forward deployed employers. [[tally_fde]] The question bank of 2026-12-23 (research note 45) adds two more reports: a Databricks delivery architect was asked for their own way to run a project, from the plan and the people to what they hand over, and a Palantir case asked for something that could ship within a week. [[qb2_bank qb2_dbx_dsa qb2_pal_taxi]] Nothing in the solutions engineer, partner, presales or GTM sources has it. [[tally_se]] That is a lack of reports, not proof that it is never asked. The skill still matters. Scoping the work, or breaking a problem down, is named in 48% of forward deployed postings and 18% of solutions engineer ones. [[tally]] Breaking down a vague problem covers it, so practice it there.",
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
      short: "First I ask what must work on the last day, because that goal sorts most of the list. Then I ask who builds it: two people for two weeks is about sixteen useful days, not twenty. I sort the wishes into now, by hand for a month, and later, and ask on day one for anything we wait on. Then I show the customer the whole list and ask what I got wrong.",
      points: ["**The goal.** Ask which one thing must work on the last day.", "**Real capacity.** Two people for two weeks is about sixteen useful days, not twenty.", "**Three groups.** Needed on day one, by hand for a month, and later.", "**Dependencies first.** Ask on the first morning for what waits on others, like a firewall rule.", "**Show everything.** The whole list, with dates, then ask what you got wrong."],
      basis: "know",
      s: "ac_stripe"
    },
    {
      id: "change",
      group: "fde",
      imp: "less",
      title: "When they change the problem halfway",
      terms: ["riskiest-assumption", "trade-off"],
      see: "design#t-pushback",
      what: "In the middle of your answer, the interviewer adds a fact. The data is wrong, the budget is half, or the user is somebody else. This is planned. They want to see you change the plan without starting again.",
      why: "Less important. In our first count it was rare. 3 of the 76 reports show a change in the middle: 2 for solutions architects and 1 of the 45 forward deployed ones. Others mention follow-up questions. [[tally]] None of the 20 solutions engineer loops and none of the 8 GTM engineer loops that print their steps has it. [[tally_se]] A former hiring manager at AWS changed the problem on purpose. Good candidates adapted their design, and did not start again with another one. [[exaws]] The question bank of 2026-12-23 (research note 45) has 6 of 417 rows where a rule or a part is added midway: in Palantir's learning and decomposition rounds, a wild card at Scale AI, an extra part at Rippling, and a changed requirement in a prep guide for Google. [[qb2_bank c_palinf qb2_pal_fold qb2_scale_poker qb2_rippling qb1_ac_goog]] So it is not one to skip. Treat it as one more question inside The design round and the coding rounds, not as a round of its own.",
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
        { q: "\"And now the old fact is true again.\"", a: "Smile, and say which parts you would keep anyway." },
        { q: "\"Here is one more rule.\" And then another one.", a: "Keep a short list of all the rules so far, where both of you can see it. Check each new rule against the list. If two clash, say so, and ask which one wins. In one Palantir report, a new limit came right after each answer. [[c_palinf]]" }
      ],
      q: "You have planned for half an hour around hourly data. Now you hear that it arrives only once a week. What do you do?",
      a: "\"All right. So hourly data is gone, and we get one file a week. Let me see what survives.\" The person and the goal haven't changed. The store manager still wants fewer empty shelves. What dies is the alert during the day, because we can't see the day. So I ask, \"Is there anything we do see daily? Deliveries, or a photo of the shelf?\" If there is, a small daily signal may be worth more than the big weekly file. If there isn't, I change the decision that we support. Instead of \"What is empty now?\" we answer, \"What should we order more of for next week?\" A weekly file is good enough for that. I say what we lose. \"We'll no longer catch a surprise on a Tuesday.\" And I'd note one step for later: find out why it comes once a week. Sometimes it's only a setting that nobody has touched in years. Then we could have the first plan after all.",
      short: "I say what I heard and what survives: the store manager and the goal stay the same, but the alert during the day dies. I ask if anything arrives daily, like deliveries; if not, I change the decision we support, from what is empty now to what to order more of for next week. I say what we lose. And I note one step for later: find out why it comes weekly.",
      points: ["**What I heard.** Say the new fact back: one file a week, not hourly.", "**What still holds.** The user and the goal stay the same.", "**What changes.** The daytime alert dies; look for a daily signal, or support a weekly decision.", "**The cost.** Say what you lose, such as catching a surprise on a Tuesday.", "**Check next.** Find out why it comes weekly; it may be an old setting."],
      basis: "sample",
      s: "exaws tally dg_fde"
    },
    {
      id: "learning",
      group: "fde",
      imp: "more",
      title: "Learning something new in front of them",
      terms: ["first-version"],
      see: "support#t-r-learn support#t-g-labs se#t-evals",
      what: "You get a tool, a document or a small language that you have never seen, and then tasks that use it. The point is how fast and how carefully you learn. It may be a real library, one of the company's own products, or an invented language that works like SQL. Then you change or extend something with it, step by step.",
      why: "As a round it is known mostly from Palantir, 1 of 10 named forward deployed employers. [[tally_fde]] Palantir's timeline for students names it next to decomposition. [[pal_students]] One infrastructure candidate had it next to a vague problem and a debugging round. [[c_palinf]] For its strategists, a prep site describes an invented query language, and says that you should be quick in normal SQL first. [[pf_pal]] No solutions engineer source names it, but GTM engineer hiring measures it. Clay's guide for hiring GTM engineers looks for people who learn by tinkering, and a Clay posting expects candidates who have not used Clay to show growing skill with it during the interviews. [[clay_hire clay_job]] The question bank of 2026-12-23 (research note 45) has 6 of 417 rows on learning fast. 4 of them are Palantir learning rounds, with 8 reports from January 2025 to December 2026: an invented query language from its documentation, a library or a database format from its documentation, and one of its own products, with rules added after each answer. [[qb2_bank qb2_pal_lr1 qb2_pal_lr2 qb2_pal_lr3 qb2_pal_lr4 qb2_pal_lib qb2_pal_lib2]] One candidate says that you can't really prepare for it. [[qb2_pal_lr5]] That is one opinion: the steps below can be practiced. So it is More important for forward deployed jobs, and for any loop that names a learning round.",
      table: {
        head: ["Minutes", "What you do"],
        rows: [
          ["0 to 3", "Read the task, then the headings. Pick the two sections that matter"],
          ["3 to 6", "Follow one example from start to end"],
          ["6 to 8", "Look at the shape of the data"],
          ["8 to 10", "Say your plan, and ask one precise question"]
        ]
      },
      more: [
        "**Where the plan comes from.** The first ten minutes above follow an open guide. [[dg_fde]]",
        "**A research paper round.** Less important, unless a loop names it. One Scale AI applied AI loop in the question bank of 2026-12-23 had a round where you read a research paper and then answer questions about it. [[qb2_scale_paper]] Read in passes: about ten minutes for the title, the abstract, the introduction, the headings and the conclusion, then up to an hour for the figures and the method, with an eye on the axes and the error bars. [[qb5_keshav]] The questions such a round asks are under What they ask next, in this topic, from \"Here is a research paper\" on. On the Scenarios page, \"A research paper in fifteen minutes\" is a made-up paper to practice with."
      ],
      breaks: [
        "Typing after one minute of reading.",
        "Pretending to know it.",
        "Vague questions. \"How does this work?\" shows nothing. \"What comes back when the record is missing?\" shows that you have read it. [[dg_fde]]"
      ],
      checks: [
        "Once a week, take a library that you have never used. Build one small thing in 45 minutes with only its documentation.",
        "Afterwards, write down every question you had, and make each one more precise.",
        "Say what you still do not know. \"I haven't read the part on errors, so I won't touch it.\"",
        "Practice writing queries on paper, then check them by hand on three rows. In one report the queries could not be run at all, and SQL was expected, although the candidate had been told that no preparation was needed. [[qb2_pal_lr2]]",
        "On the Scenarios page, do \"A query language you have never seen\": a one-page manual, questions to answer on paper, then a rule added after you have learned it."
      ],
      next: [
        { q: "\"Do you want a hint?\"", a: "\"Yes, please.\" Taking a hint well is part of the round." },
        { q: "\"Why did you write the query this way?\"", a: "Say the business question, where you started and why: \"Orders point to customers, so I start from orders and filter first.\" Then name one other way, and why you did not take it. One strategist was asked this in an object-style query language. [[c_palds]]" },
        { q: "\"Ten minutes ago you used the wrong link between two objects. What now?\"", a: "Say it plainly: \"I joined on the wrong key.\" Fix it, run again the earlier answers that used it, and say which ones changed. The same report had a question on how you would fix a mistake of your own. [[c_palds]]" },
        { q: "\"Good. Now a new rule applies.\"", a: "Read it twice, and say which of your steps it touches. Change only those, and check that the old answers still hold. When rules keep coming, keep a short list of them on screen. [[c_palinf]]" },
        { q: "\"What does your solution cost, and how would you improve it?\"", a: "Count the passes over the data and what you keep in memory. Then name one change, such as a dictionary instead of a search, or filtering earlier. A Seoul report had this question after a library task, which also asked for a functional style: functions that return new values instead of changing a list in a loop. [[qb2_pal_lib]]" },
        { q: "\"Here is a research paper. Read it, and then we will ask about it.\"", a: "First a quick pass of about ten minutes: the title, the abstract, the introduction, the headings and the conclusion. Then the figures and tables, then the method. Note the claim, how they measured it, and one weakness. Say what you did not understand, instead of guessing. A Scale AI loop had this round. [[qb5_keshav qb2_scale_paper]]" },
        { q: "\"What does the paper claim?\"", a: "One sentence with a number and its conditions: \"On this benchmark, the new method beats the old one by four points, at the same cost.\" Then say what kind of paper it is: a new method, a measurement, or an analysis of an existing system. Every later question tests whether the evidence carries that sentence. [[qb5_keshav]]" },
        { q: "\"Is the baseline fair?\"", a: "A baseline is the simpler method that the new one is measured against. Ask whether it got the same data, the same care in tuning, and a recent version. A new method that beats an old or untuned baseline proves little. [[qb5_glossary]]" },
        { q: "\"What does the ablation table show?\"", a: "An ablation takes out one part of the method at a time and measures again. A large drop means that part matters. Almost no drop means it adds little, at least on this test. If a part was never taken out, say that nobody knows yet whether it helps. [[qb5_glossary]]" },
        { q: "\"Where is it weak?\"", a: "Look for test data that may have leaked into training or into a search index, a single run without error bars, a gap smaller than the noise, and one dataset standing in for every customer. For each one, say how it could change the result, not only that it is there. [[qb5_skl_leak qb5_keshav]]" },
        { q: "\"Would you use it for our customer?\"", a: "Not on the paper's numbers alone. I'd take a few hundred of the customer's own recent cases with known answers, run their current method and the new one on the same cases, and compare the measure they care about, plus cost and speed. Testing an AI feature shows how to build that test set." }
      ],
      q: "You get the documentation of a tool that you have never seen, and an hour. How do you spend the first ten minutes?",
      a: "I read, even if it feels slow. First the task, twice, because it tells me which part of the document matters. Then the headings, and I choose two sections. I skip the history and the options. Then I take the smallest example in the document and run it, or follow it by hand. I want to see one thing go in and one thing come out. After that I say it back to you. \"So a rule has a filter and an action, and rules run from top to bottom. Is that right?\" If I'm wrong, I want to know it now. Then I ask one precise question, the one that the document doesn't answer. And I say my first step: \"I'll make it work for one record, then for the whole file.\" For the rest of the hour I work in small steps and run each one. If I'm stuck for more than three minutes, I say where, and what I've ruled out. That's also how I'd work in the first week with a customer's system.",
      short: "I read the task twice, because it tells me which part of the document matters. Then I scan the headings, pick two sections, and run the smallest example to see one thing go in and one come out. I say back how I think it works and ask one precise question. Then I say my first step: one record, then the whole file.",
      points: ["**Task first.** Read it twice; it shows which part of the document matters.", "**Two sections.** Scan the headings; skip the history and the options.", "**One example.** Run or trace the smallest one: one thing in, one thing out.", "**Say it back.** State how it works, then ask one precise question.", "**Small steps.** One record, then the whole file; if stuck over three minutes, say where."],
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
      why: "8 of the 25 forward deployed jobs that print their steps have a trial, and 1 of 22 solutions jobs. All of them are small companies. [[tally]] None of the 10 named forward deployed employers, which are larger, has one. [[tally_fde]] GTM engineer loops use it more: 3 of the 8 that print their steps have a work trial. HUD's lasts 5 days, Weave's 3 to 5 paid days, and Reason's (listed before as Folsom AI) 1 to 3 paid days in person. [[tally_se hud weave folsom]] Among 24 implementation employers, 2 have a paid day or a day of shadowing the team. [[tally_fde]] So it stays Less important. If the posting prints a trial, treat it as More important.",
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
      short: "I don't open the file yet. I ask who sent it and what they're trying to do, whether it has real names and may go into an AI tool, and what would make it a good day by five o'clock. Then I study the file for 15 minutes and ask my questions all at once. By eleven I show something ugly that runs, and their answer decides my afternoon.",
      points: ["**Ask before opening.** Who sent it, what they want this week, and what a good day means.", "**Data rules.** Real names? Where may I open it? May it go into an AI tool?", "**Look, then ask once.** 15 minutes on the file, then three questions together.", "**Ugly by eleven.** Something small that runs, shown at once; their answer sets the afternoon.", "**Stop at four.** Write how to run it, what it gets wrong, and what comes next."],
      basis: "know",
      s: "tally zymbly arini prompting posthog"
    },
    {
      id: "sa",
      group: "similar",
      imp: "more",
      title: "Solutions architect",
      why: "Many postings with this title are solutions engineer jobs, and GitLab's solutions architect panel is a discovery and a demo. [[gl_panel]] At AWS the phone round goes wide. [[ac_aws raj]] Bluffing is worse than a gap, so have an honest answer ready for a service that you have not used. [[kore1]]",
      terms: ["solutions-architect", "non-functional-requirement", "rto", "rpo"],
      see: "design#t-app design#t-clouds design#t-recovery",
      what: "This is the closest relative of the solutions engineer. At GitLab and Databricks it is a pre-sales job, much like a solutions engineer. At AWS the account solutions architect advises the customer from the first meeting through production and after, so the job is before and after the sale, with more design and more breadth. [[aws_sa]] Microsoft's cloud solution architect sits in its customer success organization and works mostly after the sale. [[ms_csa]]",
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
        "For Google, practice drawing on camera while you talk. One person with an offer wished they had. Another found the topics of the Professional Cloud Architect exam useful. [[aced_sa]]",
        "For Databricks, practice data frames and Spark, as in Coding on messy data. Its interview guide lists a coding assignment with data frame work, and one search summary has a challenge with Spark and MLflow for resident architects. [[dbx_pdf qb2_dbx_rsa]]"
      ],
      next: [
        { q: "\"Which AWS service would you use?\"", a: "Name one, the reason, and the one that you would not use here." },
        { q: "\"Do you have the certificate?\"", a: "Yes or no. If no, say what you have built instead. A certificate shows that you studied. It does not show that you can build." },
        { q: "\"Tell me about your cloud experience.\"", a: "One minute, one system: what it did and for whom, the three or four services and what each one did, one number such as rows a day or cost a month, one thing that broke and what you changed, and what you have not used yet. One Amazon recruiter screen checked past cloud work in this way. [[qb2_amz_cloud]]" },
        { q: "\"Why that database, and not another one?\"", a: "Give the reason in terms of the work: how the data is read, how much there is, and how fast it must answer. Then name the option that you turned down, and when it would have been the better choice." },
        { q: "\"What breaks first if the traffic grows tenfold?\"", a: "Name the part with a fixed limit: one database that takes all the writes, a quota on an API, or a job on one machine. Say how you would see it coming, such as a queue that grows, and the change that buys the most room." }
      ],
      q: "They ask about a cloud service that you have never used. What do you say?",
      a: "\"I haven't used that one in a project. Let me tell you what I'd expect, and then how I'd check.\" Then I reason from something I know. \"From the name and from what you've said, it's a managed queue. So I'd expect that messages are kept until a worker confirms them, and that a message can arrive twice. If that's right, my worker has to handle repeats, and I'd keep a list of ids that are already done.\" Then I say where I'm unsure. \"What I don't know is how long it keeps a message, and what it costs at your size. I'd look up both before I put it in front of a customer.\" That takes less than a minute. It's honest, and it still shows how I think. What I try not to do is hide it. The next question goes one level deeper, and then the interviewer stops believing the things that I do know.",
      short: "I say I haven't used it, then what I'd expect and how I'd check. I reason from what I know: if it's a managed queue, messages may arrive twice, so my worker must handle repeats. Then I name what I don't know, such as how long it keeps a message and the cost, and say I'd look both up. I don't hide it, because the next question goes deeper.",
      points: ["**Say it plainly.** I haven't used it in a project; here is what I'd expect.", "**Reason from the known.** A managed queue keeps messages until confirmed, and may deliver one twice.", "**The consequence.** The worker handles repeats, with a list of ids already done.", "**Name the unknowns.** How long it keeps a message, and the cost at their size.", "**No hiding.** The next question goes deeper, and a bluff costs trust in what you do know."],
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
      why: "Interviews ask less about winning and more about priorities, bad news and use. PostHog says that the question is whether the customer set it up and uses it. [[posthog_csm]] Only 7 of the 76 reports are for customer success jobs, but the questions overlap with those for solutions engineers. [[tally]]",
      terms: ["csm", "health-score", "churn", "nrr", "ebr"],
      see: "bi#t-saas incident#t-adv-leaders",
      what: "Here the customer has already bought. You keep them running, using the product and renewing.",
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
        { q: "\"How do you measure success?\"", a: "By use and results, then by renewal. A happy call is not a measure." },
        { q: "\"How would you grow an existing account?\"", a: "Map it first: which teams use the product, for what, and who decides. Prove one result in the team that uses it most, in numbers. Then ask your champion, the person inside who wants you to win, which team has the same problem, and plan that step with the account executive. One Google Cloud customer engineer got this question. [[qb2_gce_grow]]" }
      ],
      q: "A customer pays for your product but hardly uses it. The contract ends in four months. What do you do?",
      a: "I find out why before I offer anything. I look at who used it, when it dropped, and what they tried last. Then I call the person who uses it, not only the one who signed. \"Show me how you did this task last week.\" Often it's something small. A person who knew it well has left, or the first setup was never finished. Then I pick one job that matters to them, and I get it working with them in two weeks. Not ten features, one job. I agree on a number with their manager, such as hours saved a week. After a month I show it. If it's good, the talk about the contract is easy, and I bring in the account manager early. If it isn't, I say so. Sometimes the honest answer is a smaller contract. PostHog tells of a customer whose bill they helped to cut by about a fifth, and who later signed again for about double. Four months is enough for this, if I start this week.",
      short: "I find out why before I offer anything: who used it, when it dropped, and what they tried last. I call the person who uses it, not only the one who signed. Then I get one job that matters working with them in two weeks, and agree on a number with their manager. If it isn't good, I say so, and sometimes the honest answer is a smaller contract.",
      points: ["**Why first.** Who used it, when use dropped, and what they tried last.", "**The real user.** Ask them to show last week's task; the cause is often small.", "**One job.** Get one job that matters working with them in two weeks.", "**A number.** Agree on it with their manager and show it after a month; if it's good, bring in the account manager early.", "**Honest renewal.** If it isn't working, say so; a smaller contract can be right."],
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
        "**Our count, by title.** Reports for 8 analyst employers and for 24 employers of implementation engineers, consultants and specialists. The title changes what the interview tests. [[tally_fde]]",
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
        "**What employers print.** In one Ashby posting, now closed, a take-home came first, then a 30-minute deep dive on it with two implementation specialists. [[ashby_impl]] Two other Ashby postings, one of them still open, have a 60-minute mock call instead, and a fourth has a 45-minute mock call about a customer escalation. [[ashby_spec ashby_jobs tally_fde]] Agave prints a mock onboarding call of 30 minutes, with a team member as the customer. [[agave]] MeridianLink says that its virtual interview may include a skills-based exercise for the job. [[meridian]]",
        "**The job and the interview differ.** Of 28 implementation postings, more than half name troubleshooting and half name going live, but no report for these titles asks about them, or about mapping data. [[tally_fde]] Learn them for the job, and practice the case, the test and the call for the interview.",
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
        { q: "\"Do you go live on Friday?\"", a: "Not if nobody is there on Saturday." },
        { q: "\"How would you move a client from their old workflows to the new system?\"", a: "Map today's work with the people who do it, step by step. Design the target with standard features first, and build custom parts only where a rule demands it. Move one team or one region at a time, with a test for each step, and keep the old way until the new one passes. [[qb2_sf_tc]]" },
        { q: "\"And the client resists changing how they work.\"", a: "Find out what the old way protects: a report that someone needs, a step that they trust, or fear of extra work. Keep what they need, and move one willing team first. Let the others see that team's work get easier before they move. [[qb2_sf_tc]]" },
        { q: "\"Then build us an operating model for onboarding.\"", a: "Say what it covers: which kinds of customer, who does what from the signed contract to daily use, where work changes hands, how many customers one person can carry, and the numbers that show it works, such as days to go live. Then walk one customer through it. One Rippling candidate presented a case like this. [[qb2_rippling_om]]" },
        { q: "\"Describe your own framework for running a project, from start to finish.\"", a: "Five parts, one sentence each. Goal: what the customer can do at the end, and who accepts it. People: who decides, builds and has the data, and how much of their week you get. Pieces: tasks of a few days, one owner each. Effort: estimates, a fifth of the time free for surprises, and the piece everything else waits for. Deliverables: what you hand over at each milestone, and the test that accepts it. [[qb2_dbx_dsa]]" },
        { q: "And \"How do you keep it on track?\"", a: "A short note each week with progress, risks and decisions. Every change of scope gets the same kind of estimate before anyone says yes. A Databricks delivery architect was asked for their framework in a first call with the hiring manager. [[qb2_dbx_dsa]]" }
      ],
      q: "You start a new implementation on Monday. What do you do in the first week?",
      a: "On Monday I read what we sold them, and I ask our salesperson what was promised out loud. Those two are not always the same. On Tuesday I meet the customer. I want three people there: the one who pays, the one who will use it every day, and the one who has the data. I ask what must work on the first day, and what date can't move, such as the end of the quarter. On Wednesday I ask for a sample of the real data, the ugly part too. Old records, special characters, empty fields. On Thursday I load that sample, and I count. If a thousand rows went in, are there a thousand, and is the total the same? That's where I find the surprises, while there's still time. On Friday I send half a page. What we agreed, who owes what by when, the two risks I see, and the test that decides whether we go live. Then I ask them to correct it. If that page is right, the next six weeks are much easier.",
      short: "Monday, I read what we sold and ask our salesperson what was promised out loud. Tuesday, I meet the payer, the daily user and whoever has the data, and ask what must work on day one and which date can't move. Wednesday and Thursday, I get a sample of the real data, load it and count. Friday, I send a half-page recap and ask them to correct it.",
      points: ["**Sold versus said.** Read the contract, and ask sales what was promised out loud.", "**Three people.** The one who pays, the daily user, and the one who has the data.", "**Fixed points.** What must work on day one, and which date cannot move.", "**Real data early.** Load an ugly sample, then count rows and totals.", "**Friday page.** What we agreed, who owes what by when, two risks, and the go-live test."],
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
      why: "The job is newer and rarer. Mistral prints its steps. [[mistral_jobs]] Palantir prints none for its deployment strategists, only an engineering timeline for students and new graduates, so most of what we know rests on candidate reports and prep sites. [[pal_students tally_fde]] The rounds are close to those for forward deployed engineers: a vague problem, a talk and a customer. If you apply to Palantir or to one of its partner firms, treat it as More important.",
      table: {
        head: ["Employer", "What is printed or reported"],
        rows: [
          ["Palantir, printed for engineering students and new graduates", "A coding test on HackerRank, a 30-minute recruiter chat, a 30 to 45 minute technical interview with an engineer, then two one-hour interviews, learning and decomposition, and a hiring manager interview based on them [[pal_students]]"],
          ["Palantir, reported for strategists", "A talk about motivation, a vague problem, a new query language or a data case [[pf_pal]]. Lately some candidates build a demo in Foundry at home over about a week, then record a short video about it or present it live. A prep guide calls this recent and not universal [[ac_palds tally_fde]]"],
          ["Palantir's partner firms", "Firms that deliver Foundry projects for clients, such as Unit8, hire deployment strategists too, and run their own interviews [[unit8 tally_fde]]. Two reports from partner firms, both for engineering titles, had live coding or a coding project in Foundry [[tally_fde]]"],
          ["Sierra", "Values, a take-home that you present, a talk about designing an agent, the hiring manager [[ac_sierra]]"],
          ["Cursor", "Teach a large group with a live demo, then defend the result of a pilot to executives. No coding [[ac_cursor]]"],
          ["OpenAI", "Fast questions on product and project decisions, then a presentation [[c_oaids]]"],
          ["Mistral, printed", "Most 2026 postings: a recruiter call, 30 minutes with the hiring manager, 45 minutes on business sense, 60 minutes deep on LLMs (on physics AI in two of them), a panel on work that you prepare at home, a 30 minute value talk, then references. One Palo Alto posting for physics uses the panel for a customer meeting to play and a use case to scope [[mistral mistral_jobs]]"]
        ]
      },
      more: [
        "**Foundry is Palantir's data platform.** Palantir's own postings say deployment strategist. [[pal_ds_pay]] \"Foundry deployment strategist\" is a title that at least one of its partner firms uses. [[tally_fde]] Unit8's posting for the United States asked for skill with Foundry and with AIP, Palantir's AI platform. [[unit8]]",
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
        "For Palantir, be ready to build a small demo in Foundry over about a week, and to show it in a short recorded video or live. [[ac_palds]] Partner firms seem to test what their client work needs, Foundry work and code, so have a small Foundry project to show them. [[tally_fde]]"
      ],
      next: [
        { q: "\"How do you get people to use it?\"", a: "Start with one team that wants it. Let them show it to the others." },
        { q: "\"What if it does not pay?\"", a: "Say so, and say where it might. That is worth something to them, too." }
      ],
      q: "How would you show a customer that a pilot was worth the money?",
      a: "I agree on the measure before the pilot starts, because afterwards everybody chooses the number they like. Say 40 people write reports, and each one takes about two hours. I'd time ten real reports first, so we have a \"before\" that nobody can argue with. After four weeks I time ten more. Say it's now one hour and a quarter. That saves 45 minutes a report. With 40 people and three reports a week each, it's 90 hours a week. Then I'm careful with the claim. Saved hours are not saved money, unless something else gets done in them. So I ask the manager what happened with the time, and I use their answer. I also say what doesn't fit. \"Two people became slower, and here's why.\" At the end I show one page: before, after, what it cost, what we don't know, and what I'd do next. If the honest number is small, I say that too. A leader who was once shown a wrong number won't sign a second time.",
      short: "I agree on the measure before the pilot starts, and I time ten real reports for a \"before\". After four weeks I time ten more: if two hours became one and a quarter, 40 people writing three a week save 90 hours a week. Saved hours aren't saved money unless something else gets done, so I ask the manager what the time went to. Then one page: before, after, cost, and what we don't know.",
      points: ["**Measure first.** Agree on it before the pilot, or everyone picks the number they like.", "**A real before.** Time ten real reports first, then ten more after four weeks.", "**Do the math.** 45 minutes saved a report, three a week for 40 people: 90 hours a week.", "**Careful claim.** Saved hours are not saved money unless something else gets done; ask what the time went to.", "**One honest page.** Before, after, cost, unknowns, next step, and what did not fit."],
      basis: "know",
      s: "ac_cursor ac_sierra"
    },
    {
      id: "junior",
      group: "similar",
      imp: "less",
      title: "Associate or junior solutions engineer",
      terms: ["mock-demo", "coachability", "recruiter-screen", "panel-interview"],
      see: "support#t-r-learn support#t-g-fail",
      what: "An entry-level job on a solutions engineering team. In Talkdesk's associate posting, you support the team and work with account executives on discovery, demos and technical documents. [[talkdesk_job]] The loop is lighter on technical depth, but the demo to a panel stays.",
      why: "None of the 5 junior employers whose postings we read prints its steps. Reports exist for 2 employers, Talkdesk and Salesforce. Both had a recruiter, a hiring manager, and a demo or case for a panel, with a current solutions engineer to help you prepare. Neither had a coding or design round. [[tally_se]] Talkdesk's own page gives the general order for many roles: a recruiter, the manager and the team, then a challenge or a panel. [[talkdesk]] The evidence is thin, and part of the Salesforce reports is from 2017 and 2018, so it stays Less important. The rounds are those of a solutions engineer loop, only lighter.",
      table: {
        head: ["Step", "What reports show", "Employers, of 2"],
        rows: [
          ["Recruiter call", "Why you want the job, and whether you know what it is", "2"],
          ["Hiring manager", "Your background and resume. About an hour at Salesforce", "2"],
          ["Demo or case for a panel", "Set up the product and demo it for a made-up customer's problems, or present a case with a demo", "2"],
          ["Help before the panel", "A current solutions engineer helps you prepare, sometimes with a dry run and feedback", "2"],
          ["Coding or design", "None reported", "0"]
        ]
      },
      more: [
        "**What is lighter, and what is not.** No report has a coding or design round, and more of the questions are about why you want the job and how fast you learn. [[tally_se]] The demo is not lighter. It is the main round, so practice it as in The mock demo.",
        "**Use the help they offer.** Take every prep call, show a draft early, and change it after the feedback. A published scorecard calls coachability the best single sign of later success. [[scorecard]] Asking for the dry run, and using it, is part of the test.",
        "**It can take long.** Reports put Talkdesk's process at four weeks to more than two months. [[tally_se]]"
      ],
      breaks: [
        "Treating the dry run as a formality. How you use the feedback is part of what they judge.",
        "A demo of every feature, instead of the two or three problems of the made-up customer.",
        "Not knowing what the job is. Be able to say what a solutions engineer does in a week, and how that differs from the account executive's work.",
        "Claiming depth that you do not have. At this level they expect you to learn, so say what you learned and how."
      ],
      checks: [
        "Learn the product before the panel. If they give you a test account or a case, use it every day that week.",
        "Practice a 20-minute demo built on three problems of a made-up customer, with questions at the start and a next step at the end.",
        "Prepare one story about learning something fast for a deadline, and one about feedback that changed your work.",
        "If nobody offers a dry run, ask for one."
      ],
      next: [
        { q: "\"You have no sales experience.\"", a: "Agree, and give the nearest thing: a time you explained a tool to its users, or ran a session for a team. Then say how you are learning the sales side." },
        { q: "\"What did you change after the dry run?\"", a: "Name one change and why. \"My opening was a list of features. I changed it to the customer's three problems.\"" }
      ],
      q: "You have used the product for one week, and the panel knows it far better than you. How do you run the demo?",
      a: "\"Before I show anything, may I check what I understood about your team?\" Then I say the three problems from the case back to them, and I ask which one costs them most. That takes two minutes, and it tells me where to start. I don't try to show everything. I've used the product for a week, so I chose the three parts that fit their problems, and I practiced those until I could do them without thinking. For each one I say the problem first, then show it, then say what changes for them. \"Today your agents type every call note by hand. Here the note is written for them, and they only check it.\" If someone asks about a part that I haven't learned yet, I say so. \"I haven't used that yet. I'll find out and send it to you today.\" At the end I ask what they'd want to see next time, and who else should see it. Then I stop on time. In my dry run, the solutions engineer who helped me said that my opening was too long, so I cut it to one minute.",
      short: "I start by checking what I understood: I say their three problems back and ask which costs most. I don't show everything. I practiced the three parts that fit their problems, and for each I say the problem, show it, and say what changes. If they ask about a part I haven't learned, I say so and send the answer today.",
      points: ["**Check first.** Say their three problems back and ask which costs most.", "**Three parts only.** Show only what fits their problems, practiced until automatic.", "**Problem, show, change.** For each part: the problem, the demo, what changes for them.", "**Honest gaps.** \"I haven't used that yet. I'll find out and send it to you today.\"", "**Close and use feedback.** Ask what they'd want to see next time and who else should see it; apply the dry-run advice."],
      basis: "sample",
      s: "tally_se talkdesk scorecard"
    },
    {
      id: "partner",
      group: "similar",
      imp: "less",
      title: "Partner solutions architect",
      terms: ["partner-solutions-architect", "interview-loop", "star-method"],
      see: "design#t-apidesign design#t-clouds support#t-y-stories",
      what: "You work with partner companies, such as consulting firms and software makers that build on the product, more than with buyers. You advise their engineers on how to build, and help them sell it. At AWS, partner teams own the strategy, recruiting, development and growth of partners. [[aws_psa]] Shopify's partner architect advises tax and cross-border partners during their builds, without necessarily doing the build, and keeps them on a timeline to adoption. [[shopify_psa]]",
      why: "Only 2 of the 24 partner employers in our pull of job boards print their steps: Databricks, in 1 of its 4 partner postings, and Glean, which prints one step. Shopify, outside that pull, prints its steps on its own site. None of these partner sources has a mock discovery call or a demo to a buyer. [[tally_se]] The split at AWS rests on one reply from 2022. [[c_awspsa]] So it stays Less important. When you apply for this title, treat it as More important.",
      table: {
        head: ["Employer", "What is printed or reported"],
        rows: [
          ["Databricks, senior partner architect, printed", "Recruiter, hiring manager, design and architecture, live coding, a presentation, then references. The posting adds a platform build during the interviews [[dbx_partner]]"],
          ["Shopify, printed", "A Life Story talk about the themes of your career, an online assessment, then a craft assessment. The craft interviews may include technical deep dives, a design critique, exploring data with SQL, and solving a problem together [[shopify_psa]]"],
          ["AWS, reported", "Mostly the Leadership Principles, with one design round. One reply in a 2022 thread put it at about 80% behavioral and 20% technical [[c_awspsa]]"],
          ["Glean, printed", "A short exercise or talk about AI, as in all 12 of its solutions postings [[glean tally_se]]"]
        ]
      },
      more: [
        "**Our advice: two things replace the buyer demo.** One deep story about advising another company's engineers on an integration that you did not own, and one architecture that you can draw and defend. [[tally_se]]",
        "**The technical bar does not drop.** Databricks keeps design and live coding for its partner architects. [[dbx_partner]] Shopify may ask you to explore a dataset with SQL. [[shopify_psa]]",
        "**Selling with the partner is part of the job.** A former AWS partner architect in the same thread says that success depends on explaining technical ideas, on working with an account manager toward goals for what the partner uses and what it resells, and on building the relationship. [[c_awspsa]]",
        "**At AWS, the Leadership Principles carry most of the loop.** Delivery consultant says how they are asked, and Behavioral questions says how to build the stories."
      ],
      breaks: [
        "Running a buyer demo. The partner already knows the product. They want to know how to build on it, and how to sell it.",
        "Stories where you did all the work yourself. Here other companies' engineers do the building, so show how you advised them and cleared the way.",
        "Dropping the technical depth because the job sounds like relationships. Databricks still has you design and code. [[dbx_partner]]",
        "At AWS, too few stories. Expect most of the loop to be about the Leadership Principles. [[c_awspsa]]"
      ],
      checks: [
        "Draw one architecture of something that you built or advised on, with two choices that you made and one that you turned down.",
        "Prepare one story about getting another team or company to adopt something by a date.",
        "For Shopify, prepare the Life Story. The posting says that it is about the themes of your career, \"human to human\". Shopify's engineering blog described it in 2022 as a one-hour talk with a recruiter. [[shopify_psa qb2_shop_eng]] If your invitation asks for it in writing, use the same outline: where you started, three or four turning points, for each one a problem that you solved and what it taught you, one mistake, and why this job comes next.",
        "For Shopify's craft assessment, prepare how you got good at your craft and what you work on now: one skill, how you learned it, a mistake that taught you something, and what you practice next. The posting says that it looks at your path toward mastery and how you could grow broader and deeper. [[shopify_psa]]",
        "Read the employer's partner program page, so that you know which kinds of partner the job serves."
      ],
      next: [
        { q: "\"The partner's engineers want to build it their own way.\"", a: "Ask what their way solves for them. If it works and is safe, let them. If it will break at scale, show them the case where it breaks, with numbers." },
        { q: "\"How do you measure success with a partner?\"", a: "By what they build and sell: integrations that go live, customers who use them, and deals that the partner brings in." },
        { q: "\"Tell me about a turning point in your career.\"", a: "One decision, the problem behind it, what you did, and what it changed. \"I moved from reports to pipelines because our numbers kept arriving late. I learned to own a system end to end.\" Then how it leads to this job. Shopify's Life Story asks about the themes of your career so far, so have two or three turns like this ready. [[shopify_psa qb2_shop_eng]]" },
        { q: "\"How did you get good at what you do?\"", a: "Name the skill, then the steps: a first project that went badly, what you changed, who taught you, and how you practice now. End with what you are working on next, and why. This is what Shopify's craft assessment asks about. [[shopify_psa]]" }
      ],
      q: "A partner has built an integration with our product, but none of their customers use it. What do you do?",
      a: "First I find out where it stops. I ask the partner's team to show me the integration the way a customer would see it, from the setup to the first result. Often the build works, but the setup takes an engineer a whole day, so their salespeople never offer it. Then I look at their side of the deal. Does their sales team know when to bring it up, and what to say? Do they have a reason to sell it? I agree on one goal with them and with our partner manager, such as three customers using it by the end of the quarter. My part is technical: a shorter setup, a guide that their support team can follow, and one practice call with their best salesperson. Their part is to name the first three customers. After a month we look at it together. If nothing has moved, I ask them plainly whether this integration matters to them, because my time may help more with another partner.",
      short: "I find where it stops: their team walks me through it as a customer would. Often the build works, but setup takes an engineer a whole day, so their salespeople never offer it. I agree on one goal with them, such as three customers using it by the end of the quarter. I shorten the setup, write a guide and run a practice call with their best salesperson; they name the first three customers.",
      points: ["**Find where it stops.** Have them show it as a customer sees it, from setup to first result.", "**Their sales side.** Do their salespeople know when to raise it, and have a reason to sell?", "**One shared goal.** Agreed with them and our partner manager, such as three customers this quarter.", "**Split the work.** You shorten setup and coach; they name the first three customers.", "**Review in a month.** If nothing moved, ask plainly whether it matters to them."],
      basis: "sample",
      s: "tally_se dbx_partner shopify_psa"
    },
    {
      id: "integration",
      group: "similar",
      imp: "more",
      title: "Integration engineer",
      terms: ["rest-api", "oauth-2", "webhook", "rate-limit", "pagination", "take-home"],
      see: "design#t-webhooks design#t-idempotency web#t-web-oauth web#t-sdk-retry",
      what: "You connect the product to the customer's other systems through their APIs. You read the documentation, build the connection, handle errors and limits, and explain it. Most of these interviews ask you to build one.",
      why: "5 of the 7 integration employers with reports had a build against an API, at home or live: Blend, Heidi Health, Stripe, InsideTrack and Unqork. Four more reports without an employer's name describe the same. [[tally_fde]] All of this comes from short excerpts of reviews, and the title is not confirmed at three of the employers.",
      table: {
        head: ["Step", "What reports show", "Employers, of 7"],
        rows: [
          ["A build against an API, at home or live", "A take-home integration challenge after a screen. A small API in Python from given endpoints. A case shown with a working demo on the employer's own API. One take-home needed more than 16 hours of training first", "5"],
          ["Recruiter or first screen", "A phone call", "3"],
          ["A presentation or demo of what you built", "Show it, then take questions", "2"],
          ["API basics, sign-in and access", "Questions on how an API checks who is calling and what they may do", "1"],
          ["An online test", "A step to weed people out", "1"],
          ["SQL, Excel, a mock call or a trial day", "None reported", "0"]
        ]
      },
      more: [
        "**What the job adds.** Prep pages name rate limits, and one take-home without an employer's name was mostly emails to a client. No report with an employer's name tests rate limits, written messages or troubleshooting yet. [[tally_fde]] Learn them for the job, after the build.",
        "**Feedback is rare.** Four integration candidates got no offer and no reason. [[tally_fde]] Silence says little about your work.",
        "**Health care jobs** may use HL7, a standard for health care messages, as one take-home did. [[tally_fde]] Learn it only if the posting names it.",
        "**Two employers in more detail.** At Stripe, one professional services integration engineer had a coding test on HackerRank about debugging and edge cases, a design round for a point of sale, and a solutioning case: the interviewer plays a client on an intake call, in 35 minutes with 10 to read and ask first. [[qb2_stripe_pse]] Another Stripe candidate presented a case with a working demo on Stripe's API, and was told that it was not advanced enough, although the task had asked for a basic version. [[qb2_stripe_ie]] At Epic, integration engineers had a test of quick math, logic and coding, and then one long meeting with many customer situations. [[qb2_epic qb2_epic2]]"
      ],
      breaks: [
        "Coding before reading how the API signs you in, splits results into pages, and limits requests.",
        "Code that works for the first page and the first try only.",
        "No count or log of what failed, so nobody can tell what was skipped.",
        "A demo that shows the code but not the result for the customer."
      ],
      checks: [
        "Build one small integration at home: read from a public API with a key, page through the results, retry after a 429, and write the rows to a file. Time it.",
        "Be able to say how an API checks who is calling: an API key, a bearer token, OAuth 2.0.",
        "Practice a 10-minute walkthrough of your build: what it does, one choice that you made, and what you would add with another day.",
        "Write the short message that you would send the customer when their side returns errors."
      ],
      next: [
        { q: "\"The API allows 100 requests a minute, and you need 50,000 records.\"", a: "Ask for the largest page size first. Then spread the calls over time, read the limit headers, and wait as long as a 429 says before you try again." },
        { q: "\"What if the same webhook arrives twice?\"", a: "Keep the event's id, and skip one that you have already handled. Then twice has the same effect as once." },
        { q: "\"How familiar are you with APIs? Give me examples.\"", a: "Your level in one sentence, two examples with what you built and its result, then where your experience ends: \"I've built clients for REST APIs with paging, retries and webhooks, such as a nightly load of orders. I haven't designed a public API.\" The edge is what they test next. One Boomi candidate got this question. [[qb2_boomi]]" },
        { q: "\"Now build it in an integration platform, ready for production.\"", a: "Start from the API's specification. Then add what production needs: who may call it and how often, a clear error for each failure, a log with an id for each request, and a way to deploy and roll back. A Salesforce consultant had a MuleSoft case like this. Salesforce platform basics for consultants and forward deployed engineers has the layers. [[qb2_sf_tc]]" }
      ],
      q: "You get the documentation of an API that you have never used, and two hours to load its orders into our system. How do you go about it?",
      a: "I spend the first fifteen minutes reading, not typing. I look for four things: how I sign in, how the results are split into pages, what the limits are, and what an error looks like. Then I make one call by hand, with a tool like curl, and look at one real order. The field names in the documentation and in the data are not always the same. Next I write the smallest version: one page of orders, mapped to our fields, and saved. I run it and count. Then I add the pages, and I stop when the API says that there are no more. After that come the errors. If I get a 429, I wait as long as the API asks and try again. If a single order is broken, I write it to a list of failures and go on, so that one bad row doesn't stop the whole load. At the end I compare three counts: how many orders the API reported, how many I saved, and how many failed, each with its reason. In the last ten minutes I write down how to run it, and what I'd add next, such as loading only the new orders.",
      short: "I read for fifteen minutes first: how I sign in, how pages work, the limits, and what an error looks like. Then I call it once by hand and look at one real order. I load one page, mapped and counted, then add paging, waits on a 429, and a list for broken orders. At the end I compare three counts: reported, saved and failed.",
      points: ["**Read first.** Sign-in, paging, limits and errors, before typing anything.", "**One call by hand.** Look at a real order; field names can differ from the docs.", "**Smallest version.** One page, mapped and saved, then run it and count.", "**Errors and limits.** Wait as long as a 429 asks; log broken orders and go on.", "**Three counts.** Reported, saved and failed with reasons, then how to run it."],
      basis: "know",
      s: "tally_fde"
    },
    {
      id: "delivery",
      group: "similar",
      imp: "more",
      title: "Delivery consultant",
      terms: ["professional-services", "statement-of-work", "star-method", "bar-raiser", "interview-loop", "work-style-assessment"],
      see: "support#t-y-stories design#t-clouds design#t-basics design#t-mlsystem",
      what: "You deliver paid projects for customers, such as migrations, builds and training, under a statement of work. At AWS the team is called Professional Services, or ProServe, and its interviews follow Amazon's steps. At software companies the job is close to implementation.",
      why: "Of 9 ProServe reports with a link, 7 had Leadership Principle questions, and 6 a phone screen, which in 4 of them mixed technical questions with the principles. 4 describe the loop, and 3 had some coding. Only 2 of the 9 are from 2024 to 2026. [[tally_fde]] AWS itself prints the assessments, the phone interview and the loop, and tells every candidate to prepare stories for the principles. [[aws_hire]] At software companies, 3 of 4 similar delivery jobs have a case study that you present. [[tally_fde]]",
      table: {
        head: ["Step at AWS", "What it is", "How common"],
        rows: [
          ["Online assessments", "A work style test of 10 to 20 minutes and a work sample of 20 to 60 minutes [[aws_hire]]", "Printed by AWS, and in 2 of 9 reports"],
          ["Phone screen", "About an hour that mixes technical questions, such as cloud basics and your own tools, with the Leadership Principles", "6 of 9 reports, and 4 of them name both parts"],
          ["The loop", "4 or 5 interviews of about an hour, and one candidate was told 5 to 7 hours in all [[tally_fde]]. Loops include a bar raiser, a neutral third party [[aws_hire]]", "4 of 9 reports"],
          ["Leadership Principles", "True stories in STAR form, with follow-up questions on the details", "7 of 9 reports"],
          ["Some coding", "One medium problem, or an online coding exam. 4 of the 9 say that there was no LeetCode or no coding question", "3 of 9 reports"]
        ]
      },
      more: [
        "**The principles.** Amazon lists 16 Leadership Principles. [[amz_lp]] Its page on the loop says that each interviewer looks at different aspects of you. [[amz_loop]] AWS recruiters say that the principles are judged at every role and level. They advise one story for each principle, with data, and name rambling and reading from notes as mistakes. [[aws_rec]] Behavioral questions says how to build the stories.",
        "**What no report has.** None of the 9 names SageMaker or Bedrock as a topic, although some machine learning postings in ProServe prefer hands-on skill with them. None has the 10-minute presentation that one prep site claims. [[tally_fde aws_proml]] So learn the services for the job, and tell your own project in depth for the interview.",
        "**Feedback is rare.** In 2 AWS reports for other jobs, from 2022 and 2024, the candidate got no feedback, and one was told that AWS gives none as a rule. The one stated reason in the ProServe reports, from 2021, was too little data, meaning evidence about the principles, to decide. [[tally_fde]]",
        "**At software companies.** A case study that you present is the usual round: 60 minutes at one employer, and a take-home case about a made-up client at another. [[tally_fde]] Practice it as in Implementation and onboarding.",
        "**Coding and machine learning in newer sources.** A search summary of Glassdoor reviews, updated in November 2025, names ProServe loops of 4 or 5 rounds with \"2 coding and 2 behavioral\". [[qb2_pro_gd]] A candidate for a senior generative AI and ML delivery job posted the rounds of a loop that was still ahead: ML system design, ML coding, and depth and breadth in data science. They did not know if ML coding meant writing an algorithm or using ML libraries. [[qb2_pro_ml]] So ask the recruiter what each round holds. For a puzzle, When the coding round is a puzzle has the patterns."
      ],
      breaks: [
        "Stories too thin to judge. The one stated reason for a no in these reports was too little data, meaning evidence about the principles. [[tally_fde]]",
        "Rambling, or reading from notes. AWS recruiters name both. [[aws_rec]]",
        "One thin story stretched over several principles. The follow-up questions dig into the details.",
        "Listing services that you have not used. Depth on your own tools and projects carries the phone screen."
      ],
      checks: [
        "Write one true story for each principle in STAR form, with a number in the result. Include failures, as AWS asks. [[aws_hire]]",
        "Practice the phone screen: explain compute, storage, networks and access on AWS in plain words, then walk through one project of your own.",
        "Do the Work styles drill (Amazon), and one timed work sample.",
        "Tell one machine learning or AI project from start to end: the data, the model or service, how you checked it, and what it cost."
      ],
      next: [
        { q: "\"Tell me what you did, not the team.\"", a: "Say \"I\", name your own decision, and then the number that it moved." },
        { q: "\"What would you do differently?\"", a: "Name one real thing, and what you changed in your next project because of it." },
        { q: "\"Walk me through your ML project. How did you split the data?\"", a: "By time, when the rows have a time: train on the older months and test on the newest, because that is how the model will be used. scikit-learn warns that shuffling rows ordered in time can give an inflated score. Then give the number that you checked, and its value. [[qb2_skl_cv]]" },
        { q: "\"It scored well in testing, and worse in production. Why?\"", a: "Google's rules name three causes: data handled differently in training and in serving, data that changed between the two, and a feedback loop between the model and the system. Check them in that order: compare the inputs in both places, then the predictions over time. [[qb2_rules_ml]]" },
        { q: "\"How would you build it on AWS?\"", a: "Name the parts before the services: where the data lands, where the features are computed, where training runs, a registry that keeps the model versions, and how predictions are served, in batches or live. Then say what you watch after go-live. Some ProServe machine learning postings prefer SageMaker and Bedrock. [[aws_proml]]" }
      ],
      q: "Halfway through a fixed-price project, the customer asks for a feature that is not in the statement of work. What do you do?",
      a: "I don't say no on the call, and I don't say yes. First I make sure that I understand it. \"What would this let your team do?\" Sometimes it's already possible with what we're building, and a short demo settles it. If it's new work, I check it against the statement of work, which says what we deliver and how it's accepted. Then I write down what it would take: the days, what it would push back, and the risk to the go-live date. I take that to my project manager the same day, because a change to scope and price is agreed with the customer, not by me alone. Then we give the customer two honest choices. We add it as a change to the contract, with more days or a new date. Or we finish what we agreed, go live on time, and plan the feature as the next phase. I say which one I'd pick, and why. Often the customer chooses the second, once they see the date. What I never do is build it quietly. Unplanned work is how fixed-price projects end late, and then nobody trusts the next estimate.",
      short: "I don't say yes or no on the call. I ask what it would let their team do, because sometimes we already cover it. If it's new work, I write down the days, what it pushes back and the risk to go-live, and take it to my project manager that day. Then the customer chooses: a contract change, or the feature as the next phase.",
      points: ["**Neither yes nor no.** Understand first: what would this let their team do?", "**Size it.** Days, what it pushes back, and the risk to the go-live date.", "**Not alone.** Take it to the project manager the same day; scope and price are agreed with the customer.", "**Two honest choices.** A contract change with more days, or go live on time and add it next phase.", "**Never quietly.** Unplanned work makes fixed-price projects late and breaks trust in estimates."],
      basis: "sample",
      s: "aws_hire aws_rec tally_fde"
    },
    {
      id: "enablement",
      group: "similar",
      imp: "more",
      title: "Product enablement engineer",
      terms: ["workshop", "demo-environment", "workflow-or-agent", "ai-agent"],
      see: "design#t-agents support#t-r-learn devops#t-ai",
      what: "You teach sales and support teams how the product works, and build what helps them learn it: training, demos, quizzes and small tools. One posting for this title includes building quizzes and practical exercises to check that salespeople are ready. [[ovh]] AI enablement titles add building AI tools and flows for other teams. Of 8 AI and automation enablement postings open in December 2026, 7 include this, and 2 name low-code tools such as Power Automate or Zapier. [[enable_jobs patreon_aie conagra_aae]]",
      why: "We found no report for the two enablement postings that we looked at. In 12 reports and sources for similar enablement jobs, a teaching session is in 4, and building an AI or low-code flow and then explaining it is in 4. [[tally_fde]] Nearly all of these are short excerpts of reviews, so the counts are rough. None of 11 enablement postings open in December 2026 prints its interview steps, but 8 include training other people: sessions, workshops, office hours or training materials. [[enable_jobs]] These interviews look more like teaching and small builds than like forward deployed rounds.",
      table: {
        head: ["What they ask you to do", "Sources, of 12", "What it looks like"],
        rows: [
          ["Teach", "4", "A short teaching session or training presentation, such as 15 minutes on a topic that you choose (that length is from one candidate report, and none of 11 enablement postings prints its steps) [[enable_jobs]]"],
          ["Build, then explain", "4", "A simple AI flow in a low-code tool such as Make or n8n, an AI sales agent built at home, or a talk about a prompt sent ahead"],
          ["Plan the training", "2", "How you would measure training, grow it, or design a workshop"],
          ["A technical test", "1", "An online SQL test"],
          ["Walk through your own build", "1", "The talk starts from your code, and from how you used AI in it"]
        ]
      },
      more: [
        "**Keep the teaching topic small.** Fifteen minutes holds one task, with one demo and one short exercise, not a tour of the product. This is our advice. Our notes cite one report with the same advice, but its page could not be opened in December 2026. [[tally_fde]] For explaining one idea at three levels, see Teach me something in three minutes.",
        "**Low-code** means building by connecting ready-made blocks, with little code. Make, n8n and Zapier are examples. A first flow might read a form, ask a model to sort it, and send it to the right team.",
        "**Copilot Studio.** A senior automation enablement posting open in December 2026 names Microsoft's Copilot Studio, and asks you to lead governance of the Power Platform, with data loss prevention policies. [[conagra_aae]] Microsoft's controls for Copilot Studio agents include data policies in the Power Platform admin center, which decide which connectors, knowledge sources and channels an agent may use. [[ms_cps_gov]] (Product names as of December 2026; Microsoft's AI names and bundles changed often in 2025 and 2026.) We found no report that tests it, so learn it only if your posting names it. [[tally_fde]]"
      ],
      breaks: [
        "A teaching session that tries to cover the whole product in 15 minutes (the length in one report).",
        "Slides with no exercise. They want to see that the learners can do something at the end.",
        "A build that works on your machine, but that you cannot explain step by step.",
        "No answer to \"How would you know that the training worked?\""
      ],
      checks: [
        "Prepare a 15-minute session on one small task in a product that you know: one goal, one demo, one short exercise, and one question at the end to check that it worked.",
        "Build one small AI flow in a low-code tool, such as a form that a model sorts and sends on. Explain each step, and where it can go wrong.",
        "Have an answer on measuring training: what the learners can do afterwards, and a number from their work, such as fewer questions to support.",
        "Write five quiz questions for salespeople about one feature, with the wrong answers that they really give."
      ],
      next: [
        { q: "\"The salespeople don't come to your training.\"", a: "Ask their manager what they struggle with this month. Teach exactly that in 15 minutes, inside a meeting that they already have." },
        { q: "\"The product changes every month. How do you keep the training current?\"", a: "Keep each piece short and tied to one feature, with an owner and a date to check it. Then a change replaces one piece, not the whole course." },
        { q: "\"How do you know that the training worked?\"", a: "Measure what people do, not who came: the share of new salespeople who give the demo alone by their fourth week, or fewer support tickets about the feature. Compare before and after, and ask two managers what changed." },
        { q: "\"Build a small flow that saves the sales team time.\"", a: "Pick one task that they repeat, such as a call summary that goes into the CRM. Build the smallest flow: a trigger, one step that calls a model, a check, and where the result goes. Show it on a real example, and say what one run costs and what happens when the model is wrong." }
      ],
      q: "Teach us something in 15 minutes. What would you choose, and how would you run it?",
      a: "I'd choose one small task that the listeners will do this week, not the whole product. Say it's how to set up a rule that sends urgent tickets to the right team. I'd start with why it matters, in one minute: \"Last month urgent tickets waited two hours on average, because nobody saw them.\" Then I'd show it once, slowly, and say each click out loud. Then they do it themselves in a test account, while I watch and help. That's the main part, about eight minutes. Next I'd show the one mistake that people make most, and how to spot it. At the end I'd ask one question that shows whether it worked: \"A ticket from your biggest customer comes in at night. Where does it go?\" If two people get it wrong, I know what to fix in the next session. I'd also leave a one-page sheet with the steps, because nobody remembers clicks a day later. Fifteen minutes is short, so I'd practice it twice with a timer, and cut whatever didn't fit.",
      short: "I'd choose one small task they'll do this week, such as a rule that sends urgent tickets to the right team. One minute on why it matters, then I show it once, slowly. Then they do it themselves in a test account for about eight minutes while I help. I end with the most common mistake and one question that shows whether it worked.",
      points: ["**One small task.** Something they will do this week, not the whole product.", "**Why, then show.** One minute on why it matters, then one slow demo, saying each click.", "**They do it.** About eight minutes in a test account while you watch and help.", "**Mistake and check.** Show the common mistake; end with one question that tests it.", "**Leave and rehearse.** A one-page sheet of steps; practice twice with a timer."],
      basis: "sample",
      s: "tally_fde"
    },
    {
      id: "sfdc",
      group: "similar",
      imp: "less",
      title: "Salesforce platform basics for consultants and forward deployed engineers",
      terms: ["soql", "unit-test", "webhook", "rest-api", "ai-agent"],
      see: "design#t-crm design#t-apidesign design#t-agents",
      what: "Salesforce runs on its own platform: records, its own programming language called Apex, page components, automation with Flow, permissions and a sharing model that decide who sees what, and events for other systems. Consultant and architect interviews at Salesforce ask how these work and where they break. Forward deployed interviews add its AI agent product, Agentforce.",
      why: "Less important in general. More important if you apply to a Salesforce partner firm, a Salesforce consultant job or an Agentforce job. In the question bank of 2026-12-23 (research note 45), 12 of 417 rows ask about the Salesforce platform or its AI work: 7 for technical consultants and architects, 3 for forward deployed engineers, 1 for an AI engineer, and 1 on a prep site's list. [[qb2_bank qb2_sf_tc qb2_sf_ta qb2_pf_sa]] Most of them rest on search summaries of Glassdoor reviews, so read them as topics, not as a script. [[qb2_sf_fde]]",
      table: {
        head: ["Part", "What it is", "What they ask"],
        rows: [
          ["Apex triggers", "Code that runs before or after records are inserted, updated or deleted. A before trigger can check or change a record before it is saved; an after trigger can read values the system set, such as the record Id [[qb2_sf_trig]]. A trigger runs on up to 200 records at a time [[qb2_sf_bulk]]", "Why queries and saves must sit outside loops"],
          ["Governor limits", "Limits for each transaction, such as 100 queries in normal code and 200 in async code, and 150 statements that save data [[qb2_sf_bulk]]", "Which limit you hit most, and how you stayed under it"],
          ["Test classes", "To deploy, tests must cover at least 75% of the Apex code, all of them must pass, and every trigger needs some coverage [[qb2_sf_test]]", "How you test a trigger with 200 records"],
          ["Async Apex", "Future methods for calls to outside services, batch Apex for large jobs, queueable Apex for jobs that follow each other, and scheduled Apex for a set time [[qb2_sf_async]]", "Which one for a nightly clean-up of a million records"],
          ["Flow", "Automation that admins build without code. A record-triggered flow runs when a record is created, updated or deleted: before the save for a fast field update, or after it to change related records and run actions [[qb5_sf_flow]]. For a busy object with complex logic or large volumes, Salesforce's guide points to Apex triggers [[qb5_sf_rta]]", "Flow or an Apex trigger, and why"],
          ["Lightning Web Components", "Page components built on web standards: an HTML file, a JavaScript file and, if needed, CSS [[qb5_sf_lwc]]. Lightning Data Service reads and saves single records through a cache that all components share. To change several records in one transaction, Apex is the better choice [[qb5_sf_lds qb5_sf_lwcapex]]", "How a component gets and saves its data"],
          ["Profiles and permission sets", "Object permissions (create, read, edit, delete) and field-level security, which decides which fields a user can see and edit. Each user has one profile, and can have several permission sets and permission set groups [[qb5_sf_obj qb5_sf_fls]]", "Why a user sees the record but not one field"],
          ["The sharing model", "Org-wide defaults set the most restrictive access. The role hierarchy opens records to the managers above. Sharing rules and manual sharing only add access [[qb2_sf_share]]", "Why a user cannot see a record"],
          ["Platform Events and Change Data Capture", "Change Data Capture sends record changes in a fixed shape. A platform event carries a message whose fields you define. Both can be replayed for three days [[qb2_sf_events]]", "Which one, for which case"],
          ["MuleSoft", "Three layers of APIs: system APIs reach the core systems, process APIs combine them, and experience APIs shape the data for one app [[qb2_sf_mule]]", "Build an API that is ready for production"],
          ["Agentforce", "Agents built from subagents, which were called topics before. A subagent holds instructions and actions, and an action can be a flow, a prompt template or Apex [[qb2_sf_agent]]", "Design an agent for a service team"]
        ]
      },
      more: [
        "**Two layers of access.** Object and field permissions come from the profile, permission sets and permission set groups. They say what a user may do with a kind of record, such as read, create, edit or delete, and which fields the user sees anywhere in the app, reports and search included. [[qb5_sf_obj qb5_sf_fls]] Record sharing works inside that: an org-wide default can never give more than the object permission allows. [[qb5_sf_rec]] Salesforce recommends granting object permissions through permission sets and permission set groups. [[qb5_sf_obj]] In Apex classes saved at API version 67.0 or later, queries and saves enforce both layers by default. In older ones they run in system mode by default, which ignores the user's object and field permissions. [[qb5_sf_umode]]",
        "**Where the AI calls go.** Salesforce's Models API lets Apex code and REST calls use models from providers such as Amazon Bedrock, Azure OpenAI, OpenAI and Google's Vertex AI. A customer can also add their own model and connect it with their own credentials, which Salesforce calls bring your own LLM. Every call goes through the Agentforce Trust Layer, which many pages still call by its old name, the Einstein Trust Layer. [[qb2_sf_models qb2_sf_trust]] The Trust Layer adds secure data retrieval, grounding in the customer's own data, masking of private data, zero data retention at the model provider, checks for toxic language, and an audit trail. For now, masking is turned off for agents. [[qb2_sf_trust]]",
        "**The forward deployed questions.** In Glassdoor search summaries, Salesforce forward deployed engineer candidates were asked about a client who insists on another LLM, and about LangChain. [[qb2_sf_fde]] On Blind, a candidate says that the first round was about their own AI work and its problems. [[qb2_sf_blind]] A London AI engineer walked through an AI agent system that they had built. [[qb2_sf_ai]] For LangChain itself, read Agent frameworks: LangChain, LangGraph and LlamaIndex, in the posting skills study guide."
      ],
      breaks: [
        "A query or a save inside a loop. With 200 records in one trigger run, it reaches the limit at once. [[qb2_sf_bulk]]",
        "Tests that only reach the coverage number. Insert 200 records, and check the result on each one.",
        "Opening the org-wide default to fix one person's access. A sharing rule adds access for one group and keeps the rest closed. [[qb2_sf_share]]",
        "Offering to rebuild the agent in another framework before asking what the customer's data rules and the Trust Layer already do.",
        "Hiding a field on the page layout and calling it secure. The field still shows in list views, reports and search. Field-level security hides it everywhere. [[qb5_sf_fls]]",
        "A flow and an Apex trigger that both start on the same object. Salesforce's guide says to keep one entry point for each object. [[qb5_sf_rta]]"
      ],
      checks: [
        "Do the free Trailhead units behind this topic: bulk triggers, Apex tests, asynchronous Apex, data security, record-triggered flows, Lightning Web Components and Salesforce data, platform events and the Models API.",
        "Explain out loud, in two minutes each: the batch of 200 records, the two limits that you hit most, and how you stay under them.",
        "Prepare one example for Platform Events and one for Change Data Capture, and say why each fits.",
        "For an Agentforce job, build one agent in a Trailhead practice org: one subagent, two actions and its instructions."
      ],
      next: [
        { q: "\"Which governor limit do you hit most, and how do you stay under it?\"", a: "The query limit, 100 per transaction in normal code. It comes from a query inside a loop. I collect the record ids first, run one query for all of them, and keep the results in a map. The same for saves: one update for the whole list. [[qb2_sf_bulk]]" },
        { q: "\"And when it is a million records every night?\"", a: "Then not in a trigger. Batch Apex splits the job into batches, 200 records by default, and each one starts with a new set of limits. Async code also has higher limits, such as 200 queries instead of 100. [[qb2_sf_batch qb2_sf_bulk]]" },
        { q: "\"Platform Events or Change Data Capture?\"", a: "Change Data Capture when another system needs to know that a record changed: Salesforce sends the change, and you only subscribe. A platform event when you decide what the message says, such as an order that has shipped, with your own fields. Both can be replayed for three days, so a subscriber that was offline can catch up. [[qb2_sf_events]]" },
        { q: "\"The client insists on a different LLM from the one in our plan.\"", a: "Ask why: price, a contract, or data that must stay with them. Salesforce can call models from several providers, or the client's own model with their own keys, and every call still goes through the Trust Layer. So the question becomes which model passes their test set. [[qb2_sf_models qb2_sf_fde]]" },
        { q: "\"Why not build it with LangChain instead?\"", a: "It can fit outside Salesforce, for a flow that the platform cannot express. Inside it, the agent already has the records, the sharing rules and the Trust Layer, and rebuilding those is the real cost. Say which you would choose for their case, and why. [[qb2_sf_fde qb2_sf_trust]]" },
        { q: "\"What is an Agentforce agent made of?\"", a: "Subagents, which the product called topics before. Each one has instructions, which say when and how to act, and actions, which can be a flow, a prompt template or Apex code. [[qb2_sf_agent]]" },
        { q: "\"How does a Lightning web component get its data, and save it?\"", a: "Through Lightning Data Service when it fits: a base component such as lightning-record-form, a wire adapter such as getRecord to read, and an LDS function to save one record. All components share its cache, and its functions keep that cache current. To change several records in one transaction, Apex is the better choice. [[qb5_sf_lds qb5_sf_lwcapex]]" },
        { q: "\"And when the component calls Apex?\"", a: "The method needs @AuraEnabled. To read it with @wire, it must be cacheable, and a cacheable method may not change data. To save, call a method imperatively, like a normal function. After a save, call refreshApex on any wired Apex data, because a change made through LDS does not reach what an Apex method cached. [[qb5_sf_lwcapex]]" },
        { q: "\"What do connectedCallback and disconnectedCallback do in a Lightning web component?\"", a: "connectedCallback() fires when the component is inserted into the DOM, and disconnectedCallback() when it is removed or hidden. Both flow from parent to child. Use connectedCallback() for setup: fetch data, set up a cache, listen for events, or subscribe to a message channel. disconnectedCallback() undoes the setup: purge caches, remove event listeners, unsubscribe. [[qb6_lwc_dom]]" },
        { q: "\"What can go wrong with connectedCallback and disconnectedCallback?\"", a: "connectedCallback() can fire more than once, for example when a list is reordered, so guard code that must run only once. Child elements don't exist yet in either hook. Both hooks are synchronous, and the framework doesn't wait for a promise that they return, so don't mark them async. Call a separate async method from them instead. [[qb6_lwc_dom]]" },
        { q: "\"Flow or an Apex trigger?\"", a: "A record-triggered flow for automation that admins keep up: a field change before the save, or a task after it. An Apex trigger for a busy object with complex logic or large volumes: code scales better, but needs developers to test and maintain it. In between, a flow can call Apex. Either way, one entry point per object. [[qb5_sf_flow qb5_sf_rta]]" },
        { q: "\"A user can open the record, but one field is missing. Why?\"", a: "Two layers. The profile, permission sets and permission set groups decide what a user may do with each object, and which fields they see. Sharing decides which records they reach. Sharing works here, so I check field-level security, then the page layout, which hides a field only on the record page, not in reports or search. [[qb5_sf_obj qb5_sf_fls qb5_sf_rec]]" },
        { q: "\"A component that calls our Apex shows a field this user should not see.\"", a: "Look at the API version of the Apex class. Before 67.0, its queries and saves run in system mode by default, which ignores the user's object and field permissions. From 67.0 they run in user mode, so object permissions, field-level security and sharing apply unless the code asks for system mode. Then test as a user without that field. [[qb5_sf_umode]]" }
      ],
      q: "A trigger works in testing, and fails when the customer loads 5,000 records. What happened, and what do you do?",
      a: "My first guess is a governor limit. Salesforce runs a trigger on up to 200 records at a time, so a load of 5,000 calls it 25 times. The limits count for each transaction, such as 100 queries and 150 saves in normal code. A test with one record never shows that. So I look for a query or a save inside a loop. Say the trigger looks up each contact's account with its own query. With 200 contacts, that is 200 queries, and it fails at the 101st. The fix is to bulkify it, as Salesforce calls it. I collect all the account ids first, run one query for all of them, keep the accounts in a map, and save the whole list with one update. Then I change the test. It inserts 200 records and checks the result on each one, not only that no error came. If the customer needs to update a million records every night, I move that work out of the trigger into batch Apex, which splits it into chunks with their own limits. Last, I tell the customer which records failed in their load, so that they can load them again.",
      short: "My first guess is a governor limit. Salesforce runs a trigger on up to 200 records at a time, and the limits count per transaction, such as 100 queries, so a query for each record fails at the 101st. I bulkify it: collect the ids, run one query, keep a map, and save with one update. Then the test inserts 200 records and checks each.",
      points: ["**The cause.** A governor limit: a trigger gets up to 200 records, and limits count per transaction.", "**Find the loop.** A query or a save inside one soon reaches the limit: 100 queries or 150 saves in normal code.", "**Bulkify.** Collect ids, one query, a map, and one update for the whole list.", "**Better tests.** Insert 200 records and check the result on each one.", "**Big jobs, failed rows.** Batch Apex for a million a night; tell them which records failed."],
      basis: "know",
      s: "qb2_sf_bulk qb2_sf_test qb2_sf_batch",
      deep: [
        "Salesforce's own words for the two event types: Change Data Capture publishes changes to records, created, updated, deleted or undeleted, with a payload that Salesforce defines. Platform events carry a payload that you define, and Salesforce recommends the Pub/Sub API to subscribe from outside. [[qb2_sf_events]]",
        "A platform event is defined like a custom object, and its messages cannot be changed or deleted once sent. [[qb2_sf_pe]]"
      ]
    },
    {
      id: "ask",
      group: "end",
      imp: "more",
      title: "The questions you ask them",
      why: "It is still part of the interview: a Cresta recruiter sees it come up in the feedback again and again when someone asked nothing. [[cresta]] Good questions show that you already think about the work.",
      see: "support#t-g-ask",
      what: "Every round ends with \"What questions do you have?\" The answers you get tell you if the job is a good one.",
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
        { q: "There is time for only one question.", a: "\"What would the person in this job have to do in the first six months for you to say that it was a good choice?\"" },
        { q: "\"Good question. What made you ask it?\"", a: "Give the reason in one line, tied to the job: \"In my last team, the demo system broke before big calls, so I'd like to know who looks after it here.\" It shows that the question comes from experience, not from a list." },
        { q: "\"Honestly, the last pilot failed because we promised too much.\"", a: "Thank them, and go one level deeper: \"What would you do differently now, and would that be part of this job?\" Then say in one sentence how you would help, without promising to fix it alone." },
        { q: "\"Is there anything that would stop you from taking this job?\"", a: "Be honest and short. Name one open point, such as travel or which team you would join, and ask the question that would settle it. A vague no now can surprise both sides at the offer." }
      ],
      q: "What questions do you have for us?",
      a: "\"Three, if we have time. First, you said earlier that security reviews slow down most of your deals. Who works on those today, and would that be part of this job? Second, tell me about the last pilot that didn't turn into a customer. What did the team learn from it? I ask because I'd like to know how you talk about things that went wrong. And third, think of the best person you've had in this role. What did they do that others didn't?\" Then I listen, and I ask one more thing about whatever sounded most honest. If only a minute is left, I take the third one. For the manager I'd add how success is measured, and by whom. For a future colleague I'd ask what they spent yesterday on. That gives a better picture of the job than any posting. At the end I ask about the next step and the date, and I thank them.",
      short: "I'd ask three. You said security reviews slow down most of your deals: who works on them today, and would that be part of this job? What did the team learn from the last pilot that didn't become a customer? And what did the best person in this role do that others didn't?",
      points: ["**Use what they said.** Ask about something from the round, such as who handles security reviews.", "**What went wrong.** The last pilot that didn't become a customer, and what they learned.", "**The best person.** What the best person in this role did that others didn't.", "**Fit the person.** Managers: how success is measured. Colleagues: what they did yesterday.", "**Close.** Ask about the next step and its date, and thank them."],
      basis: "sample",
      s: "cresta kore1"
    },
    {
      id: "pay",
      group: "end",
      imp: "less",
      title: "Pay",
      why: "Pay comes up in the first call and at the end. It is rarely a test, but a number that you say too early can cost you.",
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
      short: "First I ask for their range and how it's split between base and variable. If it fits, I say so, and that where I land depends on the split. If they need a number first, I give a base range, not a total, where I'd be happy at the lower end. Then I ask how many people reached their target last year.",
      points: ["**Their range first.** Ask for the range and the split between base and variable.", "**If it fits.** Say so; where you land depends on the split and what the variable part is tied to.", "**Base, not total.** If pushed, give a base range you'd accept at its low end.", "**Is the target real?** Ask how many reached their target last year.", "**Stay friendly.** It is a normal question in this kind of job, and people in sales respect it."],
      basis: "sample",
      s: "psc_pay kore1 quota"
    },
    {
      id: "close",
      group: "end",
      imp: "less",
      title: "References, timing and the offer",
      why: "67% of managers in the survey published in 2023 asked people they knew about a candidate, and 60% took formal references. [[survey]] You cannot practice this part, but you can prepare it in an hour.",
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
      more: ["**Why this tag.** 67% of managers in the survey published in 2023 asked people they knew about a candidate, and 60% took formal references. [[survey]] You cannot practice this part, but you can prepare it in an hour."],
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
      short: "I tell the recruiter the same day: \"I have another offer that needs an answer by the 14th. Your job is the one I'd like most, because of the work with customers. Can we finish the last step before then?\" I name the other company only if they ask and I don't mind, and I never invent an offer.",
      points: ["**Same day.** Tell the recruiter at once, simply and truthfully.", "**The date.** Name the deadline, because that is what they can work with.", "**Why them.** Say their job is the one you want most, and why.", "**No bluffing.** Name the company only if they ask and you don't mind, and never invent an offer.", "**Plan B.** If they can't speed up, ask the other company for a few more days."],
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
          ["Hard algorithm puzzles, unless a round names them", "Most solutions engineer loops print none, but a TikTok solutions loop, Tennr's implementation loop and an AWS Professional Services phone screen had puzzles [[qb2_tiktok qb2_tennr qb2_pro_blind]]. So learn the eight patterns in \"When the coding round is a puzzle\" first. Go on to hard problems only for Palantir, Scale AI or a timed online test [[c_scale qb2_pal_grid]]"],
          ["Brain teasers", "AWS says that it avoids them [[aws_hire]]"],
          ["Learning 200 cloud services", "A former AWS hiring manager calls it wasted effort [[exaws]]"],
          ["A long written plan for your first 90 days", "None of the 54 jobs that print their steps asks for one, and no recent report that we could read names it [[tally]]. But the question exists: a presales reply from 2019 names a 30, 60 and 90 day plan, and a 2026 prep newsletter for forward deployed jobs lists one [[qb2_plan90 qb2_aiei]]. So have a three-line answer ready, and leave out the long document"],
          ["Studying for personality and thinking tests in general", "Each was used by just under 20% of managers in a survey published in 2023 [[survey]]. But when an employer requires one, it is not optional. Veeva requires a personality test [[veeva]], Shopify has an online assessment that its posting does not describe [[shopify_psa]], and AWS has a work style test [[aws_hire]]. Google's customer engineer loop has had a general cognitive ability interview, says a prep guide, and a 2020 candidate names one [[iga_gce c_gce20]]. See Online tests"]
        ]
      },
      breaks: ["Spending the last evening on these, because they feel like studying. Speaking out loud feels worse, and helps more."],
      checks: [
        "Look at your list of things to learn. Cross out what no round on your own list will ask for.",
        "Use the time for one more practice run, out loud, with another person."
      ],
      q: "You have one week before the interviews. What do you leave out?",
      a: "I start from the rounds, not from the subject. I write down what each round will ask me to do, and I leave out everything that none of them needs. For most of these jobs, that means no hard algorithm puzzles unless a round names them, no long lists of cloud services, and no sales method by heart. What stays is short, and I put it in the order of how often the rounds test it. First the demo or the talk, out loud, at least once with a friend who interrupts. Then vague problems, or a design, with a timer. Then small programs on messy data, but only if there's a coding round. Then my six stories, each cut to two minutes. Last the company: I use the product, read a customer story and write three questions. If I'm not sure whether something belongs on the list, I ask the recruiter. That costs one email, and it can save me two days.",
      short: "I start from the rounds, not the subjects, and leave out what no round needs. For most of these jobs that means no hard puzzles unless a round names them, no long lists of cloud services, and no sales method by heart. What stays: the demo out loud, vague problems or a design, coding only if there's a round, six stories, and the company.",
      points: ["**Rounds first.** List what each round asks you to do; drop what none needs.", "**Leave out.** Hard puzzles unless named, long service lists, sales methods by heart.", "**Keep, in order.** Demo out loud, vague problems or design, coding if there is a round.", "**Stories and company.** Six stories of two minutes; use the product and write three questions.", "**When unsure.** Ask the recruiter; one email can save two days."],
      basis: "know",
      s: "tally exaws"
    }
  ]);
})();
