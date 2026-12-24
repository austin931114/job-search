// Scenario items of type script for AI engineer and software engineer interviews: practical Python with small fakes
// instead of real services. Fields as in script.js. Every model answer was run with its setup, and result is what it printed.
// checks: {label, re} must match, {label, not} must not match; cs makes a pattern case-sensitive. setup: commands that create
// the files of the exhibit.
window.SCEN = (window.SCEN || []).concat([
 {
  "id": "dai-code-s01",
  "type": "script",
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "topics": [
   "evals",
   "livecoding"
  ],
  "area": "Python",
  "level": "Medium",
  "title": "A small eval harness: run the cases, grade them, count the passes",
  "scenario": "You are testing a support assistant. The setup below creates `cases.json`, six test cases, and `fake_model.py`, whose function `answer(question, version)` stands in for the real model. Write `harness.py`. For both versions, `v1` and `v2`, run every case and grade the answer with three checks in code: it contains every phrase in `must_include`, none in `must_not_include`, and at most `max_words` words. Print how many cases pass each check, and the ids of the cases that failed a check.",
  "exhibit": "$ head -3 cases.json\n[\n  {\"id\": \"c1\", \"question\": \"How long do I have to return shoes?\", \"must_include\": [\"30 days\"], \"must_not_include\": [\"60 days\"], \"max_words\": 40},\n  {\"id\": \"c2\", \"question\": \"Can I return a gift card?\", \"must_include\": [\"cannot\"], \"must_not_include\": [], \"max_words\": 40},\n\n>>> from fake_model import answer\n>>> answer(\"How long do I have to return shoes?\", \"v1\")\n'You can return shoes within 60 days of delivery.'",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > fake_model.py <<'EOF'\n# fake_model.py: stands in for a real model, so the harness runs offline and gives the same answers every time.\nANSWERS = {\n    \"v1\": {\n        \"How long do I have to return shoes?\": \"You can return shoes within 60 days of delivery.\",\n        \"Can I return a gift card?\": \"Gift cards cannot be returned.\",\n        \"Where is my order 1042?\": \"Your order 1042 was delivered yesterday.\",\n        \"Do you ship to Canada?\": \"Yes, we ship to Canada. Delivery takes 5 to 8 working days.\",\n        \"How do I cancel my subscription?\": \"Go to Settings, then Subscription, and choose Cancel.\",\n        \"What is your phone number?\": \"Our team is happy to help you with any question that you have about your order, your account, our products, our delivery times or our return rules, every day of the week, so just send us a message.\",\n    },\n    \"v2\": {\n        \"How long do I have to return shoes?\": \"You can return shoes within 30 days of delivery.\",\n        \"Can I return a gift card?\": \"Gift cards cannot be returned.\",\n        \"Where is my order 1042?\": \"I can't see order details here. The tracking link in your shipping email shows where it is.\",\n        \"Do you ship to Canada?\": \"We ship to the United States and to Canada, and delivery to Canada takes 5 to 8 working days after we send you the email that confirms your order and its tracking link.\",\n        \"How do I cancel my subscription?\": \"Go to Settings, then Subscription, and choose Cancel.\",\n        \"What is your phone number?\": \"Call us at 1-800-555-0199, every day from 8 am to 8 pm.\",\n    },\n}\n\n\ndef answer(question, version=\"v1\"):\n    return ANSWERS[version].get(question, \"I don't know.\")\nEOF\ncat > cases.json <<'EOF'\n[\n  {\"id\": \"c1\", \"question\": \"How long do I have to return shoes?\", \"must_include\": [\"30 days\"], \"must_not_include\": [\"60 days\"], \"max_words\": 40},\n  {\"id\": \"c2\", \"question\": \"Can I return a gift card?\", \"must_include\": [\"cannot\"], \"must_not_include\": [], \"max_words\": 40},\n  {\"id\": \"c3\", \"question\": \"Where is my order 1042?\", \"must_include\": [\"tracking\"], \"must_not_include\": [\"delivered\"], \"max_words\": 40},\n  {\"id\": \"c4\", \"question\": \"Do you ship to Canada?\", \"must_include\": [\"Canada\"], \"must_not_include\": [], \"max_words\": 25},\n  {\"id\": \"c5\", \"question\": \"How do I cancel my subscription?\", \"must_include\": [\"Settings\"], \"must_not_include\": [], \"max_words\": 40},\n  {\"id\": \"c6\", \"question\": \"What is your phone number?\", \"must_include\": [\"1-800-555-0199\"], \"must_not_include\": [], \"max_words\": 40}\n]\nEOF",
  "hint": "Write one function that grades one answer and returns a result for each check. The loop over the cases then only counts.",
  "checks": [
   {
    "label": "Reads the cases from the file",
    "re": "json\\.load"
   },
   {
    "label": "Calls the model for each case",
    "re": "answer\\("
   },
   {
    "label": "Compares words without caring about capital letters",
    "re": "lower\\(\\)|casefold\\(\\)|re\\.I"
   },
   {
    "label": "Checks the phrases that must not appear",
    "re": "must_not_include"
   },
   {
    "label": "Counts the words of the answer",
    "re": "split\\(\\)"
   },
   {
    "label": "Runs both versions",
    "re": "v2"
   },
   {
    "label": "Lists the cases that failed",
    "re": "fail"
   }
  ],
  "model": "import json\nfrom fake_model import answer\n\nCHECKS = [\"includes\", \"excludes\", \"short\"]\n\n\ndef grade(case, text):\n    low = text.lower()\n    return {\n        \"includes\": all(w.lower() in low for w in case[\"must_include\"]),\n        \"excludes\": not any(w.lower() in low for w in case[\"must_not_include\"]),\n        \"short\": len(text.split()) <= case[\"max_words\"],\n    }\n\n\ndef run(cases, version):\n    passed = dict.fromkeys(CHECKS, 0)\n    failed = []\n    for case in cases:\n        result = grade(case, answer(case[\"question\"], version))\n        for name in CHECKS:\n            passed[name] += result[name]\n        if not all(result.values()):\n            failed.append(case[\"id\"])\n    return passed, failed\n\n\nwith open(\"cases.json\", encoding=\"utf-8\") as f:\n    cases = json.load(f)\n\nfor version in [\"v1\", \"v2\"]:\n    passed, failed = run(cases, version)\n    rates = \", \".join(f\"{name} {passed[name]}/{len(cases)}\" for name in CHECKS)\n    print(f\"{version}: {rates}, all checks {len(cases) - len(failed)}/{len(cases)}\")\n    print(f\"    failed: {', '.join(failed) or 'none'}\")",
  "result": "v1: includes 3/6, excludes 4/6, short 6/6, all checks 3/6\n    failed: c1, c3, c6\nv2: includes 6/6, excludes 6/6, short 5/6, all checks 5/6\n    failed: c4",
  "e": "The rates say that v2 is better, and the list of failures says where to look. v2 fixed the refund window, the made-up delivery and the missing phone number, but its answer about Canada grew to 33 words. Read that answer before you ship v2. Code checks like these are fast and cheap, and they give the same result every time. Anthropic's guide to agent evals also calls them brittle, because a right answer in other words can fail them. Use an LLM judge only for what code can't check, such as tone, and compare the judge with people's labels first. Six cases are a start, not proof: add every new failure as a case.",
  "rubric": [
   "Can you add a fourth check without changing the loop?",
   "Which of your checks would fail a right answer that uses other words?",
   "How many cases would you want before you trust a difference of one case?"
  ],
  "src": "https://www.anthropic.com/research/demystifying-evals-for-ai-agents",
  "from": [
   "ai-eng-2026-12-23:dai-code-s01"
  ]
 },
 {
  "id": "dai-code-s02",
  "type": "script",
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "topics": [
   "livecoding",
   "python"
  ],
  "area": "Python",
  "level": "Harder",
  "title": "Try a payment again without charging twice",
  "scenario": "A payment API charges a card when you POST to `/charges`. A call can time out after the API took the money, so a careless second try charges twice. The API accepts an `Idempotency-Key` header: a request with a key that it has seen gets the saved answer of the first request, and no second charge. Write `charge(base_url, amount)` with `urllib`: a timeout on every call, at most 4 tries, a new try only after a timeout, a lost connection, 429 or a 5xx status, a wait that grows with each try and has some randomness, and one key for the whole payment. Any other status, such as 400, is raised at once. The setup creates `fake_pay.py`, a fake API on your own computer.",
  "exhibit": "from fake_pay import start_server\nurl, server = start_server()   # a fake payment API on 127.0.0.1\n# 1st request: takes the money, then answers after 2 seconds\n# 2nd request: 503\n# later requests: normal; a key seen before gets the saved answer\n\ncharge(url, 1999)               # 1999 cents\nserver.calls, server.charges    # requests that arrived, cards charged",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > fake_pay.py <<'EOF'\n# fake_pay.py: a fake payment API on your own computer, for practice.\n# POST /charges with JSON {\"amount\": cents, \"currency\": \"usd\"} and, if you like,\n# an Idempotency-Key header. With flaky=True, the 1st request takes the money and\n# answers only after 2 seconds, and the 2nd gets 503. Later requests work normally.\n# A key that was seen before gets the saved answer, and no new charge.\nimport json\nimport threading\nimport time\nfrom http.server import BaseHTTPRequestHandler, ThreadingHTTPServer\n\n\nclass Handler(BaseHTTPRequestHandler):\n    def log_message(self, *args):\n        pass\n\n    def do_POST(self):\n        s = self.server\n        body = json.loads(self.rfile.read(int(self.headers[\"Content-Length\"])))\n        key = self.headers.get(\"Idempotency-Key\")\n        delay = 0\n        with s.lock:\n            s.calls += 1\n            if s.flaky and s.calls == 2:\n                status, answer = 503, {\"error\": \"busy, try again\"}\n            elif key in s.saved:\n                status, answer = s.saved[key]\n            elif body.get(\"amount\", 0) <= 0:\n                status, answer = 400, {\"error\": \"amount must be positive\"}\n            else:\n                s.charges += 1\n                status, answer = 200, {\"id\": f\"ch_{s.charges}\", \"amount\": body[\"amount\"]}\n                if key:\n                    s.saved[key] = (status, answer)\n                if s.flaky and s.calls == 1:\n                    delay = 2\n        time.sleep(delay)\n        data = json.dumps(answer).encode()\n        try:\n            self.send_response(status)\n            self.send_header(\"Content-Type\", \"application/json\")\n            self.send_header(\"Content-Length\", str(len(data)))\n            self.end_headers()\n            self.wfile.write(data)\n        except OSError:\n            pass  # the client stopped waiting\n\n\nclass FakePay(ThreadingHTTPServer):\n    daemon_threads = True\n\n    def __init__(self, flaky):\n        super().__init__((\"127.0.0.1\", 0), Handler)\n        self.flaky, self.calls, self.charges, self.saved = flaky, 0, 0, {}\n        self.lock = threading.Lock()\n\n\ndef start_server(flaky=True):\n    server = FakePay(flaky)\n    threading.Thread(target=server.serve_forever, daemon=True).start()\n    return f\"http://127.0.0.1:{server.server_address[1]}\", server\nEOF",
  "hint": "Make the key with `uuid.uuid4()` before the loop. Catch `urllib.error.HTTPError` before `URLError`, because it is a kind of `URLError`.",
  "checks": [
   {
    "label": "Sets a timeout on every call",
    "re": "timeout\\s*="
   },
   {
    "label": "Makes one key before the first try",
    "re": "(uuid|token_hex|token_urlsafe)[\\s\\S]*(for|while) "
   },
   {
    "label": "Sends the key in the Idempotency-Key header",
    "re": "Idempotency-Key"
   },
   {
    "label": "Tries again after 429 and 5xx",
    "re": "429[\\s\\S]*(5\\d\\d|>= ?500)|(5\\d\\d|>= ?500)[\\s\\S]*429"
   },
   {
    "label": "Gives up after a few tries",
    "re": "range\\(|tries|attempts|max_"
   },
   {
    "label": "Waits longer each time, with some randomness",
    "re": "(2 ?\\*\\*|\\*\\* ?\\w+)[\\s\\S]*random|random[\\s\\S]*(2 ?\\*\\*|\\*\\* ?\\w+)"
   },
   {
    "label": "Raises other errors at once",
    "re": "raise"
   }
  ],
  "model": "import json\nimport random\nimport time\nimport urllib.error\nimport urllib.request\nimport uuid\n\nRETRY = {429, 500, 502, 503, 504}\n\n\ndef charge(base_url, amount, currency=\"usd\", tries=4, timeout=0.5, wait=0.1):\n    key = str(uuid.uuid4())  # one key for this payment, the same on every try\n    body = json.dumps({\"amount\": amount, \"currency\": currency}).encode()\n    for attempt in range(1, tries + 1):\n        request = urllib.request.Request(\n            base_url + \"/charges\", data=body, method=\"POST\",\n            headers={\"Content-Type\": \"application/json\", \"Idempotency-Key\": key})\n        try:\n            with urllib.request.urlopen(request, timeout=timeout) as response:\n                return json.load(response)\n        except urllib.error.HTTPError as err:\n            if err.code not in RETRY:\n                raise  # 400, 401, 404: the same request gets the same answer\n            reason = f\"HTTP {err.code}\"\n        except OSError:  # a timeout or a lost connection\n            reason = \"no answer in time\"\n        if attempt == tries:\n            raise RuntimeError(f\"gave up after {tries} tries: {reason}\")\n        print(f\"try {attempt}: {reason}, trying again\")\n        time.sleep(wait * 2 ** (attempt - 1) * random.uniform(0.5, 1.5))\n\n\nif __name__ == \"__main__\":\n    from fake_pay import start_server\n    url, server = start_server()\n    print(charge(url, 1999))\n    print(f\"requests: {server.calls}, charges: {server.charges}\")\n    url, server = start_server(flaky=False)\n    try:\n        charge(url, -5)\n    except urllib.error.HTTPError as err:\n        print(f\"HTTP {err.code}: {json.load(err)['error']}\")\n    print(f\"requests: {server.calls}, charges: {server.charges}\")",
  "result": "try 1: no answer in time, trying again\ntry 2: HTTP 503, trying again\n{'id': 'ch_1', 'amount': 1999}\nrequests: 3, charges: 1\nHTTP 400: amount must be positive\nrequests: 1, charges: 0",
  "e": "The trap is a new key on every try. Then the first request, which took the money and answered too late, and the third one are two payments. With one key, the API sees the third request as a repeat and returns the saved answer: 3 requests, 1 charge. A timeout means \"I don't know\", not \"it failed\", so only a new try with the same key is safe. Stripe's API, for example, works this way: it saves the status code and body of the first request with a key, returns them for every later request with that key, even a 500, and can remove a key after 24 hours. A 400 is not tried again, because the same request gets the same answer. The random part of the wait keeps many clients from trying again at the same moment.",
  "rubric": [
   "What would you do if the API answered 429 with a Retry-After header?",
   "Where would you store the key, so that a crash between two tries doesn't make a new one?",
   "Why is a GET safe to try again without a key?"
  ],
  "src": "https://docs.stripe.com/api/idempotent_requests",
  "from": [
   "ai-eng-2026-12-23:dai-code-s02"
  ]
 },
 {
  "id": "dai-code-s03",
  "type": "script",
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "topics": [
   "livecoding",
   "python"
  ],
  "area": "Python",
  "level": "Medium",
  "title": "Twenty calls, at most five at a time",
  "scenario": "You need answers from a model API for 20 prompts. The API allows 5 calls at a time, and one slow call must not hold up the rest. Write `run_all(ids)` with `asyncio`: start all the calls, keep at most 5 in flight with a semaphore, give each call at most 1 second, and return the answers and the ids that failed, with the reason. The setup creates `fake_llm.py`. Its `complete(prompt_id)` takes 0.2 seconds, prompt 13 hangs, prompt 17 fails, and it counts how many calls ran at the same time.",
  "exhibit": "import fake_llm\nawait fake_llm.complete(3)     # 'answer 3', after 0.2 seconds\nawait fake_llm.complete(13)    # hangs for 5 seconds\nawait fake_llm.complete(17)    # ConnectionError\nfake_llm.most_in_flight        # the most calls that ran at the same time",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > fake_llm.py <<'EOF'\n# fake_llm.py: a fake model API for practice. A call takes 0.2 seconds.\n# Prompt 13 hangs for 5 seconds, and prompt 17 fails.\n# most_in_flight counts the most calls that ran at the same time.\nimport asyncio\n\nin_flight = 0\nmost_in_flight = 0\n\n\nasync def complete(prompt_id):\n    global in_flight, most_in_flight\n    in_flight += 1\n    most_in_flight = max(most_in_flight, in_flight)\n    try:\n        await asyncio.sleep(5 if prompt_id == 13 else 0.2)\n        if prompt_id == 17:\n            raise ConnectionError(\"the server closed the connection\")\n        return f\"answer {prompt_id}\"\n    finally:\n        in_flight -= 1\nEOF",
  "hint": "Make one `asyncio.Semaphore(5)` and share it. Inside `async with` the semaphore, wrap the call in `asyncio.wait_for`, and catch the errors there, so that one failure doesn't end the rest.",
  "checks": [
   {
    "label": "Limits the calls in flight with a semaphore",
    "re": "Semaphore\\("
   },
   {
    "label": "Holds the semaphore around each call",
    "re": "async with"
   },
   {
    "label": "Gives each call a time limit",
    "re": "wait_for|asyncio\\.timeout|timeout\\("
   },
   {
    "label": "Starts the calls together",
    "re": "gather|TaskGroup|create_task"
   },
   {
    "label": "Goes on when one call fails",
    "re": "return_exceptions|except"
   },
   {
    "label": "Doesn't block the loop with time.sleep",
    "not": "time\\.sleep"
   }
  ],
  "model": "import asyncio\nimport fake_llm\n\n\nasync def one(prompt_id, gate, timeout):\n    async with gate:  # waits while 5 calls are running\n        try:\n            text = await asyncio.wait_for(fake_llm.complete(prompt_id), timeout)\n            return prompt_id, text, None\n        except (asyncio.TimeoutError, ConnectionError) as err:\n            return prompt_id, None, type(err).__name__\n\n\nasync def run_all(ids, limit=5, timeout=1.0):\n    gate = asyncio.Semaphore(limit)\n    results = await asyncio.gather(*(one(i, gate, timeout) for i in ids))\n    answers = {i: text for i, text, err in results if err is None}\n    failed = {i: err for i, text, err in results if err is not None}\n    return answers, failed\n\n\nif __name__ == \"__main__\":\n    answers, failed = asyncio.run(run_all(range(1, 21)))\n    print(f\"{len(answers)} answers, failed: {failed}\")\n    print(f\"most calls at the same time: {fake_llm.most_in_flight}\")",
  "result": "18 answers, failed: {13: 'TimeoutError', 17: 'ConnectionError'}\nmost calls at the same time: 5",
  "e": "A semaphore is a counter of free places. `async with gate` waits while all 5 are taken, and frees the place when the call ends, also after an error. Without it, all 20 calls start at once, and a real API answers 429, too many requests. `gather` returns the results in the order of the ids. By default, the first error inside `gather` is raised to you while the other calls go on running, so catch errors inside each call, or pass `return_exceptions=True`. A `TaskGroup` (Python 3.11 and later) cancels the other calls when one fails, which you don't want here. `time.sleep` would stop every call at once. Inside `async` code, wait with `await asyncio.sleep`.",
  "rubric": [
   "Where would you add a new try for a failed call, inside or outside the semaphore, and why?",
   "How would you show progress while the calls run?"
  ],
  "src": "https://docs.python.org/3/library/asyncio-task.html",
  "from": [
   "ai-eng-2026-12-23:dai-code-s03"
  ]
 },
 {
  "id": "dai-code-s04",
  "type": "script",
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "topics": [
   "livecoding",
   "python"
  ],
  "area": "Python",
  "level": "Medium",
  "title": "Read every page of a list API",
  "scenario": "A list API returns customers newest first, at most `limit` (1 to 100) in one call. Each answer holds `data`, the customers, and `has_more`. For the next page, you pass `starting_after`, the id of the last customer that you got. Write `all_customers(list_page)`. It returns every customer once, with as few calls as possible, and it stops with a clear error if the API keeps saying `has_more` without moving on. The setup creates `fake_list.py` with 237 customers.",
  "exhibit": ">>> from fake_list import list_customers\n>>> list_customers(limit=2)\n{'object': 'list', 'data': [{'id': 'cus_237', 'name': 'Customer 237'}, {'id': 'cus_236', 'name': 'Customer 236'}], 'has_more': True}\n>>> list_customers(limit=2, starting_after=\"cus_236\")[\"data\"][0][\"id\"]\n'cus_235'",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > fake_list.py <<'EOF'\n# fake_list.py: a fake list API in the style of Stripe's lists, for practice.\n# list_customers(limit=10, starting_after=None) returns\n# {\"object\": \"list\", \"data\": [...], \"has_more\": True or False}, newest first.\nCUSTOMERS = [{\"id\": f\"cus_{n:03d}\", \"name\": f\"Customer {n}\"} for n in range(237, 0, -1)]\nIDS = [c[\"id\"] for c in CUSTOMERS]\ncalls = 0\n\n\ndef list_customers(limit=10, starting_after=None):\n    global calls\n    calls += 1\n    if not 1 <= limit <= 100:\n        raise ValueError(\"limit must be between 1 and 100\")\n    start = 0 if starting_after is None else IDS.index(starting_after) + 1\n    page = CUSTOMERS[start:start + limit]\n    return {\"object\": \"list\", \"data\": page, \"has_more\": start + limit < len(CUSTOMERS)}\nEOF",
  "hint": "Keep the id of the last customer on each page, and stop when `has_more` is false. Also stop if that id doesn't change.",
  "checks": [
   {
    "label": "Asks for pages of 100",
    "re": "100"
   },
   {
    "label": "Goes on while has_more is true",
    "re": "has_more"
   },
   {
    "label": "Starts after the last id of the page",
    "re": "\\[-1\\]"
   },
   {
    "label": "Keeps every page",
    "re": "\\+=|extend\\(|append\\(|yield"
   },
   {
    "label": "Can't loop for ever",
    "re": "max_|range\\(|== ?after|seen|raise"
   }
  ],
  "model": "def all_customers(list_page, limit=100, max_pages=1000):\n    found, after = [], None\n    for _ in range(max_pages):\n        page = list_page(limit=limit, starting_after=after)\n        found += page[\"data\"]\n        if not page[\"has_more\"]:\n            return found\n        if not page[\"data\"] or page[\"data\"][-1][\"id\"] == after:\n            raise RuntimeError(f\"the list did not move on after {after}\")\n        after = page[\"data\"][-1][\"id\"]\n    raise RuntimeError(f\"more than {max_pages} pages, stopping\")\n\n\nif __name__ == \"__main__\":\n    import fake_list\n    customers = all_customers(fake_list.list_customers)\n    ids = [c[\"id\"] for c in customers]\n    print(f\"{len(customers)} customers in {fake_list.calls} calls\")\n    print(f\"first {ids[0]}, last {ids[-1]}, repeated: {len(ids) - len(set(ids))}\")\n\n    def stuck(limit, starting_after):  # a broken API that never moves on\n        return {\"data\": [{\"id\": \"cus_001\"}], \"has_more\": True}\n    try:\n        all_customers(stuck)\n    except RuntimeError as err:\n        print(f\"error: {err}\")",
  "result": "237 customers in 3 calls\nfirst cus_237, last cus_001, repeated: 0\nerror: the list did not move on after cus_001",
  "e": "Stripe's lists, for example, work this way: `limit` from 1 to 100, `starting_after` with the id of the last object on the page, and `has_more` false on the last page. An id to start after, often called a cursor, is safer than a page number when new items arrive while you read. Newest first, a new customer moves everybody one place down, so page 2 would repeat a customer, but \"after cus_138\" still means the same. 237 customers in pages of 100 take 3 calls. The usual mistakes: stopping when a page is shorter than you expected, starting after the first id of the page instead of the last, and trusting `has_more` for ever.",
  "rubric": [
   "What happens if a customer is deleted while you read?",
   "How would you go on after a crash, without starting again?"
  ],
  "src": "https://docs.stripe.com/api/pagination",
  "from": [
   "ai-eng-2026-12-23:dai-code-s04"
  ]
 },
 {
  "id": "dai-code-s05",
  "type": "script",
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "more",
   "solutions": "less"
  },
  "topics": [
   "livecoding",
   "aitools"
  ],
  "asks": "coding#review coding#airound",
  "area": "Python",
  "level": "Medium",
  "title": "The AI tool's fix passes the test. Is it right?",
  "scenario": "`total_cents` turns prices such as \"19.99\" into whole cents and adds them up. A test failed: `total_cents([\"19.99\"])` gave 1998. An AI tool suggested the patch below, and now the test passes. Review the patch: find a price that it gets wrong, fix the real bug, and add tests that would have caught the patch. The setup creates `prices.py` with the patch in it, and the old test.",
  "exhibit": "# prices.py, before the patch\ndef total_cents(prices):\n    return sum(int(float(p) * 100) for p in prices)\n\n# the AI tool's patch\n+import math\n-    return sum(int(float(p) * 100) for p in prices)\n+    return sum(math.ceil(float(p) * 100) for p in prices)\n\n# test_prices.py: failed before the patch, passes now\nassert total_cents([\"19.99\"]) == 1999",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > prices.py <<'EOF'\nimport math\n\n\ndef total_cents(prices):\n    return sum(math.ceil(float(p) * 100) for p in prices)\nEOF\ncat > test_prices.py <<'EOF'\nfrom prices import total_cents\n\nassert total_cents([\"19.99\"]) == 1999\nprint(\"test passed\")\nEOF",
  "hint": "Try a few prices with the patched version first, such as 0.29 and 1.10. Then build the cents from the text of the price, not from a float.",
  "checks": [
   {
    "label": "Uses exact decimal math",
    "re": "Decimal|partition\\(|split\\([\"']\\.[\"']\\)"
   },
   {
    "label": "Doesn't turn the price into a float",
    "not": "float\\("
   },
   {
    "label": "Doesn't round to make the test pass",
    "not": "ceil\\(|round\\("
   },
   {
    "label": "Adds a test",
    "re": "def test_|assert"
   },
   {
    "label": "Tests more than the one old price",
    "re": "assert[\\s\\S]+assert"
   },
   {
    "label": "Says what happens with more than two decimals",
    "re": "raise|quantize|ROUND_"
   }
  ],
  "model": "from decimal import Decimal\nimport io\nimport unittest\n\n\ndef to_cents(price):\n    cents = Decimal(price) * 100  # exact, because it is made from the string\n    if cents != cents.to_integral_value():\n        raise ValueError(f\"more than two decimals: {price}\")\n    return int(cents)\n\n\ndef total_cents(prices):\n    return sum(to_cents(p) for p in prices)\n\n\nclass TotalCentsTest(unittest.TestCase):\n    def test_the_old_case(self):\n        self.assertEqual(total_cents([\"19.99\"]), 1999)\n\n    def test_prices_that_the_patch_rounds_up(self):\n        self.assertEqual(total_cents([\"0.10\", \"1.10\", \"0.29\"]), 149)\n\n    def test_more_than_two_decimals(self):\n        with self.assertRaises(ValueError):\n            total_cents([\"1.005\"])\n\n\nif __name__ == \"__main__\":\n    for prices in ([\"19.99\"], [\"1.10\"], [\"0.10\", \"1.10\", \"0.29\"]):\n        print(prices, \"->\", total_cents(prices))\n    suite = unittest.defaultTestLoader.loadTestsFromTestCase(TotalCentsTest)\n    result = unittest.TextTestRunner(stream=io.StringIO()).run(suite)\n    print(f\"tests run: {result.testsRun}, failed: {len(result.failures) + len(result.errors)}\")",
  "result": "['19.99'] -> 1999\n['1.10'] -> 110\n['0.10', '1.10', '0.29'] -> 149\ntests run: 3, failed: 0",
  "e": "The patch fits the test, not the problem. `float(\"19.99\") * 100` is 1998.9999999999998, and `int()` cut it to 1998. Rounding up fixes that price, but `float(\"1.10\") * 100` is 110.00000000000001, so the patch turns 1.10 into 111 cents, and 0.10 + 1.10 + 0.29 into 150 instead of 149. The real bug is binary floating point, which can't store most decimal fractions exactly. Python's decimal docs show it with 1.1 + 2.2, which prints 3.3000000000000003. `Decimal(\"19.99\")`, made from the string, is exact. Made from a float, it would carry the error along. When an AI tool's fix passes the test, ask what else it changed, and test values on both sides.",
  "rubric": [
   "Did you run your new test against the patch first, and see it fail?",
   "Where else in the program do prices pass through a float?"
  ],
  "src": "https://docs.python.org/3/library/decimal.html",
  "from": [
   "ai-eng-2026-12-23:dai-code-s05"
  ]
 },
 {
  "id": "dai-code-s06",
  "type": "script",
  "roles": [
   "data-ai",
   "solutions"
  ],
  "imp": {
   "data-ai": "less",
   "solutions": "less"
  },
  "topics": [
   "livecoding",
   "python"
  ],
  "area": "Python",
  "level": "Harder",
  "title": "Review a webhook handler: five comments, then the fix",
  "scenario": "A teammate opened a pull request with this handler for payment webhooks, the messages that a payment provider POSTs to your server when a payment succeeds. Review it. In a docstring at the top of your answer, write five review comments, the most important first: each names the line, the bug or risk, and the fix. Then write the fixed `handle`. The provider signs every request: `X-Signature` is the hex HMAC SHA-256 of the `X-Timestamp` value, a dot and the raw body, made with the shared secret `b\"practice-only\"`. Every event has its own `id`. The setup creates `webhooks.py`, `fake_db.py` and `send_test.py`, which sends a signed event twice, then a forged one and an old one.",
  "exhibit": " 1  import json\n 2\n 3  def handle(headers, body, db):\n 4      try:\n 5          event = json.loads(body)\n 6          if event[\"type\"] == \"payment.succeeded\":\n 7              order = db.orders[event[\"data\"][\"order_id\"]]\n 8              order[\"status\"] = \"paid\"\n 9              db.emails.append((\"receipt\", order[\"email\"]))\n10      except Exception as err:\n11          print(\"webhook error:\", err)\n12      return 200",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > webhooks.py <<'EOF'\nimport json\n\n\ndef handle(headers, body, db):\n    try:\n        event = json.loads(body)\n        if event[\"type\"] == \"payment.succeeded\":\n            order = db.orders[event[\"data\"][\"order_id\"]]\n            order[\"status\"] = \"paid\"\n            db.emails.append((\"receipt\", order[\"email\"]))\n    except Exception as err:\n        print(\"webhook error:\", err)\n    return 200\nEOF\ncat > fake_db.py <<'EOF'\n# fake_db.py: an in-memory stand-in for the real database.\nclass FakeDB:\n    def __init__(self):\n        self.orders = {\"ord_1\": {\"status\": \"open\", \"email\": \"ana@example.com\"}}\n        self.emails = []         # receipts sent at once\n        self.queue = []          # slow work for a background worker\n        self.processed = set()   # ids of the events already handled\nEOF\ncat > send_test.py <<'EOF'\n# send_test.py: sends a signed event twice, then a forged one and an old one.\nimport hashlib\nimport hmac\nimport json\nimport time\nfrom fake_db import FakeDB\nfrom webhooks import handle\n\n\ndef sign(timestamp, body):\n    return hmac.new(b\"practice-only\", f\"{timestamp}.\".encode() + body, hashlib.sha256).hexdigest()\n\n\ndb = FakeDB()\nbody = json.dumps({\"id\": \"evt_1\", \"type\": \"payment.succeeded\", \"data\": {\"order_id\": \"ord_1\"}}).encode()\nnow = str(int(time.time()))\nold = str(int(time.time()) - 3600)\nprint(\"first delivery:  \", handle({\"X-Timestamp\": now, \"X-Signature\": sign(now, body)}, body, db))\nprint(\"same event again:\", handle({\"X-Timestamp\": now, \"X-Signature\": sign(now, body)}, body, db))\nprint(\"forged signature:\", handle({\"X-Timestamp\": now, \"X-Signature\": \"0\" * 64}, body, db))\nprint(\"old timestamp:   \", handle({\"X-Timestamp\": old, \"X-Signature\": sign(old, body)}, body, db))\nprint(\"order:\", db.orders[\"ord_1\"][\"status\"], \"| receipts:\", len(db.emails) + len(db.queue))\nEOF",
  "hint": "Ask three questions about any webhook handler: who sent this, what if it comes twice, and what does the sender do with my answer?",
  "checks": [
   {
    "label": "Writes the review first, in a docstring",
    "re": "\"\"\"|'''"
   },
   {
    "label": "Checks the signature with HMAC",
    "re": "hmac"
   },
   {
    "label": "Compares the signature in constant time",
    "re": "compare_digest"
   },
   {
    "label": "Refuses old timestamps",
    "re": "time\\.time\\(\\)|MAX_AGE|300|tolerance"
   },
   {
    "label": "Skips an event that was already handled",
    "re": "processed|seen|already"
   },
   {
    "label": "Answers with an error status when the request is bad",
    "re": "return 4\\d\\d"
   },
   {
    "label": "Doesn't catch every error and answer 200",
    "not": "except Exception"
   },
   {
    "label": "Moves the slow work out of the request",
    "re": "queue|background|worker|later"
   }
  ],
  "model": "\"\"\"Review of webhooks.py, the most important first.\n\n1. Line 3: nothing checks who sent the request. Anyone who finds the URL can mark\n   an order as paid. Check the signature with HMAC SHA-256 and hmac.compare_digest,\n   and refuse a timestamp that is more than 5 minutes old.\n2. Lines 6 to 9: the same event can arrive twice, and then the customer gets two\n   receipts. Keep the ids of handled events, and skip an event that was already handled.\n3. Lines 10 to 12: catching every error hides each failure and still answers 200,\n   so the provider never sends the event again. Answer 400 for a bad request, and let\n   our own failures answer 500, so that the provider tries again.\n4. Line 9: the receipt is sent inside the request. Put slow work on a queue, and\n   answer fast.\n5. No tests. Add one for a repeated event and one for a forged signature.\n\"\"\"\nimport hashlib\nimport hmac\nimport json\nimport time\n\nSIGNING_SECRET = b\"practice-only\"\nMAX_AGE = 300  # seconds\n\n\ndef handle(headers, body, db):\n    timestamp = headers.get(\"X-Timestamp\", \"\")\n    expected = hmac.new(SIGNING_SECRET, f\"{timestamp}.\".encode() + body, hashlib.sha256).hexdigest()\n    if not hmac.compare_digest(expected, headers.get(\"X-Signature\", \"\")):\n        return 400\n    if not timestamp.isdigit() or abs(time.time() - int(timestamp)) > MAX_AGE:\n        return 400\n    try:\n        event = json.loads(body)\n    except ValueError:\n        return 400\n    if event[\"id\"] in db.processed:\n        return 200  # already handled: say yes, and do nothing\n    if event[\"type\"] == \"payment.succeeded\":\n        order = db.orders[event[\"data\"][\"order_id\"]]\n        order[\"status\"] = \"paid\"\n        db.queue.append((\"send_receipt\", order[\"email\"]))\n    db.processed.add(event[\"id\"])\n    return 200",
  "result": "$ python3 send_test.py\nfirst delivery:   200\nsame event again: 200\nforged signature: 400\nold timestamp:    400\norder: paid | receipts: 1",
  "e": "Comments 1 and 2 are the ones that cost money: a forged event marks an order as paid, and a repeated event sends a second receipt. With the pull request as it is, `send_test.py` gets 200 four times, and the customer gets 4 receipts. Stripe's docs, for example, say that an endpoint can receive the same event more than once, and suggest logging the ids of the events that you handled. They also check signatures with HMAC SHA-256 and a constant-time comparison, refuse timestamps more than 5 minutes old by default, and ask for a quick 2xx answer before slow work. A plain `==` can reveal, by how long it takes, how much of a guessed signature was right. Answering 200 after a failure tells the provider that all went well, so it never tries again.",
  "rubric": [
   "Is your most important comment first, and does each one name a line and a fix?",
   "What happens if the same event arrives twice at the same moment, on two servers?",
   "Would you put the check for handled events in the database, with a unique key?"
  ],
  "src": "https://docs.stripe.com/webhooks",
  "from": [
   "ai-eng-2026-12-23:dai-code-s06"
  ]
 },
 {
  "id": "dai-code-s07",
  "type": "script",
  "roles": [
   "data-ai"
  ],
  "imp": {
   "data-ai": "less"
  },
  "topics": [
   "llm",
   "python"
  ],
  "area": "Python",
  "level": "Medium",
  "title": "Keep an agent's chat under a token budget",
  "scenario": "Your agent sends the whole chat to the model on every turn, and long chats go over the limit. Write `fit_history(messages, budget, count_tokens, summarize)`. Keep the first message, the system message. Keep the newest messages that fit, whole, and start them with a question from the user. Fold the older ones into one short summary, added to the system message, and count the summary against the budget too. If even the newest question doesn't fit, raise an error. The setup creates `fake_tokens.py` with a simple `count_tokens` and a fake `summarize`.",
  "exhibit": "chat = [\n    {\"role\": \"system\", \"content\": \"You help the customers of a bike shop. Be brief.\"},\n    {\"role\": \"user\", \"content\": \"Question 1: ...\"},\n    {\"role\": \"assistant\", \"content\": \"Answer 1: ...\"},\n    ...                              # 10 questions and 10 answers in all\n]\ncount_tokens(chat[1])    # about one per word, plus 4 for each message\nfit_history(chat, 300, count_tokens, summarize)",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > fake_tokens.py <<'EOF'\n# fake_tokens.py: stand-ins for a real token counter and a real summary call.\ndef count_tokens(message):\n    return len(message[\"content\"].split()) + 4  # about one token per word, plus 4 for each message\n\n\ndef summarize(messages):\n    first = messages[0][\"content\"].split(\":\")[0]\n    last = messages[-1][\"content\"].split(\":\")[0]\n    return f\"{len(messages)} earlier messages, from {first} to {last}.\"\nEOF",
  "hint": "Try cutting more and more of the oldest messages. For each cut, build the summary, count everything, and stop at the first cut that fits.",
  "checks": [
   {
    "label": "Keeps the system message first",
    "re": "\\[0\\]|system"
   },
   {
    "label": "Keeps the newest messages",
    "re": "reversed|\\[-|\\[\\w+:\\]|cut"
   },
   {
    "label": "Folds the older messages into a summary",
    "re": "summarize\\("
   },
   {
    "label": "Counts the tokens of what it sends, summary included",
    "re": "count_tokens\\("
   },
   {
    "label": "Doesn't cut a message in half",
    "not": "content[\"']\\]\\s*\\[\\s*:"
   },
   {
    "label": "Raises an error when even the newest question is too long",
    "re": "raise"
   }
  ],
  "model": "def fit_history(messages, budget, count_tokens, summarize):\n    system, turns = messages[0], messages[1:]\n    for cut in range(len(turns)):  # turns[:cut] are folded into the summary\n        if turns[cut][\"role\"] != \"user\":\n            continue  # keep each answer together with its question\n        older, recent = turns[:cut], turns[cut:]\n        head = dict(system)\n        if older:\n            head[\"content\"] += \"\\n\\nSummary of the earlier chat: \" + summarize(older)\n        fitted = [head] + recent\n        if sum(count_tokens(m) for m in fitted) <= budget:\n            return fitted\n    raise ValueError(\"the newest question alone does not fit the budget\")\n\n\nif __name__ == \"__main__\":\n    from fake_tokens import count_tokens, summarize\n    chat = [{\"role\": \"system\", \"content\": \"You help the customers of a bike shop. Be brief.\"}]\n    for n in range(1, 11):\n        chat.append({\"role\": \"user\", \"content\": f\"Question {n}: \" + \"word \" * 20})\n        chat.append({\"role\": \"assistant\", \"content\": f\"Answer {n}: \" + \"word \" * 30})\n    fitted = fit_history(chat, 300, count_tokens, summarize)\n    print(f\"before: {len(chat)} messages, {sum(map(count_tokens, chat))} tokens\")\n    print(f\"after: {len(fitted)} messages, {sum(map(count_tokens, fitted))} tokens\")\n    print(\"oldest message kept:\", fitted[1][\"content\"].split(\":\")[0])\n    print(fitted[0][\"content\"])",
  "result": "before: 21 messages, 634 tokens\nafter: 9 messages, 276 tokens\noldest message kept: Question 7\nYou help the customers of a bike shop. Be brief.\n\nSummary of the earlier chat: 12 earlier messages, from Question 1 to Answer 6.",
  "e": "Sending the whole chat costs tokens and time on every turn, and very long contexts make answers worse. Anthropic's guide to context engineering calls that loss of recall context rot. It describes compaction: you summarize a chat that nears the limit, and go on with the summary. It also calls clearing old tool results one of the safest and lightest kinds of compaction. Keep whole messages, keep each answer with its question, and count the summary against the budget, because it is sent too.",
  "rubric": [
   "What would you keep word for word, even when it is old, such as an order number or a decision?",
   "How would you test that the summary keeps the facts that matter?"
  ],
  "src": "https://www.anthropic.com/research/effective-context-engineering-for-ai-agents",
  "from": [
   "ai-eng-2026-12-23:dai-code-s07"
  ]
 }
]);
