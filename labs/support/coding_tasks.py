#!/usr/bin/env python3
"""Practice for the coding round: 7 small scripts and 8 short puzzles, each with tests. Everything here is made up.

    python3 coding_tasks.py             tests your answers (write them in this file, in place of `raise NotImplementedError`)
    python3 coding_tasks.py 3 10        tests only tasks 3 and 10
    python3 coding_tasks.py --answers   tests the model answers in coding_answers.py

Work on one task at a time, out loud, as in the interview: say the task back, write two lines of input and the answer you
expect, say the simple plan, write it, run the tests, then say what it costs in time and memory. Give each one 10 to 25 minutes.
The topics "File tasks that grow" and "Ten puzzles for SRE screens" in the DevOps guide explain the follow-up questions.
"""
import io, sys


# ---------------------------------------------------------------- scripts (write your answers here)

def sessions_per_user(lines, gap=1800):
    """1. Each line: '2026-12-21T10:00:00Z alice login' (time, user, action). A new session starts when a user was quiet for
    more than `gap` seconds. Lines can be out of order, and some are broken.
    Return ({user: number of sessions}, number of lines that could not be read)."""
    raise NotImplementedError


def top_words(lines, n):
    """2a. The n most common words in the lines, as (word, count), most common first, and A to Z when counts are equal.
    A word is lowercase letters and apostrophes; ignore case."""
    raise NotImplementedError


def top_words_cli(argv, out=sys.stdout, err=sys.stderr):
    """2b. The command line `top_words.py FILE N` (argv is [FILE, N]). Print 'count word' lines to `out`.
    Return 0 when done, 1 when the file can't be read (with a message to `err`), 2 for wrong arguments (with a usage line).
    If the file has fewer different words than N, print what there is, and say so on `err`."""
    raise NotImplementedError


def shared_words(files):
    """3. `files` is {file name: list of lines}. Return {word: [file names, A to Z]} for every word that is in two or more
    files, with the words A to Z."""
    raise NotImplementedError


def mini_grep(pattern, files, ignore_case=False, invert=False, count=False):
    """4. A small grep. `files` is {name: list of lines}. Return (output lines, exit code). With several files, each output
    line starts with 'name:'. With count, one line per file with the number of matches. Exit code as grep: 0 if any line
    matched, 1 if none did, 2 for an error such as a bad pattern."""
    raise NotImplementedError


def van_speeds(vans_csv, trips_csv):
    """5. Two CSV files, given as open text files. vans.csv: van,capacity_kg. trips.csv: van,km,minutes,kind.
    For the vans that are in vans.csv, the average speed in km per hour over their trips of kind 'road' (total km / total
    hours), fastest first, then by name. Ignore spaces around a field. Skip trip rows for unknown vans, with numbers that
    can't be read, or with 0 minutes or less, and count them. A van with no road trips left is not listed.
    Return ([(van, km per hour rounded to 1 place)], skipped rows)."""
    raise NotImplementedError


class Retryable(Exception):
    """An error that may go away if you try again: a timeout, a 429, a 503."""


def with_retries(call, tries=4, base=0.5, sleep=None, rand=None):
    """6. Run call() up to `tries` times. Between tries, wait base * 2 ** attempt seconds times rand() (a random factor from
    0 to 1). Only Retryable errors are tried again; any other error goes straight up. After the last try, raise its error.
    `sleep` and `rand` are passed in so that the tests don't have to wait."""
    raise NotImplementedError


def best_stories(stories, k=5, cutoff=0):
    """7. `stories` is a list of (id, score), and one id can come several times. Keep the highest score of each id, and
    return the k best ids whose score is at least `cutoff`, best first, then by id."""
    raise NotImplementedError


# ---------------------------------------------------------------- puzzles

def is_palindrome(text):
    """8. True if the text reads the same both ways when you ignore case and everything that isn't a letter or a digit.
    Try it without building a second string."""
    raise NotImplementedError


