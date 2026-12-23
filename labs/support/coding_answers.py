#!/usr/bin/env python3
"""Model answers for coding_tasks.py. Read them only after you tried a task yourself.

    python3 coding_tasks.py --answers   runs the same tests against this file

Each answer is the plain version that you could write in an interview in 10 to 20 minutes, with the cost in a comment.
Only the standard library is used, because some interviews allow nothing else.
"""
import bisect, collections, csv, datetime as dt, heapq, ipaddress, itertools, random, re, sys, time


# ---------------------------------------------------------------- scripts

def sessions_per_user(lines, gap=1800):
    """Task 1. Lines look like '2026-12-21T10:00:00Z alice login'. A new session starts when a user was quiet for more than
    `gap` seconds. Lines can be out of order. Returns ({user: sessions}, number of lines that could not be read)."""
    times, bad = collections.defaultdict(list), 0
    for line in lines:
        parts = line.split()
        if len(parts) < 3:
            bad += 1
            continue
        try:
            when = dt.datetime.fromisoformat(parts[0].replace("Z", "+00:00"))
        except ValueError:
            bad += 1
            continue
        times[parts[1]].append(when.timestamp())
    sessions = {}
    for user, stamps in times.items():
        stamps.sort()                                   # out of order lines: sort each user, O(n log n) in all
        sessions[user] = 1 + sum(1 for a, b in zip(stamps, stamps[1:]) if b - a > gap)
    return sessions, bad


WORD = re.compile(r"[a-z']+")


def top_words(lines, n):
    """Task 2a. The n most common words, as (word, count), most common first, ties A to Z."""
    counts = collections.Counter()
    for line in lines:                                  # one line at a time: memory grows with the number of different words
        counts.update(WORD.findall(line.lower()))
    return heapq.nsmallest(n, counts.items(), key=lambda wc: (-wc[1], wc[0]))   # O(u log n) for u different words


def top_words_cli(argv, out=sys.stdout, err=sys.stderr):
    """Task 2b. `top_words.py FILE N`. Returns the exit code: 0 done, 1 file problem, 2 wrong arguments."""
    if len(argv) != 2 or not argv[1].isdecimal() or int(argv[1]) < 1:   # isdigit() also accepts a superscript 2, which int() rejects
        print("usage: top_words.py FILE N   (N is a whole number of 1 or more)", file=err)
        return 2
    try:
        with open(argv[0], encoding="utf-8", errors="replace") as f:
            result = top_words(f, int(argv[1]))
    except OSError as e:                                # missing file, a folder, no permission
        print(f"top_words.py: {e.filename}: {e.strerror}", file=err)
        return 1
    for word, count in result:
        print(f"{count} {word}", file=out)
    if len(result) < int(argv[1]):
        print(f"only {len(result)} different words", file=err)
    return 0


def shared_words(files):
    """Task 3. `files` is {file name: list of lines}. Returns {word: [file names, A to Z]} for words in two or more files."""
    where = collections.defaultdict(set)                # an inverted index: word -> files
    for name, lines in files.items():
        for line in lines:
            for word in WORD.findall(line.lower()):
                where[word].add(name)
    return {w: sorted(names) for w, names in sorted(where.items()) if len(names) >= 2}


def mini_grep(pattern, files, ignore_case=False, invert=False, count=False):
    """Task 4. `files` is {name: list of lines}. Returns (output lines, exit code) like grep: 0 a line matched, 1 none, 2 error."""
    try:
        regex = re.compile(pattern, re.IGNORECASE if ignore_case else 0)   # compile once, not once per line
    except re.error as e:
        return [f"grep: bad pattern: {e}"], 2
    out, matched = [], False
    for name, lines in files.items():
        hits = 0
        for line in lines:
            if bool(regex.search(line)) != invert:
                hits += 1
                if not count:
                    out.append(f"{name}:{line}" if len(files) > 1 else line)
        if count:
            out.append(f"{name}:{hits}" if len(files) > 1 else str(hits))
        matched = matched or hits > 0
    return out, 0 if matched else 1


def van_speeds(vans_csv, trips_csv):
    """Task 5. vans.csv: van,capacity_kg. trips.csv: van,km,minutes,kind. For vans that are in vans.csv, the average speed
    in km per hour over their trips of kind 'road', fastest first. Returns ([(van, kmh rounded to 1 place)], skipped rows)."""
    known = {row["van"].strip() for row in csv.DictReader(vans_csv)}
    km, minutes, skipped = collections.Counter(), collections.Counter(), 0
    for row in csv.DictReader(trips_csv):
        van = (row.get("van") or "").strip()
        try:
            k, m = float(row["km"]), float(row["minutes"])
        except (TypeError, ValueError):
            skipped += 1
            continue
        if van not in known or m <= 0:
            skipped += 1
            continue
        if row.get("kind", "").strip() == "road":
            km[van] += k
            minutes[van] += m
    speeds = [(van, round(km[van] / (minutes[van] / 60), 1)) for van in minutes]
    return sorted(speeds, key=lambda vs: (-vs[1], vs[0])), skipped


class Retryable(Exception):
    """An error that may go away: a timeout, a 429, a 503."""


