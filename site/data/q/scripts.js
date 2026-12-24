// Quiz questions, primary topic Log files and small scripts. Original practice questions written from the source in s.
// Fields: as in the other question files. x is an exhibit, such as a log, a table or a script.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "scr-01",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "Someone asks for the number of requests per status code in this access log. The status is field 9. Which command prints that count, largest first?",
  "x": "203.0.113.7 - - [22/Dec/2026:10:00:01 +0000] \"GET /orders HTTP/1.1\" 200 1542\n198.51.100.4 - - [22/Dec/2026:10:00:04 +0000] \"POST /checkout HTTP/1.1\" 502 157",
  "o": [
   "`awk '{print $9}' access.log | sort | uniq -c | sort -rn`",
   "`awk '{print $9}' access.log | uniq -c | sort -rn`",
   "`grep -c '$9' access.log | sort -rn`",
   "`sort access.log | uniq -c | sort -rn | awk '{print $9}'`"
  ],
  "a": [
   0
  ],
  "e": "Take the column, sort it, count the repeats, sort by the count. Learn the ending by heart: `sort | uniq -c | sort -rn`. It answers most \"which one happens most?\" questions about a log, because you only change the column in front of it.",
  "w": [
   "",
   "`uniq` only merges lines that are next to each other. Without `sort` first, the same status shows up several times with small counts.",
   "`grep -c` searches for the text `$9`. It knows nothing about columns, and it prints one number.",
   "Whole log lines are almost never equal, so every count is 1. And `uniq -c` adds a column in front, so field 9 is no longer the status."
  ],
  "s": "https://www.gnu.org/software/coreutils/manual/html_node/uniq-invocation.html",
  "from": [
   "support-reports:scr-01",
   "linux-interview:lin-48"
  ]
 },
 {
  "id": "scr-02",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A colleague counts errors with `grep -c 500 access.log` and reports 3. You count the lines where the status field is 500 and get 1. Who is right?",
  "x": "203.0.113.7 - - [22/Dec/2026:10:00:02 +0000] \"GET /orders/17 HTTP/1.1\" 200 500\n203.0.113.9 - - [22/Dec/2026:10:00:09 +0000] \"GET /orders/500 HTTP/1.1\" 404 98\n203.0.113.7 - - [22/Dec/2026:10:01:15 +0000] \"GET /search HTTP/1.1\" 500 212",
  "o": [
   "You are. `grep` also matched a 500-byte reply and an order number",
   "Your colleague is. `awk` skips the lines that contain quotes or brackets",
   "Both are. `grep` counts words and `awk` counts lines",
   "Neither is. The log must be sorted before you count"
  ],
  "a": [
   0
  ],
  "e": "`grep` finds the text anywhere in the line. Here 500 is a size, part of an address and one real status. Compare the field instead: `awk '$9 == 500' access.log | wc -l`. A wrong count sends the whole investigation the wrong way, so say why you compare the field.",
  "w": [
   "",
   "`awk` splits each line at the spaces and doesn't care about quotes. It read every line.",
   "`grep -c` counts matching lines, not words.",
   "Sorting matters for `uniq`. A plain count doesn't need it."
  ],
  "s": "https://man7.org/linux/man-pages/man1/grep.1.html",
  "from": [
   "support-reports:scr-02"
  ]
 },
 {
  "id": "scr-03",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "Users report errors. In this log format the path is field 7 and the status is field 9. Which command lists the paths with the most 5xx replies?",
  "o": [
   "`awk '$9 ~ /^5/ {print $7}' access.log | sort | uniq -c | sort -rn | head`",
   "`awk '$9 = 5 {print $7}' access.log | sort | uniq -c | sort -rn | head`",
   "`grep 5 access.log | awk '{print $7}' | head`",
   "`awk '{print $7}' access.log | sort | uniq -c | sort -rn | head`"
  ],
  "a": [
   0
  ],
  "e": "`$9 ~ /^5/` means that field 9 starts with a 5. The rest is the usual count. Change `$7` to `$1`, and the same line shows which client gets the errors.",
  "w": [
   "",
   "One `=` sets field 9 to 5 instead of testing it. That counts as true on every line, so every path is printed.",
   "This keeps any line with a 5 in it, such as an IP address or a time, and it doesn't count anything.",
   "This ranks the busiest paths. It says nothing about errors."
  ],
  "s": "https://www.gnu.org/software/gawk/manual/html_node/Regexp-Usage.html",
  "from": [
   "support-reports:scr-03"
  ]
 },
 {
  "id": "scr-04",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A nightly script runs `mysqldump shop | gzip > shop.sql.gz` and checks `$?` right after it. Last night the dump failed halfway, but the script reported success. Why?",
  "o": [
   "`$?` shows only the last command in the pipe, and `gzip` worked",
   "`mysqldump` always exits with 0, even when the dump fails halfway",
   "`$?` only works for commands that are built into the shell",
   "The `>` writes the file and then sets `$?` back to 0"
  ],
  "a": [
   0
  ],
  "e": "By default, a pipeline ends with the status of its last command. `gzip` compressed what it got, so the result was 0. Put `set -o pipefail` at the top of a `bash` script: then the pipeline fails if any command in it fails. Plain `sh` on Ubuntu 24.04 and older doesn't know this setting. Check the size of the file as well, because a status of 0 is no proof of a good backup. `set -e` alone does not help, because the pipeline counts as a success. The best test of a backup is still to restore it.",
  "w": [
   "",
   "It does report a failure in its exit status. The pipe hides that status.",
   "It holds the status of the last command of any kind.",
   "A redirection that works doesn't change the status of the command."
  ],
  "s": "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html",
  "from": [
   "support-reports:scr-04",
   "exam-course-2026-12-23:xlin-09"
  ]
 },
 {
  "id": "scr-05",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "more"
  },
  "q": "This script prints \"exit code 0\" every night, even when the backup fails. What is wrong?",
  "x": "/opt/backup.sh\necho \"backup finished\"\necho \"exit code $?\"",
  "o": [
   "`$?` holds the status of the first `echo`, not of the backup",
   "`$?` works only inside an `if`",
   "The script needs `sudo` to read the exit code of another program",
   "Double quotes stop the shell from filling in `$?`"
  ],
  "a": [
   0
  ],
  "e": "Every command overwrites `$?`. Save it at once: `/opt/backup.sh; rc=$?`. Then print `$rc` and end with `exit $rc`, so that the tool that started the script can see the failure. cron itself doesn't look at the code. It only mails what the script prints.",
  "w": [
   "",
   "It works anywhere in a script.",
   "The status belongs to your own shell, so no extra rights are needed.",
   "Single quotes would. Inside double quotes the shell still fills it in."
  ],
  "s": "https://www.gnu.org/software/bash/manual/html_node/Special-Parameters.html",
  "from": [
   "support-reports:scr-05"
  ]
 },
 {
  "id": "scr-06",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "A script loops with `for f in $(ls *.log)`. It breaks on a file named `app error.log`. What is the best fix?",
  "o": [
   "Loop with `for f in *.log`, and write `\"$f\"` in quotes",
   "Loop with `for f in \"$(ls *.log)\"`, so that the names are in quotes",
   "Rename the file before the script runs",
   "Use `ls -1`, so that each file is on its own line"
  ],
  "a": [
   0
  ],
  "e": "The shell splits the output of `ls` at every space, so one name becomes two words. A pattern such as `*.log` gives each name whole, and the quotes around `\"$f\"` keep it whole when you use it. If no file matches, the loop runs once with the text `*.log`. A first line such as `[ -e \"$f\" ] || continue` catches that.",
  "w": [
   "",
   "In quotes, the whole list becomes one single word, so the loop runs only once.",
   "That hides the bug until the next odd name arrives.",
   "The shell still splits the text at spaces, whatever `ls` prints."
  ],
  "s": "https://www.shellcheck.net/wiki/SC2045",
  "from": [
   "support-reports:scr-06"
  ]
 },
 {
  "id": "scr-07",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "You watch a log with `tail -f app.log`. At midnight `app.log` is renamed and a new `app.log` is created. After that your screen stays silent, although the app writes to the new file. What do you use?",
  "o": [
   "`tail -F`, which follows the name and opens the new file",
   "`tail -n 0 -f`, which starts at the end of the file and waits for new lines",
   "`cat app.log`, which reads the whole file",
   "`tail -f app.log.1`, which follows the old file"
  ],
  "a": [
   0
  ],
  "e": "`-f` holds on to the file it opened, even after the rename. `-F` follows the name, so it notices the new file and opens it. The same idea explains an app that keeps writing to the old file after a rotation: it still has that file open.",
  "w": [
   "",
   "That only skips old lines. It still follows the renamed file.",
   "It prints the file once and stops.",
   "That is the renamed file, and the app now writes to the new one."
  ],
  "s": "https://man7.org/linux/man-pages/man1/tail.1.html",
  "from": [
   "support-reports:scr-07"
  ]
 },
 {
  "id": "scr-08",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "The error happened three days ago. The folder holds `app.log`, `app.log.1`, `app.log.2.gz` and `app.log.3.gz`. What is the quickest way to search all of them for one request ID?",
  "o": [
   "`zgrep 'r-83' app.log*`, which reads plain and compressed files",
   "`grep 'r-83' app.log*`, which unpacks compressed files by itself",
   "`tail -f app.log*`, which shows old lines too",
   "`gunzip` first, because compressed logs can't be searched"
  ],
  "a": [
   0
  ],
  "e": "Old logs are often compressed to save space. `zgrep` unpacks them on the fly and leaves the files as they are. For other tools, `gunzip -c app.log.2.gz | awk ...` does the same, on Linux and on a Mac.",
  "w": [
   "",
   "Plain `grep` sees only compressed bytes in the `.gz` files, so it misses what is inside.",
   "It shows the last lines of each file and then waits for new ones.",
   "They can, with `zgrep`. Unpacking also needs disk space that a troubled server may not have."
  ],
  "s": "https://manpages.debian.org/trixie/gzip/zgrep.1.en.html",
  "from": [
   "support-reports:scr-08"
  ]
 },
 {
  "id": "scr-09",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "Engineering wants the lines between 10:00 and 10:15 UTC. Each line of the log starts with a time such as `2026-12-22T10:00:03Z`. Which command works?",
  "o": [
   "`awk '$1 >= \"2026-12-22T10:00\" && $1 < \"2026-12-22T10:15\"' app.log`",
   "`sed -n '/2026-12-22T10:00:00Z/,/2026-12-22T10:15:00Z/p' app.log`",
   "`awk '$1 >= \"10:00\" && $1 < \"10:15\"' app.log`",
   "`grep -E '2026-12-22T10:00|2026-12-22T10:15' app.log`"
  ],
  "a": [
   0
  ],
  "e": "A time that is written from the year down to the second sorts the same way as text, so a plain text comparison finds the window. That is one reason to log times in this format. A time such as `22/Dec/2026:10:00:03` doesn't sort like that.",
  "w": [
   "",
   "It starts only if a line has exactly the time 10:00:00. If no line has it, nothing is printed.",
   "The field starts with the date. As text, \"2026\" is never smaller than \"10:15\", so this prints nothing.",
   "This finds the lines of two minutes only, 10:00 and 10:15. Everything between them is missing."
  ],
  "s": "https://www.gnu.org/software/gawk/manual/html_node/Comparison-Operators.html",
  "from": [
   "support-reports:scr-09"
  ]
 },
 {
  "id": "scr-10",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "An app writes one JSON object per line. Which command counts the replies with status 500 and up by path?",
  "x": "{\"ts\":\"2026-12-22T14:02:07Z\",\"status\":500,\"path\":\"/checkout\",\"ms\":812}\n{\"ts\":\"2026-12-22T14:02:09Z\",\"status\":200,\"path\":\"/orders\",\"ms\":35}",
  "o": [
   "`jq -r 'select(.status >= 500) | .path' app.log | sort | uniq -c | sort -rn`",
   "`jq '.status >= 500' app.log | sort | uniq -c | sort -rn`",
   "`awk '$9 >= 500 {print $7}' app.log | sort | uniq -c | sort -rn`",
   "`jq -r '.path | select(.status >= 500)' app.log | sort | uniq -c | sort -rn`"
  ],
  "a": [
   0
  ],
  "e": "`jq` reads fields by name. `select` keeps the lines that pass the test, and `-r` prints plain text without quotes. The order of the fields doesn't matter, which is the point of logs in JSON. If the log writes the status in quotes, use `(.status | tonumber? // 0) >= 500`, because `jq` sorts every text after every number.",
  "w": [
   "",
   "This prints `true` or `false` for each line. You learn how many errors there are, but not on which path.",
   "These lines have no numbered columns like an access log.",
   "After `.path`, only the path is left, and a path has no status. `jq` prints an error for every line."
  ],
  "s": "https://jqlang.org/manual/",
  "from": [
   "support-reports:scr-10"
  ]
 },
 {
  "id": "scr-11",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "A `jq` command on a log prints two results and stops. What happened, and how do you get past it?",
  "x": "$ jq -r '.path' app.log\n/checkout\n/orders\njq: parse error: Invalid numeric literal at line 3, column 9",
  "o": [
   "Line 3 isn't JSON. Use `jq -rR 'fromjson? | .path'` to skip it",
   "The file is too large for `jq`. Split it first, and join the results later",
   "The field needs another form. Use `jq -r '.[\"path\"]'` instead",
   "The log is damaged. Ask the customer to send it again"
  ],
  "a": [
   0
  ],
  "e": "Real logs mix formats: a start-up message, a stack trace, half a line after a crash. `-R` reads each line as text, and `fromjson?` parses it and ignores a failure. Count what you skip, so that nobody takes the number for complete.",
  "w": [
   "",
   "The message names a line and a column. It says nothing about size.",
   "Both forms mean the same, and the first two lines worked.",
   "Only one line is odd. The others are fine."
  ],
  "s": "https://jqlang.org/manual/",
  "from": [
   "support-reports:scr-11"
  ]
 },
 {
  "id": "scr-12",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "more"
  },
  "q": "Your Python script must count error codes in a 20 GB log on a server with 4 GB of memory. `log` is the open file. Which loop works?",
  "o": [
   "`for line in log:`",
   "`for line in log.readlines():`",
   "`for line in log.read().split(\"\\n\"):`",
   "`for line in list(log):`"
  ],
  "a": [
   0
  ],
  "e": "A loop over the file object reads a little at a time, so memory stays flat whatever the size of the file. Open it with `with open(path) as log:`, so that it is closed even after an error. Saying this without being asked shows that you have worked with real logs.",
  "w": [
   "",
   "`readlines()` builds a list of every line in memory first.",
   "`read()` loads all 20 GB before the split even starts.",
   "`list()` also reads every line into memory first."
  ],
  "s": "https://docs.python.org/3/tutorial/inputoutput.html",
  "from": [
   "support-reports:scr-12"
  ]
 },
 {
  "id": "scr-13",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "What does this print?",
  "x": "from collections import Counter\n\ncodes = [\"200\", \"502\", \"200\", \"500\", \"502\", \"502\"]\nprint(Counter(codes).most_common(2))",
  "o": [
   "`[('502', 3), ('200', 2)]`",
   "`[('200', 2), ('502', 3)]`",
   "`{'502': 3, '200': 2}`",
   "`['502', '200']`"
  ],
  "a": [
   0
  ],
  "e": "`Counter` counts the items, and `most_common(2)` returns the two largest. It is the Python version of `sort | uniq -c | sort -rn | head -2`. If you forget the name in an interview, a dictionary does the same job: `counts[code] = counts.get(code, 0) + 1`.",
  "w": [
   "",
   "That is the order of first appearance. `most_common` puts the largest count first.",
   "`most_common` returns a list of pairs, not a dictionary.",
   "Each item comes with its count."
  ],
  "s": "https://docs.python.org/3/library/collections.html",
  "from": [
   "support-reports:scr-13"
  ]
 },
 {
  "id": "scr-14",
  "t": "scripts",
  "topics": [
   "scripts",
   "livecoding"
  ],
  "roles": [
   "support",
   "solutions",
   "devops"
  ],
  "imp": {
   "support": "less",
   "solutions": "more",
   "devops": "less"
  },
  "q": "Your script reads the status with `line.split()[8]`. It works on a test file. On the real log it stops with `IndexError: list index out of range`. What is the best change?",
  "o": [
   "Skip lines with too few fields, and count them",
   "Put the whole loop inside `try`, with `except: pass`",
   "Use `[7]`, because the real log has one field less",
   "Delete the broken lines from the log by hand"
  ],
  "a": [
   0
  ],
  "e": "Real logs contain empty lines, cut off lines and stray messages. A script for support work should survive them and report them: \"4,211 lines counted, 3 skipped\". Then everyone knows how far to trust the number.",
  "w": [
   "",
   "The first bad line then ends the loop, and nobody is told that the count is incomplete.",
   "Most lines have the field. A new index breaks the good lines.",
   "You can't do that in a log that keeps growing, and you would be changing evidence."
  ],
  "s": "https://docs.python.org/3/tutorial/errors.html",
  "from": [
   "support-reports:scr-14"
  ]
 },
 {
  "id": "scr-15",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "You want the text between the first pair of quotes, which is the request. This prints far too much. Why?",
  "x": "line = '203.0.113.7 \"GET /a HTTP/1.1\" 200 \"https://ref.example/\" \"curl/8.14\"'\nprint(re.search(r'\"(.*)\"', line).group(1))",
  "o": [
   "`.*` runs up to the last quote. Use `\"([^\"]*)\"`",
   "`group(1)` returns the whole line. Use `group(0)`",
   "`re.search` needs the `re.IGNORECASE` flag",
   "The `r` in front stops the pattern from working"
  ],
  "a": [
   0
  ],
  "e": "`*` is greedy: it matches as much text as it can. `[^\"]*` means any characters except a quote, so the match ends at the next quote. `.*?`, the version that takes as little as possible, works here too.",
  "w": [
   "",
   "`group(0)` is the whole match, quotes included. `group(1)` is the part in brackets.",
   "The pattern contains no letters, so upper and lower case don't matter.",
   "The `r` keeps backslashes as they are. It is good practice."
  ],
  "s": "https://docs.python.org/3/library/re.html",
  "from": [
   "support-reports:scr-15"
  ]
 },
 {
  "id": "scr-16",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "The disk is full. You run `du -h --max-depth=1 /var | sort -rn` and get this list. What do you change?",
  "x": "900K  /var/tmp\n40M   /var/cache\n16G   /var\n12G   /var/log\n3.4G  /var/lib",
  "o": [
   "Use `sort -rh`, which understands K, M and G",
   "Use `sort -r`, which compares the text",
   "Run `du` again, because the first run was cached",
   "Nothing, because the list is sorted by the number of files"
  ],
  "a": [
   0
  ],
  "e": "`-n` reads only the number, so 900 comes before 12. `-h` reads the unit too. The line to know for a full disk is `du -h --max-depth=1 /var | sort -rh | head`. On a Mac, write `du -h -d 1`.",
  "w": [
   "",
   "900K still comes first, because its text starts with a 9.",
   "The sizes are right. Only the order is wrong.",
   "`du` shows disk space, not the number of files."
  ],
  "s": "https://man7.org/linux/man-pages/man1/sort.1.html",
  "from": [
   "support-reports:scr-16"
  ]
 },
 {
  "id": "scr-17",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A health check contains this line. The site returns HTTP 500, but the check prints OK. Why?",
  "x": "curl -s https://shop.example.com/health > /dev/null && echo OK",
  "o": [
   "`curl` exits with 0 for any HTTP reply. Add `-f`",
   "`-s` hides the error, so remove it",
   "`&&` always runs the next command, so use `;`",
   "The reply goes to `/dev/null`, so `curl` can't see the status"
  ],
  "a": [
   0
  ],
  "e": "For `curl`, a 500 is a finished exchange. The exit code says whether the transfer worked, not whether the answer was good. With `-f` it exits with 22 for 400 and above. Or read the number itself: `curl -s -o /dev/null -w '%{http_code}' URL`.",
  "w": [
   "",
   "`-s` hides the progress bar and messages. The exit code stays the same.",
   "It is the other way round. `&&` runs the next command only after an exit code of 0, and `;` always runs it.",
   "That only throws the body away."
  ],
  "s": "https://curl.se/docs/manpage.html",
  "from": [
   "support-reports:scr-17"
  ]
 },
 {
  "id": "scr-18",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "A check should warn when more than 10 jobs are waiting. It warns at 3 jobs, and a file named `10` appears in the folder. What is wrong?",
  "x": "if [ $count > 10 ]; then echo \"too many jobs\"; fi",
  "o": [
   "`>` writes to a file here. Use `-gt`",
   "The variable needs two dollar signs",
   "`if` needs `==` to compare two numbers",
   "The script runs as the wrong user"
  ],
  "a": [
   0
  ],
  "e": "`> 10` sends the output to a file called 10. What is left, `[ 3 ]`, is true because the text isn't empty. Write `if [ \"$count\" -gt 10 ]` or `if (( count > 10 ))`.",
  "w": [
   "",
   "`$$` is the process ID of the shell.",
   "`==` tests whether two texts are the same.",
   "The user has nothing to do with it. The file named `10` is the clue."
  ],
  "s": "https://www.shellcheck.net/wiki/SC2073",
  "from": [
   "support-reports:scr-18"
  ]
 },
 {
  "id": "scr-19",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A customer gives you the request ID from an error page. You have the access log, the app log and the database log. What is the most useful first step?",
  "o": [
   "Search every log for that ID, and put the hits in order of time",
   "Read the app log from the top until something looks wrong",
   "Search for the word ERROR in the app log, and fix the first one you find",
   "Restart the app and ask the customer to try again"
  ],
  "a": [
   0
  ],
  "e": "One ID follows one request through every layer. The last log that has it tells you how far the request got. If no log has it, the request may never have arrived. First check the time, all servers and the old files, and whether the app logs the ID at all. `grep -rn 'r-83' /var/log/app/` searches a whole folder and prints the file and the line.",
  "w": [
   "",
   "A busy log has thousands of lines a minute. Start from the one thing that is unique.",
   "Logs hold many errors that have nothing to do with this case.",
   "A restart can destroy evidence, and you still don't know the cause."
  ],
  "s": "https://sre.google/sre-book/effective-troubleshooting/",
  "from": [
   "support-reports:scr-19"
  ]
 },
 {
  "id": "scr-20",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "The load balancer logged a 500 at 14:02. The app server's log has nothing at 14:02, but it shows a stack trace at 09:02. What do you check?",
  "o": [
   "The time zones of the two logs",
   "The disk, because the app must have stopped writing",
   "The load balancer, because it sends requests late",
   "Nothing, because the two can't be related"
  ],
  "a": [
   0
  ],
  "e": "Five hours is the difference between UTC and US Eastern time in winter. A gap of whole hours points to a time zone. For a gap of seconds, first check whether one log writes the start of a request and the other its end. If the gap is the same for every request, a clock is wrong. Always write the zone when you give someone a time.",
  "w": [
   "",
   "The app wrote a stack trace, so it was writing.",
   "A load balancer doesn't hold a request for five hours.",
   "They are exactly five hours apart. That is too neat to ignore."
  ],
  "s": "https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html",
  "from": [
   "support-reports:scr-20"
  ]
 },
 {
  "id": "scr-21",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "You want to delete old logs with `find /var/log/app -name '*.log' -mtime +30 -delete`. What do you do first?",
  "o": [
   "Run it without `-delete` and read the list",
   "Move `-delete` right behind the path, so that it runs faster",
   "Run it as root, so that nothing is skipped",
   "Add `-f`, so that it doesn't ask"
  ],
  "a": [
   0
  ],
  "e": "Without `-delete`, `find` prints what would go. Also check whether a program still has one of the files open, because the space comes back only after it closes the file.",
  "w": [
   "",
   "`find` works from left to right. That would delete everything under the path, before any test.",
   "More rights only make a mistake bigger.",
   "`-f` belongs to `rm`. `find -delete` never asks anyway."
  ],
  "s": "https://man7.org/linux/man-pages/man1/find.1.html",
  "from": [
   "support-reports:scr-21"
  ]
 },
 {
  "id": "scr-22",
  "t": "scripts",
  "topics": [
   "scripts",
   "livecoding"
  ],
  "roles": [
   "support",
   "solutions",
   "devops"
  ],
  "imp": {
   "support": "more",
   "solutions": "more",
   "devops": "more"
  },
  "q": "Your repair script has fixed 2,113 of 5,000 records when the network drops. How should it have been written, so that you can simply run it again?",
  "o": [
   "It checks each record and skips those that are already right",
   "It starts over and applies the change to all 5,000 records once more",
   "It asks the user where to go on",
   "It runs faster, so that it ends before the network drops"
  ],
  "a": [
   0
  ],
  "e": "Make the work safe to repeat: look at the state, change only what is wrong, and write down what you did. A second run then finishes the job, and a third run changes nothing. It is the partial failure question again: what is done, what isn't, and what can't you tell?",
  "w": [
   "",
   "That is harmless for \"set the country to US\", but not for \"add 5 dollars\".",
   "The user has to know the exact spot. A wrong number skips records or repeats them.",
   "Sooner or later something interrupts every long job."
  ],
  "s": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/",
  "from": [
   "support-reports:scr-22"
  ]
 },
 {
  "id": "scr-40",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "The last field of each line in `times.log` is a response time in milliseconds. The file has 2,000 lines. Which command prints the 95th percentile?",
  "o": [
   "`awk '{print $NF}' times.log | sort | sed -n '1900p'`",
   "`awk '{print $NF}' times.log | sort -n | sed -n '1900p'`",
   "`awk '{s += $NF} END {print s / NR * 0.95}' times.log`",
   "`sort -n times.log | awk '{print $NF}' | sed -n '1900p'`"
  ],
  "a": [
   1
  ],
  "e": "`$NF` is the last field, `sort -n` sorts numbers, and `sed -n '1900p'` prints only line 1,900. That's 95% of 2,000 lines, so 95 of 100 requests took at most this long. The 99th percentile is line 1,980. For another file, count the lines first with `wc -l`. Percentiles show the slow requests that an average hides.",
  "w": [
   "Without `-n`, `sort` compares text, so 1000 comes before 200.",
   "",
   "This is 95% of the average. It says nothing about the slow requests.",
   "This sorts by the start of each line, not by the response time."
  ],
  "s": "https://man7.org/linux/man-pages/man1/sort.1.html",
  "from": [
   "quiz-2026-12-24:scr-40"
  ]
 },
 {
  "id": "scr-24",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "In a live exercise you have 15 minutes to write a script that reports failed logins per user. What do you do first?",
  "o": [
   "Look at a few lines of the log, and say which fields you will use",
   "Write the whole script, run it once at the end, and fix what doesn't work",
   "Start with the error handling, because real logs are messy",
   "Search the web for a finished script"
  ],
  "a": [
   0
  ],
  "e": "`head -5` shows the format. Saying the plan out loud lets the interviewer correct you early. GitLab, for one, invites questions when a task isn't clear. Then build one step at a time and check each step on a few lines. A small script that works beats a big one that doesn't.",
  "w": [
   "",
   "If it fails then, you have no time left and no idea which part is wrong.",
   "Get the normal case right first. Then handle the odd lines.",
   "You would still have to fit it to this log. Ask before you search, because the rules differ between employers."
  ],
  "s": "https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/",
  "from": [
   "support-reports:scr-24"
  ]
 },
 {
  "id": "scr-25",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "more"
  },
  "q": "This loop checks 2 million order numbers against 100,000 blocked ones. It takes about ten minutes. Which change helps most?",
  "x": "blocked = [line.strip() for line in open(\"blocked.txt\")]\nfor order in orders:\n    if order in blocked:\n        print(order)",
  "o": [
   "Keep the blocked numbers in a set, not in a list",
   "Sort the blocked numbers once before the loop starts",
   "Collect the results, and print them after the loop",
   "Read `blocked.txt` in one go with `read()`"
  ],
  "a": [
   0
  ],
  "e": "With a list, `in` compares one entry after the other, up to 100,000 of them per order. A set goes almost straight to the right place, however large it is. Write `{line.strip() for line in open(\"blocked.txt\")}`. In our test, ten minutes became less than a second. In an interview, give the reason: \"I look things up many times, so I use a set.\"",
  "w": [
   "",
   "`in` still goes through a list from the start. It doesn't notice that the list is sorted.",
   "Printing isn't what takes the time.",
   "Reading the file takes less than a second. The search is repeated 2 million times."
  ],
  "s": "https://docs.python.org/3/tutorial/datastructures.html",
  "from": [
   "support-reports:scr-25"
  ]
 },
 {
  "id": "scr-26",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "What does this print?",
  "x": "seen, twice = set(), set()\nfor n in [7, 3, 7, 9, 3, 7]:\n    if n in seen:\n        twice.add(n)\n    seen.add(n)\nprint(sorted(twice))",
  "o": [
   "`[3, 7]`",
   "`[3, 7, 7]`",
   "`[3, 7, 9]`",
   "`[9]`"
  ],
  "a": [
   0
  ],
  "e": "The question \"have I seen this before?\" with a set solves many of the easy coding tasks: values that repeat, the first repeat, two numbers that add up to a target. It needs one pass. Counting each value with `list.count` inside a loop goes through the whole list every time.",
  "w": [
   "",
   "A set keeps each value once, however often you add it.",
   "9 comes only once, so it isn't in `seen` when its turn comes.",
   "That is the value that has no second copy. The loop collects the opposite."
  ],
  "s": "https://docs.python.org/3/tutorial/datastructures.html",
  "from": [
   "support-reports:scr-26"
  ]
 },
 {
  "id": "scr-27",
  "t": "scripts",
  "topics": [
   "scripts",
   "livecoding"
  ],
  "roles": [
   "support",
   "solutions",
   "devops"
  ],
  "imp": {
   "support": "less",
   "solutions": "less",
   "devops": "less"
  },
  "q": "A script compares each line of a file with every other line. For 1,000 lines it needs 1 second. About how long does it need for 100,000 lines?",
  "o": [
   "About 3 hours",
   "About 10 seconds",
   "About 100 seconds",
   "About 1 year"
  ],
  "a": [
   0
  ],
  "e": "A hundred times as many lines give 10,000 times as many pairs. 10,000 seconds are almost 3 hours. This growth is written O(n²). One pass with a set or a dictionary grows in step with the file, written O(n). In an interview, say how your script behaves when the file is 100 times larger.",
  "w": [
   "",
   "The number of lines is 100 times larger, so it can't be that quick.",
   "That is right when the time grows in step with the lines. Here, each line also has 100 times as many partners.",
   "The number of pairs grows by 10,000, and 10,000 seconds are much less than a year."
  ],
  "s": "https://xlinux.nist.gov/dads/HTML/bigOnotation.html",
  "from": [
   "support-reports:scr-27"
  ]
 },
 {
  "id": "scr-28",
  "t": "scripts",
  "topics": [
   "scripts",
   "livecoding"
  ],
  "roles": [
   "support",
   "solutions",
   "devops"
  ],
  "imp": {
   "support": "less",
   "solutions": "more",
   "devops": "less"
  },
  "q": "A script reports the average response time for every hour. On Sunday at 3:00 there were no requests, and it stopped with `ZeroDivisionError`. What is the best change?",
  "o": [
   "Report \"no data\" for an empty hour, and go on",
   "Start every counter at 1 and not at 0",
   "Put the whole script into `try`, and ignore all errors",
   "Report an average of 0 ms for that hour"
  ],
  "a": [
   0
  ],
  "e": "Empty input is the first special case to test, and interviewers like to ask about it. The others are a line that is cut off, a value that isn't a number, and a file that isn't there. Say which ones you handle, and make sure that the output shows them.",
  "w": [
   "",
   "Then every average is a little wrong, and nobody notices.",
   "It hides the next real problem too.",
   "That looks like a very fast hour. \"No data\" is something else."
  ],
  "s": "https://docs.python.org/3/builtins/exceptions.html",
  "from": [
   "support-reports:scr-28"
  ]
 },
 {
  "id": "scr-29",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "How does this script end?",
  "x": "import re\nline = \"10:02:11 cache cleared\"\nm = re.search(r\"status=(\\d+)\", line)\nprint(m.group(1))",
  "o": [
   "With an `AttributeError`, because `m` is `None`",
   "With an `IndexError`, because the pattern has no group 1",
   "Without an error. It prints an empty line",
   "With a `ValueError`, because the line holds no status number"
  ],
  "a": [
   0
  ],
  "e": "`re.search` returns a match, or `None` when it finds nothing. Test it before you use it: `if m:`. Count the lines without a match, and print that number at the end. If 90% of the lines don't match, your pattern is wrong, and not the log.",
  "w": [
   "",
   "It has one. But nothing matched, so there is no result to take it from.",
   "`print` never gets a value, because `m.group` fails first.",
   "`re.search` doesn't convert anything into a number."
  ],
  "s": "https://docs.python.org/3/library/re.html",
  "from": [
   "support-reports:scr-29"
  ]
 },
 {
  "id": "scr-30",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "This crontab line runs a cleanup every 5 minutes. Some runs take 12 minutes. What does `flock -n` change?",
  "x": "*/5 * * * * flock -n /var/lock/cleanup.lock /usr/local/bin/cleanup.sh",
  "o": [
   "A new run that finds the lock taken gives up, so runs never overlap",
   "A new run waits until the old one ends, and then starts",
   "Nothing: cron itself already skips a run while the last one is still going",
   "The old run is stopped, so that the new one can start"
  ],
  "a": [
   0
  ],
  "e": "`flock -n` takes the lock or fails at once (exit code 1 by default) instead of waiting. Without it, cron starts another copy every 5 minutes, and two cleanups may work on the same files. `*/5` in the first field means every 5 minutes. cron mails a job's output to its owner, or to `MAILTO`, so send the output to a log file if nobody reads that mail. Then also ask why the job became slow.",
  "w": [
   "",
   "That is `flock` without `-n`: it waits. The runs would pile up one behind the other.",
   "cron starts the job on time, whatever the last run is doing.",
   "`flock` never stops the process that holds the lock."
  ],
  "s": "https://man7.org/linux/man-pages/man1/flock.1.html",
  "from": [
   "support-infra-2026-12-23:scr-30",
   "linux-interview:lin-56"
  ]
 },
 {
  "id": "scr-31",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "A service dies a few times a week. A colleague wants a cron job that checks it every minute and restarts it. What is the better answer?",
  "o": [
   "Let systemd restart it with `Restart=on-failure`, and find the cause in the journal",
   "The cron job is right, because systemd can't restart a service on its own, only start it",
   "`Restart=always`, so that it can never stay down",
   "Reboot the server every night"
  ],
  "a": [
   0
  ],
  "e": "systemd watches the process itself and restarts it at once; a cron check finds the failure up to a minute late. `on-failure` covers an exit code that isn't 0, a signal, a timeout and the watchdog. By default, a service that is started more than 5 times in 10 seconds ends up failed (`StartLimitBurst` and `StartLimitIntervalSec`), so a fast crash loop ends. A restart hides the cause, so read `journalctl -u` for the unit.",
  "w": [
   "",
   "It can: that is what `Restart=` is for.",
   "`always` also restarts after a clean exit, and the start limits still apply. It hides a crash loop instead of fixing it.",
   "A reboot doesn't help a service that dies at noon, and it takes everything else down too."
  ],
  "s": "https://man7.org/linux/man-pages/man5/systemd.service.5.html",
  "from": [
   "support-infra-2026-12-23:scr-31"
  ]
 },
 {
  "id": "scr-32",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "This check should raise an alert when the log has no `ready` line. What does it do when the log file is missing?",
  "x": "if grep -q 'ready' /var/log/app/start.log; then\n  echo ok\nelse\n  echo 'ALERT: app never became ready'\nfi",
  "o": [
   "It prints the alert: grep exits with 2, and `if` takes any code but 0 as false",
   "It prints ok, because grep found nothing wrong",
   "The script stops with an error before the `if`",
   "It prints nothing, because grep exits with 1, and `else` only runs when the exit code is 2"
  ],
  "a": [
   0
  ],
  "e": "grep exits with 0 if a line matched, 1 if none matched, and 2 on an error such as a missing file. `if` only asks: zero or not? To tell the two cases apart, keep `$?` and test for 1 and 2, or check that the file exists first. That difference is a common follow-up.",
  "w": [
   "",
   "ok only prints on exit code 0, which needs a match.",
   "The missing file makes grep fail, not bash. The script goes on.",
   "`else` runs for every exit code that isn't 0."
  ],
  "s": "https://man7.org/linux/man-pages/man1/grep.1.html",
  "from": [
   "support-infra-2026-12-23:scr-32"
  ]
 },
 {
  "id": "scr-33",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "more"
  },
  "q": "Your script has counted 5 million different words and must print the top 10. A colleague sorts all of them. What does `heapq.nlargest(10, ...)` change?",
  "o": [
   "Less work: about u log 10 steps for u words, where sorting all of them is about u log u. The result is the same",
   "It reads only the first 10 words of the file, so it is faster",
   "It gives a different answer, because a heap loses ties",
   "Nothing: both sort the whole list"
  ],
  "a": [
   0
  ],
  "e": "The heapq docs say that `nlargest(n, ...)` gives the same as `sorted(..., reverse=True)[:n]`, and that it works best for small n. For larger n, `sorted()` is more efficient, and for n = 1, use `max()`. Say both costs out loud: it is the usual follow-up after a top N task.",
  "w": [
   "",
   "Both see every word. The counting pass reads the whole file either way.",
   "The docs say it is equivalent to sorting and taking the first n.",
   "A heap of 10 never sorts the other words."
  ],
  "s": "https://docs.python.org/3/library/heapq.html",
  "from": [
   "support-infra-2026-12-23:scr-33"
  ]
 },
 {
  "id": "scr-34",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "more"
  },
  "q": "A script counts sessions (a gap of more than 30 minutes starts a new one) by walking through the log once, in file order. The log was put together from three servers. What goes wrong?",
  "o": [
   "The lines are not in time order, so the gaps come out wrong, and the counts are wrong without any error",
   "Nothing: log lines are always in time order",
   "The script crashes on the first line from the second server",
   "It counts each user three times"
  ],
  "a": [
   0
  ],
  "e": "Each server writes in its own order, and files put together are not sorted by time. Sort each user's times before you count the gaps, or sort the whole file by user and time first. Times written in different time zones need converting to UTC before that.",
  "w": [
   "",
   "Only the lines of one server are in order. Put three together, and they aren't.",
   "Nothing in the lines is broken. That is why the mistake goes unnoticed.",
   "A user is counted where their lines are. The problem is the order, not the number of copies."
  ],
  "s": "https://docs.python.org/3/library/datetime.html",
  "from": [
   "support-infra-2026-12-23:scr-34"
  ]
 },
 {
  "id": "scr-35",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "Which command prints, once each, the lines that appear more than once in `ids.txt`?",
  "o": [
   "`sort ids.txt | uniq -d`",
   "`uniq -d ids.txt`",
   "`sort -u ids.txt`",
   "`uniq -c ids.txt | sort -rn`"
  ],
  "a": [
   0
  ],
  "e": "`uniq` compares each line only with the line before it, so sort first. `-d` prints one copy of each line that repeats. In Python: a set of the lines seen so far, and a second set for the repeats.",
  "w": [
   "",
   "Without the sort, repeats that aren't next to each other are missed.",
   "`sort -u` prints every line once, the repeated ones and all the others.",
   "That counts every line, and still misses repeats that aren't next to each other."
  ],
  "s": "https://man7.org/linux/man-pages/man1/uniq.1.html",
  "from": [
   "support-infra-2026-12-23:scr-35"
  ]
 },
 {
  "id": "scr-36",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "An app writes one JSON object per line, with a time `ts` and a `level`. Which pandas code counts the ERROR lines per minute?",
  "x": "{\"ts\": \"2026-12-22T10:00:05Z\", \"level\": \"INFO\", \"msg\": \"start\"}\n{\"ts\": \"2026-12-22T10:00:41Z\", \"level\": \"ERROR\", \"msg\": \"db timeout\"}",
  "o": [
   "`df = pd.read_json(\"app.jsonl\", lines=True)`, then `df[\"ts\"] = pd.to_datetime(df[\"ts\"])`, then `df[df.level == \"ERROR\"].resample(\"1min\", on=\"ts\").size()`",
   "`df = pd.read_json(\"app.jsonl\")`, then `df.groupby(\"level\").size()`",
   "`df = pd.read_csv(\"app.jsonl\")`, then `df.resample(\"1min\").sum()`",
   "`df = pd.read_json(\"app.jsonl\", lines=True)`, then `df.resample(\"1min\").size()`"
  ],
  "a": [
   0
  ],
  "e": "`lines=True` reads one JSON object per line. `resample` needs a time index, or a time column named with `on=`. Make sure the column is a real time with `pd.to_datetime`, filter the errors first, then count per minute. For a file too big for memory, `chunksize` (only with `lines=True`) reads it in pieces.",
  "w": [
   "",
   "Without `lines=True`, pandas expects one JSON document for the whole file. And this counts levels, not minutes.",
   "It is not a CSV file, and `resample` has no time index to work on.",
   "There is no time index and no `on=`, so pandas doesn't know which column is the time. And it would count every line, not the errors."
  ],
  "s": "https://pandas.pydata.org/docs/reference/api/pandas.DataFrame.resample.html",
  "from": [
   "support-infra-2026-12-23:scr-36"
  ]
 },
 {
  "id": "scr-37",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "A bucket holds 3,500 objects. What does `aws s3api list-objects-v2 --bucket logs` return with the default settings?",
  "o": [
   "All 3,500. The CLI makes several calls of up to 1,000 each and joins the results",
   "The first 1,000 only, and you must loop yourself",
   "All 3,500 in one call, because the CLI has no page size",
   "An error, because the bucket holds more than 1,000 objects"
  ],
  "a": [
   0
  ],
  "e": "By default the AWS CLI fetches every page for you. For S3 a page holds up to 1,000 objects, so 3,500 take four calls. `--page-size` makes the calls smaller without changing the output, `--max-items` limits the output and prints a `NextToken`, and `--no-paginate` gets the first page only. In Python, boto3 gives you a paginator for the same job: `client.get_paginator(\"list_objects_v2\")`.",
  "w": [
   "",
   "That is what `--no-paginate` does, not the default.",
   "S3 returns at most 1,000 in one call, so the CLI makes several.",
   "Large listings are normal. Pages are how they work."
  ],
  "s": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-pagination.html",
  "from": [
   "support-infra-2026-12-23:scr-37"
  ]
 },
 {
  "id": "scr-38",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "q": "You want the IDs of the EBS volumes that are not attached. What is the difference between these two commands?",
  "x": "aws ec2 describe-volumes --filters Name=status,Values=available --query 'Volumes[].VolumeId'\naws ec2 describe-volumes --query 'Volumes[?State==`available`].VolumeId'",
  "o": [
   "The first filters in AWS, so only the matching volumes come back. The second gets every volume and filters on your computer",
   "None: `--query` is sent to AWS too",
   "The second is faster, because the query runs inside AWS",
   "The first fails, because `--filters` and `--query` can't be used together"
  ],
  "a": [
   0
  ],
  "e": "Server-side filters (`--filters`) run in AWS and send back only what matches. `--query` is a JMESPath expression that the CLI applies on your side, after the response has come back. In a large account, filter in AWS, and use `--query` to pick the fields you want.",
  "w": [
   "",
   "Only `--filters` goes to AWS. `--query` works on the answer.",
   "The query runs in the CLI, after the data has arrived.",
   "They work together: filter in AWS, then shape the output."
  ],
  "s": "https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-filter.html",
  "from": [
   "support-infra-2026-12-23:scr-38"
  ]
 },
 {
  "id": "scr-39",
  "t": "scripts",
  "topics": [
   "scripts"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "q": "Your script takes a file name on the command line. The file doesn't exist. What should the script do?",
  "o": [
   "Print the file's name and the reason to stderr, and exit with a nonzero code",
   "Print nothing and exit with 0, because a missing file has nothing to count",
   "Let Python print the traceback, because that shows the most detail about the error",
   "Create an empty file with that name and go on"
  ],
  "a": [
   0
  ],
  "e": "A calling script or cron only sees the exit code, and a person only reads stderr. Catch `OSError` around `open`: it covers a missing file, a folder and a file you may not read. Print its `filename` and `strerror`. `argparse` exits with 2 for wrong arguments, so 1 is a common choice for a file problem.",
  "w": [
   "",
   "Then a wrong path looks like an empty file, and nobody finds out.",
   "A traceback is for the programmer, and it is easy to miss which file was the problem.",
   "That hides a typing mistake in the path, and may write where it shouldn't."
  ],
  "s": "https://docs.python.org/3/builtins/exceptions.html",
  "from": [
   "support-infra-2026-12-23:scr-39"
  ]
 }
]);