def merge_sorted(a, b):
    """9. Two sorted lists into one sorted list, without calling sorted()."""
    raise NotImplementedError


def count_ships(grid):
    """10. `grid` is a list of strings of '#' and '.'. A ship is a group of '#' that touch up, down, left or right.
    How many ships are there? It must also work on a grid of 1,000 x 1,000."""
    raise NotImplementedError


def compress(text):
    """11. 'aaabcccc' -> 'a3b1c4'. If the result is not shorter than the text, return the text itself."""
    raise NotImplementedError


def wildcard_match(pattern, word):
    """12a. '?' stands for exactly one character. Does the word fit the pattern?"""
    raise NotImplementedError


def wildcard_expand(pattern, alphabet="abc"):
    """12b. Every word that the pattern can stand for, in alphabet order. Return an iterator, not a list."""
    raise NotImplementedError


def wildcard_count(pattern, alphabet_size=26):
    """12c. How many words can the pattern stand for? Don't make them."""
    raise NotImplementedError


class LRUCache:
    """13. get(key) returns the value or None. put(key, value) stores it. Both in O(1). When there are more than
    `capacity` keys, drop the one that was used (read or written) longest ago."""

    def __init__(self, capacity):
        raise NotImplementedError

    def get(self, key):
        raise NotImplementedError

    def put(self, key, value):
        raise NotImplementedError


class IpRanges:
    """14. `ranges` is a list of (network, owner) that don't overlap, such as ('10.1.0.0/16', 'payments').
    owner(ip) returns the owner of the range that holds the address, or None. Lookups must be fast for 100,000 ranges."""

    def __init__(self, ranges):
        raise NotImplementedError

    def owner(self, ip):
        raise NotImplementedError


def products_except_self(nums):
    """15. out[i] is the product of all numbers except nums[i]. No division, because a zero would break it."""
    raise NotImplementedError


# ---------------------------------------------------------------- tests

