// Quiz questions, primary topic Practical Python. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "py-01",
    "t": "python",
    "topics": [
      "python",
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less",
      "bi-ae": "more",
      "data-ai": "more"
    },
    "q": "A screen asks you to remove duplicate customer ids and keep the first-seen order. What does this code print, and what is its time complexity for n ids?",
    "x": "ids = [3, 1, 3, 2, 1]\nseen = set()\nout = []\nfor i in ids:\n    if i not in seen:\n        seen.add(i)\n        out.append(i)\nprint(out)",
    "o": [
      "`[1, 2, 3]`, O(n log n), because the set keeps its values sorted.",
      "`[3, 1, 2]`, O(n squared), because each `in` check scans all of `seen`.",
      "`[3, 1, 2]`, O(n) on average, because set membership is O(1) on average.",
      "`[3, 1, 3, 2, 1]`, O(n), because `seen.add` runs after the check."
    ],
    "a": [
      2
    ],
    "e": "Membership tests on a set or dict are O(1) on average, so one pass over n items is O(n). If `seen` were a list, each `in` check would be O(n) and the loop O(n squared). The output keeps first-seen order because `out` is appended in input order; the set only answers \"seen before?\". The O(1) figure assumes hashes rarely collide; in the worst case a set lookup is O(n).",
    "w": [
      "A set has no sorted order, and the output comes from `out`, which is filled in input order.",
      "`seen` is a set, so `in` is a hash lookup, not a scan. A list would give O(n squared).",
      "",
      "The `if i not in seen` check skips repeats, so 3 and 1 are added only once."
    ],
    "s": "https://docs.python.org/3/builtins/time-complexity.html",
    "from": [
      "data-ai-prep:py-01"
    ]
  },
  {
    "id": "py-02",
    "t": "python",
    "topics": [
      "python",
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less",
      "bi-ae": "less",
      "data-ai": "less"
    },
    "q": "You need the first event type that occurs exactly once in a log. What does this print?",
    "x": "from collections import Counter\nevents = [\"b\", \"a\", \"c\", \"a\", \"b\", \"d\"]\ncounts = Counter(events)\nprint(next((e for e in events if counts[e] == 1), None))",
    "o": [
      "`c`",
      "`b`",
      "`d`",
      "`None`"
    ],
    "a": [
      0
    ],
    "e": "The pattern is two passes: count everything with `Counter` in O(n), then walk the original list in input order and return the first item whose count is 1. Total time is O(n), with extra space for one count per distinct value. Walking the input list, not the counter, is what makes \"first\" mean first in the input. A `Counter` returns 0 for a missing item instead of raising `KeyError`.",
    "w": [
      "",
      "`b` appears twice, so its count is 2. It is the first item, not the first non-repeated item.",
      "`d` also occurs once, but `c` comes earlier in `events`, and `next` stops at the first match.",
      "`next` returns the default `None` only when no item matches; `c` and `d` both have a count of 1."
    ],
    "s": "https://docs.python.org/3/library/collections.html",
    "from": [
      "data-ai-prep:py-02"
    ]
  },
  {
    "id": "py-03",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "devops": "less",
      "bi-ae": "less",
      "data-ai": "less"
    },
    "q": "A helper collects tags for each record. A reviewer says the second call returns the wrong list. What do the two calls print?",
    "x": "def add_tag(tag, tags=[]):\n    tags.append(tag)\n    return tags\n\nprint(add_tag(\"a\"))\nprint(add_tag(\"b\"))",
    "o": [
      "`['a']` then `['b']`",
      "`['a']` then `['a', 'b']`",
      "A `TypeError`, because a list cannot be a default value.",
      "`['a', 'b']` then `['a', 'b']`"
    ],
    "a": [
      1
    ],
    "e": "Default values are created once, when the `def` statement runs, not on each call. Every call that omits `tags` gets the same list object, so the second call sees the \"a\" left by the first. The fix is `tags=None` and `if tags is None: tags = []` inside the function. Immutable defaults such as numbers, strings, tuples, and `None` are safe.",
    "w": [
      "This is what the author expected, but the default list is shared between calls.",
      "",
      "Python allows any object as a default; the problem is that a mutable one is shared.",
      "The first `print` runs before the second call, so it shows the list as it was then."
    ],
    "s": "https://docs.python.org/3/faq/programming.html",
    "from": [
      "data-ai-prep:py-03"
    ]
  },
  {
    "id": "py-04",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "devops"
    ],
    "imp": {
      "devops": "less",
      "data-ai": "skip"
    },
    "q": "A loop builds one callback per storage backend. What does the last line print?",
    "x": "handlers = []\nfor name in [\"s3\", \"gcs\", \"adls\"]:\n    handlers.append(lambda: name.upper())\nprint([h() for h in handlers])",
    "o": [
      "`['S3', 'GCS', 'ADLS']`",
      "A `NameError`, because `name` no longer exists after the loop.",
      "`['S3', 'S3', 'S3']`",
      "`['ADLS', 'ADLS', 'ADLS']`"
    ],
    "a": [
      3
    ],
    "e": "A function reads a variable from the enclosing scope when it is called, not when it is defined. All three lambdas run after the loop ends, when `name` is \"adls\". To capture the value at definition time, bind it as a default: `lambda name=name: name.upper()`. The same rule applies to functions defined with `def`.",
    "w": [
      "That would need the value captured at definition time, but the lambda looks `name` up at call time.",
      "A loop variable stays defined after the loop, holding its last value.",
      "The lookup happens at call time, so it sees the last value, not the first.",
      ""
    ],
    "s": "https://docs.python.org/3/faq/programming.html",
    "from": [
      "data-ai-prep:py-04"
    ]
  },
  {
    "id": "py-05",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "devops": "less",
      "bi-ae": "less",
      "data-ai": "less"
    },
    "q": "Before an enrichment step, a job keeps a backup of its rows. After the step, the backup has changed too. What does this print, and why?",
    "x": "rows = [{\"id\": 1, \"tags\": [\"new\"]}]\nbackup = rows.copy()\nrows[0][\"tags\"].append(\"vip\")\nprint(backup[0][\"tags\"])",
    "o": [
      "`['new']`, because `copy()` also copies each dict inside the list.",
      "`['new', 'vip']`, because `backup` and `rows` are the same list object.",
      "`['new', 'vip']`, because the new list holds references to the same dicts.",
      "A `TypeError`, because a list of dicts cannot be copied."
    ],
    "a": [
      2
    ],
    "e": "A shallow copy builds a new outer container and fills it with references to the same inner objects. `backup` is a different list, but `backup[0]` and `rows[0]` are the same dict, so the change to its `tags` list shows in both. `copy.deepcopy(rows)` recursively copies the inner objects and keeps the backup independent.",
    "w": [
      "`list.copy()` is shallow; only `copy.deepcopy` copies the nested objects.",
      "`rows.copy()` returns a new list object; what the two lists share are the dicts inside.",
      "",
      "Lists of dicts copy without error; the issue is shared references, not a failure."
    ],
    "s": "https://docs.python.org/3/library/copy.html",
    "from": [
      "data-ai-prep:py-05"
    ]
  },
  {
    "id": "py-06",
    "t": "python",
    "topics": [
      "python",
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less",
      "bi-ae": "more",
      "data-ai": "more"
    },
    "q": "A candidate uses `itertools.groupby` to count rows per region, the way SQL `GROUP BY` would. What does this print?",
    "x": "from itertools import groupby\nregions = [\"east\", \"west\", \"east\", \"east\"]\nprint([(k, len(list(g))) for k, g in groupby(regions)])",
    "o": [
      "`[('east', 3), ('west', 1)]`",
      "`[('east', 1), ('west', 1), ('east', 2)]`",
      "`[('east', 1), ('west', 1), ('east', 1), ('east', 1)]`",
      "A `ValueError`, because the input is not sorted."
    ],
    "a": [
      1
    ],
    "e": "`groupby` starts a new group every time the key value changes, like the Unix `uniq` filter. Unlike SQL `GROUP BY`, it does not collect equal keys from across the input. Sort by the same key first, or count with `Counter` or a dict. Each group is an iterator that shares the source, so convert it to a list before advancing to the next group.",
    "w": [
      "That is SQL `GROUP BY` behavior; `groupby` only merges consecutive equal keys.",
      "",
      "The last two \"east\" values are consecutive, so they form one group of 2.",
      "`groupby` never checks sort order; it just groups runs of equal keys."
    ],
    "s": "https://docs.python.org/3/library/itertools.html#itertools.groupby",
    "from": [
      "data-ai-prep:py-06"
    ]
  },
  {
    "id": "py-07",
    "t": "python",
    "topics": [
      "python",
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less",
      "bi-ae": "less",
      "data-ai": "less"
    },
    "q": "A report computes a total and a row count from the same parsed values. What does it print?",
    "x": "amounts = (float(x) for x in [\"10\", \"20\", \"30\"])\ntotal = sum(amounts)\nn = len(list(amounts))\nprint(total, n)",
    "o": [
      "`60.0 0`",
      "`60.0 3`",
      "A `TypeError`, because `len()` does not accept a generator.",
      "`0 0`"
    ],
    "a": [
      0
    ],
    "e": "The parentheses make a generator expression, which is an iterator. `sum` consumes it, and an exhausted iterator yields nothing on the next pass, so `list(amounts)` is empty. A list produces a fresh iterator for every loop; an iterator does not. Use a list when you need two passes, or compute both values in one loop.",
    "w": [
      "",
      "The generator was exhausted by `sum`, so the second pass sees no items.",
      "`len()` is called on `list(amounts)`, which is a list, so there is no error.",
      "`sum` runs first and sees all three values, so `total` is 60.0."
    ],
    "s": "https://docs.python.org/3/glossary.html#term-iterator",
    "from": [
      "data-ai-prep:py-07"
    ]
  },
  {
    "id": "py-08",
    "t": "python",
    "topics": [
      "python",
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less",
      "bi-ae": "more",
      "data-ai": "more"
    },
    "q": "A script reads orders with `csv.DictReader` and picks the largest order. What does it print?",
    "x": "import csv, io\ndata = \"order_id,amount\\nA1,9\\nA2,10\\nA3,7\\n\"\nrows = list(csv.DictReader(io.StringIO(data)))\ntop = max(rows, key=lambda r: r[\"amount\"])\nprint(top[\"order_id\"], type(rows[0][\"amount\"]).__name__)",
    "o": [
      "`A2 int`",
      "`A2 str`",
      "A `TypeError`, because strings cannot be compared with `max`.",
      "`A1 str`"
    ],
    "a": [
      3
    ],
    "e": "The csv reader returns every field as a string; it converts types only with `QUOTE_NONNUMERIC`, and then only to float. Strings compare character by character, and \"9\" is greater than \"1\", so \"9\" beats \"10\". Convert explicitly, for example `key=lambda r: int(r[\"amount\"])`. Open real CSV files with `newline=\"\"` and an explicit `encoding`.",
    "w": [
      "`DictReader` does no type conversion, so the value is `str`, not `int`.",
      "The comparison is between strings, and \"9\" is greater than \"10\" as text.",
      "Strings compare fine with each other; the result is just a text comparison.",
      ""
    ],
    "s": "https://docs.python.org/3/library/csv.html",
    "from": [
      "data-ai-prep:py-08"
    ]
  },
  {
    "id": "py-09",
    "t": "python",
    "topics": [
      "python",
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "solutions": "less",
      "devops": "less",
      "bi-ae": "less",
      "data-ai": "less"
    },
    "q": "A job caches a dict to JSON and reloads it on the next run. What happens on the last line?",
    "x": "import json\ncache = {101: \"paid\", 102: \"open\"}\nrestored = json.loads(json.dumps(cache))\nprint(restored[101])",
    "o": [
      "It prints `paid`.",
      "A `KeyError`, because the keys came back as the strings \"101\" and \"102\".",
      "A `TypeError`, because `json.dumps` cannot write integer keys.",
      "A `JSONDecodeError`, because `json.loads` needs a file object."
    ],
    "a": [
      1
    ],
    "e": "JSON object keys are always strings, so `json.dumps` turns the int keys into strings, and they come back as strings. In general `loads(dumps(x)) != x` when x has non-string keys; tuples also come back as lists. Convert keys back after loading, for example `{int(k): v for k, v in restored.items()}`. `json.loads` reads a string; `json.load` reads a file object.",
    "w": [
      "The restored dict has the key \"101\", not 101, so the int lookup fails.",
      "",
      "`json.dumps` converts non-string keys to strings instead of raising.",
      "`json.loads` takes a string; `json.load` is the version that takes a file."
    ],
    "s": "https://docs.python.org/3/library/json.html",
    "from": [
      "data-ai-prep:py-09"
    ]
  },
  {
    "id": "py-10",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "devops": "less",
      "bi-ae": "less",
      "data-ai": "less"
    },
    "q": "A filter keeps events after a cutoff date. The event time comes from an API in UTC. What happens?",
    "x": "from datetime import datetime, timezone\ncutoff = datetime(2026, 12, 1)\nevent = datetime.now(timezone.utc)\nprint(cutoff == event)\nprint(event > cutoff)",
    "o": [
      "Two booleans, because Python treats the naive `cutoff` as UTC.",
      "A `TypeError` on the first `print`, because naive and aware values cannot be compared.",
      "`False`, then a `TypeError` on the second `print`.",
      "Two booleans, because Python treats the naive `cutoff` as local time."
    ],
    "a": [
      2
    ],
    "e": "`cutoff` has no `tzinfo`, so it is naive; `event` is aware. Naive and aware datetimes are never equal, so `==` returns `False`, but an order comparison such as `>` raises `TypeError`. Make both aware, for example `datetime(2026, 12, 1, tzinfo=timezone.utc)`, and store UTC. `datetime.utcnow()` returns a naive value and is deprecated since Python 3.12.",
    "w": [
      "Python does not guess a zone for a naive value in comparisons; ordering raises `TypeError`.",
      "Equality between naive and aware values does not raise; it returns `False`.",
      "",
      "Only some methods, such as `astimezone()`, presume a naive value is local time; comparisons do not."
    ],
    "s": "https://docs.python.org/3/library/datetime.html",
    "from": [
      "data-ai-prep:py-10"
    ]
  },
  {
    "id": "py-11",
    "t": "python",
    "topics": [
      "python",
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "devops",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "devops": "less",
      "bi-ae": "more",
      "data-ai": "more"
    },
    "q": "A parser handles bad JSON lines. What do the two calls print, in order?",
    "x": "import json\ndef parse(raw):\n    try:\n        rec = json.loads(raw)\n    except json.JSONDecodeError:\n        print(\"bad\")\n        return None\n    else:\n        print(\"ok\")\n        return rec\n    finally:\n        print(\"done\")\n\nparse('{\"id\": 1}')\nparse('{id: 1}')",
    "o": [
      "ok, done, bad, done",
      "ok, bad, done",
      "ok, done, bad",
      "ok, bad, done, done"
    ],
    "a": [
      0
    ],
    "e": "`else` runs only when the `try` block raised nothing, and `finally` runs on every path, just before a `return`. Code in `else` stays outside the `try`, so an error it raises is not caught by a handler meant for the parse. Catch the specific exception you expect, here `json.JSONDecodeError`, and let unexpected ones propagate.",
    "w": [
      "",
      "`finally` runs once per call, so the first call also prints \"done\".",
      "`finally` still runs when the `except` block returns, so the second call prints \"done\" too.",
      "`finally` runs before each call returns, so each result is followed at once by \"done\"."
    ],
    "s": "https://docs.python.org/3/tutorial/errors.html",
    "from": [
      "data-ai-prep:py-11"
    ]
  },
  {
    "id": "py-12",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "A pure function `normalize(raw, country)` has no I/O, so it is tested with stacked parametrize decorators. How many tests does pytest run?",
    "x": "@pytest.mark.parametrize(\"raw\", [\" ca\", \"CA \", \"Ca\"])\n@pytest.mark.parametrize(\"country\", [\"US\", \"us\"])\ndef test_normalize(raw, country):\n    assert normalize(raw, country) == (\"CA\", \"US\")",
    "o": [
      "2, because only the decorator closest to the function applies.",
      "5, because pytest adds the lengths of the two lists.",
      "3, because pytest pairs the lists element by element, like `zip()`.",
      "6, one test for every combination of `raw` and `country`."
    ],
    "a": [
      3
    ],
    "e": "Stacked `parametrize` decorators produce every combination of their values, so 3 values times 2 values is 6 tests. Each case is reported separately, so one bad input does not hide the others. A pure function needs no fixtures or mocks, which is why it suits this table-driven style.",
    "w": [
      "Both decorators apply; pytest combines them.",
      "The count is a product of the list sizes, not a sum.",
      "Stacking gives all combinations; pairing would need one decorator with tuples.",
      ""
    ],
    "s": "https://docs.pytest.org/en/stable/how-to/parametrize.html",
    "from": [
      "data-ai-prep:py-12"
    ]
  },
  {
    "id": "py-13",
    "t": "python",
    "topics": [
      "python",
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "solutions",
      "bi-ae"
    ],
    "imp": {
      "solutions": "more",
      "bi-ae": "more",
      "data-ai": "more"
    },
    "q": "`orders` has 1,000 rows. After `orders.merge(customers, on=\"customer_id\", how=\"left\")` the result has 1,040 rows. `customers` should hold one row per customer. Which change makes the job fail instead of silently adding rows?",
    "o": [
      "Use `how=\"inner\"` instead of `how=\"left\"`.",
      "Add `validate=\"one_to_many\"` to the merge.",
      "Add `validate=\"many_to_one\"` to the merge.",
      "Call `drop_duplicates()` on the merged result."
    ],
    "a": [
      2
    ],
    "e": "When a key appears more than once on the right side, each matching left row is paired with every match, so rows multiply. `validate=\"many_to_one\"` (or `\"m:1\"`) checks that merge keys are unique in the right frame, so a duplicated customer is caught. `\"one_to_one\"` checks both sides, `\"one_to_many\"` checks the left side, and `\"many_to_many\"` checks nothing. The default `how` is `\"inner\"`.",
    "w": [
      "An inner join still pairs every duplicate match; it only drops orders with no customer.",
      "`one_to_many` checks that left keys are unique, but `orders` repeats customer ids by design.",
      "",
      "This hides the symptom after the fact, and rows that differ in any column are not dropped."
    ],
    "s": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html",
    "from": [
      "data-ai-prep:py-13"
    ]
  },
  {
    "id": "py-14",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "imp": {
      "data-ai": "less"
    },
    "q": "On pandas 3, a script sets refunds to 0 where they are missing. Afterward `df` still shows `NaN`, and pandas emits a `ChainedAssignmentError` warning. Which line fixes it?",
    "x": "mask = df[\"refund\"].isna()\ndf[\"refund\"][mask] = 0",
    "o": [
      "Keep the line and set `pd.options.mode.copy_on_write = False`.",
      "`df.loc[mask, \"refund\"] = 0`",
      "Keep the line; it works once `mask` is converted to a list.",
      "`df[mask][\"refund\"] = 0`"
    ],
    "a": [
      1
    ],
    "e": "In pandas 3.0, Copy-on-Write is the default and only mode (still so in pandas 3.1.2, December 2026). Chained assignment, which selects with one `[]` and assigns with a second, never updates the original DataFrame. A single `.loc` call with the row mask and the column name writes to `df` directly.",
    "w": [
      "Copy-on-Write is always enabled in pandas 3.0; the `copy_on_write` option is deprecated and has no effect.",
      "",
      "The problem is the two-step selection, not the mask type; chained assignment never works.",
      "This is still chained assignment, in the other order, so `df` is not updated."
    ],
    "s": "https://pandas.pydata.org/docs/user_guide/migration.html",
    "from": [
      "data-ai-prep:py-14"
    ]
  },
  {
    "id": "ae-py-01",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "This should return the average kWh. For the six sessions it returns 3.33 instead of 18.33. Why?",
    "x": "def average_kwh(rows):\n    total = 0\n    for r in rows:\n        total += r[\"kwh\"]\n        return total / len(rows)\n\n# kwh: 20, 30, 10, 25, 10, 15",
    "o": [
      "It divides by the wrong number of rows",
      "`total` should start at 1",
      "The `return` is inside the loop, so it stops after the first row",
      "`kwh` is text in the input rows, so adding it up gives a wrong number"
    ],
    "a": [
      2
    ],
    "e": "20 / 6 = 3.33: only the first row was added. Move `return` out by one level. Then ask what an empty list should give, because the fixed version would divide by zero. In an interview, say which input you tried, what came back, and what you expected.",
    "w": [
      "6 is the right number of rows.",
      "Then every average would be a little too high.",
      "",
      "Adding text to a number would raise an error, not give 3.33."
    ],
    "s": "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    "from": [
      "bi-ae:ae-py-01"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "ae-py-02",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "bi-ae"
    ],
    "q": "Which Python structure does the same job as `GROUP BY station` with `SUM(kwh)`?",
    "o": [
      "A list of all kWh values",
      "A set of station IDs",
      "A sorted list of the rows, so that each station's rows stand together",
      "A dictionary that maps each station to its running total"
    ],
    "a": [
      3
    ],
    "e": "`totals[s] = totals.get(s, 0) + kwh` for each row. Finding a key takes about the same time however many keys there are, so this stays fast. This one pattern covers many of the small Python tasks in these interviews.",
    "w": [
      "It loses which station each value belongs to.",
      "It tells you which stations exist, not how much each one sold.",
      "The rows stand together, but nothing is added up yet.",
      ""
    ],
    "s": "https://docs.python.org/3/faq/design.html",
    "from": [
      "bi-ae:ae-py-02"
    ],
    "imp": {
      "bi-ae": "more"
    }
  },
  {
    "id": "py-15",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "q": "Before a load, you run `merged = orders.merge(customers, on=\"customer_id\", how=\"outer\", indicator=True, validate=\"many_to_one\")`. It runs without an error, and `merged[\"_merge\"].value_counts()` counts `both` 950, `left_only` 40 and `right_only` 15. What does that tell you?",
    "o": [
      "40 orders have a customer id that `customers` doesn't have, 15 customers have no order, and no customer id repeats in `customers`.",
      "40 customers have no order, and 15 orders have a customer id that `customers` doesn't have.",
      "Some customer ids may still repeat in `customers`, because `validate` only prints a warning.",
      "The merge lost 15 orders: the `right_only` rows are orders whose customer was deleted."
    ],
    "a": [
      0
    ],
    "e": "`indicator=True` adds a column `_merge` that says where each row was found: `left_only` (only in the left table, `orders`), `right_only` (only in `customers`) or `both`. An outer merge, `how=\"outer\"`, keeps all three kinds, so one merge counts what a load would leave without a match on either side. `validate=\"many_to_one\"` checks that the keys of the right table are unique and raises `MergeError` when they are not, so a merge that ran proves that no customer id repeats. Together they check a load before you run it.",
    "w": [
      "",
      "`left_only` means that the row was found only in the left table, the one before `.merge`, here `orders`. So the 40 are orders, and the 15 `right_only` rows are customers.",
      "A failed `validate` check raises `MergeError` and stops the merge. A merge that ran means that each customer id appears once in `customers`.",
      "`right_only` rows come only from `customers`: they are customers without an order. An outer merge loses no order; every order is in `both` or `left_only`."
    ],
    "s": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.merge.html",
    "from": [
      "data-ai-verify:py-15"
    ]
  },
  {
    "id": "py-16",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "q": "In a table of orders, `df[\"revenue\"].sum()` is 52,300, but `df.groupby(\"channel\")[\"revenue\"].sum().sum()` is 49,800. pandas showed no error and no warning. What explains the gap of 2,500, and how do you keep those rows in the result?",
    "o": [
      "Rows with no channel belong to no group. `groupby(\"channel\", dropna=False)` keeps them as a group of their own.",
      "`sum` skips missing revenue values. `sum(skipna=False)` counts them.",
      "`groupby` leaves out channels that have no rows. `observed=False` keeps them.",
      "Sorting the groups drops the last one. `sort=False` keeps it."
    ],
    "a": [
      0
    ],
    "e": "By default `groupby` uses `dropna=True`: a row whose key is missing (NaN, the value pandas uses for missing) belongs to no group, and pandas says nothing about it. With `dropna=False`, those rows form a group of their own, which pandas puts last, and the groups add up to the column again. Compare a grouped total with the total of the column whenever the key comes from data that people type or that a join filled in.",
    "w": [
      "",
      "Missing revenue values are skipped by both sums, the column total and the group totals, so they can't explain a gap between the two. And `skipna=False` would make a total missing, not larger.",
      "`observed` matters only when the key is categorical, a pandas type with a fixed list of values. And a channel with no rows has no revenue to lose.",
      "`sort` changes only the order of the groups. Sorting never drops a group."
    ],
    "s": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.groupby.html",
    "from": [
      "data-ai-verify:py-16"
    ]
  },
  {
    "id": "py-17",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "less"
    },
    "q": "`sales` holds one row per day, with the day as its index, and one column per store. North has no number for one day. The files of south never arrived, so its whole column is empty. `sales.sum()` gives north 2305.5 and south 0.0, and the report shows south as a store that sold nothing. Which call keeps north's total and shows south's as missing?",
    "x": "day,north,south\n2026-12-14,1200.50,\n2026-12-15,,\n2026-12-16,1105.00,\n\nsales = pd.read_csv(\"sales.csv\", index_col=\"day\")",
    "o": [
      "`sales.sum(min_count=1)`",
      "`sales.sum(skipna=False)`",
      "`sales.fillna(0).sum()`",
      "`sales.sum(numeric_only=True)`"
    ],
    "a": [
      0
    ],
    "e": "By default the sum of a column without any real values is 0, the same as the sum of no values at all. `min_count` is the number of real values that a result needs; with `min_count=1`, a column with none gives NaN (missing), so the report can say that there is no data. North has two real values, so its total stays 2305.5. The pandas docs show the same case for a Series: `pd.Series([np.nan]).sum()` is 0.0, and with `min_count=1` it is nan.",
    "w": [
      "",
      "With `skipna=False`, any missing value makes the result missing, so north becomes NaN too, because of the day it has no number for.",
      "Filling with 0 first gives the same result as the default: south is still 0.0, and the missing files stay hidden.",
      "`numeric_only=True` leaves out columns that don't hold numbers. Both columns hold numbers, even the empty one, so nothing changes."
    ],
    "s": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.sum.html",
    "from": [
      "data-ai-verify:py-17"
    ]
  },
  {
    "id": "py-18",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "q": "You want one row per week, one column per store, and the units sold in each cell. `pivot` stops with the error shown. A teammate's `sales.pivot_table(index=\"week\", columns=\"store\", values=\"units\")` runs. What does it show for Downtown in week W1, and how do you get the units sold?",
    "x": "week,store,units\nW1,Downtown,40\nW1,Downtown,25\nW1,Airport,30\nW2,Downtown,20\nW2,Airport,15\n\n>>> sales.pivot(index=\"week\", columns=\"store\", values=\"units\")\nValueError: Index contains duplicate entries, cannot reshape",
    "o": [
      "32.5, the mean of 40 and 25. Add `aggfunc=\"sum\"` to get 65.",
      "65, because `pivot_table` adds up the rows that share a cell.",
      "40, the first of the two rows. Sort the rows so that the right one comes first.",
      "25, the last of the two rows. Run `drop_duplicates()`, then `pivot`."
    ],
    "a": [
      0
    ],
    "e": "`pivot` only reshapes: it puts each value in its cell, and when two rows share a week and a store it raises the error instead of choosing one. Its docs point you to `pivot_table` when you need to aggregate, that is, to combine several rows into one value. `pivot_table` takes the mean of each cell unless `aggfunc` names another function. Units and money almost always need `aggfunc=\"sum\"`, so name the function every time, and check that the table adds up to the column.",
    "w": [
      "",
      "The default `aggfunc` of `pivot_table` is the mean, not the sum, so the cell shows 32.5.",
      "`pivot_table` combines the rows of a cell with its `aggfunc`; it doesn't pick one. Picking one row would lose units either way.",
      "`pivot_table` doesn't pick the last row. And `drop_duplicates()` keeps both rows, because they differ in `units`, so `pivot` would still stop."
    ],
    "s": "https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html",
    "from": [
      "data-ai-verify:py-18"
    ]
  },
  {
    "id": "py-19",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    },
    "q": "In `countries.csv`, `NA` is the country code of Namibia, and an empty cell means that the country is unknown. After `pd.read_csv(\"countries.csv\")`, the Namibia row has a missing country, just like the unknown one. Which call keeps `NA` as text and still reads the empty cell as missing?",
    "x": "country,orders\nUS,120\nNA,35\nDE,48\n,7",
    "o": [
      "`pd.read_csv(\"countries.csv\", keep_default_na=False, na_values=[\"\"])`",
      "`pd.read_csv(\"countries.csv\", dtype={\"country\": str})`",
      "`pd.read_csv(\"countries.csv\", na_values=[\"NA\"])`",
      "`pd.read_csv(\"countries.csv\", na_filter=False)`"
    ],
    "a": [
      0
    ],
    "e": "By default `read_csv` reads a list of 19 strings as missing, among them the empty string, `NA`, `N/A`, `NULL`, `NaN` and `None`. `keep_default_na=False` drops that list, and `na_values=[\"\"]` puts back only the empty string. Look at the default list whenever a column holds codes or short words: `NA` for Namibia and `None` as a survey answer are both read as missing.",
    "w": [
      "",
      "The docs say that a dtype doesn't change how missing values are read. `NA` is still on the default list of missing values, so it is still read as missing.",
      "`na_values` adds strings to the default list, and the list already holds `NA`. Without `keep_default_na=False`, nothing changes.",
      "`na_filter=False` switches missing values off completely. `NA` stays text, but the empty cell becomes an empty string instead of a missing value."
    ],
    "s": "https://pandas.pydata.org/docs/reference/api/pandas.read_csv.html",
    "from": [
      "data-ai-verify:py-19"
    ]
  },
  {
    "id": "py-20",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "less"
    },
    "q": "A cleaning step from an older notebook runs on pandas 3. Afterwards the `refund` column of `df` still has 3 missing values. Which line fills them?",
    "x": "df[\"refund\"].fillna(0, inplace=True)\nprint(df[\"refund\"].isna().sum())   # prints 3",
    "o": [
      "`df[\"refund\"] = df[\"refund\"].fillna(0)`",
      "None: the line already worked, and `isna()` reads an older copy of the column.",
      "`df[\"refund\"].replace(np.nan, 0, inplace=True)`",
      "`df = df.copy()`, and then the same line again"
    ],
    "a": [
      0
    ],
    "e": "Since pandas 3.0, Copy-on-Write is the only mode: anything you select from `df`, such as `df[\"refund\"]`, behaves as a copy of its own. An inplace method called on it changes that copy, which nothing keeps, so `df` stays as it was. The pandas migration guide shows the same case with `replace`. Assign the result back to the column, or call the method on `df` itself, for example `df.fillna({\"refund\": 0}, inplace=True)`. This is a different trap from chained assignment, `df[\"refund\"][mask] = 0`, which sets values through two selections.",
    "w": [
      "",
      "`isna()` reads `df` as it is now. The inplace call changed only the object that `df[\"refund\"]` returned, not `df`.",
      "It is the same pattern with another method: in pandas 3, an inplace call on a selected column doesn't reach `df`.",
      "A copy of `df` behaves the same way: selecting its column and filling that in place leaves the copy unchanged too."
    ],
    "s": "https://pandas.pydata.org/docs/user_guide/migration.html",
    "from": [
      "data-ai-verify:py-20"
    ]
  },
  {
    "id": "ana-py-01",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "A timed test gives you orders with a month and a channel. The report must show total sales for every month and channel, with 0 where a channel sold nothing that month. Which line gives that table?",
    "x": "df = pd.DataFrame({\n    \"month\":   [\"2026-01\", \"2026-01\", \"2026-01\", \"2026-02\", \"2026-03\", \"2026-03\"],\n    \"channel\": [\"web\", \"web\", \"store\", \"web\", \"web\", \"store\"],\n    \"amount\":  [60, 40, 40, 70, 30, 20],\n})",
    "o": [
      "`df.groupby([\"month\", \"channel\"])[\"amount\"].sum()`",
      "`pd.pivot_table(df, index=\"month\", columns=\"channel\", values=\"amount\", aggfunc=\"sum\", fill_value=0)`",
      "`df.fillna(0).groupby([\"month\", \"channel\"])[\"amount\"].sum()`",
      "`pd.pivot_table(df, index=\"month\", columns=\"channel\", values=\"amount\", aggfunc=\"mean\", fill_value=0)`"
    ],
    "a": [
      1
    ],
    "e": "pivot_table adds up each month and channel, and fill_value=0 replaces the empty cells after the sums, so February store shows 0 and January web shows 100 (tested). A month with no orders at all would still be missing: to show it, reindex the rows with the full list of months.",
    "w": [
      "This gives one row for each month and channel that has orders, 5 rows here. February store has no row at all, so there is no 0 to show.",
      "",
      "There is nothing to fill. The February store sales are a missing row, not a missing value, and fillna cannot create a row.",
      "mean gives the average order, so January web shows 50 instead of the total of 100."
    ],
    "s": "https://pandas.pydata.org/docs/reference/api/pandas.pivot_table.html",
    "from": [
      "data-ai-qbank-2026-12-23:PY-056"
    ]
  },
  {
    "id": "ana-py-02",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "`ok` is True when a call succeeded. Which line gives the success rate of each group?",
    "x": "t = pd.DataFrame({\n    \"group\": [\"A\", \"A\", \"A\", \"B\", \"B\"],\n    \"ok\":    [True, False, True, True, True],\n})",
    "o": [
      "`t.groupby(\"group\")[\"ok\"].sum() / len(t)`",
      "`t.groupby(\"group\")[\"ok\"].count()`",
      "`t.groupby(\"group\")[\"ok\"].mean()`",
      "`t[\"ok\"].value_counts(normalize=True)`"
    ],
    "a": [
      2
    ],
    "e": "True counts as 1 and False as 0, so the mean of a True and False column is the share that is True. Group A gets 2 of 3, about 0.67, and group B gets 2 of 2, which is 1.0 (tested).",
    "w": [
      "This divides each group's successes by all 5 rows, so A gets 0.4 instead of 0.67.",
      "count gives the number of rows that are not missing in each group, 3 and 2, not the share that succeeded.",
      "",
      "This is the share of True and False over all rows, 0.8 and 0.2, with no split by group."
    ],
    "s": "https://pandas.pydata.org/docs/user_guide/groupby.html",
    "from": [
      "data-ai-qbank-2026-12-23:PY-057"
    ]
  },
  {
    "id": "ana-py-03",
    "t": "python",
    "topics": [
      "python"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "q": "web and store each appear twice in this column. The question asks for the most common channel, and says to keep ties. Which line returns both?",
    "x": "s = pd.Series([\"web\", \"store\", \"web\", \"app\", \"store\"])",
    "o": [
      "`s.value_counts().idxmax()`",
      "`s.mode()`",
      "`s.max()`",
      "`s.value_counts().head(1)`"
    ],
    "a": [
      1
    ],
    "e": "Series.mode returns every value that appears most often, and always as a Series, even when there is only one. Here it returns store and web (tested). Say out loud how you treat a tie before you write the line.",
    "w": [
      "idxmax returns only the first label that has the highest count, so one of the two tied channels is lost.",
      "",
      "max compares the text itself and returns the last value in alphabetical order, web. It does not count anything.",
      "head(1) keeps one row, so a tie is cut to one channel."
    ],
    "s": "https://pandas.pydata.org/docs/reference/api/pandas.Series.mode.html",
    "from": [
      "data-ai-qbank-2026-12-23:PY-057-ties"
    ]
  }
]);
