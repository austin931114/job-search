# Labs for support interviews

Small exercises for your own computer. They need Python 3, `curl` and `openssl`, and nothing else to install (`jq` is optional). Everything in them is made up.

Do each task out loud: say what you expect, run it, then say what the result means. The explanations belong to the study site, in the section "Practice on your own computer" (`guide.html#sup-labs`).

## 1. Logs: `make_log.py`

```bash
python3 make_log.py             # writes the folder practice-logs
python3 make_log.py --answers   # the answers, for later
```

Fields in `access.log`: 1 address, 4 time, 6 method, 7 path, 9 status, second to last: milliseconds, last: request ID.

1. How many requests are there for each status code?
2. Which path has the most 5xx errors?
3. From when to when do the 504 errors run?
4. Which address gets the most 429 answers?
5. Take the first checkout with a 504. Find its request ID in `app.jsonl`, and say why it failed.
6. What are the median, the 95th percentile and the average response time of `/checkout`? Why are the last two so different?
7. How many lines don't fit the format, in both files?
8. In `auth.log`, count the failed sign-ins for each user. Then look for a success that worries you.
9. The two logs show different times for the same request. Why?
10. Write a script that prints the share of server errors (5xx) for every minute and marks each minute above 5%. Try it on an empty file too.

## 2. A web server that misbehaves: `web_lab.py`

```bash
python3 web_lab.py              # leave it running, and open a second terminal
curl -i http://localhost:8700/me
```

1. `/flaky`: call it 20 times. What do the failures have in common?
2. `/limited`: call it 7 times quickly. What does the answer ask you to do?
3. `/orders?limit=500`: how many orders come back? How many are there?
4. `/login`, `/me`, `/admin`: explain the 401 and the 403. Then make `/me` work with curl.
5. `/old`: send a POST with `-d a=1` (not with `-X POST`) and follow the redirect. Why does it end in a 405? Try `/old?code=308`.
6. `/price`: get a 304.
7. `/slow?seconds=8`: make curl give up after 2 seconds. What is its exit code?
8. Webhooks: run `python3 web_lab.py hook good`, then `rewritten`, `old` and `twice`. Explain all four answers.
9. Open <http://localhost:8700/> in a browser, with the developer tools open. Explain why three of the four buttons fail, and why `curl` gets an answer every time.

If another program uses port 8700 or 8701, change the two numbers at the top of the file.

## 3. Certificates

[badssl.com](https://badssl.com/) runs sites with broken certificates for tests.

1. Run `curl -sS https://expired.badssl.com/`, then the same for `wrong.host.badssl.com` and `untrusted-root.badssl.com`. Which words tell you what is wrong?
2. Show the end date of the first one: `openssl s_client -connect expired.badssl.com:443 -servername expired.badssl.com </dev/null 2>/dev/null | openssl x509 -noout -subject -enddate`
3. Try `incomplete-chain.badssl.com` with a browser, with curl and with Python. Do they agree? Why not?

## 4. Coding round: `coding_tasks.py`

```bash
python3 coding_tasks.py             # tests your answers
python3 coding_tasks.py 2 10        # only tasks 2 and 10
python3 coding_tasks.py --answers   # tests the model answers in coding_answers.py
```

Write each answer in `coding_tasks.py`, in place of `raise NotImplementedError`, then run the tests. Open `coding_answers.py` only after you tried. Each task should take 10 to 25 minutes. Say the plan and its cost (time and memory) out loud before you write, as in the interview.

Scripts (about half of the reported coding tasks, and most of them outside Google, Meta, Apple and Bloomberg):

1. Sessions per user from an activity log, with lines out of order and broken lines.
2. The N most common words, then the same as a command line tool that handles a missing file and a wrong N.
3. The words that are in two or more files (an inverted index).
4. A small grep: ignore case, invert, count, and grep's exit codes.
5. Join two CSV files and compute a formula per key, skipping bad rows.
6. Call something again after a failure, with exponential backoff and jitter, and only for errors that may go away.
7. The k best stories after removing repeats.

Puzzles (asked most often at large tech companies):

8. Palindrome with two pointers. 9. Merge two sorted lists. 10. Count ships on a grid (breadth-first search), 1,000 by 1,000. 11. Compress runs of letters. 12. Wildcards: match, list every word, count them. 13. An LRU cache. 14. Find the owner of an IP address among sorted ranges (binary search). 15. Product of all numbers except this one.

The study site explains the follow-up questions in the DevOps guide topics "File tasks that grow", "Too big for one machine" and "Ten puzzles for SRE screens" (`interview.html?guide=devops`).
