// Solution design interview guide: a link shortener (written 2026-12-23 for the AI engineer reports).
// The code ran in Python 3.14 with SQLite. The rules for 301 and 302 were checked in RFC 9110.
(function () {
  var G = window.INTERVIEW.design;
  G.topicGroups = G.topicGroups || [];
  if (!G.topicGroups.some(function (x) { return x.id === "backend"; })) G.topicGroups.push({ id: "backend", title: "Systems that developers are asked to design" });
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "r_short_2025": { g: "Candidates, interviewers and prep sites", t: "Nowcoder (Chinese): an LLM application developer report, 2025", u: "https://www.nowcoder.com/feed/main/detail/129eaa1c20444651ac3b932e200d3da4" },
    "r_short_2026": { g: "Candidates, interviewers and prep sites", t: "Nowcoder (Chinese): a page with reports on one employer, 2026", u: "https://www.nowcoder.com/enterprise/138/interview" },
    "rfc_redirects": { g: "Cloud, data and operations", t: "HTTP Semantics (RFC 9110): 301, 302, and which answers may be kept", u: "https://httpwg.org/specs/rfc9110.html" }
  });
  G.topics = (G.topics || []).concat([
    {
      id: "shortlink", group: "backend", imp: "less",
      title: "A link shortener: short codes, fast redirects, and counting clicks",
      why: "Two reports of AI engineer jobs ask for it. One had it next to a distributed lock [[r_short_2025]]. The other also wanted to know how you'd measure its effect [[r_short_2026]].",
      what: "Somebody gives you a long address, and you give back a short one. Later, thousands of people open the short one and must land on the right page at once. Links are made rarely and followed often, and a slow or wrong redirect is what users notice.",
      terms: ["cdn", "load-balancer", "stateless-app"],
      see: "design#t-app",
      table: { head: ["Decision", "One way", "The other way", "My choice"], rows: [
        ["The code", "A counter, written in 62 signs. It's never taken twice", "Random signs. Sometimes one is taken, so try again", "Random. With a counter, anybody can walk through all links"],
        ["The redirect", "301: the browser may keep the answer", "302: the next click comes to you again", "302, because I want to count, and to change the target"],
        ["The same address twice", "One code for everybody", "A new code each time", "I ask. Two customers may want their own numbers"],
        ["Counting", "Add 1 in the table at each click", "Put the click on a queue and add up later", "The queue. The redirect doesn't wait for a count"]
      ] },
      more: [
        "Seven signs out of 62 give about 3.5 trillion codes. With a billion links in use, about one new code in 3,500 is already taken. Then you try another one.",
        "100 million new links a month are about 40 per second. With 100 clicks per link, that's about 4,000 redirects per second. A cache takes most of them, because a few links get most of the clicks.",
        "A 301 may be stored and used again without asking you. A 302 isn't on the list of answers that may be kept by default [[rfc_redirects]].",
        "Think of misuse, because a short link hides where it leads. Accept only http and https, check the target, limit the links per account, and have a switch that turns one link off."
      ],
      ex: { label: "Make a code, follow it, and let the table notice a clash (run in Python 3.14 with SQLite)", code: "import secrets, sqlite3, string\nABC = string.ascii_letters + string.digits         # 62 signs\ndb = sqlite3.connect(\":memory:\")\ndb.execute(\"create table links (code text primary key, url text not null, until text)\")\n\ndef shorten(url, until=None, size=7, tries=5):\n    if not url.startswith((\"https://\", \"http://\")):\n        raise ValueError(\"only web addresses\")\n    for _ in range(tries):\n        code = \"\".join(secrets.choice(ABC) for _ in range(size))\n        try:\n            with db:\n                db.execute(\"insert into links values (?, ?, ?)\", (code, url, until))\n            return code\n        except sqlite3.IntegrityError:             # taken: the table says so, not a check before\n            continue\n    raise RuntimeError(\"no free code found, make the codes longer\")\n\ndef follow(code, today=\"2026-12-23\"):\n    row = db.execute(\"select url, until from links where code = ?\", (code,)).fetchone()\n    if row is None:\n        return 404, None\n    if row[1] and row[1] < today:\n        return 410, None                           # it existed, and it is over\n    return 302, row[0]                             # 302: the next click comes to us again\n\nprint(follow(shorten(\"https://example.com/sale?item=4711\")), follow(\"nothing\"))\nprint(follow(shorten(\"https://example.com/old\", until=\"2026-01-31\")))\nprint(f\"{62 ** 7:,} codes. With a billion in use, one try in {62 ** 7 // 10 ** 9:,} hits a taken one.\")", note: "It prints a 302 with the long address, a 404 for a code that doesn't exist, and a 410 for a link that is over. The last line does the sum for the length of the code." },
      breaks: [
        "**Check first, then insert.** Two servers can look at the same moment, and both find the code free. The primary key decides, not the look before.",
        "**Codes in order.** They're easy to guess, so somebody can read every link that your customers made.",
        "**Counting inside the redirect.** Every click then waits for a write to the same row."
      ],
      checks: [
        "Draw the three paths in two minutes: make, follow, count.",
        "Say what happens when the cache is empty, when the database is down, and when one link gets a million clicks."
      ],
      q: "Design a link shortener.",
      a: "First I'd ask a few questions. How many links a day? Do they expire? Can the target change later? Who needs numbers on clicks?\n\nThen there are two paths. Making a link is rare. I create a random code of seven letters and digits and insert it into a table with the long address. The code is the primary key. If it's taken, the insert fails, and I try another one.\n\nFollowing a link is frequent and has to be fast. The service looks in a cache, then in the table, and answers with a redirect. I'd use 302 and not 301. A browser may keep a 301 and then skip us, so we'd lose the count, and we couldn't change the target.\n\nCounting doesn't belong in that path. Each click goes to a queue, and a worker adds them up.\n\nThe servers keep no state, so I can add more of them when traffic grows.\n\nLast, misuse. A short link hides where it leads, so I'd check the target, limit the links per account, and keep a switch to turn a link off.",
      short: "Two paths. Making a link: a random code of seven letters and digits, stored with the long address. The code is the primary key, so the table notices when it's taken, and I try again. Following a link: look in the cache, then in the table, and answer with a 302. A browser may keep a 301, and then I'd lose the count and couldn't change the target. Clicks go to a queue and are added up later. Against misuse: check the target, limit the links per account, and have an off switch.",
      points: [
        "**Ask.** How many, do they expire, can the target change, who needs numbers?",
        "**Make.** A random code as the primary key. If it's taken, try again.",
        "**Follow.** Cache, then table, then a 302. This path must be fast.",
        "**Count later.** A queue, and a worker that adds up.",
        "**Misuse.** Check the target, set limits, and have an off switch."
      ],
      basis: "know",
      next: [
        { q: "How would you measure whether the short links help?", a: "I'd first ask what they should change. For a campaign, that's not the clicks, but how many people do the thing on the page. So I'd look at clicks, different visitors and finished orders per link. And I'd take out programs. A chat app opens a link to show a preview, and that's not a person." },
        { q: "One link gets a million clicks in a minute. What happens?", a: "The answer is the same for everybody, so it comes from the cache, or from a CDN close to the user. The danger is the moment when the entry runs out and thousands of requests go to the database at once. So only one request loads it again, and the others get the old answer for a second." },
        { q: "Why not a hash of the long address?", a: "A hash is long, so I'd have to cut it, and then two addresses can get the same code. I need the check for a clash anyway. And the same address always gets the same code, which is bad if two customers want their own numbers." },
        { q: "The database is down for ten minutes. What still works?", a: "Links in the cache still work, so many clicks do. New links don't, and I'd say so with a clear error, not with a code that nobody saved. If links are printed on paper, I'd keep a copy of the table in a second place, because nobody can print them again." }
      ],
      s: "r_short_2025 r_short_2026 rfc_redirects"
    }
  ]);
})();