def tests(m):
    """One list of checks for each task. Each check is (what it tests, a function that returns True when it passes)."""
    log = ["2026-12-21T10:00:00Z alice login", "2026-12-21T10:20:00Z alice click", "2026-12-21T11:00:01Z alice click",
           "2026-12-21T09:59:00Z bob login", "broken line", "yesterday bob click", "2026-12-21T09:58:00Z alice login"]
    text = ["The cat and the hat.", "The CAT sat; the dog's bed", "", "and the end"]

    def cli(argv, files=None):
        out, err = io.StringIO(), io.StringIO()
        code = m.top_words_cli(argv, out, err)
        return code, out.getvalue(), err.getvalue()

    import os, tempfile
    tmp = tempfile.NamedTemporaryFile("w", suffix=".txt", delete=False)
    tmp.write("b a b\nc b a\n")
    tmp.close()

    vans = "van,capacity_kg\nV1,800\nV2,1200\nV3,500\n"
    trips = ("van,km,minutes,kind\nV1,30,60,road\nV1,10,30,road\nV2,45,30,road\nV2,5,60,yard\nV9,99,10,road\n"
             "V3,abc,10,road\nV3,20,0,road\n V1 ,20,30,road\n")

    calls = {"n": 0, "waits": []}

    def flaky(fail_times, error):
        def call():
            calls["n"] += 1
            if calls["n"] <= fail_times:
                raise error
            return "ok"
        return call

    def retry(fail_times, error, tries=4):
        calls["n"], calls["waits"] = 0, []
        try:
            return m.with_retries(flaky(fail_times, error), tries=tries, base=0.5, sleep=calls["waits"].append, rand=lambda: 1.0)
        except NotImplementedError:
            raise
        except Exception as e:
            return type(e).__name__

    def lru_story():
        c = m.LRUCache(2)
        c.put("a", 1); c.put("b", 2)
        c.get("a")                     # now b is the oldest
        c.put("c", 3)                  # drops b
        return (c.get("a"), c.get("b"), c.get("c"))

    big = ["#" * 1000] * 1000                     # one ship: a recursive search would go a million calls deep
    made = {}

    def owner(addr):
        if "ip" not in made:
            made["ip"] = m.IpRanges([("10.1.0.0/16", "payments"), ("10.0.0.0/24", "office"), ("192.168.5.0/24", "lab")])
        return made["ip"].owner(addr)

    return {
        1: [("two sessions for alice, one for bob, two bad lines",
             lambda: m.sessions_per_user(log) == ({"alice": 2, "bob": 1}, 2)),
            ("a gap of exactly 1800 seconds keeps the session",
             lambda: m.sessions_per_user(["2026-12-21T10:00:00Z x a", "2026-12-21T10:30:00Z x b"]) == ({"x": 1}, 0)),
            ("an empty log", lambda: m.sessions_per_user([]) == ({}, 0))],
        2: [("top 2 words", lambda: m.top_words(text, 2) == [("the", 5), ("and", 2)]),
            ("ties A to Z", lambda: m.top_words(["b a c a b"], 3) == [("a", 2), ("b", 2), ("c", 1)]),
            ("an apostrophe stays in the word", lambda: ("dog's", 1) in m.top_words(text, 20)),
            ("command line: a real file", lambda: cli([tmp.name, "2"])[:2] == (0, "3 b\n2 a\n")),
            ("command line: fewer words than N", lambda: cli([tmp.name, "10"])[0] == 0 and "only 3" in cli([tmp.name, "10"])[2]),
            ("command line: a missing file gives 1", lambda: cli(["/no/such/file.txt", "3"])[0] == 1),
            ("command line: N that isn't a number gives 2", lambda: cli([tmp.name, "three"])[0] == 2),
            ("command line: no arguments gives 2", lambda: cli([])[0] == 2)],
        3: [("words in two files or more",
             lambda: m.shared_words({"a.txt": ["red blue", "green"], "b.txt": ["Blue sky"], "c.txt": ["green blue"]})
             == {"blue": ["a.txt", "b.txt", "c.txt"], "green": ["a.txt", "c.txt"]}),
            ("a word twice in one file only", lambda: m.shared_words({"a": ["x x"], "b": ["y"]}) == {})],
        4: [("one file, a match", lambda: m.mini_grep("err", {"f": ["ok", "error 1", "ERR 2"]}) == (["error 1"], 0)),
            ("ignore case", lambda: m.mini_grep("err", {"f": ["ok", "error 1", "ERR 2"]}, ignore_case=True) == (["error 1", "ERR 2"], 0)),
            ("two files get names", lambda: m.mini_grep("x", {"a": ["x1"], "b": ["y", "x2"]}) == (["a:x1", "b:x2"], 0)),
            ("invert and count", lambda: m.mini_grep("x", {"a": ["x", "y", "z"]}, invert=True, count=True) == (["2"], 0)),
            ("no match gives 1", lambda: m.mini_grep("zzz", {"a": ["x"]}) == ([], 1)),
            ("a bad pattern gives 2", lambda: m.mini_grep("(", {"a": ["x"]})[1] == 2)],
        5: [("speeds and skipped rows",
             lambda: m.van_speeds(io.StringIO(vans), io.StringIO(trips)) == ([("V2", 90.0), ("V1", 30.0)], 3))],
        6: [("works on the third try, waits 0.5 then 1.0",
             lambda: retry(2, m.Retryable()) == "ok" and calls["waits"] == [0.5, 1.0]),
            ("gives up after 4 tries with the last error", lambda: retry(9, m.Retryable()) == "Retryable" and calls["n"] == 4),
            ("does not retry other errors", lambda: retry(1, ValueError("bad input")) == "ValueError" and calls["n"] == 1)],
        7: [("repeats keep their best score, cutoff, ties by id",
             lambda: m.best_stories([("s1", 10), ("s2", 50), ("s1", 70), ("s3", 50), ("s4", 5), ("s5", 30)], k=3, cutoff=20)
             == ["s1", "s2", "s3"]),
            ("fewer than k", lambda: m.best_stories([("a", 1)], k=5) == ["a"])],
        8: [("a sentence", lambda: m.is_palindrome("Was it a car or a cat I saw?") is True),
            ("not one", lambda: m.is_palindrome("race a car") is False),
            ("empty and only signs", lambda: m.is_palindrome("") and m.is_palindrome("?!"))],
        9: [("two lists", lambda: m.merge_sorted([1, 4, 7], [2, 3, 9, 10]) == [1, 2, 3, 4, 7, 9, 10]),
            ("one empty", lambda: m.merge_sorted([], [1, 2]) == [1, 2]),
            ("equal values", lambda: m.merge_sorted([1, 1], [1]) == [1, 1, 1])],
        10: [("three ships", lambda: m.count_ships(["##..#", "....#", "#...."]) == 3),
             ("an L shape is one ship", lambda: m.count_ships(["#..", "#..", "###"]) == 1),
             ("diagonals don't touch", lambda: m.count_ships(["#.", ".#"]) == 2),
             ("empty grid", lambda: m.count_ships([]) == 0),
             ("one ship of 1,000 x 1,000 cells, without RecursionError", lambda: m.count_ships(big) == 1)],
        11: [("runs", lambda: m.compress("aaabcccc") == "a3b1c4"),
             ("not shorter: keep the text", lambda: m.compress("abc") == "abc"),
             ("empty", lambda: m.compress("") == "")],
        12: [("match", lambda: m.wildcard_match("c?t", "cat") and not m.wildcard_match("c?t", "cart")),
             ("expand in order", lambda: list(m.wildcard_expand("?x?", "ab")) == ["axa", "axb", "bxa", "bxb"]),
             ("expand gives an iterator", lambda: not isinstance(m.wildcard_expand("??", "ab"), list)),
             ("no wildcard", lambda: list(m.wildcard_expand("hi", "ab")) == ["hi"]),
             ("count 50 wildcards at once", lambda: m.wildcard_count("?" * 50) == 26 ** 50)],
        13: [("drops the one used longest ago", lambda: lru_story() == (1, None, 3))],
        14: [("inside a range", lambda: owner("10.1.200.7") == "payments"),
             ("the first address", lambda: owner("10.0.0.0") == "office"),
             ("between two ranges", lambda: owner("10.0.1.1") is None),
             ("before all ranges", lambda: owner("9.255.255.255") is None),
             ("the last address", lambda: owner("192.168.5.255") == "lab")],
        15: [("no zero", lambda: m.products_except_self([1, 2, 3, 4]) == [24, 12, 8, 6]),
             ("one zero", lambda: m.products_except_self([3, 0, 2]) == [0, 6, 0]),
             ("two zeros", lambda: m.products_except_self([0, 5, 0]) == [0, 0, 0])],
    }, lambda: os.unlink(tmp.name)


def main(args):
    if "--answers" in args:
        import coding_answers as m
    else:
        m = sys.modules[__name__]
    wanted = {int(a) for a in args if a.isdigit()}
    checks, cleanup = tests(m)
    passed = failed = todo = 0
    for number, items in checks.items():
        if wanted and number not in wanted:
            continue
        for label, check in items:
            try:
                ok = check()
            except NotImplementedError:
                todo += 1
                print(f"  task {number:2}: not written yet")
                break
            except Exception as e:
                ok = False
                label += f" (stopped with {type(e).__name__}: {e})"
            passed, failed = passed + bool(ok), failed + (not ok)
            print(f"{'ok  ' if ok else 'FAIL'}  task {number:2}: {label}")
    cleanup()
    print(f"\n{passed} passed, {failed} failed, {todo} tasks not written yet")
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
