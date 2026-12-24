// Containers and pipelines interview guide, part 7: the coding and design rounds of SRE, production engineer and
// platform jobs. Written 2026-12-23 from the question bank in research_notes/Support infra question bank (map-CODE.md
// says which reported questions each topic answers). The practice file labs/support/coding_tasks.py has tests for the tasks.
(function () {
  var G = window.INTERVIEW.devops;
  // A subject page may load this file without devops-review.js, which sets the groups, so make sure both lists exist.
  G.topicGroups = G.topicGroups || [];
  G.topicGroups.push({ id: "rounds-sre", title: "SRE coding and design rounds" });
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "r-goog-dub": { t: "LeetCode Discuss: Google site reliability engineer, Dublin, May 2026", g: "Reports from candidates and interviewers", u: "https://leetcode.com/discuss/post/8301757/" },
    "r-meta-int": { t: "LeetCode Discuss: Meta production engineer intern, December 2024", g: "Reports from candidates and interviewers", u: "https://leetcode.com/discuss/post/6380204/meta-production-engineer-intern-london-d-irhs/" },
    "r-meta-pe": { t: "LeetCode Discuss: Meta production engineer phone screen, September 2025", g: "Reports from candidates and interviewers", u: "https://leetcode.com/discuss/post/7214157" },
    "r-meta-e5": { t: "LeetCode Discuss: Meta production engineer E5, May 2025", g: "Reports from candidates and interviewers", u: "https://leetcode.com/discuss/post/6763822/" },
    "r-medianet": { t: "LeetCode Discuss: Media.net site reliability engineer, August 2026", g: "Reports from candidates and interviewers", u: "https://leetcode.com/discuss/post/8436269/medianet-sre-interview-experience-bangal-sap1/" },
    "r-pf-goog": { t: "Prepfully: Google site reliability engineer guide, with questions that candidates reported (a prep company)", g: "Reports from candidates and interviewers", u: "https://prepfully.com/interview-guides/google-site-reliability-engineer.md" },
    "r-pf-meta": { t: "Prepfully: Meta production engineer guide, with questions that candidates reported (a prep company)", g: "Reports from candidates and interviewers", u: "https://prepfully.com/interview-guides/meta-production-engineer.md" },
    "r-aced-gq": { t: "Aced: Google site reliability engineer questions (a prep company)", g: "Reports from candidates and interviewers", u: "https://www.aced.io/guides/google-site-reliability-engineer-interview/questions" },
    "r-dd-sre": { t: "Final Round AI forum: a candidate's Datadog SRE onsite, August 2026", g: "Reports from candidates and interviewers", u: "https://www.finalroundai.com/community/t/datadog-sre-onsite-2026-the-observability-system-design-round-tests-a-mindset-shift-that-swe-candidates-almost-never-prep-for/258" },
    "a-handsoff": { t: "Builders' Library: automating safe, hands-off deployments", g: "AWS", u: "https://builder.aws.com/content/3ErTKQOTKc5NIw031UePBPxTQ6I/automating-safe-hands-off-deployments" },
    "p-basics": { t: "Querying basics (staleness)", g: "Prometheus and OpenTelemetry", u: "https://prometheus.io/docs/prometheus/latest/querying/basics/" },
    "p-jobs": { t: "Jobs and instances (the up metric)", g: "Prometheus and OpenTelemetry", u: "https://prometheus.io/docs/concepts/jobs_instances/" },
    "rfc9110": { t: "RFC 9110: HTTP semantics", g: "Source code and specifications", u: "https://www.rfc-editor.org/rfc/rfc9110.html" },
    "cap-12": { t: "Eric Brewer: CAP twelve years later, 2012", g: "Source code and specifications", u: "https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/" },
    "wiki-ch": { t: "Wikipedia: consistent hashing", g: "Source code and specifications", u: "https://en.wikipedia.org/wiki/Consistent_hashing" },
    "kafka-intro": { t: "Apache Kafka: introduction", g: "Linux, Python and other tools", u: "https://kafka.apache.org/intro" },
    "nginx-up": { t: "nginx: upstream module (load balancing)", g: "Linux, Python and other tools", u: "https://nginx.org/en/docs/http/ngx_http_upstream_module.html" },
    "man-grep": { t: "grep(1)", g: "Linux, Python and other tools", u: "https://man7.org/linux/man-pages/man1/grep.1.html" },
    "man-listen": { t: "listen(2)", g: "Linux, Python and other tools", u: "https://man7.org/linux/man-pages/man2/listen.2.html" },
    "py-argparse": { t: "argparse - Parser for command-line options", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/argparse.html" },
    "py-asyncio": { t: "asyncio: Streams", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/asyncio-stream.html" },
    "py-bisect": { t: "bisect - Array bisection algorithm", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/bisect.html" },
    "py-ipaddr": { t: "ipaddress - IPv4/IPv6 manipulation library", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/ipaddress.html" },
    "py-itertools": { t: "itertools - Functions creating iterators for efficient looping", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/itertools.html" },
    "py-sockserv": { t: "socketserver - A framework for network servers", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/socketserver.html" },
    "py-sys": { t: "sys: the recursion limit", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/sys.html" },
    "py-exc": { t: "Built-in exceptions (RecursionError)", g: "Linux, Python and other tools", u: "https://docs.python.org/3/library/exceptions.html" },
    "py-faq": { t: "Python design FAQ: how lists and dictionaries work", g: "Linux, Python and other tools", u: "https://docs.python.org/3/faq/design.html" },
    "py-modules": { t: "Python tutorial: compiled Python files", g: "Linux, Python and other tools", u: "https://docs.python.org/3/tutorial/modules.html" }
  });
  G.topics = (G.topics || []).concat([
    // ---------------------------------------------------------------- the coding round
    { id: "sre-code", group: "rounds-sre", imp: "more", title: "Puzzle or script: what the SRE coding round asks",
      why: "More important: 57 reported coding tasks from SRE, production engineer, DevOps and support interviews, from 15 named employers and some that the reports don't name.",
      terms: ["live-coding", "big-o", "edge-case", "clarifying-question"],
      what: "The question bank behind this site (December 2026) holds 57 coding tasks from SRE, DevOps and support interviews. 29 are algorithm puzzles and 28 are practical scripts. 25 of the 29 puzzles come from Google, Meta, Apple and Bloomberg. [[r-goog-dub r-meta-int e-apple1 e-bb]] Outside those four, most tasks are scripts: read a log, restart a service, automate a cloud task, build a small tool. [[e-etsy e-te r-medianet]] Meta's production engineer screens are mostly files and text. Google's SRE screens mix both, and the follow-ups turn a small task into a question about size. [[r-meta-int r-pf-meta r-goog-dub r-pf-goog]]",
      short: "Practical tasks are home ground for me, but I get ready for both, because I don't get to choose. For scripts I practice the follow-ups: an empty file, a broken line, a wrong argument, a file that doesn't fit in memory. For puzzles I use about ten patterns, and with a new problem I ask which one it looks like. Then I say the simple version first, with its cost, and improve it.",
      points: ["Get ready for both kinds, because you don't get to choose.", "For scripts, practice the follow-ups: an empty file, a broken line, a wrong argument, a file that doesn't fit in memory.", "For puzzles, learn about ten patterns instead of hundreds of problems.", "With a new problem, ask which of the patterns it looks like.", "Say the simple version first with its cost, then improve it."],
      table: { head: ["Where", "What came up", "Get ready with"], rows: [
        ["Google, SRE and technical support: 11 puzzles, 5 scripts","Merge sorted lists, a wildcard pattern with follow-ups that end on many machines, a graph, an LRU cache. A file to parse, then an empty file, a huge file and broken lines [[r-goog-dub r-pf-goog r-aced-gq]]", "Ten puzzles for SRE screens, and Too big for one machine"],
        ["Meta, mostly production engineer: 8 puzzles, 9 scripts","Top N words with arguments and errors, words shared by several files, two CSV files joined, top stories above a cutoff. A grid, a palindrome, a sentence rewritten by rules [[r-meta-int r-meta-pe r-meta-e5 r-pf-meta]]", "File tasks that grow"],
        ["Apple and Bloomberg SRE", "Easy and medium puzzles: two pointers, breadth-first or depth-first search, compression, a store for IP addresses. Then how Python works inside [[e-apple1 e-apple2 e-blind e-bb]]", "Ten puzzles for SRE screens"],
        ["Other employers, DevOps and support", "A log parser in shell and then Python, a restart script and how to schedule it, AWS tasks in Python, a grep of your own, a small TCP server [[e-etsy e-te r-medianet]]", "File tasks that grow, and From a key-value server to a load balancer"]
      ] },
      breaks: [
        "**You treat it as a LeetCode exam.** The puzzles in these reports are mostly easy or medium, and the follow-ups ask about files, memory and machines. A simple answer that you can extend beats a clever one that you can't explain.",
        "**You skip the cost.** Interviewers want time and memory even when they move on. One Meta intern had to ask for a moment to give it. [[r-meta-int]]",
        "**You practice only puzzles.** About half of the tasks are scripts, and outside Google, Meta, Apple and Bloomberg most of them are."
      ],
      checks: ["Is it a puzzle, a script or a small tool? Ask the recruiter.", "Which language, and only the standard library?", "Will tests run my code, or will the interviewer read it?", "Is there a follow-up about size?"],
      q: "Do you prefer a coding puzzle or a practical task? How do you get ready for each?",
      a: "I get ready for both, because I don't get to choose. Practical tasks are home ground for me: I write Python and SQL all the time, so reading a log, joining two files or counting something is a matter of care, not tricks. There I practice the follow-ups: an empty file, a broken line, a wrong argument, a file that doesn't fit in memory. For puzzles I don't try to learn hundreds of problems. I learned about ten patterns: count with a dictionary, sort first, two pointers, a queue for the nearest things first, a heap for the top few, halving a sorted list. With a new problem I ask which of those it looks like. I say the simple version first, with its cost, and then I improve it. And I say the cost out loud before anyone asks.",
      basis: "frame", s: "r-goog-dub r-meta-int r-meta-pe r-meta-e5 r-pf-goog r-pf-meta r-aced-gq e-apple1 e-apple2 e-blind e-bb e-etsy e-te r-medianet",
      see: "devops#t-coding se#t-algo",
      next: [
        { q: "Why did you choose a dictionary here?", a: "Because I look things up by a key, and a lookup takes about the same time however big the dictionary gets. Python's FAQ says dictionaries are hash tables, with O(1) lookups when the keys hash to different values. [[py-faq]]" },
        { q: "What does your solution cost?", a: "Time and memory, in words first. \"I read each line once, so time grows with the file. Memory grows with the number of different users, not with the lines.\" If there's a sort, it's usually the most expensive part: n log n." },
        { q: "Five minutes are left and it doesn't work. What now?", a: "Say where it fails and what you'd test next. Make the simple case pass, even if an odd case still fails. A working simple version and a clear list of what's missing beat half of a clever one. One interviewer's grading guide scores communication and calm under time pressure next to the code itself. [[e-many-grade]]" }
      ] },

    { id: "sre-patterns", group: "rounds-sre", imp: "more", title: "Ten puzzles for SRE screens",
      why: "More important: two pointers, text tasks and grid or graph search make up more than half of the 29 reported puzzles, and all but one of those come from Google, Meta, Apple and Bloomberg.",
      terms: ["two-pointers", "breadth-first-search", "heap", "binary-search", "lru-cache", "big-o"],
      what: "These ten original tasks have the shapes that came up in SRE and support screens. Each has a plain answer of 10 to 15 lines. Seven of them, with tests and model answers, are in the practice file `labs/support/coding_tasks.py`, and the other three answers are below. The patterns themselves are explained in the solutions guide, in the topic When the coding round is a puzzle. This table only says which idea each task needs and what it costs.",
      short: "Sorting both together costs n log n, but they're sorted already, so I can do better. I keep one pointer at the start of each list, and each time I take the smaller number and move its pointer. When one list runs out, I add what's left of the other. Every number is looked at once, so the time is one length plus the other, and the memory is the result list.",
      points: ["Putting the lists together and sorting works, but it costs n log n.", "Keep one pointer per list, take the smaller number each time, and move its pointer.", "When one list runs out, add what's left of the other.", "The time is one length plus the other, O(n + m), and the memory is the result list.", "Test an empty list, equal values, and one list much longer than the other."],
      table: { head: ["Task", "Idea", "Cost"], rows: [
        ["Is a sentence a palindrome, if you ignore case and signs?", "Two pointers, one from each end, that skip what isn't a letter or a digit", "O(n) time, O(1) memory"],
        ["Can the letters be rearranged into a palindrome?", "Count the letters. At most one may appear an odd number of times", "O(n)"],
        ["Merge two sorted lists", "Two pointers: take the smaller head each time", "O(n + m), where a general sort of both together is O((n + m) log(n + m))"],
        ["Compress `aaabcccc` to `a3b1c4`, or keep the text if that isn't shorter", "One pass over runs of the same letter, for example with `itertools.groupby` [[py-itertools]]", "O(n)"],
        ["Count the ships on a grid of `#` and `.`", "For each new `#`, a queue visits its whole ship and marks it as seen", "O(rows x columns)"],
        ["Two start nodes in a graph: a node that both reach in the same number of steps", "Breadth-first search from each, two maps of distances, compare them", "O(nodes + edges)"],
        ["The product of every number except this one, without division", "Products of everything to the left, times everything to the right: two passes", "O(n), and a zero does no harm"],
        ["An LRU cache with `get` and `put`", "`OrderedDict`: `move_to_end` on every use, `popitem(last=False)` when full [[py-coll]]", "O(1) each"],
        ["Which team owns this IP address, among 100,000 ranges?", "Sort the ranges by their first address once, then halve with `bisect` [[py-bisect py-ipaddr]]", "O(n log n) once, then O(log n) for each lookup"],
        ["How many triangles can three sticks from a list make?", "Sort, fix the longest side, two pointers on the rest", "O(n squared), where trying every three is O(n cubed)"]
      ] },
      ex: { label: "The three answers that are not in the practice file", code: "from collections import Counter, deque\n\ndef can_be_palindrome(text):\n    odd = sum(1 for n in Counter(text).values() if n % 2)\n    return odd <= 1\n\ndef same_distance(graph, a, b):\n    \"\"\"graph: {node: [next nodes]}. A node that a and b both reach in the same number of steps, or None.\"\"\"\n    def distances(start):\n        dist, queue = {start: 0}, deque([start])\n        while queue:\n            node = queue.popleft()\n            for nxt in graph.get(node, []):\n                if nxt not in dist:\n                    dist[nxt] = dist[node] + 1\n                    queue.append(nxt)\n        return dist\n    da, db = distances(a), distances(b)\n    both = [n for n in da if n in db and da[n] == db[n]]\n    return min(both, key=lambda n: da[n]) if both else None\n\ndef triangles(sticks):\n    s, count = sorted(sticks), 0\n    for k in range(len(s) - 1, 1, -1):\n        i, j = 0, k - 1\n        while i < j:\n            if s[i] + s[j] > s[k]:\n                count += j - i      # every stick from i to j - 1 works with j\n                j -= 1\n            else:\n                i += 1\n    return count",
        note: "Tested against a slow version that tries every three sticks. `same_distance` uses the fewest steps from each start. Ask whether a longer path counts too, because then the task is a different one." },
      breaks: [
        "**You start with the clever version.** Say the slow one first, with its cost, then improve it. A Bloomberg candidate did it in that order: a slow solution first, then the improvements. [[e-bb]]",
        "**Recursion on a big grid.** Python limits how deep calls may go, and raises `RecursionError` past the limit. A queue, or a list used as your own stack, avoids it. [[py-sys py-exc]]",
        "**You forget the empty input.** An empty grid, an empty string, a list of one, equal values. Test those first; they take ten seconds."
      ],
      checks: ["Did I say the slow version and its cost first?", "Did I test empty input, one element and equal values?", "Can I say time and memory in one sentence each?"],
      q: "Here are two sorted lists of numbers. Merge them into one sorted list, and tell me what it costs.",
      a: "The simple answer is to put them together and sort, which costs n log n for n numbers in all. But both lists are sorted already, so I can do better. I keep one pointer at the start of each list. At each step I compare the two numbers under the pointers, put the smaller one into the result, and move that pointer forward. When one list runs out, I add what's left of the other. Every number is looked at once, so the time is the length of one list plus the length of the other. The memory is the result list. When two numbers are equal I take the one from the first list, so equal items keep their order. I'd test with one empty list, with equal values, and with one list much longer than the other. If the lists were files too big for memory, the same idea works line by line, and Python's `heapq.merge` does it without loading everything at once.",
      basis: "know", s: "e-bb py-coll py-heapq py-itertools py-bisect py-ipaddr py-sys py-exc py-faq py-modules",
      see: "se#t-algo",
      next: [
        { q: "What if there are 100 sorted lists, not two?", a: "Keep the smallest head of each list in a heap. Take the smallest, then push the next number from the same list. Each step costs about log 100, so the whole costs n log k for k lists. `heapq.merge` does exactly this, lazily. [[py-heapq]]" },
        { q: "Why is `pop(0)` on a Python list slow?", a: "A list is an array of references, so taking the first one moves all the others. Taking from the end is fast. For a queue, use `deque`, which is fast at both ends. [[py-faq py-coll]]" },
        { q: "What are .pyc files, and do they make code faster?", a: "Python keeps the compiled form of imported modules in `__pycache__`. That makes loading faster, not running: the tutorial says a program doesn't run any faster from a .pyc file. [[py-modules]]" }
      ],
      deep: [
        "**Count, then loop over the values.** A task such as \"who may send a friend request to whom, under age rules\" looks like a loop over every pair of people. If ages run from 1 to 120, count the people per age and loop over pairs of ages: 14,400 steps, however many people there are.",
        "**The top few out of many.** `heapq.nlargest(k, items)` gives the same result as `sorted(items, reverse=True)[:k]`. The docs say it is best for small k, `sorted()` for larger k, and `max()` for k = 1. [[py-heapq]]",
        "**The costs of four containers.** A list: fast by position, slow to search, slow at the front. A dictionary or a set: lookup by key in constant time on average. A `deque`: fast at both ends. That answers most \"why this structure?\" follow-ups. [[py-faq py-coll]]"
      ] },

    { id: "sre-files", group: "rounds-sre", imp: "more", title: "File tasks that grow",
      why: "More important: 15 reported tasks read files and count or compare, at Meta, Google, Etsy, Cisco ThousandEyes and others. Several of the reports list follow-ups.",
      terms: ["sort-uniq", "heap", "py-counter", "edge-case", "inverted-index", "regular-expression"],
      what: "The most common practical task reads one or more files and counts or compares something. What makes it a round is the follow-ups: the file is missing, it is empty, N is bigger than the number of words, the file is 50 GB, now there are ten files. 15 of the reported tasks have this shape, most of them at Meta and Google. [[r-meta-int r-meta-pe r-pf-goog e-etsy e-te]] Write the first version so that each follow-up changes only one part of it.",
      short: "First I'd agree on an example and on what a word is. The script checks its two arguments and exits with 2 if they're wrong, and if it can't read the file, it prints the reason to stderr and exits with 1. Then it reads line by line, counts words in a `Counter`, and prints the top N, with ties in alphabetical order. Time grows with the file, and memory with the different words.",
      points: ["Agree on an example and on what counts as a word before you write code.", "Check the arguments first, and exit with 2 and a usage line if they're wrong.", "If the file is missing, print its name and the reason to stderr, and exit with 1.", "Read line by line and count the words in a `Counter`, so a big file is no problem.", "Print ties in alphabetical order, and say so when there are fewer words than N."],
      table: { head: ["The follow-up", "Change this", "Say"], rows: [
        ["The file is missing, or N isn't a number", "Check the arguments first. Catch `OSError` around `open`. Print to stderr and exit with 1 or 2", "\"The message names the file and the reason, and the exit code tells a calling script that it failed.\" `argparse` exits with 2 on wrong arguments [[py-argparse]]"],
        ["Fewer different words than N", "Print what there is, and say so", "\"That's not an error. The answer is just shorter.\""],
        ["Sort or heap?", "`Counter.most_common(n)` or `heapq.nlargest`", "\"Sorting all u words costs u log u. A heap of n costs u log n, which matters when n is small and u is large.\" [[py-heapq py-coll]]"],
        ["Ten files: which words are in more than one?", "A map from each word to the set of files it is in", "\"Memory grows with the different words, not with the size of the files.\""],
        ["Find the lines that repeat", "A set of the lines seen so far, or `sort | uniq -d` in the shell", "\"`uniq` only compares lines that are next to each other, so sort first.\" [[man-uniq man-sort]]"],
        ["Two CSV files: join them and compute something per key", "Read the small file into a dictionary, stream the big one, skip and count bad rows", "\"I use the `csv` module, not `split(',')`, because a field can hold a comma.\" [[py-csv]]"],
        ["Build a small grep", "Compile the pattern once. Options for ignore case, invert and count. Exit codes as grep has them", "\"grep exits with 0 if a line matched, 1 if none did, and 2 on an error.\" [[man-grep py-re]]"]
      ] },
      breaks: [
        "**`read()` on the whole file.** Fine with the sample, out of memory with a 50 GB log. Loop over the file object, one line at a time.",
        "**Ties in a random order.** `most_common` keeps equal counts in the order it first met them, which may not be what a test expects. Sort by (minus the count, the word) when the order of ties matters. [[py-coll]]",
        "**The exit code is always 0.** Then a calling script or cron can't tell that it failed. [[bash-exit]]"
      ],
      cmds: [
        { c: "tr -cs \"A-Za-z'\" '\\n' < book.txt | tr 'A-Z' 'a-z' | sort | uniq -c | sort -rn | head -5", m: "The top five words in the shell: one word per line, lowercase, then the usual count. Good for checking your Python answer. [[man-sort man-uniq]]" },
        { c: "sort access.log | uniq -d | head", m: "Lines that appear more than once. With `uniq -c | sort -rn` you see how often. [[man-uniq man-sort]]" },
        { c: "grep -c ERROR app.log; echo \"exit $?\"", m: "The count, then the exit code: 0 if a line matched, 1 if none did, 2 if the file can't be read. [[man-grep]]" }
      ],
      q: "Write a script that prints the N most common words in a file. It takes the file name and N on the command line.",
      a: "First I'd agree on an example: two short lines, N is 2, and the output I expect, one count and one word per line. Then I'd ask what a word is. I'll say letters and apostrophes, and case doesn't matter. The script has three parts. It checks the arguments: exactly two, and N must be a whole number of at least one. If not, it prints a usage line and exits with 2. It opens the file inside a try block. If the file is missing or can't be read, it prints the name and the reason to stderr and exits with 1. Then it reads line by line, finds the words with a regular expression, and counts them in a Counter. At the end it prints the top N, with ties in alphabetical order so the output is the same every time. If there are fewer words than N, it prints what it has and says so. Time grows with the size of the file, and memory with the number of different words.",
      basis: "know", s: "r-meta-int r-meta-pe r-pf-goog e-etsy e-te py-argparse py-heapq py-coll man-uniq man-sort py-csv man-grep py-re bash-exit",
      next: [
        { q: "The file is 50 GB. Does it still work?", a: "Yes, because it reads one line at a time. Memory is the dictionary of different words, which is usually small. If even that is too big, send each word to one of a few files by a hash of the word, count each file alone, and merge the top lists." },
        { q: "Sorting or a heap for the top N?", a: "Sorting all the words costs u log u for u different words. A heap that keeps only N costs u log N. For N = 10 and a million words that's a real difference. When N is close to u, just sort. [[py-heapq]]" },
        { q: "Now do it for ten files, and print the words that are in more than one, with their files.", a: "Keep a dictionary from each word to a set of file names. After the last file, print the words whose set has two names or more. That map from a word to where it appears is called an inverted index." }
      ] },

    { id: "sre-bigdata", group: "rounds-sre", imp: "more", title: "Too big for one machine",
      why: "More important: Google's reported follow-ups ask for this after a file task and after a wildcard task, and the session count from a log has the same follow-up.",
      terms: ["sessionization", "generator", "kafka-partition", "unix-time"],
      what: "After a working script, interviewers in these reports ask what changes when the input doesn't fit in memory, and then when it doesn't fit on one machine. [[r-pf-goog r-goog-dub]] The answer has three steps. Stream instead of loading. Sort or group outside memory. Split the work by a key, so that everything about one user ends up in one place.",
      short: "I'd agree on the rule first: a gap of more than 30 minutes starts a new session. I read line by line and keep a list of times per user, because lines from several servers aren't in order. Then I sort each user's times and count the gaps longer than 30 minutes, plus one. If the file doesn't fit in memory, I sort it on disk by user and time, then walk through it once.",
      points: ["Agree on the rule with an example: a gap of more than 30 minutes starts a new session.", "Ask if the lines are in time order, because lines from several servers aren't.", "Sort each user's times, count the gaps longer than 30 minutes, and add one.", "If the file is too big for memory, sort it on disk by user and time, then walk through it once.", "On many machines, send all lines of one user to the same machine, chosen by a hash of the user."],
      table: { head: ["Size", "What you do", "Watch out for"], rows: [
        ["Fits in memory", "One pass, a dictionary per user. If lines can come out of order, sort each user's times", "One user with millions of lines"],
        ["Bigger than memory, one machine", "Stream the file. Sort it by user and time with `sort`, which uses temporary files (`-T` picks their folder), or merge sorted parts with `sort -m` or `heapq.merge` [[man-sort py-heapq]]", "Disk space for the temporary files"],
        ["Many machines", "Send each line to machine number hash(user) mod N, so that one user's lines meet in one place. Each machine counts its users, then you add up [[sre-nalsd]]", "One very busy user overloads one machine. A machine that dies halfway"],
        ["It never ends: a stream", "The same split by key. A session closes after the gap with no new line. Late lines need a rule [[kafka-intro]]", "A line that arrives after you closed its session"]
      ] },
      breaks: [
        "**You sort the whole file to count something.** A dictionary of counts needs one pass and no sort. Sort only when the task needs order, as sessions do.",
        "**You split by line number, not by user.** Then one user's session is cut across two machines and counted twice.",
        "**Lines out of order.** Logs from several servers are not in time order. A session count that assumes order gives wrong answers without any error."
      ],
      checks: ["What is one record, and what is the key? Here: the user.", "Do the lines come in time order?", "How many lines a day, and how many bytes each?", "Can a late line change an answer that I already printed?"],
      q: "Here's a log with a time, a user and an action on each line. Count the sessions of each user. A session ends after 30 minutes without activity.",
      a: "I'd first agree on the rule with an example: a user active at 10:00 and 10:20 has one session, and a gap of more than 30 minutes starts a new one. Then I'd ask if the lines are in time order. If they come from several servers they aren't, so I can't just walk through the file once. My first version reads line by line, turns the time into seconds, and keeps a list of times per user. Broken lines are skipped and counted. At the end I sort each user's times and count the gaps longer than 30 minutes, plus one. That's n log n for the sorting, and memory for all the times. If the file doesn't fit in memory, I'd sort it by user and time with the sort command, which works on disk, and then walk through it once, keeping only the current user. And if the data is spread over many machines, I'd send each user's lines to one machine, chosen by a hash of the user, and add up the counts.",
      basis: "know", s: "r-pf-goog r-goog-dub man-sort py-heapq sre-nalsd kafka-intro",
      next: [
        { q: "The lines come as a stream that never ends. Now what?", a: "Keep the time of each user's last line. A new line more than 30 minutes later starts a session. A timer closes sessions that have been quiet for 30 minutes. Decide how long you wait for late lines, and say what happens to one that comes after that." },
        { q: "One user has a hundred times more lines than the others. What breaks?", a: "The machine that gets that user. Counting can be split: count that user's lines on several machines and add the parts. Sessions are harder, because a gap can fall between two machines. So first measure how bad it is." },
        { q: "How many machines do you need?", a: "Do the numbers. Lines a second times bytes a line gives bytes a second. Divide by what one machine can read and process, measured and not guessed. Add room for the busy hour and for a machine that dies. [[sre-nalsd]]" }
      ],
      deep: [
        "**A broker does the split by key for you.** In Kafka, events with the same key go to the same partition, and a consumer reads a partition in the order it was written. So \"one user, one place, in order\" is what you get when the user is the key. [[kafka-intro]]",
        "**`sort` on big files.** GNU `sort` takes `-S` for the size of its memory buffer, `-T` for the folder of its temporary files, and `--parallel` for the number of sorts at once. [[man-sort]]"
      ] },

    { id: "sre-wildcard", group: "rounds-sre", imp: "less", title: "A puzzle that becomes design: wildcards",
      why: "Less important: one report, from a Google SRE loop in 2026, with four steps. It is the clearest example of a puzzle that ends with many machines.",
      terms: ["big-o", "generator"],
      what: "One Google SRE candidate got a chain of four questions: does a word fit a pattern in which `?` stands for one character; list every word that the pattern can make; what happens with 50 wildcards; and can the work be spread over many machines. [[r-goog-dub]] The first step is easy. The point is the jump in size, and knowing when to stop listing and start counting.",
      short: "It never finishes: 26 letters and 50 wildcards make 26 to the power 50 words, about 5.6 times ten to the 70. So the function should compute the count first, and above a limit refuse or warn. Then I'd ask what the caller really needs: a match for one word, a count, a sample or every word. For a smaller case, a generator yields one word at a time, so memory stays small.",
      points: ["It never finishes, because there are 26 to the power 50 words, about 5.6 times ten to the 70.", "Compute the count before listing anything, and above a limit refuse or warn.", "Ask what the caller really needs: a match, a count, a sample or every word.", "If they need every word of a smaller case, a generator yields one at a time, so memory stays small.", "To spread it over machines, number the words and give each machine a range of numbers."],
      table: { head: ["Step", "Answer", "Cost"], rows: [
        ["Does `c?t` fit `cat`?", "Same length, and every letter is equal or a `?`", "O(length)"],
        ["List every word", "`itertools.product(alphabet, repeat=k)` for the k wildcards, filled into the pattern, in a generator and not a list [[py-itertools]]", "26 to the power k words, each as long as the pattern"],
        ["50 wildcards", "26 to the power 50 is about 5.6 x 10 to the power 70. Nothing can list that. Count it, don't make it", "Say the number first"],
        ["Many machines", "Number the words from 0 and give each machine a range. Turning a number into a word is writing it in base 26", "Where the words go, not the work, is the limit"]
      ] },
      breaks: [
        "**You build the full list.** Memory runs out long before time does. Yield one word at a time.",
        "**You don't ask what the words are for.** If the caller only wants to know whether one word fits, don't generate anything. Match it."
      ],
      checks: ["How many wildcards, and how many letters in the alphabet?", "Does the caller need every word, a count, a sample or a match?"],
      q: "Your function lists every word that a pattern with `?` wildcards can make. Someone calls it with 50 wildcards. What happens, and what would you do?",
      a: "It never finishes. With 26 letters and 50 wildcards there are 26 to the power 50 words, about 5.6 times ten to the 70. Even at a billion words a second on a million machines, that's more than ten to the 55 seconds. So my first answer is a number. Before listing anything, the function computes the count, and above a limit it refuses or warns. Then I'd ask what the caller really needs. To check one word, matching costs only the length of the word. For a count, it's one multiplication. For a sample, I pick random letters. If they truly need every word for a smaller case, the function is a generator that yields one word at a time, so memory stays small. And to spread it over machines, I'd number the words and give each machine a range of numbers, so they work alone and share nothing.",
      basis: "know", s: "r-goog-dub py-itertools",
      next: [
        { q: "What does listing all words cost?", a: "Time: 26 to the power k words, times the length of each, for k wildcards. Memory: one word, if you yield them. All of them, if you build a list." },
        { q: "How would the machines know their share?", a: "Give machine i the numbers from i x (count / N) up to the next machine's start. Each one turns its numbers into words by writing them in base 26. Nothing needs to be coordinated after the start." }
      ] },

    { id: "sre-kv", group: "rounds-sre", imp: "less", title: "From a key-value server to a load balancer",
      why: "Less important: one report (Media.net SRE, 2026) with five steps, and a Meta intern report in which an answer in the systems round needed the `listen` system call.",
      terms: ["socket", "proxy", "load-balancer", "round-robin", "consistent-hashing", "health-check"],
      what: "In one SRE coding round the task was an in-memory key-value server over TCP, with `SET`, `GET` and `DEL` and an error for a bad command. The follow-ups added a proxy, then a load balancer over several servers. The next round went over the solution, then balancing methods, consistent hashing and CAP. [[r-medianet]] Python's `socketserver` module keeps the first step short, so you have time for the rest.",
      short: "I'd use Python's `socketserver` with threads and a lock around the dictionary. The handler reads one line at a time, answers SET, GET and DEL, and sends an error line for anything else. With three servers, a GET must reach the one that holds the key, so the balancer picks it by a hash of the key. With consistent hashing, a fourth server moves only a share of the keys, and I'd add health checks.",
      points: ["Use the threading server from `socketserver`, with a lock around the dictionary.", "Read one command per line, and answer a bad command with an error line.", "Behind the balancer, a hash of the key picks the server, because a GET must reach the one that holds the key.", "Use consistent hashing, because plain hash mod three moves most keys when a fourth server joins.", "Add health checks, and say that without copies a dead server's keys are gone."],
      ex: { label: "A key-value server with the standard library only", code: "import socketserver, threading\n\nDATA, LOCK = {}, threading.Lock()\n\nclass Handler(socketserver.StreamRequestHandler):\n    def handle(self):                                   # one call per connection\n        for raw in self.rfile:                          # one command per line\n            parts = raw.decode(errors=\"replace\").split()\n            cmd = parts[0].upper() if parts else \"\"\n            with LOCK:\n                if cmd == \"SET\" and len(parts) == 3:\n                    DATA[parts[1]] = parts[2]\n                    reply = \"OK\"\n                elif cmd == \"GET\" and len(parts) == 2:\n                    reply = DATA.get(parts[1], \"(nil)\")\n                elif cmd == \"DEL\" and len(parts) == 2:\n                    reply = \"1\" if DATA.pop(parts[1], None) is not None else \"0\"\n                else:\n                    reply = \"ERR use: SET key value | GET key | DEL key\"\n            self.wfile.write((reply + \"\\n\").encode())\n\nclass Server(socketserver.ThreadingTCPServer):\n    allow_reuse_address = True\n    daemon_threads = True\n\nif __name__ == \"__main__\":\n    with Server((\"127.0.0.1\", 7000), Handler) as srv:\n        srv.serve_forever()",
        note: "Tested with a client that sent SET, GET, DEL, GET and a bad command. `ThreadingTCPServer` starts a thread for each connection, so the lock keeps two clients from changing the dictionary at the same moment. `allow_reuse_address` lets you restart it on the same port at once. [[py-sockserv]]" },
      table: { head: ["Step they add", "What changes", "Say"], rows: [
        ["A proxy in front", "It accepts the client, opens a connection to the server, and copies bytes both ways", "\"Now there are two connections, and two timeouts.\""],
        ["Several servers behind it", "Pick a server for each request: in turn (round robin), the one with the fewest connections, or by a hash of the key [[nginx-up]]", "\"For a key-value store the key decides, or a GET won't find what a SET stored.\""],
        ["A server joins or dies", "With hash mod N, most keys move. With consistent hashing, only a few do [[nginx-up wiki-ch]]", "\"That keeps the caches warm.\""],
        ["The network splits", "Answer with what you have and risk old data, or refuse until it heals: the CAP choice [[cap-12]]", "\"Splits are rare, so the choice only matters during one.\""]
      ] },
      breaks: [
        "**One client blocks all others.** The plain `TCPServer` handles one request at a time. Use the threading version, or say why one at a time is fine for the test. [[py-sockserv]]",
        "**A command split over two packets.** TCP carries a stream of bytes, not messages. Read up to the newline, as `rfile` does, and not one `recv` per command.",
        "**A dead server keeps getting traffic.** The balancer needs a health check. nginx, for example, stops sending to a server after `max_fails` failures within `fail_timeout`, by default 1 failure and 10 seconds, for the length of `fail_timeout`. [[nginx-up]]"
      ],
      cmds: [
        { c: "printf 'SET a 1\\nGET a\\nDEL a\\nGET a\\nPING\\n' | nc -w 1 127.0.0.1 7000", m: "Four commands and a bad one in one go. Expect OK, 1, 1, (nil) and an error line." },
        { c: "ss -ltn 'sport = :7000'", m: "Is anything listening on the port? `listen()` makes a socket accept connections, and its backlog is the queue of finished connections that wait to be accepted. When that queue is full, Linux by default ignores a new client, which then waits and tries again. [[man-listen]]" }
      ],
      q: "Build a small key-value server over TCP: SET, GET and DEL, one command per line. Then tell me how you'd put three of them behind a load balancer.",
      a: "I'd start with Python's socketserver module, so I don't write the accept loop by hand. A handler reads one line at a time, splits it into words, and checks the command and the number of words. SET stores the value and answers OK. GET answers the value or nil. DEL answers whether something was deleted. Anything else gets an error line, so a client never waits for nothing. I'd use the threading server, so one slow client doesn't block the others, with a lock around the dictionary. Then I'd test it with netcat, including a bad command. For three servers, the balancer can't just take them in turn, because a GET must reach the server that holds the key. So it hashes the key to pick one. Plain hash mod three moves most keys when a fourth server joins, so I'd use consistent hashing, which moves only a share. I'd add health checks, and I'd say what happens to a dead server's keys: without copies, they're gone.",
      basis: "know", s: "r-medianet r-meta-int py-sockserv nginx-up wiki-ch cap-12 man-listen",
      next: [
        { q: "What happens to the data when a server dies?", a: "In this design, it's lost. To keep it, write each key to two or three servers. Then you must decide what a read returns while the copies disagree, and that is where CAP comes in. [[cap-12]]" },
        { q: "Round robin or least connections?", a: "Round robin is fine when requests cost about the same. Least connections helps when some are slow, because a busy server gets fewer new ones. nginx uses weighted round robin unless you tell it otherwise. [[nginx-up]]" },
        { q: "What does `listen()` do, and what is the backlog?", a: "It marks the socket as one that accepts connections. The backlog is how many finished connections may wait to be accepted. When that queue is full, Linux by default ignores the client, which then has to try again. [[man-listen]]" },
        { q: "Now write the proxy that sits between the client and the server and passes everything through. Then let it pick one of several servers.", a: "I'd use asyncio streams, so each connection is two small tasks and not two threads. `asyncio.start_server()` calls my handler for every new client. The handler opens its own connection to the real server, then runs two copy loops at the same time, one for each direction. For the second step, the handler picks the server before it connects: in turn, the one with the fewest connections, or by a hash of the key. [[py-asyncio]]" }
      ],
      deep: [
        "**Consistent hashing as a picture.** Put the servers at points on a circle of hash values. A key goes to the next server clockwise from its own point. When a server joins or leaves, only the keys next to it move. Placing each server at several points (virtual nodes) spreads the load more evenly. [[wiki-ch]] In nginx it is `hash $key consistent`. [[nginx-up]]",
        "**The proxy's copy loop.** `asyncio.start_server()` gives the handler a reader and a writer for the client, and `asyncio.open_connection()` gives a second pair for the server. Each loop reads with `await reader.read(65536)`. An empty bytes object means the other side has finished sending, so the loop passes that on with `writer.write_eof()`, if `writer.can_write_eof()` says the connection supports it, and stops. When both loops are done, call `close()` on both writers and await `wait_closed()`. [[py-asyncio]]",
        "**Why await `drain()` after each `write()`?** Once the write buffer reaches its high mark, `drain()` waits until it is down to the low mark. So a fast sender can't fill the proxy's memory while the other side reads slowly. [[py-asyncio]]"
      ] },

    // ---------------------------------------------------------------- the infrastructure design round
    { id: "sre-nalsd", group: "rounds-sre", imp: "more", title: "Design with numbers (NALSD)",
      why: "More important: Google names the method and asks for the numbers. Design rounds at Cisco ThousandEyes and Meta were about systems at scale. The scaling questions (millions of requests, scaling up or out) are the same skill.",
      terms: ["nalsd", "peak-load", "latency-and-throughput", "single-point-of-failure", "static-stability"],
      what: "Google's SRE workbook calls it non-abstract large system design: a design is only done when you can say how many machines, disks and network links it needs. Its method asks in turn: is it possible, can we do better, is it feasible at this size, is it resilient, can we do better. [[sre-nalsd]] Reported prompts include real-time analysis of social media posts, ad bidding and a multiplayer game. [[r-pf-goog]] The general sums for a design round are in the design guide, in the topic Numbers: size, load, cost and value. This topic adds the SRE part: machines, disks and failure.",
      short: "Numbers first: say 10 million requests a day, about 115 a second on average and maybe a few hundred in the busiest hour. If a load test shows one server handles 100 a second, I need about four at the peak, and I'd run six across three zones, so losing a zone leaves four. They sit behind a load balancer and keep no user data in memory. Then comes the database, usually the real limit.",
      points: ["Turn \"millions\" into requests a second, on average and in the busiest hour.", "Measure what one server can handle with a load test, then work out how many you need.", "Run enough copies that losing a whole zone still leaves enough for the peak.", "Scale out with many small copies that keep no user data in memory, behind a load balancer.", "Look at the database next, because it's usually the real limit."],
      table: { head: ["Step", "Example: 20,000 servers send their logs to one search service"], rows: [
        ["1. One machine first", "Could one program take all the logs? Say what it does with one line"],
        ["2. Load", "20,000 servers x 50 lines a second = 1 million lines a second. At 500 bytes a line, that's 500 MB a second, about 43 TB a day"],
        ["3. Storage", "Kept 14 days: about 600 TB. Three copies: about 1.8 PB. At 16 TB a disk, roughly 113 disks before compression"],
        ["4. Machines", "If one machine indexes 50,000 lines a second (measure it), you need 20 on average, 60 at three times the average in the busy hour, and spares for a zone that fails"],
        ["5. Break it", "A zone fails, the index falls behind, one customer sends ten times more. For each: what users see, and what you do"]
      ] },
      breaks: [
        "**No numbers at all.** A box called \"database\" isn't a design until you say how much goes into it each second and how much it keeps.",
        "**Numbers that change nothing.** After each sum, say what it decides: one machine or many, memory or disk, batch or stream.",
        "**Only the average.** The workbook's example sets its target on the slow end: 99.9% of dashboard queries in under a second. [[sre-nalsd]]"
      ],
      checks: ["How many users or events a second, and at the peak?", "How big is one record, and how long is it kept?", "What may be lost, and how long may it be down?", "What can one machine do? Measured, not guessed."],
      q: "Your service must handle millions of requests. How do you build for that, and how many machines do you need?",
      a: "I'd start with the numbers, because millions a day and millions a second are different systems. Say 10 million requests a day. That's about 115 a second on average, and maybe a few hundred in the busiest hour. If one server handles 100 a second at the speed we want, measured with a load test, I need about four at the peak. I'd run at least six across three zones, so that losing a zone still leaves four. That's scaling out: many small copies behind a load balancer. It needs servers that keep no user data in memory, so any copy can answer. Scaling up, one bigger machine, is simpler, but it has a ceiling, and it's still one machine that can fail. Then I'd look at the database, which is usually the real limit: read copies for reads, a cache for hot data, a queue for slow work. Last, I'd say what I'd watch: requests a second, errors and the slow end of response times.",
      basis: "know", s: "sre-nalsd r-pf-goog a-static",
      see: "design#t-numbers design#t-app",
      next: [
        { q: "How does scaling out change load balancing and redundancy?", a: "With one big machine there is nothing to balance, and nothing to take over when it fails. With many small ones, the balancer spreads the load and stops sending to a copy that fails its health check, so a failure costs a share of capacity and not the service. Keep enough copies that the rest can carry the peak. [[a-static]]" },
        { q: "Why spares for a whole zone?", a: "Because starting new servers during an outage is slow, and may fail too. AWS calls it static stability: run enough in the other zones already. [[a-static]]" },
        { q: "What does the workbook's own example teach?", a: "That the numbers decide the design. Keeping a day of its logs in memory would take about 1,563 machines, and a batch job can't meet its five-minute freshness target, so the design changes. [[sre-nalsd]]" }
      ],
      deep: [
        "**The workbook's sums.** 500,000 queries a second at 2 KB each is 86.4 TB a day. On 4 TB disks that do 200 operations a second, the first design needs 2,500 disks without batching. These are the sums they expect you to say out loud. [[sre-nalsd]]",
        "**Copies that vote.** For data that must stay right through a failure, the workbook uses 3 or 5 copies that agree by consensus (Paxos), spread over data centers. [[sre-nalsd]]"
      ] },

    { id: "sre-logpipe", group: "rounds-sre", imp: "more", title: "Design a log pipeline, and the broker inside it",
      why: "More important: a message broker at Meta, logging in Etsy's platform design, and real-time analysis of posts at Google: three reports, three employers.",
      terms: ["kafka-partition", "backpressure", "at-least-once", "kafka-consumer-lag"],
      what: "Most infrastructure designs have a pipe in the middle: many servers send events, a buffer holds them, and several readers use them. Meta's reported prompts include a message broker, and Etsy's platform design included logging. [[r-pf-meta e-etsy]] Kafka is the usual example. A topic is split into partitions, and events with the same key go to the same partition and are read in the order they were written. Events are not deleted when they are read, but after a retention time, and three copies is a common setting. Producers never wait for consumers. [[kafka-intro]]",
      short: "If 20,000 servers each write 50 lines of 500 bytes a second, that's about 43 terabytes a day, too much for one machine. An agent on each server buffers on disk and sends batches to a broker such as Kafka, with three copies. One reader builds the search index, and another fills cheap storage. If the index falls behind, the broker holds the lines until its retention runs out, so I alert on the lag.",
      points: ["Do the numbers first: about 43 terabytes a day, so roughly 600 for two weeks before copies and compression.", "An agent on each server keeps a buffer on local disk and sends batches, so a network problem doesn't lose lines.", "The agents send to a broker such as Kafka, partitioned by host, with three copies.", "Two independent readers build the search index and fill the cheap long-term storage.", "Alert on the lag well before the broker's retention time runs out."],
      table: { head: ["Part", "Choose", "Why"], rows: [
        ["An agent on each server", "It reads the log files, buffers on local disk, and sends in batches", "The network or the broker will be down sometimes"],
        ["Broker", "Partitions by a key such as host or service, three copies [[kafka-intro]]", "Order within a key, and it survives a lost machine"],
        ["Readers", "One reader builds the search index, another archives to cheap storage", "Adding a reader doesn't slow the others, and events can be read again [[kafka-intro]]"],
        ["Falling behind", "The broker keeps the data until the retention time. Alert on the lag", "Know how many hours you can fall behind before you lose data"],
        ["Cost", "Drop or sample debug lines at the source, keep the errors", "Logs grow faster than budgets"]
      ] },
      breaks: [
        "**Delivered twice.** Most pipelines deliver at least once, so a reader that crashes may see the same events again. Make the writes safe to repeat, for example with an event ID. See the design guide's topic Idempotency: twice has the same effect as once.",
        "**One hot key.** Partition by customer, and one big customer fills one partition. Add a second part to the key, or partition by host.",
        "**The pipeline's own failures.** If it fails, you lose the logs that would tell you why. Give it its own simple numbers: lines in, lines out, lag."
      ],
      checks: ["How many lines a second, how big, kept how long?", "Which readers, and how fresh must each one be?", "May a line be lost, or seen twice?"],
      q: "Design a system that collects the logs of 20,000 servers and lets engineers search the last two weeks.",
      a: "First the numbers. If each server writes 50 lines a second at 500 bytes, that's a million lines and 500 megabytes a second, about 43 terabytes a day, so roughly 600 terabytes for two weeks before copies and compression. That rules out one machine. On each server an agent reads the log files, keeps a buffer on local disk and sends batches, so a network problem doesn't lose lines. The agents send to a broker such as Kafka, partitioned by host, with three copies. Two readers take from it: one builds the search index, and one writes everything to cheap object storage for the long term. They're independent, so a slow archive doesn't slow search. Then failure. If the index falls behind, the broker keeps the data until the retention runs out, so I alert on the lag well before that. And delivery is at least once, so the indexer uses an event ID to skip repeats.",
      basis: "know", s: "r-pf-meta e-etsy kafka-intro",
      see: "design#t-queue design#t-idempotency design#t-pipeline",
      next: [
        { q: "Why a broker in the middle? Why not send straight to the index?", a: "The broker absorbs bursts and outages of the index. Without it, a slow index pushes back onto 20,000 servers and lines get lost. It also lets you add a second reader later without touching the servers." },
        { q: "How do you know that no logs are lost?", a: "Count at each step: lines read by the agents, lines in the broker, lines indexed, per minute and per host. Alert when they differ by more than a small share, and when a host sends nothing at all." },
        { q: "How would you design the broker itself?", a: "A log for each partition, appended to disk and read by position. Each partition is copied to other machines, so a lost machine loses nothing. Readers keep their own position, and old data is deleted after the retention time. [[kafka-intro]]" }
      ] },

    { id: "sre-metricsys", group: "rounds-sre", imp: "more", title: "Design metrics and alerting",
      why: "More important: observability was one focus of an Apple design round and part of Etsy's platform design, and a Datadog SRE design round asked for a metrics and alerting system, with a follow-up on missing and late metrics.",
      terms: ["cardinality", "high-cardinality", "metric-counter", "p99"],
      what: "When the design is a monitoring system, or the monitoring part of a bigger design, four questions carry it: how the numbers get in, how many series there are, how you tell a dead source from a quiet one, and how alerts reach a person without a flood. [[e-blind e-etsy]] What to measure and when to wake someone are in the topics What to measure: four signals, and Alerts that are worth waking up for. This topic is the system underneath.",
      short: "With pull, the monitoring server asks each host for its numbers, so a host that doesn't answer shows right away: the scrape fails and `up` goes to 0. With push, silence is unclear, so I give every source a deadline, say three intervals, and then alert that the data is missing. Late data is still stored, so the graphs fill in. Alerts are grouped by rack, so one dead rack doesn't send a hundred pages.",
      points: ["With pull, a failed scrape sets `up` to 0, so a host that doesn't answer shows right away.", "With push, silence is unclear, so every source gets a deadline, such as three intervals.", "The alert fires when the series is absent, not only when a value is high.", "Late data is still stored, so the graphs fill in, and the alert is marked as missing data.", "Alerts are grouped by rack, so one dead rack doesn't send a hundred pages."],
      table: { head: ["Question", "One answer", "The fact behind it"], rows: [
        ["Pull or push?", "Pull: the server asks each target over HTTP, so a target that stops answering shows at once. Push through a gateway for short jobs", "Prometheus pulls over HTTP and takes pushes through a gateway [[p-over]]. A failed scrape sets `up` to 0 [[p-jobs]]"],
        ["How many series?", "Count the label combinations before you add a label", "Every unique combination of labels is a new series. Don't use user IDs or email addresses as labels [[p-naming]]"],
        ["Dead or quiet?", "Alert when a series is missing, not only when it is high", "`absent()` returns 1 when no series exists. A series that a scrape no longer returns is marked stale [[p-func p-basics]]"],
        ["One page, not 500", "Group the alerts, silence planned work, hold back alerts caused by a bigger one", "Alertmanager deduplicates, groups and routes, and has silences and inhibition [[p-am]]"]
      ] },
      breaks: [
        "**The alerts share the failure they watch.** If both live in one zone, the outage takes the pager with it. One fix: an alert that always fires, and a service outside that pages you when it stops arriving.",
        "**A label per customer or per request.** The number of series explodes and the database falls over. [[p-naming]]",
        "**Alertmanagers behind a load balancer.** Prometheus should send to every Alertmanager in the cluster, not to one through a balancer. [[p-am]]",
        "**Exact counts for billing.** Prometheus says it is not the right tool when you need 100% accuracy, such as billing per request. [[p-over]]"
      ],
      checks: ["How many hosts, how many metrics each, how often?", "How long to keep the raw data, and the averages?", "Who gets paged, and for what?", "What if the monitoring itself is down?"],
      q: "Metrics from a host stopped arriving. How does your monitoring system tell a dead host from a late one, and what does it do?",
      a: "It depends on how the data comes in. With pull, the monitoring server asks each host for its numbers every few seconds, so a host that doesn't answer is a fact right away: the scrape fails, and the up metric for that host goes to zero. With push, silence is unclear. The host may be dead, or the network or the sender may be slow. So I give every source a deadline. If nothing has arrived for, say, three intervals, I treat it as missing and alert on that, with a rule that fires when the series is absent, not only when a value is high. Data that arrives later is still stored, so the graphs fill in, but the alert has gone out, marked as missing data and not as a bad value. I'd also make sure that one dead rack doesn't send a hundred pages: alerts are grouped by rack, and the alert for the rack holds back the ones for each host.",
      basis: "know", s: "e-blind e-etsy r-dd-sre p-over p-jobs p-naming p-func p-basics p-am",
      see: "devops#t-signals devops#t-alert devops#t-slo",
      next: [
        { q: "How long does Prometheus keep showing a series that stopped?", a: "When a scrape no longer returns a series that it had, Prometheus marks it stale, so queries stop showing it. Otherwise a query looks back 5 minutes by default. [[p-basics]]" },
        { q: "How do you keep the number of series under control?", a: "Multiply the values of each label. 1,000 hosts x 50 endpoints x 5 status classes is 250,000 series for one metric. Drop labels that nobody filters on, and never use an ID that grows without end. [[p-naming]]" },
        { q: "How do you make alerting itself highly available?", a: "Run two or three Alertmanagers as a cluster, and have every Prometheus send to all of them. Then watch the watcher from outside, with the alert that always fires. [[p-am]]" }
      ] },

    { id: "sre-shortener", group: "rounds-sre", imp: "less", title: "A URL shortener at SRE depth",
      why: "Less important: none of the 481 questions in this site's bank asks for it. It is here as a small warm-up design with the SRE questions in it, because lack of reports isn't proof that it never comes up.",
      terms: ["cache-aside", "read-replica", "cache-stampede", "health-check"],
      what: "A short code points to a long link. It is small enough to finish in 40 minutes and has the SRE questions in it: reads far outnumber writes, a cache does most of the work, and the redirect code decides what you can measure. Practice it as a warm-up, not as a likely task.",
      short: "Say 100 million new links a month with 100 clicks each: about 4,000 redirects a second, so reads decide the design. A key-value table has a copy in a second zone, a cache holds the hot codes, and servers without state run in two zones. A viral link breaks it first, when its cache entry expires, so I'd refresh hot entries early. I'd watch redirects, errors, slow responses, the cache hit rate and database load.",
      points: ["Start with numbers: about 40 new links and 4,000 redirects a second, so reads decide the design.", "Keep a key-value table with a copy in a second zone, and a cache of hot codes in front of it.", "Run servers that keep no state behind a load balancer in two zones, so any of them can answer.", "Refresh hot entries before they expire, because a viral link whose entry expires is the first thing to break.", "Watch redirects a second, errors, the slow end of response times, the cache hit rate and database load."],
      table: { head: ["Part", "Choose", "Say why"], rows: [
        ["Numbers", "100 million new links a month is about 40 a second. At 100 clicks per link, about 4,000 redirects a second", "\"Reads decide the design. Writes are easy.\""],
        ["Codes", "7 characters from 62 letters and digits: about 3.5 x 10 to the power 12 codes. Random, with a check for a code that exists", "\"Random codes can't be guessed in order.\""],
        ["Store", "A key-value table: code, link, owner, created. A copy in a second zone", "\"One lookup by key, no joins.\""],
        ["Cache", "Hot codes in memory near the servers", "\"A few links get most of the clicks.\""],
        ["Redirect", "302 if you count clicks or may change the target, 301 if the link never changes", "\"A 301 may be cached by the browser without asking us again.\" [[rfc9110]]"]
      ] },
      breaks: [
        "**A 301 that you need to change.** A 301 may be cached without any cache headers, so some browsers keep going to the old target. [[rfc9110]]",
        "**A viral link.** One code gets most of the traffic. The cache carries it, until its entry expires and every server asks the database at the same moment. See the design guide's topic Caches: keep a copy, and decide how old it may be.",
        "**Abuse.** Short links hide phishing. Check new links against a block list, and limit how many an account may create."
      ],
      checks: ["How many new links and clicks a day?", "Must links expire? May users choose a code?", "Do we need click counts?"],
      q: "Design a URL shortener. Focus on what keeps it up and what you'd watch.",
      a: "I'd start with numbers. Say 100 million new links a month: about 40 a second. With a hundred clicks for each link, that's about 4,000 redirects a second, so reads decide the design. The store is a key-value table from code to link, with a copy in a second zone. In front of it, a cache of hot codes, because a few links get most clicks. The servers keep no state, sit behind a load balancer in two zones, and any of them can answer. Codes are seven letters and digits, which gives trillions of codes. I'd make them random and check for one that exists. For the redirect I'd use 302, so every click reaches us and we can count it or change the target. A 301 can be cached by browsers. To watch: redirects a second, errors, the slow end of response times, the cache hit rate and database load. The first thing to break is a viral link when its cache entry expires, so I'd refresh hot entries before they expire.",
      basis: "know", s: "rfc9110",
      see: "design#t-cache design#t-app",
      next: [
        { q: "What about 307?", a: "307 is a temporary redirect like 302, but the browser must not change the method: a POST stays a POST. With 301 and 302, a browser may turn a POST into a GET, for historical reasons. [[rfc9110]]" },
        { q: "How do you count clicks without slowing the redirect?", a: "Write a small event to a queue and answer at once. A separate reader adds up the counts. A lost event costs one click in a count, not a redirect." }
      ] },

    { id: "sre-fleet", group: "rounds-sre", imp: "less", title: "Roll a change across a fleet: the kernel upgrade",
      why: "Less important: one report (a Meta E5 production engineer loop, 2025). The same ideas answer every question about releasing safely, so it is worth one practice run.",
      terms: ["canary-deployment", "rolling-deployment", "health-check"],
      what: "One Meta design task was a pipeline that upgrades the kernel on thousands of machines in several data centers. [[r-meta-e5]] A new kernel needs a reboot, so the design is about doing a little at a time, watching, and stopping by itself. AWS describes the same for its own releases: waves that start with one box, one zone at a time in the first wave, bake time between waves, an automatic rollback on an alarm, and later waves that cover several regions at once but still only one zone in each region at a time. [[a-handsoff]]",
      short: "The danger is going too fast, so I'd design a slow, watched rollout that stops by itself. The new kernel goes to lab machines, then to one machine of each kind in production, then in waves: one percent, ten percent, then one data center at a time, with bake time between. An alarm, or more than a few machines that don't come back, stops it. The old kernel stays installed, so we can go back.",
      points: ["Go slowly and let the rollout stop by itself, because the danger is going too fast.", "Test on lab machines, then on one machine of each kind in production, and compare it with machines that weren't changed.", "Drain a machine before the reboot, check that it comes back healthy, and put it back.", "Go in waves with bake time between them: one percent, ten percent, then one data center at a time.", "Stop on an alarm or when more than a few machines don't come back, and keep the old kernel installed for the way back."],
      table: { head: ["Stage", "What happens", "It moves on when"], rows: [
        ["Test machines", "Boot the new kernel, run the hardware and load tests", "All pass"],
        ["One machine of each kind (canary)", "Drain it, upgrade, reboot, put it back. Compare it with machines that weren't changed [[w-canary]]", "Its errors and latency match the others for a set time"],
        ["Waves", "1%, then 10%, then one zone or data center at a time, never two at once [[a-handsoff]]", "The bake time has passed without an alarm"],
        ["Stop and go back", "An alarm, or too many machines that don't come back, stops the rollout. Boot the old kernel", "A person has looked"]
      ] },
      breaks: [
        "**Too many at once.** If a wave takes out more machines than a service can spare, the upgrade is the outage. Cap each wave by what each service can lose.",
        "**Machines that don't come back.** A bad kernel may not boot. Count the machines that didn't report healthy after the reboot, and stop at a small number.",
        "**No bake time.** Some problems show only under the evening peak. AWS waits at least an hour after the one-box stage and at least 12 hours after the first regional wave. [[a-handsoff]]"
      ],
      checks: ["How many machines can each service lose at once?", "How do we drain a machine and put it back?", "Which numbers stop the rollout?", "How do we go back if a machine doesn't boot?"],
      q: "Design a pipeline that upgrades the kernel on 50,000 machines in several data centers.",
      a: "The danger is going too fast, so the design is a slow, watched rollout that stops by itself. First, the new kernel is built once and tested on lab machines with our hardware types. Then a canary: one machine of each kind in production. The pipeline drains it so its work moves away, installs the kernel, reboots, checks that it comes back healthy, and puts it back. I compare its errors and latency with machines that weren't changed. Then waves: one percent, ten percent, then one data center at a time, never two at once. Each wave is capped by what the services on those machines can lose, and there's bake time between waves, because some problems only show under the daily peak. The pipeline stops on an alarm, or when more than a few machines don't come back after the reboot. Going back means booting the old kernel, so it stays installed. And it reports progress: how many are done, how many failed, and why.",
      basis: "know", s: "r-meta-e5 a-handsoff w-canary",
      see: "devops#t-rollout",
      next: [
        { q: "How do you choose the size of a wave?", a: "From the services, not the fleet. If a service needs 80% of its machines at the peak, a wave can't take more than 20% of them, minus a margin for machines that fail on their own. At AWS, the one box serves at most about ten percent of a region's or zone's requests. [[a-handsoff]]" },
        { q: "What makes a canary trustworthy?", a: "It is big enough and runs long enough to be like the whole rollout, it is compared with a control group at the same time, and only one canary runs at once, so you know which change caused what. [[w-canary]]" }
      ] }
  ]);
})();
