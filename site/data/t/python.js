// Term cards, primary topic Practical Python. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "py-hash-lookup",
    "term": "Average O(1) membership",
    "full": "",
    "topic": "python",
    "match": [
      "average O(1)",
      "O(1) membership",
      "set membership",
      "dict lookup"
    ],
    "short": "A `set` or `dict` answers `x in s` in O(1) time on average, while a `list` needs O(n).",
    "more": "Sets and dicts are hash tables, so a lookup jumps to the slot for the hash instead of scanning. The O(1) figure is an average that assumes few hash collisions; in the worst case a lookup is O(n). `list.append` is O(1) amortized, but `list.pop(0)` and `list.insert(0, x)` are O(n) because the rest of the list moves.",
    "ex": "Checking 100,000 ids against `seen = set()` is one pass, O(n). The same loop with `seen = []` is O(n squared).",
    "vs": "List membership is O(n). A list is the right choice for ordered, indexed access, not for repeated membership tests.",
    "test": "State the complexity of your loop and say why: hash lookup is O(1) on average, so the whole pass is O(n).",
    "see": [
      "py-counter",
      "py-defaultdict",
      "py-deque"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:py-hash-lookup"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "py-counter",
    "term": "Counter",
    "full": "",
    "topic": "python",
    "match": [
      "collections.Counter",
      "Counter object"
    ],
    "short": "A `dict` subclass from `collections` that maps each hashable item to its count.",
    "more": "`Counter(iterable)` counts in one pass. A missing item returns 0 instead of raising `KeyError`, and the lookup does not insert it. `most_common(n)` returns the n largest counts; equal counts keep the order first encountered, and dicts keep insertion order since Python 3.7.",
    "ex": "`Counter(\"abracadabra\").most_common(3)` returns `[('a', 5), ('b', 2), ('r', 2)]`.",
    "vs": "`defaultdict(int)` also counts, but reading a missing key inserts it. `Counter` returns 0 without inserting.",
    "test": "For the first non-repeated item, count with `Counter`, then walk the original list, not the counter. Both passes are O(n).",
    "see": [
      "py-defaultdict",
      "py-hash-lookup"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:py-counter"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "py-defaultdict",
    "term": "defaultdict",
    "full": "",
    "topic": "python",
    "match": [
      "defaultdict",
      "default_factory"
    ],
    "short": "A `dict` from `collections` that calls `default_factory` to create a value for a missing key.",
    "more": "On `d[key]` for a missing key it calls the factory, inserts the result, and returns it. Only `__getitem__` does this: `d.get(key)` still returns `None` and inserts nothing. With `default_factory=None` a missing key raises `KeyError` as usual.",
    "ex": "`groups = defaultdict(list)` then `groups[row[\"region\"]].append(row)` groups rows in one pass.",
    "vs": "`Counter` returns 0 for a missing key without inserting it, and has counting methods such as `most_common`.",
    "test": "Know that reading a missing key inserts it, which can grow the dict by accident during lookups.",
    "see": [
      "py-counter",
      "py-hash-lookup"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:py-defaultdict"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "py-deque",
    "term": "deque",
    "full": "double-ended queue",
    "topic": "python",
    "match": [
      "deque",
      "collections.deque"
    ],
    "short": "A sequence from `collections` with O(1) appends and pops at both ends.",
    "more": "A list moves every item on `pop(0)` or `insert(0, v)`, which is O(n); a deque does not. Indexing is O(1) at the ends but O(n) in the middle. With `maxlen`, a full deque drops items from the opposite end when new ones are added.",
    "ex": "`deque(open(path), 10)` keeps only the last 10 lines of a file.",
    "vs": "A `list` is better for random access by index; a deque is better for queues and sliding windows.",
    "test": "Use a deque for a FIFO queue or a breadth-first search, not `list.pop(0)`.",
    "see": [
      "py-hash-lookup",
      "py-counter"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-deque"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "py-sort-stability",
    "term": "Stable sort and key function",
    "full": "",
    "topic": "python",
    "match": [
      "stable sort",
      "sort stability",
      "key function"
    ],
    "short": "`sorted()` and `list.sort()` keep the original order of items whose keys are equal.",
    "more": "The `key=` function is called once per item, and items are compared by its result. Because the sort is stable, you can sort on a secondary key first and then on the primary key. `list.sort()` sorts in place and returns `None`; `sorted()` returns a new list from any iterable.",
    "ex": "`rows.sort(key=lambda r: r[\"age\"])` then `rows.sort(key=lambda r: r[\"grade\"], reverse=True)` gives grade descending, then age ascending.",
    "vs": "`list.sort()` returns `None`, so `x = rows.sort()` sets `x` to `None`; use `sorted()` when you need the result.",
    "test": "Explain how stability lets two passes build a multi-key sort.",
    "see": [
      "py-groupby",
      "py-generator"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-sort-stability"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "py-generator",
    "term": "Generator",
    "full": "",
    "topic": "python",
    "match": [
      "generator expression",
      "generator function",
      "generator iterator"
    ],
    "short": "An iterator made by a generator function or a generator expression that produces items lazily.",
    "more": "A generator computes one item at a time and keeps its state between items, so it can stream a large file without loading it. Once exhausted it yields nothing more. A list produces a fresh iterator on each loop; a generator does not.",
    "ex": "`amounts = (float(x) for x in values)` then `sum(amounts)` works, but a second `list(amounts)` is empty.",
    "vs": "A list comprehension `[...]` builds the whole list in memory and can be looped over many times.",
    "test": "Spot the second pass over a consumed generator, which silently sees zero items.",
    "see": [
      "py-groupby",
      "py-sort-stability"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-generator"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "py-groupby",
    "term": "itertools.groupby",
    "full": "",
    "topic": "python",
    "match": [
      "itertools.groupby",
      "groupby()"
    ],
    "short": "An iterator that yields a key and a group for each run of consecutive items with the same key.",
    "more": "It starts a new group whenever the key changes, like Unix `uniq`, so the input usually must be sorted by the same key first. Each group is an iterator that shares the source, so store it as a list before moving to the next group.",
    "ex": "`groupby([\"east\", \"west\", \"east\", \"east\"])` yields groups of sizes 1, 1, 2.",
    "vs": "SQL `GROUP BY` and pandas `groupby` collect equal keys from anywhere in the input; `itertools.groupby` does not.",
    "test": "Sort by the same key first, or use `Counter` or a dict when the input is not sorted.",
    "see": [
      "py-sort-stability",
      "py-generator",
      "pandas-groupby-agg"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:py-groupby"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "py-mutable-default",
    "term": "Mutable default argument",
    "full": "",
    "topic": "python",
    "match": [
      "mutable default",
      "mutable default argument"
    ],
    "short": "A list, dict, or other mutable object used as a parameter default, shared by every call.",
    "more": "Default values are created once, when `def` runs. If a call changes the default object, later calls see the change. Immutable defaults such as numbers, strings, tuples, and `None` are safe.",
    "ex": "`def f(x, acc=None):` then `if acc is None: acc = []` creates a new list per call.",
    "vs": "",
    "test": "Predict the output of two calls that append to a default list, then give the `None` fix.",
    "see": [
      "py-late-binding",
      "py-shallow-copy"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:py-mutable-default"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "py-late-binding",
    "term": "Late binding in closures",
    "full": "",
    "topic": "python",
    "local": true,
    "match": [
      "late binding",
      "closure"
    ],
    "short": "A nested function or lambda reads outer variables when it is called, not when it is defined.",
    "more": "Functions created in a loop all see the loop variable's final value if they run after the loop. Binding the value as a default argument, `lambda n=x: ...`, captures it at definition time. This applies to `def` functions as well as lambdas.",
    "ex": "Three `lambda: name.upper()` built over `[\"s3\", \"gcs\", \"adls\"]` all return `\"ADLS\"`.",
    "vs": "A default argument value is fixed at definition time, which is why it is the standard fix.",
    "test": "Explain call-time lookup and show the default-argument fix.",
    "see": [
      "py-mutable-default",
      "py-generator"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-late-binding"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "py-shallow-copy",
    "term": "Shallow copy and deep copy",
    "full": "",
    "topic": "python",
    "match": [
      "shallow copy",
      "deep copy",
      "deepcopy"
    ],
    "short": "A shallow copy makes a new container that references the same inner objects; a deep copy copies them recursively.",
    "more": "`list.copy()`, `dict.copy()`, slicing `l[:]`, and `copy.copy()` are shallow. `copy.deepcopy()` copies nested objects. The difference matters only for objects that contain other objects, such as a list of dicts.",
    "ex": "`backup = rows.copy()` then `rows[0][\"tags\"].append(\"vip\")` also changes `backup[0][\"tags\"]`.",
    "vs": "`[[]] * 3` is not a copy at all: it holds three references to one inner list. Check sharing with `is`, which tests identity, not `==`, which tests equal values.",
    "test": "Say which objects are shared after a copy and when you need `deepcopy`.",
    "see": [
      "py-mutable-default",
      "py-late-binding"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-shallow-copy"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "py-csv-dictreader",
    "term": "csv.DictReader",
    "full": "",
    "topic": "python",
    "match": [
      "csv.DictReader",
      "DictReader"
    ],
    "short": "A csv reader that returns each row as a dict keyed by the header row.",
    "more": "Every value is a string; there is no type conversion unless `QUOTE_NONNUMERIC` is set, which turns unquoted fields into floats. Extra fields go under `restkey` and missing fields get `restval`, both `None` by default. Open the file with `newline=\"\"` so quoted newlines parse correctly, and pass `encoding` when the file is not UTF-8. `pathlib.Path` joins paths with `/`, and `Path.glob` returns files in no particular order, so sort them.",
    "ex": "`with open(p, newline=\"\", encoding=\"utf-8\") as f: rows = list(csv.DictReader(f))`",
    "vs": "`csv.reader` returns each row as a list of strings, without header keys.",
    "test": "Convert numeric fields yourself; `max` on string amounts picks \"9\" over \"10\".",
    "see": [
      "py-json-load",
      "py-aware-datetime"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:py-csv-dictreader"
    ],
    "imp": {
      "bi-ae": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "py-json-load",
    "term": "json.load and json.loads",
    "full": "",
    "topic": "python",
    "match": [
      "json.loads",
      "json.load",
      "json.dumps"
    ],
    "short": "`json.load` reads JSON from a file object; `json.loads` reads it from a string or bytes.",
    "more": "The `s` means string, and the same split applies to `dump` and `dumps`. JSON object keys are always strings, so int keys come back as strings, and tuples come back as lists. Invalid input raises `json.JSONDecodeError`, a subclass of `ValueError`.",
    "ex": "`json.loads(json.dumps({1: \"a\"}))` returns `{\"1\": \"a\"}`.",
    "vs": "Calling `json.dump` repeatedly on the same file does not produce a valid JSON file.",
    "test": "Know that `loads(dumps(x)) != x` when x has non-string keys.",
    "see": [
      "py-csv-dictreader",
      "py-try-else-finally"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:py-json-load"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "py-aware-datetime",
    "term": "Naive and aware datetime",
    "full": "",
    "topic": "python",
    "match": [
      "aware datetime",
      "naive datetime",
      "zoneinfo"
    ],
    "short": "An aware `datetime` carries a UTC offset and names one moment; a naive one has no offset.",
    "more": "Naive and aware values are never equal, and ordering them raises `TypeError`. Use `datetime.now(timezone.utc)`; `datetime.utcnow()` returns a naive value and is deprecated since Python 3.12. `zoneinfo.ZoneInfo(\"America/Los_Angeles\")` uses the IANA time zone database and handles daylight saving time.",
    "ex": "`datetime(2026, 12, 1, tzinfo=timezone.utc)` is aware; `datetime(2026, 12, 1)` is naive.",
    "vs": "`astimezone()` presumes a naive value is local time, which hides the bug instead of raising.",
    "test": "Store and compare in UTC with aware values, and convert to a local zone only for display.",
    "see": [
      "py-try-else-finally",
      "py-json-load"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-aware-datetime"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "py-try-else-finally",
    "term": "try, except, else, finally",
    "full": "",
    "topic": "python",
    "match": [
      "try/except",
      "except clause",
      "finally clause"
    ],
    "short": "`else` runs when the `try` block raised nothing; `finally` runs on every path, including `return`.",
    "more": "Code in `else` sits outside the `try`, so its errors are not caught by a handler meant for something else. Catch specific exceptions and let unexpected ones propagate. Use `raise NewError(...) from exc` to show that one error caused another.",
    "ex": "`try: rec = json.loads(raw)` / `except json.JSONDecodeError: ...` / `else: save(rec)` / `finally: close()`",
    "vs": "`except Exception` catches almost everything and can hide bugs; catch the specific exception and let unexpected ones propagate.",
    "test": "Predict the print order of `else` and `finally`, and name the specific exception you would catch.",
    "see": [
      "py-logging",
      "py-json-load"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-try-else-finally"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "py-logging",
    "term": "logging",
    "full": "",
    "topic": "python",
    "match": [
      "logging module",
      "logger.exception",
      "getLogger"
    ],
    "short": "The standard library module for recording events by severity, instead of `print`.",
    "more": "The default level is `WARNING`, so `info` messages do not show until you lower the level, for example with `logging.basicConfig(level=logging.INFO)`. Create one logger per module with `logging.getLogger(__name__)`. `logger.exception()` logs an error with the stack trace and belongs inside an `except` block.",
    "ex": "`logger.info(\"loaded %d rows\", n)` for normal events; `logger.exception(\"load failed\")` in a handler.",
    "vs": "`print` is for a script's ordinary console output; logging is for status monitoring and fault investigation.",
    "test": "Explain why `logging.info` printed nothing: the default level is `WARNING`.",
    "see": [
      "py-try-else-finally",
      "pytest-parametrize"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-logging"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pytest-parametrize",
    "term": "pytest parametrize",
    "full": "",
    "topic": "python",
    "match": [
      "pytest.mark.parametrize",
      "parametrize"
    ],
    "short": "A pytest marker that runs one test function once per set of argument values.",
    "more": "Each value set is a separate test with its own pass or fail. Stacked `parametrize` decorators produce every combination of their values. Tests use plain `assert`, and pytest shows the compared values when one fails.",
    "ex": "`@pytest.mark.parametrize(\"raw,expected\", [(\" ca\", \"CA\"), (\"Ca\", \"CA\")])`",
    "vs": "A loop inside one test stops at the first failure and reports one result; parametrize reports each case.",
    "test": "Count the tests from stacked decorators: 3 values times 2 values is 6 tests.",
    "see": [
      "pytest-fixture",
      "py-logging"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:pytest-parametrize"
    ],
    "imp": {
      "data-ai": "more"
    }
  },
  {
    "id": "pytest-fixture",
    "term": "pytest fixture",
    "full": "",
    "topic": "python",
    "match": [
      "pytest fixture",
      "@pytest.fixture"
    ],
    "short": "A function marked `@pytest.fixture` that provides setup data or resources to tests that name it as an argument.",
    "more": "pytest matches a test parameter to the fixture function of the same name. The default scope is `function`; others are `class`, `module`, `package`, and `session`. A fixture that uses `yield` runs the code after `yield` as teardown.",
    "ex": "`@pytest.fixture` / `def conn(): c = connect(); yield c; c.close()` then `def test_load(conn): ...`",
    "vs": "A pure function needs no fixture: pass inputs, assert on the output.",
    "test": "Say what the default scope is and where teardown code goes.",
    "see": [
      "pytest-parametrize",
      "py-try-else-finally"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:pytest-fixture"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pandas-merge-validate",
    "term": "pandas merge validate",
    "full": "",
    "topic": "python",
    "match": [
      "many_to_one",
      "one_to_one",
      "many-to-many merge",
      "merge validate"
    ],
    "short": "An argument to `merge` that checks key uniqueness so duplicate keys cannot multiply rows silently.",
    "more": "When a key repeats on both sides, the merge returns every pairing of the matching rows. `\"one_to_one\"` checks both sides, `\"one_to_many\"` the left, `\"many_to_one\"` the right, and `\"many_to_many\"` checks nothing. A failed check raises `MergeError`. The default `how` is `\"inner\"`.",
    "ex": "`orders.merge(customers, on=\"customer_id\", how=\"left\", validate=\"m:1\")`",
    "vs": "`drop_duplicates` after the merge hides the symptom; `validate` stops the job at the cause.",
    "test": "Compare row counts before and after a left merge, and name the `validate` value you would use.",
    "see": [
      "pandas-groupby-agg",
      "pandas-nullable-int"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:pandas-merge-validate"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "pandas-groupby-agg",
    "term": "pandas groupby and agg",
    "full": "",
    "topic": "python",
    "match": [
      "named aggregation",
      "groupby and agg"
    ],
    "short": "`df.groupby(keys).agg(...)` splits rows by key and returns one row of results per group.",
    "more": "Named aggregation uses output names as keywords and `(column, function)` tuples as values. Group keys are sorted by default, and `NA` keys are dropped unless `dropna=False`. Built-in aggregations are faster and more predictable than `apply` with a Python function.",
    "ex": "`df.groupby(\"region\").agg(orders=(\"order_id\", \"count\"), revenue=(\"amount\", \"sum\"))`",
    "vs": "`transform` returns a result indexed like the original rows, for example a group total on every row.",
    "test": "Prefer vectorized built-ins over `apply` and over row loops such as `iterrows`.",
    "see": [
      "pandas-merge-validate",
      "pandas-nullable-int",
      "py-groupby"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-prep:pandas-groupby-agg"
    ],
    "imp": {
      "bi-ae": "less",
      "data-ai": "more"
    }
  },
  {
    "id": "pandas-nullable-int",
    "term": "Nullable Int64 and NaN",
    "full": "",
    "topic": "python",
    "match": [
      "Int64",
      "pd.NA",
      "isna()"
    ],
    "short": "`Int64` (capital I) is a pandas integer dtype that holds missing values as `pd.NA` instead of turning into float.",
    "more": "A NumPy `int64` column cannot hold `NaN`, so pandas casts it to `float64` when missing values appear, for example after a left merge. `NaN == NaN` is `False`, so detect missing values with `isna()`. Nullable dtypes are not the default; ask for them with `dtype=\"Int64\"` or `convert_dtypes()`.",
    "ex": "`pd.Series([1, 2], dtype=\"int64\").reindex([0, 1, 2])` has dtype `float64`; `pd.Series([1, 2, None], dtype=\"Int64\")` stays `Int64`.",
    "vs": "In pandas 3 (3.1.2 as of December 2026), the default string dtype `str` uses `NaN` for missing values, not `pd.NA`.",
    "test": "Explain why an id column became `1.0, 2.0` after a merge and how to keep it integer.",
    "see": [
      "pandas-copy-on-write",
      "pandas-merge-validate"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:pandas-nullable-int"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pandas-copy-on-write",
    "term": "Copy-on-Write (pandas)",
    "full": "",
    "topic": "python",
    "match": [
      "Copy-on-Write",
      "chained assignment",
      "ChainedAssignmentError"
    ],
    "short": "The pandas 3.0 behavior, default and only mode, where a derived object behaves as a copy and never writes back to its parent.",
    "more": "Chained assignment such as `df[\"a\"][mask] = 0` never updates `df` and raises a `ChainedAssignmentError` warning. Assign in one step with `.loc`. The pandas 2.x `copy_on_write` option is deprecated in 3.0 and has no effect (still so in pandas 3.1.2, December 2026).",
    "ex": "`df.loc[df[\"refund\"].isna(), \"refund\"] = 0`",
    "vs": "A single `df.loc[rows, col] = v` writes to `df`; `df[col][rows] = v` and `df[rows][col] = v` are chained and do not.",
    "test": "Rewrite a chained assignment as a single `.loc` call.",
    "see": [
      "pandas-nullable-int",
      "pandas-groupby-agg"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:pandas-copy-on-write"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "py-gil",
    "term": "GIL",
    "full": "global interpreter lock",
    "topic": "python",
    "match": [
      "GIL",
      "global interpreter lock",
      "free-threaded build",
      "free threading"
    ],
    "short": "The CPython lock that lets only one thread run Python bytecode at a time.",
    "more": "The GIL is always released during I/O, so threads help I/O-bound work. `ProcessPoolExecutor` side-steps the GIL for CPU-bound work, but its functions and data must be picklable. Since Python 3.13 there is an optional free-threaded build with the GIL disabled, and Python 3.14 lists it as officially supported (PEP 779). Python 3.15 (October 2026) adds a stable ABI for it, a binary interface that lets one compiled package work across Python versions, and the python.org macOS installer now includes the free-threaded build by default.",
    "ex": "`ThreadPoolExecutor` to download 50 files; `ProcessPoolExecutor` to parse them on 8 cores.",
    "vs": "As of December 2026, free threading is a separate build, not the default; `sys._is_gil_enabled()` reports whether the GIL is active.",
    "test": "Pick threads for I/O-bound and processes for CPU-bound work on the standard build, and give the reason.",
    "see": [
      "py-logging",
      "py-try-else-finally"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai"
    ],
    "from": [
      "data-ai-prep:py-gil"
    ],
    "imp": {
      "data-ai": "less"
    }
  },
  {
    "id": "pandas-merge-indicator",
    "term": "merge indicator (pandas)",
    "full": "",
    "topic": "python",
    "code": true,
    "local": true,
    "match": [
      "indicator=True",
      "_merge",
      "left_only",
      "right_only"
    ],
    "short": "An option of `merge` that adds a column `_merge` saying where each row was found: `left_only`, `right_only` or `both`.",
    "more": "With `how=\"outer\"`, one merge shows the rows of each table that found no match. Rows whose key is empty on both sides match each other in pandas, unlike SQL, where NULL never equals NULL, so drop or fill empty keys before you merge.",
    "ex": "`orders.merge(customers, on=\"customer_id\", how=\"outer\", indicator=True)[\"_merge\"].value_counts()`",
    "vs": "`validate` checks that keys are unique; `indicator` shows which rows found a match. A check before a load often uses both.",
    "test": "Count the orders without a customer and the customers without an order in one merge.",
    "see": [
      "pandas-merge-validate",
      "pandas-groupby-agg"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-verify:pandas-merge-indicator"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "pandas-min-count",
    "term": "min_count (pandas)",
    "full": "",
    "topic": "python",
    "code": true,
    "local": true,
    "match": [
      "min_count"
    ],
    "short": "An option of `sum` that sets how many real values a result needs. With fewer, the result is missing instead of 0.",
    "more": "The default is `min_count=0`, so the sum of an empty or all-missing column is 0, the same as for no rows at all. With `min_count=1`, such a column gives NaN, so a store whose files never arrived shows as missing data instead of as zero sales.",
    "ex": "`pd.Series([np.nan]).sum()` is 0.0; `pd.Series([np.nan]).sum(min_count=1)` is nan.",
    "vs": "`skipna=False` makes a result missing when any value is missing; `min_count=1` only when every value is.",
    "test": "Explain why a column with no data adds up to 0, and change the call so that it shows as missing.",
    "see": [
      "pandas-groupby-agg",
      "pandas-nullable-int"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-verify:pandas-min-count"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "pandas-pivot-table",
    "term": "pivot_table (pandas)",
    "full": "",
    "topic": "python",
    "code": true,
    "local": true,
    "match": [
      "pivot_table",
      "aggfunc"
    ],
    "short": "Builds a table with one row per value of `index` and one column per value of `columns`, and combines the rows behind each cell with `aggfunc`.",
    "more": "The default `aggfunc` is `\"mean\"`, so two orders in one cell show their average, not their total. Name the function every time, for example `aggfunc=\"sum\"`. `fill_value` fills the cells that have no rows, and `margins=True` adds a row and a column of totals.",
    "ex": "`sales.pivot_table(index=\"month\", columns=\"region\", values=\"revenue\", aggfunc=\"sum\")`",
    "vs": "`pivot` only reshapes, and raises `ValueError` when two rows share a cell; `pivot_table` combines them.",
    "test": "Say what a cell holds when two rows share it, with and without `aggfunc`.",
    "see": [
      "pandas-groupby-agg",
      "pandas-min-count"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-verify:pandas-pivot-table"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "pandas-na-values",
    "term": "na_values and keep_default_na (pandas)",
    "full": "",
    "topic": "python",
    "code": true,
    "local": true,
    "match": [
      "na_values",
      "keep_default_na",
      "na_filter"
    ],
    "short": "Options of `read_csv` that decide which strings in a file become missing values.",
    "more": "By default 19 strings are read as missing, among them the empty string, `NA`, `N/A`, `NULL`, `NaN` and `None`. `na_values` adds strings to that list. `keep_default_na=False` drops the list, so only your `na_values` count. `na_filter=False` switches missing values off completely. A `dtype` doesn't change which strings are read as missing.",
    "ex": "`pd.read_csv(\"countries.csv\", keep_default_na=False, na_values=[\"\"])` keeps `NA`, the code of Namibia, as text and still reads empty cells as missing.",
    "vs": "`fillna` and `replace` work after the read. Once `N/A` has become NaN, nothing tells it apart from an empty cell.",
    "test": "Read a file where `N/A` is a real answer, and still count the empty cells as missing.",
    "see": [
      "pandas-nullable-int",
      "pandas-min-count"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-verify:pandas-na-values"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "pandas-explode",
    "term": "explode (pandas)",
    "full": "",
    "topic": "python",
    "code": true,
    "local": true,
    "match": [
      "explode"
    ],
    "short": "Gives each element of a list in a column a row of its own, and repeats the other columns.",
    "more": "An empty list doesn't disappear: it becomes one row whose value is NaN, so count items on the rows where the value isn't missing. A value that isn't a list stays as it is. The new rows repeat the index, the row labels, unless you pass `ignore_index=True`.",
    "ex": "`orders.explode(\"items\", ignore_index=True).dropna(subset=[\"items\"])`",
    "vs": "Snowflake's `FLATTEN` leaves out a row with an empty array unless you set `OUTER => TRUE`; pandas `explode` keeps it as a missing value.",
    "test": "Count the items and the orders in a table where some orders have an empty list.",
    "see": [
      "pandas-groupby-agg",
      "pandas-merge-indicator"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-verify:pandas-explode"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "pandas-merge-asof",
    "term": "merge_asof (pandas)",
    "full": "",
    "topic": "python",
    "code": true,
    "local": true,
    "match": [
      "merge_asof"
    ],
    "short": "A left merge that matches each row with the nearest key, by default the last key at or before it, instead of an equal key.",
    "more": "Both tables must be sorted by the key. `by` first matches exact columns, such as a driver id, and `allow_exact_matches=True`, the default, lets a row match a key with the same time. Use it to find the price, plan or status that was in force at each event.",
    "ex": "`pd.merge_asof(charges.sort_values(\"charged_at\"), plans.sort_values(\"changed_at\"), left_on=\"charged_at\", right_on=\"changed_at\", by=\"driver_id\")`",
    "vs": "In SQL, the same lookup joins on `valid_from <= ts AND ts < valid_to`, with a `valid_to` for each row.",
    "test": "Find the plan of each charge, and say what happens to a charge at the exact minute of a change.",
    "see": [
      "pandas-merge-validate",
      "pandas-merge-indicator"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-verify:pandas-merge-asof"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    }
  },
  {
    "id": "pandas-datetime-unit",
    "term": "datetime resolution (pandas 3)",
    "full": "",
    "topic": "python",
    "code": true,
    "local": true,
    "match": [
      "as_unit",
      "datetime64[us]",
      "datetime64[ns]"
    ],
    "short": "The smallest step of time that a datetime column stores, written in its dtype: `datetime64[ns]` for nanoseconds, `datetime64[us]` for microseconds.",
    "more": "Since pandas 3.0, times parsed from text get microseconds, unless the text itself holds nanoseconds; pandas 2 always used nanoseconds. The times are the same, but `astype(\"int64\")` counts in the unit of the column, so the numbers are 1,000 times smaller. Set the unit with `as_unit()` before you turn times into integers.",
    "ex": "`pd.to_datetime(s).dt.as_unit(\"ns\").astype(\"int64\")` gives the same numbers as pandas 2.",
    "vs": "The time zone says where a time is read; the resolution says how fine its steps are.",
    "test": "Explain why keys made from times are 1,000 times smaller after an upgrade to pandas 3.",
    "see": [
      "pandas-copy-on-write",
      "pandas-nullable-int"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-verify:pandas-datetime-unit"
    ],
    "imp": {
      "data-ai": "less",
      "bi-ae": "less"
    }
  },
  {
    "id": "pandas-drop-duplicates",
    "term": "drop_duplicates (pandas)",
    "full": "",
    "topic": "python",
    "code": true,
    "local": true,
    "match": [
      "drop_duplicates"
    ],
    "short": "Removes repeated rows, or rows that repeat the columns in `subset`, and keeps one of each.",
    "more": "By default it keeps the first row of each repeat, `keep=\"first\"`. `keep=\"last\"` keeps the last, and `keep=False` drops every repeated row. To keep the newest row of each key, sort by time with `kind=\"stable\"` and pass `keep=\"last\"`: the default sort, quicksort, doesn't promise to keep equal times in the order of the file.",
    "ex": "`changes.sort_values(\"updated_at\", kind=\"stable\").drop_duplicates(\"customer_id\", keep=\"last\")`",
    "vs": "After a merge, `drop_duplicates` hides repeated keys; `validate` on the merge finds them.",
    "test": "Keep the newest row of each customer, and say which row wins when two have the same time.",
    "see": [
      "pandas-merge-validate",
      "pandas-groupby-agg"
    ],
    "topics": [
      "python"
    ],
    "roles": [
      "data-ai",
      "bi-ae"
    ],
    "from": [
      "data-ai-verify:pandas-drop-duplicates"
    ],
    "imp": {
      "data-ai": "more",
      "bi-ae": "more"
    }
  }
]);
