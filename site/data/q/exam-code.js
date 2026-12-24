// Quick quiz questions from certification objectives, course topics and the questions that learners ask most, 2026-12-23.
// Developer: Python, tests, APIs, sign-in and system design.
// All original wording. Each fact was checked on the page in s. The ranking behind the choice: research/59-exam-and-course-questions-2026-12-23.md
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "xcode-01",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "Two parts of a program each work out the number 1000. `a == b` is `True`, but `a is b` is `False`. What does `is` ask?",
    "o": [
      "Whether both values were typed in the same way",
      "Whether both names lead to the very same object",
      "Whether both values can be changed later",
      "Whether both values have the same type and size"
    ],
    "a": [1],
    "e": "`==` compares values, and `is` compares the objects themselves. Python shares some small numbers, so `is` can look right in a test and fail later. Use `is` for `None`: `if x is None`.",
    "w": [
      "Python doesn't keep how a number was typed.",
      "",
      "Numbers can never be changed, and `is` doesn't ask about that.",
      "Both are whole numbers with the same value, and it still says `False`."
    ],
    "s": "https://docs.python.org/3/faq/programming.html",
    "from": ["exam-course-2026-12-23:xcode-01"]
  },
  {
    "id": "xcode-02",
    "t": "python",
    "topics": ["python", "livecoding"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "You remember visited cells of a grid: `seen[[row, col]] = True`. Python answers with a `TypeError` that says `unhashable type: 'list'`. What do you use as the key?",
    "o": [
      "A copy: `seen[list((row, col))]`",
      "A tuple: `seen[(row, col)]`",
      "A set: `seen[{row, col}]`",
      "A sum: `seen[row + col]`"
    ],
    "a": [1],
    "e": "A dictionary finds a key by its hash, and that must never change. A list can change, so it has none. A tuple of numbers can't change. The same rule holds for the items of a set.",
    "w": [
      "This is a list again.",
      "",
      "A set can change too, so it fails in the same way. It also forgets which number was the row.",
      "Cells such as (1, 2) and (2, 1) would share one key."
    ],
    "s": "https://docs.python.org/3/faq/design.html",
    "from": ["exam-course-2026-12-23:xcode-02"]
  },
  {
    "id": "xcode-03",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "Why does this end in `UnboundLocalError`?",
    "x": "count = 0\n\ndef add():\n    count += 1\n\nadd()",
    "o": [
      "A function can't see names from outside of it",
      "`count` has to be written below the function",
      "`+=` can't be used with whole numbers",
      "The assignment makes `count` a local name"
    ],
    "a": [3],
    "e": "A name that is assigned anywhere in a function is local in all of it. Better hand the value in and return the new one. `global count` also works, and in an inner function the word is `nonlocal`.",
    "w": [
      "It can read them. The assignment makes the difference.",
      "It has its value before `add()` is called, so the order is fine.",
      "It can. The line would work outside of a function.",
      ""
    ],
    "s": "https://docs.python.org/3/faq/programming.html",
    "from": ["exam-course-2026-12-23:xcode-03"]
  },
  {
    "id": "xcode-04",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "What does this print?",
    "x": "class Cart:\n    items = []\n\na, b = Cart(), Cart()\na.items.append(\"pen\")\nprint(b.items)",
    "o": [
      "`None`, because nothing was added to `b`",
      "An error, because `items` has no `self`",
      "`['pen']`, because both carts share one list",
      "`[]`, because each cart starts with its own list"
    ],
    "a": [2],
    "e": "`items` belongs to the class, so there is one list for all carts. Create it for each object in `__init__` with `self.items = []`. A list as a default argument is the same trap.",
    "w": [
      "`b.items` finds the list of the class.",
      "An object can read what its class holds.",
      "",
      "It would, if the list were created in `__init__`."
    ],
    "s": "https://docs.python.org/3/tutorial/classes.html",
    "from": ["exam-course-2026-12-23:xcode-04"]
  },
  {
    "id": "xcode-05",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "You give the class `Point` a method `__eq__`. Since then, `{Point(1, 2)}` fails with `unhashable type: 'Point'`. Why?",
    "o": [
      "A set needs two points before it can compare them",
      "With its own `__eq__`, a class loses its hash",
      "A set takes only numbers and text, not your own objects",
      "`__eq__` has to return a number before a set can use it"
    ],
    "a": [1],
    "e": "Equal objects need equal hashes, and Python can't know what you compare. Write `__hash__` with the same fields, `return hash((self.x, self.y))`. Or use `@dataclass(frozen=True)`, which writes both methods.",
    "w": [
      "A set with one item is fine.",
      "",
      "It took them before you added `__eq__`.",
      "It returns `True` or `False`, as it should."
    ],
    "s": "https://docs.python.org/3/reference/datamodel.html",
    "from": ["exam-course-2026-12-23:xcode-05"]
  },
  {
    "id": "xcode-06",
    "t": "python",
    "topics": ["python", "livecoding"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "A script does heavy math in plain Python for 10,000 items. With 8 threads on 8 cores, it is no faster than with one. What do you use on the normal build of Python?",
    "o": [
      "More threads, for example 64 instead of 8",
      "`asyncio`, which runs the items side by side",
      "Processes, for example with `ProcessPoolExecutor`",
      "`time.sleep(0)` after each item, to give others a turn"
    ],
    "a": [2],
    "e": "A lock in the interpreter (the GIL) lets only one thread run Python code at a time. Each process has an interpreter of its own. Threads and asyncio help when the work waits for a network or a disk. A free-threaded build without this lock exists, but it isn't the default.",
    "w": [
      "Still only one of them runs Python code at a time.",
      "It uses one thread, and it helps only while the code waits.",
      "",
      "The threads take turns already. The work stays the same."
    ],
    "s": "https://docs.python.org/3/library/threading.html",
    "from": ["exam-course-2026-12-23:xcode-06"]
  },
  {
    "id": "xcode-07",
    "t": "python",
    "topics": ["python", "livecoding"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "Orders are not saved, and the log says `RuntimeWarning: coroutine 'save' was never awaited`. What is missing?",
    "x": "async def handler(order):\n    save(order)\n    return \"ok\"",
    "o": [
      "`return` before `save(order)`",
      "`await` before `save(order)`",
      "`time.sleep(1)` after `save(order)`",
      "`async` before `save(order)`"
    ],
    "a": [1],
    "e": "Calling an `async def` function only creates a coroutine object. Its code starts when you `await` it or hand it to `asyncio.create_task`. Keep a reference to such a task, because it can disappear before it is done.",
    "w": [
      "This hands the coroutine on to the caller, and nothing has run yet.",
      "",
      "The coroutine was never started, so waiting doesn't help.",
      "`async` belongs before `def`, `for` and `with`. Here it is a syntax error."
    ],
    "s": "https://docs.python.org/3/library/asyncio-dev.html",
    "from": ["exam-course-2026-12-23:xcode-07"]
  },
  {
    "id": "xcode-08",
    "t": "python",
    "topics": ["python"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "`Order.from_json(text)` builds an order. When a subclass calls `GiftOrder.from_json(text)`, it still gets a plain `Order`. What do you change?",
    "x": "class Order:\n    @staticmethod\n    def from_json(text):\n        return Order(**json.loads(text))",
    "o": [
      "Move the code to `__init__`, and give it the text",
      "Make it a `@classmethod`, and return `cls(...)`",
      "Keep it, and return `self(...)` instead of `Order(...)`",
      "Copy the method into each subclass with another name"
    ],
    "a": [1],
    "e": "A class method gets the class that was called as its first argument, so `GiftOrder.from_json` builds a `GiftOrder`. A static method gets nothing, so it only knows the name `Order` that is written in it.",
    "w": [
      "Then every order has to come from JSON, also one made in code.",
      "",
      "A static method has no `self`, and there is no object yet.",
      "`GiftOrder.from_json(text)` would still find the old method and build an `Order`. And each copy has to be kept in step."
    ],
    "s": "https://docs.python.org/3/library/functions.html",
    "from": ["exam-course-2026-12-23:xcode-08"]
  },
  {
    "id": "xcode-09",
    "t": "livecoding",
    "topics": ["livecoding", "python"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "A test of `add_one_month()` passes all month and fails on the 31st. The function starts from today's date. What is the best fix?",
    "o": [
      "Hand the date in, and test January 31 on purpose",
      "Run the test again until it passes, up to three times",
      "Skip the test on the last two days of each month",
      "Compare only the year, so that the day doesn't matter"
    ],
    "a": [0],
    "e": "The test found a real bug, but it depends on the clock, so it shows it only on some days. With the date as an argument, or a clock that the test can set, the hard case runs every day. Then repair the function.",
    "w": [
      "",
      "On the 31st it fails each time, and the bug stays.",
      "This hides exactly the days on which customers see the bug.",
      "Then the test can't find a wrong day or month any more."
    ],
    "s": "https://martinfowler.com/articles/nonDeterminism.html",
    "from": ["exam-course-2026-12-23:xcode-09"]
  },
  {
    "id": "xcode-10",
    "t": "python",
    "topics": ["python", "livecoding"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "`shop.py` starts with `from mail import send`. A test uses `patch(\"mail.send\")`, but a real mail still goes out. What is right?",
    "o": [
      "`patch(\"shop.send\")`, the name that `shop.py` looks up",
      "`patch(\"mail.shop.send\")`, the path of both files",
      "`patch(\"mail.send\")` again, but after the import of `shop`",
      "`patch(\"send\")`, the short name without a module"
    ],
    "a": [0],
    "e": "`from mail import send` gives `shop` a name of its own for the function. `patch` changes one name in one module, so it has to be the one that the tested code uses.",
    "w": [
      "",
      "`mail` holds nothing with the name `shop`.",
      "This is the case that fails. `shop` got its own name for the real function at its import, so a later patch of `mail` doesn't reach it.",
      "`patch` needs the module too, and ends in an error."
    ],
    "s": "https://docs.python.org/3/library/unittest.mock.html",
    "from": ["exam-course-2026-12-23:xcode-10"]
  },
  {
    "id": "xcode-11",
    "t": "python",
    "topics": ["python", "livecoding"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "more" },
    "q": "What does this print?",
    "x": "grid = [[0] * 3] * 2\ngrid[0][0] = 7\nprint(grid)",
    "o": [
      "`[[7, 0, 0], [7, 0, 0]]`",
      "`[[7, 7, 7], [7, 7, 7]]`",
      "`[[7, 0, 0], [0, 0, 0]]`",
      "`[[7, 7, 7], [0, 0, 0]]`"
    ],
    "a": [0],
    "e": "`* 2` copies the reference, so both rows are the same list. Write `[[0] * 3 for _ in range(2)]` to get two lists. This is a common bug in grid and matrix puzzles.",
    "w": [
      "",
      "The three numbers in a row are independent. Only the rows are shared.",
      "This is what most people want, and it needs two separate rows.",
      "Only one cell of the row was changed."
    ],
    "s": "https://docs.python.org/3/faq/programming.html",
    "from": ["exam-course-2026-12-23:xcode-11"]
  },
  {
    "id": "xcode-12",
    "t": "pipetools",
    "topics": ["pipetools"],
    "roles": ["data-ai", "devops"],
    "imp": { "data-ai": "less", "devops": "less" },
    "q": "A bug came in with one of the last 200 commits, and a script can test for it. How do you find the commit with the fewest tests?",
    "o": [
      "`git log`, which needs about 200 tests",
      "`git blame`, which needs one test for each file",
      "`git revert`, which needs about 100 tests",
      "`git bisect`, which needs about 8 tests"
    ],
    "a": [3],
    "e": "Bisect is a binary search over the history: it tests the middle and drops half of the commits each time. 2 to the power of 8 is 256, so 8 tests are enough. `git bisect run ./test.sh` does it by itself.",
    "w": [
      "You would try the commits one after another.",
      "It shows who changed each line last. It can't say which change broke the program.",
      "It takes one commit back. It doesn't search.",
      ""
    ],
    "s": "https://git-scm.com/docs/git-bisect",
    "from": ["exam-course-2026-12-23:xcode-12"]
  },
  {
    "id": "xcode-13",
    "t": "api",
    "topics": ["api", "webbase"],
    "roles": ["support", "data-ai", "solutions"],
    "imp": { "support": "more", "data-ai": "more", "solutions": "less" },
    "q": "An app sends `PUT /users/7` with only `{\"phone\": \"555\"}`. Afterwards the user has no name any more. Is this a bug in the API?",
    "o": [
      "Yes. PUT may only create records, and this one existed",
      "No. PUT deletes a field that is missing. POST changes one",
      "Yes. PUT has to keep the fields that are not in the request",
      "No. PUT replaces the whole record. PATCH changes one field"
    ],
    "a": [3],
    "e": "PUT says: store exactly this. So the client has to send all fields. PATCH sends only the change. PUT has one good side: sending it twice gives the same result as sending it once.",
    "w": [
      "PUT may create a record or replace one.",
      "POST hands data to the server for whatever that address does. It isn't the method for one field.",
      "This is what PATCH is for.",
      ""
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc9110.html",
    "from": ["exam-course-2026-12-23:xcode-13"]
  },
  {
    "id": "xcode-14",
    "t": "websec",
    "topics": ["websec", "web"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "less", "data-ai": "less" },
    "q": "Where should a web app keep the token of a signed-in user, so that a script which an attacker gets into the page can't read it?",
    "o": [
      "In a cookie with `SameSite=None` and a long life",
      "In `localStorage`, which only your own site can read",
      "In the address of the page, as a value behind `?`",
      "In a cookie with `HttpOnly` and `Secure`"
    ],
    "a": [3],
    "e": "Scripts can't read an `HttpOnly` cookie, so this kind of attack (XSS) can't steal the token. The script can still act in the user's name while the page is open, so close the hole too. A cookie also needs protection against CSRF.",
    "w": [
      "Without `HttpOnly`, a script reads it with `document.cookie`.",
      "Every script on the page can read it, also the attacker's.",
      "A script reads the address with `location`. It also ends up in the browser history and in server logs.",
      ""
    ],
    "s": "https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html",
    "from": ["exam-course-2026-12-23:xcode-14"]
  },
  {
    "id": "xcode-15",
    "t": "websec",
    "topics": ["websec"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "less", "data-ai": "less" },
    "q": "A user is signed in to `bank.example` and opens a bad page in another tab. A hidden form there sends a transfer to the bank, and it goes through. Which protection was missing?",
    "o": [
      "A secret value in the bank's own form (a CSRF token)",
      "Encryption of the bank's pages with HTTPS",
      "A CORS rule that names the bad page as forbidden",
      "A longer password for the user's account"
    ],
    "a": [0],
    "e": "The browser adds the bank's cookie to the request, so it looks real. The bad page can't know the secret value, so the bank can refuse. `SameSite` cookies are a second layer.",
    "w": [
      "",
      "The false request is encrypted in the same way as a real one.",
      "CORS decides who may read answers. A plain form is sent without asking.",
      "The user is signed in already, so nobody asks for it."
    ],
    "s": "https://developer.mozilla.org/en-US/docs/Web/Security/Attacks/CSRF",
    "from": ["exam-course-2026-12-23:xcode-15"]
  },
  {
    "id": "xcode-16",
    "t": "websec",
    "topics": ["websec", "api"],
    "roles": ["support", "data-ai"],
    "imp": { "support": "less", "data-ai": "less" },
    "q": "Twelve services check the tokens (JWT) of one sign-in service. They are signed with HS256, so all twelve hold the key. What is the risk, and what is better?",
    "o": [
      "Each one could make valid tokens. RS256 gives them only a public key",
      "Everybody can read the tokens. RS256 encrypts what is written in them",
      "Checking takes too long. RS256 is faster for a service with much traffic",
      "The key is too short to be safe. HS512 closes the gap with a longer one"
    ],
    "a": [0],
    "e": "With HS256, one shared secret both signs and checks. Whoever breaks into one of the twelve can write a token for any user. RS256 and ES256 sign with a private key that only the sign-in service has.",
    "w": [
      "",
      "Both only sign. The content can be read in both cases.",
      "RS256 is the slower one. It is chosen for safety.",
      "The length isn't the problem. Twelve services would still share it."
    ],
    "s": "https://www.rfc-editor.org/rfc/rfc7518.html",
    "from": ["exam-course-2026-12-23:xcode-16"]
  },
  {
    "id": "xcode-17",
    "t": "design",
    "topics": ["design"],
    "roles": ["data-ai", "solutions"],
    "imp": { "data-ai": "more", "solutions": "less" },
    "q": "The price of a popular item is cached for 60 seconds. Once a minute, the database gets thousands of equal queries for a moment. What happens, and what helps?",
    "o": [
      "All requests miss at the same moment. Let one of them fill the cache",
      "The database has too few connections. Raise the limit for the rush",
      "The cache is too small and throws the price out. Give it more memory",
      "The price is cached for too long. Shorten the time to five seconds"
    ],
    "a": [0],
    "e": "When the entry ends, everybody asks the database at once. Let one request fetch the value while the others wait or get the old one (request coalescing). A small random part in the time keeps many entries from ending together.",
    "w": [
      "",
      "It would let in more equal queries, and the cause stays.",
      "It is thrown out by the clock, once a minute, not for lack of space.",
      "Then the same rush comes twelve times a minute."
    ],
    "s": "https://builder.aws.com/content/3K9TeXp6strMiJ4vhakpRD7BQWO/caching-challenges-and-strategies",
    "from": ["exam-course-2026-12-23:xcode-17"]
  },
  {
    "id": "xcode-18",
    "t": "design",
    "topics": ["design"],
    "roles": ["data-ai"],
    "imp": { "data-ai": "less" },
    "q": "Worker A takes a lock that ends after 30 seconds, and then its program stands still for 40. Worker B gets the lock and writes. A wakes up and overwrites B's work. What prevents this?",
    "o": [
      "A growing number per lock, which the storage checks",
      "A longer lock, for example 60 seconds in place of 30",
      "A look at the clock right before A writes its result",
      "A second lock that A has to take before it writes"
    ],
    "a": [0],
    "e": "A got number 33 and B got 34. Once the storage has seen 34, it refuses a write that carries 33. This number is called a fencing token. The lock alone can't help, because A doesn't know that its time is over.",
    "w": [
      "",
      "A pause of 70 seconds breaks it again, and after a crash everybody waits longer.",
      "The program can also stand still between the look and the write.",
      "It has the same gap as the first one."
    ],
    "s": "https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html",
    "from": ["exam-course-2026-12-23:xcode-18"]
  }
]);
