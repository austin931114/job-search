// SQL and Python coding rounds, part 6: the practical formats. Class design, staged builds, buggy repos, code review,
// rounds with an AI assistant, and tests as the follow-up. Which employers allow which AI tools is in the solutions guide
// ("Coding with an AI assistant") and the AI rounds section of the study guides; this part is how to work.
(function () {
  var G = window.INTERVIEW.coding;
  G.topics = (G.topics || []).concat([
    { id: "classes", group: "practical", imp: "more", title: "A class design task: a small bank, with rules kept as data",
      why: "Object-oriented tasks are 15 of 100 Python questions (our count): a simple bank with classes for accounts and transactions (PY-007, Shopify) [[c-shopify-bank]], an in-memory file store (PY-004, Atlassian software engineer II) [[c-atlassian]], fixing one bug in a class and then extending it (PY-036, American Express) [[c-amex]], a parser that evaluates rules with operators (PY-001, Stripe) [[c-stripe-swe]] and an extensible expense rules engine (PY-090, Rippling, prep site). [[p-rippling-rules]]",
      what: "List the operations and what each returns first. Keep one store per noun, check every input before changing anything, and say how a failure is reported. Keep business rules in data, so a new rule is a new row and not new code.",
      more: [
        { title: "A small bank, built so later stages fit (tested in Python 3.14)",
          code: [
            "class Bank:",
            "    def __init__(self):",
            "        self.balances, self.spent, self.history = {}, {}, []   # history: (ts, account, change)",
            "",
            "    def create(self, ts, acct):",
            "        if acct in self.balances:",
            "            return False",
            "        self.balances[acct], self.spent[acct] = 0, 0",
            "        return True",
            "",
            "    def deposit(self, ts, acct, amount):",
            "        if acct not in self.balances or amount <= 0:",
            "            return None",
            "        self.balances[acct] += amount",
            "        self.history.append((ts, acct, amount))",
            "        return self.balances[acct]",
            "",
            "    def transfer(self, ts, src, dst, amount):",
            "        if src == dst or src not in self.balances or dst not in self.balances:",
            "            return None",
            "        if amount <= 0 or self.balances[src] < amount:",
            "            return None                         # nothing changed",
            "        self.balances[src] -= amount",
            "        self.balances[dst] += amount",
            "        self.spent[src] += amount",
            "        self.history += [(ts, src, -amount), (ts, dst, amount)]",
            "        return self.balances[src]",
            "",
            "    def top_spenders(self, ts, n):",
            "        ranked = sorted(self.spent.items(), key=lambda kv: (-kv[1], kv[0]))",
            "        return [f'{a}({s})' for a, s in ranked[:n]]",
            "",
            "    def balance_at(self, ts, acct):",
            "        if acct not in self.balances:",
            "            return None",
            "        return sum(change for t, a, change in self.history if a == acct and t <= ts)"
          ].join("\n"),
          note: "On a made-up run: accounts a, b and c; a and c each spent 30, so the top spenders are a(30) and c(30) in id order; a had 100 at time 6 and 70 at time 7 (tested). A failed transfer of 500 left both balances as they were." },
        { title: "Rules kept as data, with no eval (tested)",
          code: [
            "import operator",
            "",
            "OPS = {'>': operator.gt, '>=': operator.ge, '<': operator.lt, '==': operator.eq,",
            "       'in': lambda a, b: a in b, 'contains': operator.contains}",
            "RULES = [",
            "    {'name': 'big_charge',    'all': [['amount', '>=', 1000]],                              'action': 'review'},",
            "    {'name': 'risky_country', 'all': [['country', 'in', ['XX', 'YY']], ['amount', '>', 50]], 'action': 'block'},",
            "    {'name': 'test_card',     'all': [['tags', 'contains', 'test']],                         'action': 'allow'},",
            "]",
            "PRIORITY = {'block': 3, 'review': 2, 'allow': 1}",
            "",
            "def validate(rules):                         # run when the rules are loaded",
            "    return [f\"{r['name']}: unknown operator {op!r}\" for r in rules",
            "            for field, op, value in r['all'] if op not in OPS]",
            "",
            "def evaluate(txn, rules):",
            "    hits = [r for r in rules",
            "            if all(f in txn and OPS[op](txn[f], v) for f, op, v in r['all'])]",
            "    if not hits:",
            "        return 'allow', []",
            "    action = max((r['action'] for r in hits), key=PRIORITY.get)",
            "    return action, [r['name'] for r in hits]",
            "",
            "# evaluate({'amount': 1200, 'country': 'XX', 'tags': []}, RULES)",
            "#   -> ('block', ['big_charge', 'risky_country'])"
          ].join("\n"),
          note: "A transaction with no amount matched no rule and was allowed; a rule with the typo `=>` was reported by `validate` instead of failing silently (tested). `eval` runs whatever code a string contains [[py-functions]]; a table from operator names to the functions in `operator` runs only what you allow. [[py-operator]]" },
        "**A parking lot or a file store?** The same steps: list the operations, pick one store per noun (spots by size, files by path), say how failures are reported, and keep a history if questions about the past are likely."
      ],
      breaks: [
        "**`eval` on the rule text.** It runs any code in the string. [[py-functions]]",
        "**Changing state before checking.** A failed transfer must leave both balances as they were.",
        "**A class for everything.** A dict and a few functions are fine when they read clearly. Say why you chose either.",
        "**An unknown operator that silently never matches.** Check the rules when they are loaded."
      ],
      checks: [
        "**Rules as data:** rules stored as rows (field, operator, value) that one small engine reads, instead of one `if` per rule.",
        "**Validation:** checking inputs before acting, and saying what was wrong."
      ],
      next: [
        { q: "Add the balance at a past time.",
          a: "Add up the history up to that time: a had 100 at time 6 and 70 at time 7 (tested). If that gets slow, keep a sorted list of times and balances per account and search it with `bisect`. [[py-bisect]]" },
        { q: "Add a rule: review amounts over 1,000 from two countries.",
          a: "A new row with two conditions; no code changes. When several rules match, a priority table picks the action: block, then review, then allow (tested)." },
        { q: "Why not eval?",
          a: "`eval` runs any code in the string [[py-functions]]. A table of allowed operators [[py-operator]] can only do what is in the table, and it can be checked when rules are loaded." }
      ],
      q: "Design a small bank: create accounts, deposit, transfer, and later report the top spenders.",
      a: "I start with the operations and what each one returns, and I ask how a failure should be reported: return None, return False, or raise. I keep balances in a dict from account id to amount, plus a history list of timestamped changes, because later stages often ask about the past. Create returns False for an account that exists. Deposit and transfer reject a missing account, an amount of zero or less, a transfer to the same account and a balance that is too small, and none of these may change anything. A transfer changes both balances together. For the top spenders I keep a spent total per account as transfers happen, then sort by minus spent and then by id, so ties come out the same way every time. On my test, accounts a and c both spent 30 and came back in id order. I keep each method short and use the business words as names, because these rounds grade code that a teammate could extend.",
      basis: "know",
      s: "c-shopify-bank c-atlassian c-amex c-stripe-swe p-rippling-rules py-functions py-operator py-bisect",
      terms: ["edge-case", "happy-path"] },
    { id: "stages", group: "practical", imp: "more", title: "A build whose requirements grow in stages",
      why: "Practical builds are 15 of 100 Python questions (our count). An in-memory database built up in stages is a reported online test (PY-033, Ramp AI engineer) [[c-ramp-ai]]. Elicit's own hiring post describes a 60-minute exercise in which \"we play product manager\" and ask for a series of changes to a small web app. [[elicit]] A Capital One candidate designed and built a refund feature in an existing repo (PY-014). [[c-capone-swe]]",
      what: "The task arrives in levels: a basic store, then a query, then time, then history or undo. Read every level you can see first. Finish and test each level before the next, and build level 1 so that level 3 does not need a rewrite.",
      more: [
        { title: "Levels 1 to 3 of a key-value store (tested in Python 3.14)",
          code: [
            "class Store:",
            "    def __init__(self):",
            "        self.data = {}                       # key -> record, not a bare value",
            "",
            "    def set(self, ts, key, value, ttl=None):  # level 1, then ttl at level 3",
            "        self.data[key] = {'value': value, 'expires': ts + ttl if ttl else None}",
            "",
            "    def _live(self, ts, key):",
            "        rec = self.data.get(key)",
            "        if rec is None or (rec['expires'] is not None and ts >= rec['expires']):",
            "            return None",
            "        return rec",
            "",
            "    def get(self, ts, key):",
            "        rec = self._live(ts, key)",
            "        return rec['value'] if rec else None",
            "",
            "    def delete(self, ts, key):",
            "        if self._live(ts, key) is None:",
            "            return False",
            "        del self.data[key]",
            "        return True",
            "",
            "    def scan(self, ts, prefix):               # level 2",
            "        return sorted(f\"{k}({r['value']})\" for k, r in self.data.items()",
            "                      if k.startswith(prefix) and self._live(ts, k))"
          ].join("\n"),
          note: "A key set at time 2 with a time to live of 5 was there at 6 and gone at 7, and dropped out of `scan` at 7; deleting a missing key returned False (tested). Because each value was a record from the start, level 3 changed two methods, not all of them." },
        { title: "What the levels usually ask (our reading of the reports)",
          head: ["Level", "Typical ask", "What to change"],
          rows: [
            ["1", "Set, get, delete", "A dict of key to record"],
            ["2", "Find by prefix, sorted output", "One method and a sort key"],
            ["3", "Time to live, timestamps", "An expiry in the record, a time argument"],
            ["4", "History, backup or undo", "A log, or copies of the state with their times"]
          ] }
      ],
      breaks: [
        "**Starting level 1 without reading ahead.** Level 3 then forces a rewrite.",
        "**No tests until the end.** A bug from level 1 then shows up at level 4.",
        "**Rewriting from scratch at level 3.** Change the record and one helper instead.",
        "**Drifting from the spec.** Return exactly the type and format asked for, such as `key(value)` strings in order."
      ],
      checks: [
        "**Clarifying question:** a question that pins down the input, the output or a rule before you build.",
        "**Happy path:** the normal case with good input. Test it first, then the edges."
      ],
      next: [
        { q: "Level 3: keys expire.",
          a: "Store the expiry in the record and treat an expired key as missing everywhere through one helper. A test with fixed times checks the boundary: there at 6, gone at 7 for a key set at 2 with a time to live of 5 (tested)." },
        { q: "Level 4: back up and restore at a time.",
          a: "Save a copy of the data with its time; to restore, find the latest backup at or before the time with `bisect` on the list of times. [[py-bisect]] A restore at time 3 found the backup from time 2 (tested). Ask whether time-to-live clocks should shift." },
        { q: "It is minute 40 and you are behind.",
          a: "Say so. Finish and test the level you are on, and describe how you would do the rest. Two levels that pass beat four that half work." }
      ],
      q: "Level 1 is a key-value store with set, get and delete. What do you build, knowing more levels are coming?",
      a: "I read all the levels I can see before typing. Then I build level 1 simply, but with room: a dict from each key to a small record, not to a bare value, so a later level can add an expiry or a version without changing every method. Set stores the record, get returns None for a missing key, and delete returns whether something was deleted. I write three or four quick tests right away, including deleting a missing key, and run them before I start level 2. When level 2 asks for all keys with a prefix, I add one method and a test. When level 3 adds a time to live, every method takes a timestamp, and an expired key acts as missing through one helper; because the values were records, this is a small change. If time runs short, I make sure the levels I finished are correct, rather than leaving four half done.",
      basis: "know",
      s: "c-ramp-ai elicit c-capone-swe py-bisect",
      terms: ["clarifying-question", "happy-path"],
      see: "se#t-takehome se#t-assessment" },
    { id: "debugrepo", group: "practical", imp: "more", title: "Debugging a small repo with several bugs and failing tests",
      why: "Repo debugging is 10 of 100 Python questions (our count): find the faulty code in a project with failing tests (PY-003, Stripe) [[c-stripe-swe]], about five planted bugs in a booking simulation with AI allowed (PY-009, Bloomberg) [[c-bloomberg]], a merchant who saw every payer's payments because a user id was not checked (PY-013, Capital One) [[c-capone-swe]], fixing bugs with the platform's AI agent until all tests pass (PY-023, Salesforce) [[c-salesforce]], and one bug plus one feature with Claude (PY-043, Capital One). [[c-capone-swe2]]",
      what: "Run all the tests first and read every failure. Group the failures by cause and fix the shared cause first, one change at a time, rerunning everything after each. Watch for a test that passes for the wrong reason.",
      more: [
        { title: "A practice repo with three bugs (tested in Python 3.14)",
          code: [
            "# report.py, as given",
            "from datetime import date",
            "",
            "def parse_amount(text):",
            "    return float(text.replace('$', ''))                 # bug A: '$1,200.50' fails",
            "",
            "def in_month(day, year, month):",
            "    start = date(year, month, 1)",
            "    end = date(year + month // 12, month % 12 + 1, 1)   # first day of next month",
            "    return start <= day <= end                          # bug B: should be < end",
            "",
            "def monthly_total(rows, year, month, seen=[]):          # bug C: one list shared by every call",
            "    total = 0",
            "    for r in rows:",
            "        if r['id'] in seen:",
            "            continue",
            "        seen.append(r['id'])",
            "        if in_month(r['day'], year, month):",
            "            total += parse_amount(r['amount'])",
            "    return round(total, 2)",
            "",
            "# 5 tests: 4 failed. Two failed with the same ValueError from parse_amount.",
            "# After fixing A: 2 failed (month edges, November total).",
            "#   'total twice gives the same answer' now PASSED, but only because both calls returned 0.",
            "# After fixing B and C (a local set): 0 failed."
          ].join("\n"),
          note: "The tests were run by calling each test function, since pytest is not installed on the test machine. A default argument is created once, when the function is defined, so the list kept the ids from earlier calls (tested)." },
        [
          "**The order of work.** Reproduce: run everything. Read: the error and the line, not only the test name. Group: one cause can fail several tests. Fix one thing, rerun everything, say what you changed.",
          "**Run a failing test on its own too.** Shared state, like the list above, makes results depend on which tests ran before.",
          "**The security bug.** A merchant who sees other merchants' payments is a missing filter on the owner id. Fix it where the data is read, add a test with two merchants, and call it out: it is the most serious bug in the room.",
          "**With an AI agent.** Never accept a change that edits a test to make it pass, unless the test is wrong and you can say why."
        ]
      ],
      breaks: [
        "**Fixing the first failure you see.** Read them all; the shared cause is usually the best first fix.",
        "**Several changes, one rerun.** You cannot tell which change did what.",
        "**Trusting a passing test.** It can pass for the wrong reason, as above.",
        "**Editing the test to pass.** It hides the bug."
      ],
      checks: [
        "**Trace by hand:** walking through code line by line with a small input, writing down each value.",
        "**Unit test:** a small test of one function's behavior."
      ],
      next: [
        { q: "Why did the second call return 0?",
          a: "The default list is created once and shared, so it still held every id from the first call, and every row was skipped. Use `None` as the default and make the list inside, or use a local set (tested)." },
        { q: "The agent says all tests pass now.",
          a: "Read its diff. Check that it did not delete, skip or weaken a test, then run the suite yourself." },
        { q: "Now add a feature.",
          a: "Write its test first and see it fail, then add the code, then rerun everything." }
      ],
      q: "You get a small repo with five tests, and four fail. How do you work?",
      a: "I run the whole suite before touching anything, and I read each failure's error, not just its name. In my practice repo, two tests failed with the same ValueError from parsing a dollar amount with a comma, so one fix to the shared parser was likely to clear both. I fix that first, rerun, and look again. Next, a month-boundary test failed because the code used less than or equal against the first day of the next month, which counted 1 December in November. The last bug was sneaky: a default argument that is an empty list is created once and shared between calls, so a second call skipped every row. After the first fix, the test that a second run gives the same answer passed anyway, because both calls returned zero. So a green test is not proof. I also run a failing test on its own, since shared state can make results depend on order. I explain each bug in one sentence as I fix it.",
      basis: "know",
      s: "c-stripe-swe c-bloomberg c-capone-swe c-salesforce c-capone-swe2",
      terms: ["trace-by-hand", "unit-test"],
      see: "se#t-unfamiliar" },
    { id: "review", group: "practical", imp: "less", title: "Code review and refactoring someone else's code",
      why: "Code review is 4 of 100 Python questions (our count): review and refactor a prewritten Tennis Kata solution (PY-010, ServiceNow) [[c-servicenow]], explain an existing codebase for 90 minutes (PY-026, Datadog) [[c-datadog-walk]], and add a feature to an unfamiliar repo with AI help and explain every change (PY-082, Ramp, prep site). [[p-ramp-defend]] All 6 software engineer postings in our count name tests, version control and code review. Less important as a round of its own.",
      what: "Read for correctness first, then for risk, then for clarity. Say what you would change and why, the biggest problem first. Before you refactor, pin today's behavior with tests.",
      more: [
        { title: "A short function to review (tested in Python 3.14)",
          code: [
            "def avg_order_value(orders, by_customer={}):",
            "    try:",
            "        for o in orders:",
            "            by_customer.setdefault(o['customer'], []).append(o['amount'])",
            "        return {c: sum(v) / len(v) for c, v in by_customer.items()}",
            "    except:",
            "        return {}",
            "",
            "# avg_order_value([{'customer': 'x', 'amount': 10}])  -> {'x': 10.0}",
            "# avg_order_value([{'customer': 'y', 'amount': 30}])  -> {'x': 10.0, 'y': 30.0}   leaked from the first call",
            "# avg_order_value([{'customer': 'z'}])                -> {}                        the missing amount is hidden"
          ].join("\n"),
          note: "Three comments, in order of impact: the shared default makes every call include earlier calls' customers; the bare `except` turns bad data into an empty answer that looks fine; and the name of the dict could say what it holds, such as `amounts_by_customer` (tested)." },
        [
          "**The review order.** Correctness: empty input, None, boundaries, duplicates. Risk: shared state, broad `except`, a query built from user text, a secret in the code. Clarity: names, long branches, repeated code.",
          "**Say each comment with a reason and an input that shows it,** such as \"this branch skips the last day of the month; here is a date that shows it\".",
          "**Refactoring a scoring function like tennis.** Pin the behavior with tests first, including deuce and advantage. Then replace the nested `if` blocks with a small table of names for 0 to 3 points and separate rules for deuce, advantage and a win, rerunning the tests after each step."
        ]
      ],
      breaks: [
        "**Starting with style.** Spacing and names come after bugs and risks.",
        "**Rewriting everything.** Small steps, with tests passing after each one.",
        "**Comments with no reason.** \"I don't like this\" is not a review.",
        "**Refactoring without tests.** You cannot show that the behavior stayed the same."
      ],
      checks: [
        "**Refactor:** change how code is built without changing what it does.",
        "**Edge case:** an input at the boundary or out of the ordinary, such as an empty list, one item or a tie."
      ],
      next: [
        { q: "Walk me through this codebase.",
          a: "Start at the entry point and the tests, follow one request or job from start to end, then name the main parts and how data moves between them. Say what you are not sure about." },
        { q: "What would you test first?",
          a: "The riskiest path, the boundaries, and the bug you just found, so it cannot come back." },
        { q: "You and the author disagree.",
          a: "Show an input that breaks it. If it is a matter of taste, say so and let it go." }
      ],
      q: "Here is a 40-line function a teammate wrote. Review it.",
      a: "I first ask what it is supposed to do and whether tests exist. Then I read it once for correctness: the inputs it gets wrong, such as an empty list, a None, a boundary value or a duplicate. Then for risk: a mutable default argument, a broad except that hides errors, a query built from user text, or a secret in the code. Only then for clarity: names, long branches and repeated code. I sort my comments by impact and give each one a reason and an input that shows it. If they ask me to refactor, I first write tests that pin today's behavior, including the odd cases, then change the structure in small steps and rerun the tests after each one. For a scoring function like tennis, I would replace nested ifs with a small table of names for zero to three points, plus separate rules for deuce and advantage, and keep the tests passing the whole way.",
      basis: "know",
      s: "c-servicenow c-datadog-walk p-ramp-defend",
      terms: ["edge-case", "unit-test"],
      see: "se#t-unfamiliar" },
    { id: "airound", group: "practical", imp: "more", title: "A timed round with an AI assistant allowed",
      why: "AI-assisted coding is the largest Python tag, 36 of 100 questions (our count). Canva replaced its computer science fundamentals screen with AI-assisted coding for backend and frontend roles, allows tools such as Copilot, Cursor or Claude, and looks for clarifying questions and for finding and fixing problems in AI code. [[canva]] Reports include an agentic round with Claude where the candidate ran short of time (PY-043, Capital One) [[c-capone-swe2]], a Shopify round in your own editor with AI tools (PY-064 to PY-066) [[p-shopify-hello]] and a Ramp task to defend an AI-assisted change (PY-082). [[p-ramp-defend]] AngelList describes an interview that ships to production [[angellist]]; Elicit's post on its 60-minute exercise does not say whether AI tools are allowed. [[elicit]]",
      what: "Plan before you prompt. Ask the tool for small pieces, read and run everything it writes, and let the tests be the judge. Be ready to explain every line you kept and why you threw the rest away.",
      more: [
        { title: "A 60-minute plan (our advice)",
          head: ["Phase", "Minutes", "What you do"],
          rows: [
            ["Understand", "0 to 10", "Read the task, run the tests, skim the files involved, say the plan"],
            ["Reproduce", "10 to 20", "A failing test for the bug, or the interface for the feature"],
            ["Fix and build", "20 to 50", "Small asks; read, run, then keep or reject each change"],
            ["Explain", "50 to 60", "Walk through the diff; say what you would do next"]
          ] },
        { title: "Asks that work",
          items: [
            "\"Explain what this function does and where it is called.\"",
            "\"Write a test that fails because of this bug: ... Do not change the code yet.\"",
            "\"Change only this function. Do not edit any test.\"",
            "\"List the edge cases this code does not handle.\"",
            "\"Show me the diff before you apply it.\""
          ] },
        { title: "Check before you keep a change",
          items: [
            "It runs, and the whole test suite passes, not just one test.",
            "No test was deleted, skipped or weakened.",
            "You can explain every line in your own words.",
            "No new library, file or setting that the task did not ask for.",
            "No secret, key or personal data in the code or the prompt."
          ] },
        "Canva's own words: \"This isn't about letting AI do all the work.\" [[canva]] Which employers allow which tools changes often; ask the recruiter before the round, and see Coding with an AI assistant in the solutions guide."
      ],
      breaks: [
        "**Pasting the whole task and accepting the result.** You cannot defend code you did not read.",
        "**Silence while the tool works.** Say what you asked for and what you are checking.",
        "**Letting it change the tests.** Reject it, and say why.",
        "**Waiting on a slow answer.** One candidate ran short of time while the tool reasoned. [[c-capone-swe2]] Write the small part yourself."
      ],
      checks: [
        "**Agentic loop:** a tool that plans, edits files and runs commands in repeated steps toward a goal.",
        "**Live coding:** writing code while someone watches and asks questions."
      ],
      next: [
        { q: "Why did you reject that suggestion?",
          a: "Give the concrete reason: it changed a test, it broke another case, it added a library, or you could not explain it." },
        { q: "The tool has been wrong twice.",
          a: "Stop asking it for that part. Write the small piece yourself, then ask the tool to review it." },
        { q: "The requirements change halfway.",
          a: "Say the new requirement back, update or add the test first, then ask for the change." },
        { q: "How do you know the AI's code is right?",
          a: "Tests you wrote or read, an edge case or two run by hand, and reading the diff line by line." }
      ],
      q: "You have 60 minutes and an AI assistant to fix a bug and add a feature in an unfamiliar repo. How do you use the tool?",
      a: "For the first 5 to 10 minutes I generate no code. I read the task, run the tests, and skim the entry point and the files the bug touches, and I say my plan out loud. Then I use the assistant for narrow asks: explain this module, find where the user id is checked, write a test that reproduces this bug. I read every change before I accept it, and I run the tests after each one. If it edits a test to make it pass, or adds code I cannot explain, I reject it and say why. For the feature, I give it the interface I decided on and ask for one function at a time. I watch the clock: one reported candidate ran short of time while the tool was reasoning, so if an answer is slow, I write the small part myself. At the end I walk through the diff and explain each change, because the grade is about my judgment, not the tool's output.",
      basis: "know",
      s: "canva c-capone-swe2 p-shopify-hello p-ramp-defend angellist elicit",
      terms: ["agentic-loop", "live-coding"],
      see: "se#t-aicoding devops#t-ai bi#t-live" },
    { id: "tests", group: "practical", imp: "more", title: "Tests and edge cases as the follow-up",
      why: "Python testing is 5 of 100 questions (our count): write a unit test for the feature you added (PY-030, Apple) [[c-apple-ai]], a two-part exercise whose second part hid a bug (PY-018, Coinbase) [[c-coinbase]], and tests in a nested JSON task (PY-053). [[p-meta-json]] All 6 software engineer postings in our count name tests. It is the follow-up to almost every other topic here.",
      what: "When they ask how you would test it, name the cases before the code: normal, empty, one item, ties, boundaries, bad input and very large input. Write the fixed cases as one parametrized test, and compare with a slow version on random input.",
      more: [
        { title: "Tests for the sliding window sum (tested)",
          code: [
            "import random",
            "import pytest",
            "",
            "@pytest.mark.parametrize('nums, k, want', [",
            "    ([2, -1, 3, 5, -2], 2, 8),        # normal",
            "    ([-5, -3, -4], 2, -7),            # all negative: best must not start at 0",
            "    ([1, 2, 3], 3, 6),                # k equals the length",
            "    ([4, 4], 1, 4),                   # k of 1, and a tie",
            "    ([1], 2, None),                   # k bigger than the list",
            "    ([], 1, None),                    # empty",
            "    ([1, 2], 0, None),                # k of 0",
            "])",
            "def test_max_sum_k(nums, k, want):",
            "    assert max_sum_k(nums, k) == want",
            "",
            "def test_matches_slow_version():",
            "    rng = random.Random(42)           # a seed, so a failure can be repeated",
            "    for _ in range(2000):",
            "        nums = [rng.randint(-9, 9) for _ in range(rng.randint(0, 8))]",
            "        k = rng.randint(0, 9)",
            "        assert max_sum_k(nums, k) == slow_max_sum_k(nums, k)"
          ].join("\n"),
          note: "All seven fixed cases passed, and the function agreed with the slow version, which tries every window, on 2,000 random lists (tested by running the same checks in plain Python 3.14, since pytest is not installed on the test machine). `parametrize` runs one test function once for each row of inputs. [[pytest-param]]" },
        { title: "Edge cases to name",
          items: [
            "Empty input, one item, all items equal.",
            "Ties at the cut-off.",
            "The smallest and largest allowed values, and one past each.",
            "Negative numbers, zero, missing values (None or NULL).",
            "Duplicates, and the same input twice in a row.",
            "Input much bigger than the example: say the time and memory."
          ] },
        "For code that writes files, pytest's `tmp_path` gives each test its own temporary folder as a `pathlib.Path`. [[pytest-tmp]]"
      ],
      breaks: [
        "**Only the happy path.** The bugs live at the edges.",
        "**A test that repeats the code's own logic.** It passes even when both are wrong. Use known answers, or a simple slow version.",
        "**A test that asserts nothing.** It only proves the code did not crash.",
        "**Random tests with no seed.** A failure cannot be repeated."
      ],
      checks: [
        "**Edge case:** an input at the boundary or out of the ordinary.",
        "**Parametrized test:** one test function run once for each row of a table of inputs and expected outputs. [[pytest-param]]",
        "**Fixture:** setup that pytest hands to a test, such as a temporary folder. [[pytest-tmp]]"
      ],
      next: [
        { q: "How do you test code that sleeps or reads the clock?",
          a: "Pass the clock and the sleep function in, and give fakes in the test. The retry loop, the rate limiter and the cache with a time to live in this guide were all tested that way, with no real waiting (tested)." },
        { q: "How do you test a function that writes files?",
          a: "Give it a temporary folder, such as pytest's `tmp_path`, then read the files back and compare. [[pytest-tmp]]" },
        { q: "What makes a good test name?",
          a: "The behavior it checks, such as `test_all_negative_numbers_return_largest_sum`, not `test_2`." }
      ],
      q: "You wrote a function that returns the largest sum of k numbers in a row. How would you test it?",
      a: "I list the cases first. A normal case with a known answer. All negative numbers, which catches starting the best sum at zero. k equal to the length, k of 1, and k bigger than the list or zero, where I decided to return None. An empty list. A tie, where two windows have the same sum. Then I compare with a slow version that tries every window, on many small random lists with a fixed seed; that catches the bugs I did not think of. I write the fixed cases as one parametrized pytest test, a table of inputs and expected outputs, so each case shows up as its own pass or fail. I keep tests small and fast and name them after the behavior. On my function, the all-negative case returns minus 7, and k of 2 on a list of one returns None. If they ask about bad types, I say whether I check them or let Python raise, and test that choice.",
      basis: "know",
      s: "c-apple-ai c-coinbase p-meta-json pytest-param pytest-tmp",
      terms: ["edge-case", "unit-test", "pytest-parametrize", "pytest-fixture"],
      see: "se#t-assessment" }
  ]);
})();