def with_retries(call, tries=4, base=0.5, sleep=time.sleep, rand=random.random):
    """Task 6. Runs call() up to `tries` times. Waits base * 2**attempt seconds, times a random factor (jitter), between
    tries. Only Retryable errors are tried again. Returns the result, or raises the last error."""
    for attempt in range(tries):
        try:
            return call()
        except Retryable:
            if attempt == tries - 1:
                raise
            sleep(base * 2 ** attempt * rand())          # full jitter: many clients don't all come back at the same moment


def best_stories(stories, k=5, cutoff=0):
    """Task 7. `stories` is a list of (id, score), and an id can come several times. Keep the highest score of each id, and
    return the k best ids with a score of at least `cutoff`, best first, ties by id."""
    best = {}
    for sid, score in stories:
        if score >= cutoff and score > best.get(sid, float("-inf")):
            best[sid] = score
    return [sid for sid, _ in heapq.nsmallest(k, best.items(), key=lambda s: (-s[1], s[0]))]


# ---------------------------------------------------------------- puzzles

def is_palindrome(text):
    """Task 8. Same forwards and backwards, if you ignore case and everything that is not a letter or a digit.
    Two pointers from both ends: O(n) time, O(1) extra memory."""
    i, j = 0, len(text) - 1
    while i < j:
        if not text[i].isalnum():
            i += 1
        elif not text[j].isalnum():
            j -= 1
        elif text[i].lower() != text[j].lower():
            return False
        else:
            i, j = i + 1, j - 1
    return True


def merge_sorted(a, b):
    """Task 9. Two sorted lists into one sorted list. Two pointers: O(len(a) + len(b))."""
    out, i, j = [], 0, 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            out.append(a[i]); i += 1
        else:
            out.append(b[j]); j += 1
    return out + a[i:] + b[j:]


def count_ships(grid):
    """Task 10. `grid` is a list of strings of '#' and '.'. A ship is a group of '#' cells that touch up, down, left or
    right. A queue (breadth-first search) visits each cell once: O(rows x columns). No recursion, so no RecursionError."""
    rows, cols = len(grid), len(grid[0]) if grid else 0
    seen, ships = set(), 0
    for r in range(rows):
        for c in range(cols):
            if grid[r][c] != "#" or (r, c) in seen:
                continue
            ships += 1
            queue = collections.deque([(r, c)])
            seen.add((r, c))
            while queue:
                y, x = queue.popleft()
                for ny, nx in ((y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)):
                    if 0 <= ny < rows and 0 <= nx < cols and grid[ny][nx] == "#" and (ny, nx) not in seen:
                        seen.add((ny, nx))
                        queue.append((ny, nx))
    return ships


def compress(text):
    """Task 11. 'aaabcccc' -> 'a3b1c4'. If that is not shorter than the text, return the text. One pass: O(n)."""
    parts = [f"{ch}{len(list(group))}" for ch, group in itertools.groupby(text)]
    packed = "".join(parts)
    return packed if len(packed) < len(text) else text


def wildcard_match(pattern, word):
    """Task 12a. '?' stands for exactly one character. O(len(word))."""
    return len(pattern) == len(word) and all(p == "?" or p == w for p, w in zip(pattern, word))


def wildcard_expand(pattern, alphabet="abc"):
    """Task 12b. Every word that the pattern can stand for, one at a time (a generator), in alphabet order.
    There are len(alphabet) ** pattern.count('?') of them, so never build the full list for a long pattern."""
    holes = [i for i, ch in enumerate(pattern) if ch == "?"]
    for fill in itertools.product(alphabet, repeat=len(holes)):
        word = list(pattern)
        for i, ch in zip(holes, fill):
            word[i] = ch
        yield "".join(word)


def wildcard_count(pattern, alphabet_size=26):
    """Task 12c. How many words, without making them."""
    return alphabet_size ** pattern.count("?")


class LRUCache:
    """Task 13. get and put in O(1). When full, put drops the entry that was used longest ago."""

    def __init__(self, capacity):
        self.capacity, self.data = capacity, collections.OrderedDict()

    def get(self, key):
        if key not in self.data:
            return None
        self.data.move_to_end(key)                      # now the most recently used
        return self.data[key]

    def put(self, key, value):
        self.data[key] = value
        self.data.move_to_end(key)
        if len(self.data) > self.capacity:
            self.data.popitem(last=False)               # the oldest end


class IpRanges:
    """Task 14. `ranges` is a list of (network, owner) that don't overlap, such as ('10.1.0.0/16', 'payments').
    owner(ip) returns the owner of the range that holds the address, or None. Sort once (O(n log n)), then each lookup is a
    binary search: O(log n)."""

    def __init__(self, ranges):
        nets = sorted((ipaddress.ip_network(cidr), owner) for cidr, owner in ranges)
        self.starts = [int(net.network_address) for net, _ in nets]
        self.nets = nets

    def owner(self, ip):
        addr = ipaddress.ip_address(ip)
        i = bisect.bisect_right(self.starts, int(addr)) - 1   # the last range that starts at or before the address
        if i >= 0 and addr in self.nets[i][0]:
            return self.nets[i][1]
        return None


def products_except_self(nums):
    """Task 15. out[i] is the product of every number except nums[i], without division (a zero would break it).
    The product of everything to the left, times the product of everything to the right: two passes, O(n)."""
    out, left = [1] * len(nums), 1
    for i, v in enumerate(nums):
        out[i] = left
        left *= v
    right = 1
    for i in range(len(nums) - 1, -1, -1):
        out[i] *= right
        right *= nums[i]
    return out
