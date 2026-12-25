// Scenario items of type script: write a command or a small script. Every model answer was run, and result is what it printed.
// checks: {label, re} must match, {label, not} must not match; cs makes a pattern case-sensitive. setup: commands that create the files of the exhibit.
window.SCEN = (window.SCEN || []).concat([
 {
  "id": "sup-s01",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Easy",
  "title": "How many requests for each status code?",
  "scenario": "Write one command line that shows how often each HTTP status code appears in `access.log`, the most frequent one first.",
  "exhibit": "$ cat access.log\n203.0.113.7 - - [21/Dec/2026:14:02:10 +0000] \"GET /cart HTTP/1.1\" 200 500\n198.51.100.4 - - [21/Dec/2026:14:02:11 +0000] \"GET / HTTP/1.1\" 200 812\n203.0.113.7 - - [21/Dec/2026:14:02:11 +0000] \"POST /checkout HTTP/1.1\" 502 157\n192.0.2.15 - - [21/Dec/2026:14:02:12 +0000] \"GET /cart HTTP/1.1\" 304 0\n198.51.100.4 - - [21/Dec/2026:14:02:14 +0000] \"POST /checkout HTTP/1.1\" 504 160\n192.0.2.15 - - [21/Dec/2026:14:02:15 +0000] \"GET /missing.png HTTP/1.1\" 404 153\n192.0.2.15 - - [21/Dec/2026:14:02:19 +0000] \"GET /search?q=500 HTTP/1.1\" 200 2044\n203.0.113.7 - - [21/Dec/2026:14:02:21 +0000] \"GET /search?q=tea HTTP/1.1\" 500 98",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > access.log <<'EOF'\n203.0.113.7 - - [21/Dec/2026:14:02:10 +0000] \"GET /cart HTTP/1.1\" 200 500\n198.51.100.4 - - [21/Dec/2026:14:02:11 +0000] \"GET / HTTP/1.1\" 200 812\n203.0.113.7 - - [21/Dec/2026:14:02:11 +0000] \"POST /checkout HTTP/1.1\" 502 157\n192.0.2.15 - - [21/Dec/2026:14:02:12 +0000] \"GET /cart HTTP/1.1\" 304 0\n198.51.100.4 - - [21/Dec/2026:14:02:14 +0000] \"POST /checkout HTTP/1.1\" 504 160\n192.0.2.15 - - [21/Dec/2026:14:02:15 +0000] \"GET /missing.png HTTP/1.1\" 404 153\n192.0.2.15 - - [21/Dec/2026:14:02:19 +0000] \"GET /search?q=500 HTTP/1.1\" 200 2044\n203.0.113.7 - - [21/Dec/2026:14:02:21 +0000] \"GET /search?q=tea HTTP/1.1\" 500 98\nEOF",
  "hint": "Which field is the status when you split the line at the spaces? Then sort, count, and sort by the count.",
  "checks": [
   {
    "label": "Takes the status field, number 9",
    "re": "\\$9|-f ?9\\b|\\[8\\]"
   },
   {
    "label": "Counts each value",
    "re": "uniq -c|\\]\\+\\+|Counter|\\+= ?1"
   },
   {
    "label": "Sorts before `uniq`, or counts without `uniq`",
    "re": "sort[^|\\n]*\\|\\s*uniq|\\]\\+\\+|Counter|\\+= ?1"
   },
   {
    "label": "Puts the largest count first",
    "re": "sort -\\w*(rn|nr)|sort -r -n|sort -n -r|most_common|reverse=True"
   }
  ],
  "model": "awk '{print $9}' access.log | sort | uniq -c | sort -rn",
  "result": "   3 200\n   1 504\n   1 502\n   1 500\n   1 404\n   1 304",
  "e": "`uniq` compares only lines next to each other, so the first `sort` is needed. Look at the values too: an empty one, or one that isn't a status, comes from a line with another format.",
  "rubric": [
   "Did you look at one line first, to see which field is the status?",
   "Did you say what you do with lines that have another format?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s01"
  ]
 },
 {
  "id": "sup-s02",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Easy",
  "title": "Which paths cause the server errors?",
  "scenario": "Show the paths with the most server errors (status 500 to 599) in `access.log`, with their number, the most frequent first. Leave out the query string, so that `/search?q=tea` counts as `/search`.",
  "exhibit": "$ cat access.log\n203.0.113.7 - - [21/Dec/2026:14:02:10 +0000] \"GET /cart HTTP/1.1\" 200 500\n198.51.100.4 - - [21/Dec/2026:14:02:11 +0000] \"GET / HTTP/1.1\" 200 812\n203.0.113.7 - - [21/Dec/2026:14:02:11 +0000] \"POST /checkout HTTP/1.1\" 502 157\n192.0.2.15 - - [21/Dec/2026:14:02:12 +0000] \"GET /cart HTTP/1.1\" 304 0\n198.51.100.4 - - [21/Dec/2026:14:02:14 +0000] \"POST /checkout HTTP/1.1\" 504 160\n192.0.2.15 - - [21/Dec/2026:14:02:15 +0000] \"GET /missing.png HTTP/1.1\" 404 153\n192.0.2.15 - - [21/Dec/2026:14:02:19 +0000] \"GET /search?q=500 HTTP/1.1\" 200 2044\n203.0.113.7 - - [21/Dec/2026:14:02:21 +0000] \"GET /search?q=tea HTTP/1.1\" 500 98",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > access.log <<'EOF'\n203.0.113.7 - - [21/Dec/2026:14:02:10 +0000] \"GET /cart HTTP/1.1\" 200 500\n198.51.100.4 - - [21/Dec/2026:14:02:11 +0000] \"GET / HTTP/1.1\" 200 812\n203.0.113.7 - - [21/Dec/2026:14:02:11 +0000] \"POST /checkout HTTP/1.1\" 502 157\n192.0.2.15 - - [21/Dec/2026:14:02:12 +0000] \"GET /cart HTTP/1.1\" 304 0\n198.51.100.4 - - [21/Dec/2026:14:02:14 +0000] \"POST /checkout HTTP/1.1\" 504 160\n192.0.2.15 - - [21/Dec/2026:14:02:15 +0000] \"GET /missing.png HTTP/1.1\" 404 153\n192.0.2.15 - - [21/Dec/2026:14:02:19 +0000] \"GET /search?q=500 HTTP/1.1\" 200 2044\n203.0.113.7 - - [21/Dec/2026:14:02:21 +0000] \"GET /search?q=tea HTTP/1.1\" 500 98\nEOF",
  "hint": "Test the status field and not the whole line: the size and the query string can hold 500 too.",
  "checks": [
   {
    "label": "Tests the status field, not the whole line",
    "re": "\\$9 ?(~|>=|>)|\\[8\\]"
   },
   {
    "label": "Doesn't search the whole line for 500",
    "not": "grep[^|]*\\b50\\d"
   },
   {
    "label": "Prints the path, field 7",
    "re": "\\$7|-f ?7|\\[6\\]"
   },
   {
    "label": "Cuts off the query string",
    "re": "\\?"
   },
   {
    "label": "Counts and sorts",
    "re": "uniq -c[\\s\\S]*sort|\\]\\+\\+[\\s\\S]*sort|most_common"
   }
  ],
  "model": "awk '$9 ~ /^5[0-9][0-9]$/ {sub(/\\?.*/, \"\", $7); print $7}' access.log | sort | uniq -c | sort -rn",
  "result": "   2 /checkout\n   1 /search",
  "e": "A plain `grep 500` would also find the line with the size 500 and the search for \"500\", which both have status 200. That is the classic mistake here.",
  "rubric": [
   "Did you test your command on a line that has 500 in another field?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s02"
  ]
 },
 {
  "id": "sup-s03",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Easy",
  "title": "Who still has admin rights?",
  "scenario": "`admins.txt` holds the accounts with admin rights, `employees.txt` the accounts of everyone who still works there. Write one command line that prints the admins who don't work there any more.",
  "exhibit": "$ cat admins.txt\nana\ncarl\nmia\nbackup\n\n$ cat employees.txt\nmia\nana.b\nben\ncarl",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > admins.txt <<'EOF'\nana\ncarl\nmia\nbackup\nEOF\ncat > employees.txt <<'EOF'\nmia\nana.b\nben\ncarl\nEOF",
  "hint": "`grep` can read its patterns from a file. But `ana` also fits `ana.b`, unless the whole line has to be equal.",
  "checks": [
   {
    "label": "Compares the two files",
    "re": "admins\\.txt[\\s\\S]*employees\\.txt|employees\\.txt[\\s\\S]*admins\\.txt"
   },
   {
    "label": "Compares whole lines",
    "re": "-\\w*x|comm|uniq -u|join|set\\("
   },
   {
    "label": "Shows what is missing in the other file",
    "re": "-\\w*v|comm -23|comm -13|uniq -u|not in| - "
   }
  ],
  "model": "grep -vxFf employees.txt admins.txt",
  "result": "ana\nbackup",
  "e": "`-f` reads the patterns from a file, `-F` takes them as plain text, `-x` wants the whole line to be equal, and `-v` turns the result around. `comm -23` does the same, but both files must be sorted. `backup` isn't a person: ask before you remove it.",
  "rubric": [
   "Did you think about `ana` and `ana.b`?",
   "What would you ask before you take the rights away?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s03"
  ]
 },
 {
  "id": "sup-s04",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Easy",
  "title": "One request ID in old and new logs",
  "scenario": "A customer names the request ID `0f5b745a`. The folder holds `app.log`, `app.log.1` and the compressed `app.log.2.gz`. Write one command that finds the ID in all three and shows the file name in front of each line.",
  "exhibit": "$ cat app.log\n14:20:01 INFO  a1b2c3d4 GET /cart 200\n14:21:40 INFO  0f5b745a refund booked\n\n$ cat app.log.1\n14:06:07 ERROR 0f5b745a POST /checkout timeout after 30s calling payments.internal\n14:06:09 INFO  77aa01bc GET / 200\n\n$ zcat app.log.2.gz\n14:05:37 INFO  0f5b745a POST /checkout started\n14:05:38 INFO  90ab12cd GET /cart 200",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > app.log <<'EOF'\n14:20:01 INFO  a1b2c3d4 GET /cart 200\n14:21:40 INFO  0f5b745a refund booked\nEOF\ncat > app.log.1 <<'EOF'\n14:06:07 ERROR 0f5b745a POST /checkout timeout after 30s calling payments.internal\n14:06:09 INFO  77aa01bc GET / 200\nEOF\ncat > app.log.2 <<'EOF'\n14:05:37 INFO  0f5b745a POST /checkout started\n14:05:38 INFO  90ab12cd GET /cart 200\nEOF\ngzip -f app.log.2",
  "hint": "There is a version of `grep` that also reads compressed files.",
  "checks": [
   {
    "label": "Reads compressed files too",
    "re": "zgrep|zcat|gunzip -c|gzip -dc?"
   },
   {
    "label": "Covers all three files",
    "re": "app\\.log\\*|app\\.log[\\s\\S]*app\\.log\\.1[\\s\\S]*app\\.log\\.2"
   },
   {
    "label": "Searches for the ID",
    "re": "0f5b745a"
   }
  ],
  "model": "zgrep -H 0f5b745a app.log*",
  "result": "app.log:14:21:40 INFO  0f5b745a refund booked\napp.log.1:14:06:07 ERROR 0f5b745a POST /checkout timeout after 30s calling payments.internal\napp.log.2.gz:14:05:37 INFO  0f5b745a POST /checkout started",
  "e": "Read the lines by time: the request started at 14:05:37, failed 30 seconds later, and the refund was booked at 14:21:40. With only today's log you would have missed the cause.",
  "rubric": [
   "Did you put the lines in order of time, and tell the story in one sentence?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s04"
  ]
 },
 {
  "id": "sup-s05",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Easy",
  "title": "Watch a log that is replaced at midnight",
  "scenario": "A customer has an error that comes about once a night. Write one command line that watches `app.log` live, shows only lines with `ERROR`, and also saves them in `errors.txt`. At midnight the system renames `app.log` and starts a new, empty one. Your command has to go on after that.",
  "hint": "`tail` has two ways to follow: the open file, or the name. And `grep` holds back its output when it writes into a pipe.",
  "checks": [
   {
    "label": "Follows the name, with a capital `-F`",
    "re": "tail\\s+(-\\w+\\s+)*-\\w*F|--follow=name",
    "cs": true
   },
   {
    "label": "Shows only lines with ERROR",
    "re": "grep[^|]*ERROR|awk[^|]*ERROR",
    "cs": true
   },
   {
    "label": "Writes each line at once",
    "re": "--line-buffered|stdbuf|fflush"
   },
   {
    "label": "Shows and saves",
    "re": "tee\\b"
   }
  ],
  "model": "tail -F app.log | grep --line-buffered ERROR | tee errors.txt",
  "result": "23:59:59 ERROR payment timeout\n00:00:02 ERROR payment timeout     <- written into the new file after midnight",
  "e": "`tail -f` stays with the renamed file and shows nothing more after midnight. `-F` notices the new file. Without `--line-buffered`, `grep` collects a few thousand characters before it passes them on, so the screen and the file stay empty for a long time.",
  "rubric": [
   "Can you say what `-f` would do at midnight?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s05"
  ]
 },
 {
  "id": "sup-s06",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Medium",
  "title": "Failed sign-ins for each user name",
  "scenario": "Count the failed sign-ins for each user name in `auth.log`, the most frequent first. Look closely at the lines before you begin.",
  "exhibit": "$ cat auth.log\nDec 21 14:02:10 web1 sshd[812]: Failed password for root from 203.0.113.9 port 40112 ssh2\nDec 21 14:02:12 web1 sshd[812]: Failed password for invalid user admin from 203.0.113.9 port 40114 ssh2\nDec 21 14:02:15 web1 sshd[815]: Failed password for root from 203.0.113.9 port 40120 ssh2\nDec 21 14:02:19 web1 sshd[816]: Accepted publickey for ana from 198.51.100.20 port 51822 ssh2\nDec 21 14:02:31 web1 sshd[819]: Failed password for invalid user test from 203.0.113.9 port 40133 ssh2\nDec 21 14:02:40 web1 sshd[821]: Failed password for root from 203.0.113.9 port 40140 ssh2\nDec 21 14:03:02 web1 sshd[825]: Failed password for ana from 198.51.100.20 port 51840 ssh2",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > auth.log <<'EOF'\nDec 21 14:02:10 web1 sshd[812]: Failed password for root from 203.0.113.9 port 40112 ssh2\nDec 21 14:02:12 web1 sshd[812]: Failed password for invalid user admin from 203.0.113.9 port 40114 ssh2\nDec 21 14:02:15 web1 sshd[815]: Failed password for root from 203.0.113.9 port 40120 ssh2\nDec 21 14:02:19 web1 sshd[816]: Accepted publickey for ana from 198.51.100.20 port 51822 ssh2\nDec 21 14:02:31 web1 sshd[819]: Failed password for invalid user test from 203.0.113.9 port 40133 ssh2\nDec 21 14:02:40 web1 sshd[821]: Failed password for root from 203.0.113.9 port 40140 ssh2\nDec 21 14:03:02 web1 sshd[825]: Failed password for ana from 198.51.100.20 port 51840 ssh2\nEOF",
  "hint": "The words `invalid user` move the name two fields to the right. What always stands directly after the name?",
  "checks": [
   {
    "label": "Takes only failed sign-ins",
    "re": "Failed"
   },
   {
    "label": "Handles `invalid user`, or counts from the word `from` or from the end",
    "re": "invalid|from|NF"
   },
   {
    "label": "Counts and sorts",
    "re": "uniq -c[\\s\\S]*sort|\\]\\+\\+[\\s\\S]*sort|most_common"
   }
  ],
  "model": "grep 'Failed password' auth.log | sed -E 's/.* for (invalid user )?([^ ]+) from .*/\\2/' | sort | uniq -c | sort -rn",
  "result": "   3 root\n   1 test\n   1 ana\n   1 admin",
  "e": "With `print $9`, two of the names would be \"invalid\". Take the word in front of `from`, or count the fields from the end of the line. On Ubuntu, one line can stand for several: `message repeated 4 times`. Then ask the next question: did one of these addresses get in later?",
  "rubric": [
   "Did you notice the two kinds of lines before you wrote the command?",
   "Did you think of the successful sign-ins too?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s06"
  ]
 },
 {
  "id": "sup-s07",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Medium",
  "title": "Delete old logs, and only those",
  "scenario": "The disk is almost full. Files that end in `.log` in `/var/log/shop`, and in the folders below it, may go when they are older than 14 days. Write two commands: one that shows what would be deleted, and one that deletes it.",
  "hint": "`find` can test the name, the kind and the age. Put the pattern for the name in quotes.",
  "checks": [
   {
    "label": "Names the full folder",
    "re": "find\\s+/var/log/shop"
   },
   {
    "label": "Only files",
    "re": "-type f"
   },
   {
    "label": "The pattern is in quotes",
    "re": "-name\\s+['\"]\\*\\.log['\"]"
   },
   {
    "label": "Older than 14 days",
    "re": "-mtime\\s+\\+1[34]|-mmin\\s+\\+20160"
   },
   {
    "label": "Shows first, then deletes",
    "re": "find[\\s\\S]+find[\\s\\S]*(-delete|rm\\b)"
   },
   {
    "label": "No `rm -rf`",
    "not": "rm\\s+-\\w*r"
   }
  ],
  "model": "find /var/log/shop -type f -name '*.log' -mtime +14 -print\nfind /var/log/shop -type f -name '*.log' -mtime +14 -delete",
  "result": "first command, in a test folder with six files:\n/var/log/shop/b.log\n/var/log/shop/old/c.log\n\nsecond command: prints nothing, and the two files are gone",
  "e": "Both commands have the same tests, so the list shows exactly what will go. The order matters: `find /var/log/shop -delete -name '*.log'` deletes everything, because `find` works from left to right. `find` counts whole days, so `+14` takes files of 15 days or more. `+13` takes everything over 14 days. If a program still has a deleted file open, the space comes back only when it closes the file.",
  "rubric": [
   "Would you ask before you delete on a customer's system?",
   "Do you know why the space may not come back at once?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s07"
  ]
 },
 {
  "id": "sup-s08",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Medium",
  "title": "A JSON log with a broken line",
  "scenario": "`app.jsonl` holds one JSON object per line. Print the paths with a status of 500 or higher, with their number. One line was cut off when the disk was full. Your command mustn't stop there.",
  "exhibit": "$ cat app.jsonl\n{\"time\":\"2026-12-21T14:02:10Z\",\"path\":\"/cart\",\"status\":200,\"ms\":41}\n{\"time\":\"2026-12-21T14:02:11Z\",\"path\":\"/checkout\",\"status\":504,\"ms\":30001}\n{\"time\":\"2026-12-21T14:02:11Z\",\"path\":\"/check\n{\"time\":\"2026-12-21T14:02:14Z\",\"path\":\"/checkout\",\"status\":504,\"ms\":30000}\n{\"time\":\"2026-12-21T14:02:15Z\",\"path\":\"/search\",\"status\":500,\"ms\":12}",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > app.jsonl <<'EOF'\n{\"time\":\"2026-12-21T14:02:10Z\",\"path\":\"/cart\",\"status\":200,\"ms\":41}\n{\"time\":\"2026-12-21T14:02:11Z\",\"path\":\"/checkout\",\"status\":504,\"ms\":30001}\n{\"time\":\"2026-12-21T14:02:11Z\",\"path\":\"/check\n{\"time\":\"2026-12-21T14:02:14Z\",\"path\":\"/checkout\",\"status\":504,\"ms\":30000}\n{\"time\":\"2026-12-21T14:02:15Z\",\"path\":\"/search\",\"status\":500,\"ms\":12}\nEOF",
  "hint": "By default, `jq` stops at the first line that isn't JSON. Read each line as text first, and then try to turn it into JSON.",
  "checks": [
   {
    "label": "Picks by the status field",
    "re": "status"
   },
   {
    "label": "Skips lines that aren't JSON",
    "re": "fromjson\\?|try|grep -E|except"
   },
   {
    "label": "Prints the path without quotes",
    "re": "jq\\s+-\\w*r|--raw-output|print|tr -d"
   },
   {
    "label": "Counts and sorts",
    "re": "uniq -c|Counter|group_by|\\]\\+\\+"
   }
  ],
  "model": "jq -rR 'fromjson? | select(.status >= 500) | .path' app.jsonl | sort | uniq -c | sort -rn",
  "result": "   2 /checkout\n   1 /search",
  "e": "Without `-R` and `fromjson?`, `jq` stops at the broken line, and the last two lines are never counted. Its message names line 4, because it notices the cut only at the next quote. If the status is in quotes, use `(.status | tonumber? // 0) >= 500`. Say how many lines you skipped: one is normal, a thousand is a finding.",
  "rubric": [
   "Did you say what happens with the broken line, and how you would count such lines?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s08"
  ]
 },
 {
  "id": "sup-s09",
  "type": "script",
  "roles": [
   "support",
   "devops"
  ],
  "topics": [
   "scripts"
  ],
  "area": "Shell",
  "level": "Medium",
  "title": "Wait until the service answers",
  "scenario": "After a release, a pipeline should wait until the app is up. Write a shell script that calls the address in `$1`. It tries up to 10 times, waits at most 2 seconds for each answer, and pauses 3 seconds in between. It ends with code 0 as soon as the answer is `200`. If that never happens, it ends with code 1 and a message.",
  "hint": "`curl` can print only the status code, and it has an option for the longest time. Which code does your script end with after the loop?",
  "checks": [
   {
    "label": "Tries more than once, with a limit",
    "re": "for |while |until |--retry"
   },
   {
    "label": "Each try has a time limit",
    "re": "-m ?2|--max-time|--connect-timeout|timeout 2"
   },
   {
    "label": "Tests the status",
    "re": "http_code|-f|--fail"
   },
   {
    "label": "Pauses between the tries",
    "re": "sleep 3|--retry-delay"
   },
   {
    "label": "The address is in quotes",
    "re": "\"\\$(1|url|\\{1\\}|\\{url\\}|URL)\"",
    "cs": true
   },
   {
    "label": "Ends with 1 when it never worked",
    "re": "exit 1"
   }
  ],
  "model": "#!/usr/bin/env bash\nurl=$1\n\nfor try in {1..10}; do\n  code=$(curl -s -o /dev/null -m 2 -w '%{http_code}' \"$url\")\n  if [ \"$code\" = 200 ]; then\n    echo \"up after $try tries\"\n    exit 0\n  fi\n  echo \"try $try: got $code\" >&2\n  sleep 3\ndone\n\necho \"still down after 10 tries: $url\" >&2\nexit 1",
  "result": "the app starts four seconds after the script:\ntry 1: got 000\ntry 2: got 000\nup after 3 tries",
  "e": "Without a time limit, one hanging connection blocks the pipeline for minutes. Without `exit 1`, the script would end with the code of `echo`, which is 0, and the pipeline would go on with a broken app. `000` means that `curl` read no HTTP status. Its exit code says why: 6 unknown name, 7 refused, 28 timeout, 60 a certificate that it doesn't trust.",
  "rubric": [
   "What does your script do if the app answers with a redirect?",
   "Does it print something useful for the person who reads the pipeline's log?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s09"
  ]
 },
 {
  "id": "sup-s10",
  "type": "script",
  "roles": [
   "support",
   "devops",
   "solutions"
  ],
  "imp": {
   "solutions": "less"
  },
  "topics": [
   "scripts",
   "livecoding"
  ],
  "area": "Python",
  "level": "Easy",
  "title": "The first order that arrives twice",
  "scenario": "Orders arrive as a list of IDs. Write a Python function `first_repeat(ids)` that returns the first ID that has been there before, or `None` if there is none. The list can be long, so it should go through it only once.",
  "exhibit": "first_repeat([\"A1\", \"B7\", \"C3\", \"B7\", \"A1\"])  ->  \"B7\"\nfirst_repeat([\"A1\", \"B7\"])                    ->  None\nfirst_repeat([])                              ->  None",
  "hint": "Keep the IDs you have seen in something that answers \"is it in there?\" quickly.",
  "checks": [
   {
    "label": "Uses a set or a dictionary",
    "re": "set\\(\\)|\\{\\}|dict\\("
   },
   {
    "label": "Goes through the list once",
    "re": "for \\w+ in"
   },
   {
    "label": "Doesn't count each ID again and again",
    "not": "\\.count\\("
   },
   {
    "label": "Returns at the first repeat",
    "re": "return \\w+"
   }
  ],
  "model": "def first_repeat(ids):\n    seen = set()\n    for i in ids:\n        if i in seen:\n            return i\n        seen.add(i)\n    return None",
  "result": "first_repeat([\"A1\", \"B7\", \"C3\", \"B7\", \"A1\"])  ->  \"B7\"\nfirst_repeat([\"A1\", \"B7\"])                    ->  None\nfirst_repeat([])                              ->  None",
  "e": "A set finds a value in about the same time, no matter how many it holds. With `ids.count(i)` or a second loop, the work grows with the square of the length: 100,000 IDs already mean billions of steps. Say this without being asked.",
  "rubric": [
   "Did you say your example out loud before you wrote code?",
   "Did you try the empty list?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s10"
  ]
 },
 {
  "id": "sup-s11",
  "type": "script",
  "roles": [
   "support",
   "devops",
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "topics": [
   "scripts",
   "livecoding"
  ],
  "area": "Python",
  "level": "Medium",
  "title": "The slowest paths, with Python",
  "scenario": "Write a Python script that reads `app.jsonl` (its name comes as the first argument) and prints the three paths with the highest average time, with the average and the number of requests. Lines that don't fit are skipped, and their number is printed at the end.",
  "exhibit": "$ cat app.jsonl\n{\"path\": \"/cart\", \"status\": 200, \"ms\": 40}\n{\"path\": \"/checkout\", \"status\": 200, \"ms\": 180}\n{\"path\": \"/cart\", \"status\": 200, \"ms\": 60}\n{\"path\": \"/checkout\", \"status\": 504, \"ms\": 30000}\n{\"path\": \"/search\", \"status\": 200, \"ms\": 220}\n{\"path\": \"/\", \"status\": 200, \"ms\": 12}\n{\"path\": \"/search\", \"st\n{\"path\": \"/search\", \"status\": 200, \"ms\": 260}",
  "setup": "mkdir -p ~/practice && cd ~/practice\ncat > app.jsonl <<'EOF'\n{\"path\": \"/cart\", \"status\": 200, \"ms\": 40}\n{\"path\": \"/checkout\", \"status\": 200, \"ms\": 180}\n{\"path\": \"/cart\", \"status\": 200, \"ms\": 60}\n{\"path\": \"/checkout\", \"status\": 504, \"ms\": 30000}\n{\"path\": \"/search\", \"status\": 200, \"ms\": 220}\n{\"path\": \"/\", \"status\": 200, \"ms\": 12}\n{\"path\": \"/search\", \"st\n{\"path\": \"/search\", \"status\": 200, \"ms\": 260}\nEOF",
  "hint": "Two dictionaries are enough: one adds up the times, one counts the requests.",
  "checks": [
   {
    "label": "Reads line by line, not the whole file at once",
    "re": "for \\w+ in"
   },
   {
    "label": "Doesn't load the whole file",
    "not": "\\.read\\(\\)|readlines\\(\\)"
   },
   {
    "label": "Turns each line into data",
    "re": "json\\.loads"
   },
   {
    "label": "Skips bad lines and goes on",
    "re": "except"
   },
   {
    "label": "Names the errors it catches",
    "not": "except\\s*:"
   },
   {
    "label": "Counts per path",
    "re": "Counter|defaultdict|\\.get\\(|setdefault|not in"
   },
   {
    "label": "Sorts and takes three",
    "re": "(sorted|sort|most_common)[\\s\\S]*3"
   }
  ],
  "model": "import collections, json, sys\n\ntotal, count, skipped = collections.Counter(), collections.Counter(), 0\nwith open(sys.argv[1], encoding=\"utf-8\", errors=\"replace\") as log:\n    for line in log:\n        try:\n            entry = json.loads(line)\n            path, ms = entry[\"path\"], float(entry[\"ms\"])\n            total[path] += ms\n            count[path] += 1\n        except (ValueError, KeyError, TypeError):\n            skipped += 1\n\naverages = sorted(((total[p] / count[p], p) for p in count), reverse=True)\nfor average, path in averages[:3]:\n    print(f\"{average:8.1f} ms {count[path]:4} {path}\")\nprint(f\"{skipped} lines skipped\")",
  "result": " 15090.0 ms    2 /checkout\n   240.0 ms    2 /search\n    50.0 ms    2 /cart\n1 lines skipped",
  "e": "`float()` is inside the `try`, so a time that is missing or isn't a number is skipped too. One request of 30 seconds makes the average of `/checkout` look terrible, although there are only two requests. So print the number too. The next question will be about the 95th percentile: for that, you keep the values and not only the sum.",
  "rubric": [
   "Does it work with an empty file?",
   "Can you say how much memory it needs for a file of 20 GB?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s11"
  ]
 },
 {
  "id": "sup-s12",
  "type": "script",
  "roles": [
   "support",
   "devops",
   "solutions",
   "data-ai"
  ],
  "imp": {
   "solutions": "less",
   "data-ai": "more"
  },
  "topics": [
   "scripts",
   "livecoding"
  ],
  "asks": "coding#stack",
  "area": "Python",
  "level": "Medium",
  "title": "Do the brackets in a config file match?",
  "scenario": "A customer's app doesn't start because of a bracket in a config file. Write a Python function `bracket_error(text)` that returns the number of the line with the first closing bracket that doesn't fit. If all of them fit but one was never closed, it returns the line where that one was opened. If all is well, it returns `None`. Brackets are `()`, `[]` and `{}`.",
  "exhibit": "bracket_error(\"a = [1, 2]\\nb = (3\")       ->  2\nbracket_error(\"{\\n  a: [1, 2)\\n}\")     ->  2\nbracket_error(\"a = [1, (2)]\")           ->  None",
  "hint": "Put each opening bracket on a pile, together with its line. A closing one must fit the top of the pile.",
  "checks": [
   {
    "label": "Uses a pile (stack)",
    "re": "append\\("
   },
   {
    "label": "Takes the top one off",
    "re": "pop\\(\\)|\\[-1\\]"
   },
   {
    "label": "Knows which brackets belong together",
    "re": "[\"']\\)[\"'] ?: ?[\"']\\(|\\(\\)|zip\\("
   },
   {
    "label": "Counts the lines",
    "re": "enumerate|split|\\\\n"
   },
   {
    "label": "Handles a closing bracket on an empty pile",
    "re": "if not |len\\("
   }
  ],
  "model": "def bracket_error(text):\n    pairs, open_ones = {\")\": \"(\", \"]\": \"[\", \"}\": \"{\"}, []\n    for number, line in enumerate(text.split(\"\\n\"), 1):\n        for c in line:\n            if c in \"([{\":\n                open_ones.append((c, number))\n            elif c in pairs:\n                if not open_ones or open_ones.pop()[0] != pairs[c]:\n                    return number\n    return open_ones[-1][1] if open_ones else None",
  "result": "bracket_error(\"a = [1, 2]\\nb = (3\")       ->  2\nbracket_error(\"{\\n  a: [1, 2)\\n}\")     ->  2\nbracket_error(\"a = [1, (2)]\")           ->  None",
  "e": "Counting opening and closing brackets isn't enough: `(]` has one of each. The pile remembers the order. In real files, brackets can also stand inside text or comments, so say that this simple version doesn't know about them.",
  "rubric": [
   "Did you try a closing bracket at the very start?",
   "Did you name what the simple version can't handle?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s12"
  ]
 },
 {
  "id": "sup-s13",
  "type": "script",
  "roles": [
   "support",
   "devops",
   "solutions"
  ],
  "imp": {
   "solutions": "less"
  },
  "topics": [
   "scripts",
   "livecoding"
  ],
  "area": "Python",
  "level": "Medium",
  "title": "How long was the service down?",
  "scenario": "Several alarms reported the same outage, so their times overlap. Write a Python function `downtime(windows)` that gets a list of `(start, end)` in minutes and returns how many minutes the service was down in total. Minutes that several alarms cover count only once.",
  "exhibit": "downtime([(10, 14), (20, 25), (13, 17)])  ->  12\ndowntime([(1, 9), (2, 3)])                ->  8\ndowntime([])                              ->  0",
  "hint": "What becomes easier when the windows are sorted by their start?",
  "checks": [
   {
    "label": "Sorts first, or collects single minutes",
    "re": "sorted?\\(|set\\(\\)|range\\("
   },
   {
    "label": "Handles a window inside another one",
    "re": "max\\(|elif|if [^\\n]*>|update\\(|set\\(\\)"
   },
   {
    "label": "Returns one number",
    "re": "return"
   }
  ],
  "model": "def downtime(windows):\n    total, covered_until = 0, None\n    for start, end in sorted(windows):\n        if covered_until is None or start > covered_until:\n            total += end - start\n            covered_until = end\n        elif end > covered_until:\n            total += end - covered_until\n            covered_until = end\n    return total",
  "result": "downtime([(10, 14), (20, 25), (13, 17)])  ->  12\ndowntime([(1, 9), (2, 3)])                ->  8\ndowntime([])                              ->  0",
  "e": "First 10 to 17, which is 7 minutes, and then 20 to 25, which is 5. The trap is `(1, 9)` with `(2, 3)` inside it. Collecting single minutes in a set is simpler and fine for short times. For timestamps in milliseconds, sort instead.",
  "rubric": [
   "Did you draw the example as lines before you wrote code?",
   "Can you name the cost of the sorting?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s13"
  ]
 },
 {
  "id": "sup-s14",
  "type": "script",
  "roles": [
   "support",
   "devops",
   "solutions"
  ],
  "imp": {
   "solutions": "less"
  },
  "topics": [
   "scripts",
   "api",
   "livecoding"
  ],
  "area": "Python",
  "level": "Harder",
  "title": "Who calls too often?",
  "scenario": "An API allows 3 calls in any 10 seconds for each customer. You have a list of `(second, customer)`, sorted by time. Write a Python function `offenders(calls)` that returns the names of the customers who went over the limit, in the order in which it happened.",
  "exhibit": "calls = [(0, \"ana\"), (1, \"ben\"), (2, \"ana\"), (4, \"ana\"), (9, \"ana\"),\n         (11, \"ben\"), (12, \"ben\"), (13, \"ben\"), (14, \"ben\")]\noffenders(calls)  ->  [\"ana\", \"ben\"]",
  "hint": "Keep the times of the last calls for each customer, and throw away what is 10 seconds old or older.",
  "checks": [
   {
    "label": "Keeps the calls of each customer apart",
    "re": "defaultdict|setdefault|\\{\\}|dict\\("
   },
   {
    "label": "Throws away old times",
    "re": "popleft|pop\\(0\\)|if [^\\n]*(<|>)[^\\n]*10|seconds|for t in"
   },
   {
    "label": "Compares with the limit",
    "re": "len\\([^)]*\\)\\s*>=?\\s*\\w+|> ?3|>= ?4"
   },
   {
    "label": "Names each customer once",
    "re": "not in|set\\(\\)|\\.fromkeys|\\] ?= ?(True|1|now)|list\\(\\w+\\)"
   }
  ],
  "model": "import collections\n\ndef offenders(calls, limit=3, seconds=10):\n    recent, found = collections.defaultdict(collections.deque), {}\n    for now, customer in calls:\n        times = recent[customer]\n        times.append(now)\n        while now - times[0] >= seconds:\n            times.popleft()\n        if len(times) > limit:\n            found[customer] = True\n    return list(found)",
  "result": "calls = [(0, \"ana\"), (1, \"ben\"), (2, \"ana\"), (4, \"ana\"), (9, \"ana\"),\n         (11, \"ben\"), (12, \"ben\"), (13, \"ben\"), (14, \"ben\")]\noffenders(calls)  ->  [\"ana\", \"ben\"]",
  "e": "This is a sliding window: each time goes in once and comes out once, so the work grows with the number of calls. A dictionary keeps the order and names each customer once. With a list, `not in` would search from the start each time. A counter that starts at zero every ten seconds would miss Ben's four calls if a new period began at second 12 or 13.",
  "rubric": [
   "Did you test a customer who stays just below the limit?",
   "Can you explain the difference from a fixed window?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s14"
  ]
 },
 {
  "id": "sup-s15",
  "type": "script",
  "roles": [
   "support",
   "devops",
   "solutions"
  ],
  "imp": {
   "solutions": "more"
  },
  "topics": [
   "scripts",
   "api",
   "livecoding"
  ],
  "area": "Python",
  "level": "Harder",
  "title": "Get all pages, and wait when the API asks you to",
  "scenario": "The API gives at most 100 orders per call. Each answer holds `items` and `next`, the address of the next page or `None`. Sometimes it answers `429` with the header `Retry-After` in seconds. A function `fetch(url)` is given: it returns the status, the headers and the body. Write a Python function `all_orders(fetch)` that returns all orders.",
  "exhibit": "status, headers, body = fetch(\"/orders?limit=100\")\n# 200, {}, {\"items\": [{\"id\": 1}, ...], \"next\": \"/orders?limit=100&after=100\"}\n# 429, {\"Retry-After\": \"2\"}, None",
  "hint": "Go on while there is a next page. After a 429, wait and ask for the same page again, but not for ever.",
  "checks": [
   {
    "label": "Goes on until there is no next page",
    "re": "while"
   },
   {
    "label": "Uses `next` from the answer",
    "re": "next"
   },
   {
    "label": "Handles 429",
    "re": "429"
   },
   {
    "label": "Waits as long as the API asks",
    "re": "Retry-After[\\s\\S]*sleep|sleep\\([^\\n]*Retry-After"
   },
   {
    "label": "Doesn't hide other errors",
    "re": "raise|raise_for_status"
   },
   {
    "label": "Doesn't wait for ever",
    "re": "max|tries|attempt|waits|range\\("
   }
  ],
  "model": "import time\n\ndef all_orders(fetch, url=\"/orders?limit=100\", max_waits=5):\n    orders, waits = [], 0\n    while url:\n        status, headers, body = fetch(url)\n        if status == 429:\n            waits += 1\n            if waits > max_waits:\n                raise RuntimeError(f\"still limited after {max_waits} waits\")\n            time.sleep(int(headers.get(\"Retry-After\", 1)))\n            continue\n        if status != 200:\n            raise RuntimeError(f\"{status} for {url}\")\n        orders += body[\"items\"]\n        url, waits = body[\"next\"], 0\n    return orders",
  "result": "an API with 230 orders that answers the second call with 429:\n230 orders in 4 calls\n\nan API that always answers 500:\nerror: 500 for /orders?limit=100",
  "e": "Three mistakes are common: stopping after the first page because it was full, asking for the next page after a 429 (a hole of 100 orders), and waiting for ever. For a real call, add a timeout too.",
  "rubric": [
   "What happens if a new order arrives while the function runs?",
   "How would you check that you got all of them?"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s15"
  ]
 },
 {
  "id": "sup-s16",
  "type": "script",
  "roles": [
   "support",
   "devops",
   "solutions",
   "data-ai"
  ],
  "imp": {
   "solutions": "less",
   "data-ai": "more"
  },
  "topics": [
   "scripts",
   "deployops",
   "livecoding"
  ],
  "asks": "coding#binsearch",
  "area": "Python",
  "level": "Medium",
  "title": "Which release broke it?",
  "scenario": "The shop works in release 1, and it's broken in release 200. One release in between broke it, and every release after that one is broken too. The function `works(n)` installs release `n` and tells you if the shop works. Each call takes ten minutes. Write a Python function `first_broken(good, bad, works)` that returns the number of the first broken release with as few calls as possible.",
  "exhibit": "first_broken(1, 200, lambda n: n < 137)  ->  137\nfirst_broken(1, 2, lambda n: n < 2)      ->  2",
  "hint": "Which single release tells you the most?",
  "checks": [
   {
    "label": "Tests the release in the middle",
    "re": "// ?2|/ ?2\\b|>> ?1|bisect"
   },
   {
    "label": "Goes on until only one is left",
    "re": "while|bisect|return first_broken\\("
   },
   {
    "label": "Doesn't try one release after the other",
    "not": "for \\w+ in range"
   },
   {
    "label": "Returns a release",
    "re": "return \\w+"
   }
  ],
  "model": "def first_broken(good, bad, works):\n    while bad - good > 1:\n        middle = (good + bad) // 2\n        if works(middle):\n            good = middle\n        else:\n            bad = middle\n    return bad",
  "result": "first_broken(1, 200, lambda n: n < 137)  ->  137\nfirst_broken(1, 2, lambda n: n < 2)      ->  2",
  "e": "Each call halves the range, so 8 calls are enough. One after the other can take 198 calls: 33 hours in place of 80 minutes. `git bisect` does the same with commits. It only works if every later release is broken too. When the fault comes and goes, test each release several times, or you throw away the wrong half.",
  "rubric": [
   "Did you say which release is surely good, and which is surely broken?",
   "How many calls do 1,000 releases need? (10)"
  ],
  "basis": "original",
  "from": [
   "support-reports:sup-s16"
  ]
 }
]);
