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
      "ok, bad"
    ],
    "a": [
      0
    ],
    "e": "`else` runs only when the `try` block raised nothing, and `finally` runs on every path, just before a `return`. Code in `else` stays outside the `try`, so an error it raises is not caught by a handler meant for the parse. Catch the specific exception you expect, here `json.JSONDecodeError`, and let unexpected ones propagate.",
    "w": [
      "",
      "`finally` runs once per call, so the first call also prints \"done\".",
      "`finally` still runs when the `except` block returns, so the second call prints \"done\" too.",
      "`finally` runs even though both branches `return`."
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
    "e": "In pandas 3.0, Copy-on-Write is the default and only mode. Chained assignment, which selects with one `[]` and assigns with a second, never updates the original DataFrame. A single `.loc` call with the row mask and the column name writes to `df` directly.",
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
  }
]);
