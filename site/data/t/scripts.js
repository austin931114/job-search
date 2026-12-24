// Term cards, primary topic Log files and small scripts. Same fields as in the other term files.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "pipefail",
  "term": "set -o pipefail",
  "topic": "scripts",
  "match": [
   "pipefail"
  ],
  "short": "A setting for `bash` scripts. With it, a chain such as `a | b` counts as failed when any program in it fails, not only the last one.",
  "more": "Without it, `mysqldump shop | gzip > shop.sql.gz` reports success although the dump failed. Many scripts begin with `set -euo pipefail`: stop at the first error, treat unset variables as errors, and see errors inside chains.",
  "ex": "A nightly backup reports success for weeks, and the files are empty.",
  "vs": "`set -e` alone looks only at the result of the last program in the chain. Plain `sh` on Ubuntu 24.04 and older doesn't know `pipefail` and stops with an error, so begin the script with `#!/bin/bash`.",
  "test": "Break the first program on purpose, and look at `echo $?`.",
  "see": [
   "exit-status",
   "shell-pipe"
  ],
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
  "from": [
   "support-reports:pipefail"
  ]
 },
 {
  "id": "sort-uniq",
  "term": "sort | uniq -c",
  "topic": "scripts",
  "match": [
   "uniq -c",
   "sort -rn"
  ],
  "short": "The standard way to count equal lines on the command line: sort them, count neighbors that are equal, sort by the count.",
  "more": "`uniq` compares only lines that stand next to each other. So `sort` has to come first. `sort -rn` puts the largest number on top, and `head` cuts the list.",
  "ex": "`awk '{print $9}' access.log | sort | uniq -c | sort -rn` counts the requests for each status code.",
  "vs": "`awk '{n[$9]++} END {for (s in n) print n[s], s}'` counts in one pass, without the first sort. That helps with very large files.",
  "test": "Look for values that can't be right, such as an empty status. They come from lines with another format.",
  "see": [
   "awk",
   "grep"
  ],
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
  "from": [
   "support-reports:sort-uniq"
  ]
 },
 {
  "id": "jq",
  "term": "jq",
  "topic": "scripts",
  "match": [
   "jq"
  ],
  "short": "A command-line tool that reads, filters and reshapes JSON.",
  "more": "`select(...)` keeps the lines that match, `.name` takes a field, and `-r` prints text without quotes. A line that isn't JSON gives an error. With `jq -R 'fromjson?'` such lines are skipped.",
  "ex": "`jq -r 'select(.status >= 500) | .path' app.jsonl | sort | uniq -c` counts the errors for each path.",
  "vs": "`grep` finds text. `jq` knows which field the text is in.",
  "test": "Try the filter on three lines first: `head -3 app.jsonl | jq .`",
  "see": [
   "json-lines",
   "grep"
  ],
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
  "from": [
   "support-reports:jq"
  ]
 },
 {
  "id": "json-lines",
  "term": "JSON Lines",
  "topic": "scripts",
  "match": [
   "JSON Lines",
   "JSONL"
  ],
  "short": "A log format with one JSON object on each line.",
  "more": "Each line can be read alone. So you can use `grep`, `tail` and `split` on it, and a script needs memory for one line only.",
  "ex": "`{\"time\":\"2026-12-22T14:02:10Z\",\"status\":500,\"path\":\"/pay\"}`",
  "vs": "One large JSON list has to be read as a whole before you can use it.",
  "test": "Read it line by line, and count the lines that aren't valid JSON.",
  "see": [
   "jq",
   "structured-log"
  ],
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
  "from": [
   "support-reports:json-lines"
  ]
 },
 {
  "id": "regular-expression",
  "term": "Regular expression (regex)",
  "topic": "scripts",
  "match": [
   "regular expression",
   "regular expressions",
   "regex"
  ],
  "short": "A pattern that describes text, for example \"three digits after `status=`\".",
  "more": "`\\d+` is one or more digits, `[^\"]*` is everything up to the next quote, and brackets mark the part you want. `.*` takes as much as it can, so it often takes too much. In Python, `re.search` returns `None` when nothing matches.",
  "ex": "`re.search(r'status=(\\d{3})', line)`",
  "vs": "Splitting at spaces is simpler and enough when every line has the same fields.",
  "test": "Test it on a line that fits, on one that doesn't, and on an empty one. In `grep -E`, `sed` and `awk`, write `[0-9]+` and not `\\d+`.",
  "see": [
   "grep",
   "sed"
  ],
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
  "from": [
   "support-reports:regular-expression"
  ]
 },
 {
  "id": "shell-quoting",
  "term": "Quotes in the shell",
  "topic": "scripts",
  "match": [
   "shell quoting"
  ],
  "short": "Without quotes, the shell splits a value at spaces and replaces `*` with file names. With double quotes, the value stays in one piece.",
  "more": "Double quotes still fill in variables. Single quotes take everything as it is, which is what `awk` and `jq` programs need.",
  "ex": "`rm $file` with the name `app error.log` tries to delete two files. `rm \"$file\"` deletes the right one.",
  "vs": "Backticks and `$(...)` run a command. They aren't quotes. zsh, the standard shell on a Mac, doesn't split variables, so try this in `bash`.",
  "test": "Put quotes around every variable. The tool ShellCheck finds the places you missed.",
  "see": [
   "path-variable",
   "special-parameters"
  ],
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
  "from": [
   "support-reports:shell-quoting"
  ]
 },
 {
  "id": "tail-follow",
  "term": "tail -f and tail -F",
  "topic": "scripts",
  "match": [
   "tail -F",
   "tail -f"
  ],
  "short": "Both show new lines of a log as they arrive. `-F` also notices when the file is replaced by a new one.",
  "more": "Log rotation renames the old file and creates a new one. `tail -f` stays with the old file and goes silent. `tail -F` opens the new file.",
  "ex": "`tail -F app.log | grep --line-buffered ERROR`",
  "vs": "`journalctl -fu name` does the same for a systemd service.",
  "test": "Silent since midnight? Compare `ls -li app.log` before and after. A new inode means a new file.",
  "see": [
   "journalctl",
   "inode"
  ],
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
  "from": [
   "support-reports:tail-follow"
  ]
 },
 {
  "id": "zgrep",
  "term": "zgrep",
  "topic": "scripts",
  "match": [
   "zgrep",
   "zcat"
  ],
  "short": "`grep` for compressed files. It searches `app.log.2.gz` without unpacking it to disk, and it reads normal files too.",
  "ex": "`zgrep -h 7f3a app.log*` searches the current log and all older ones.",
  "vs": "Plain `grep` on a `.gz` file only sees compressed data.",
  "test": "Add `-h` to leave out the file names, or `-c` to count.",
  "see": [
   "grep"
  ],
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
  "from": [
   "support-reports:zgrep"
  ]
 },
 {
  "id": "dry-run",
  "term": "Dry run",
  "topic": "scripts",
  "match": [
   "dry run",
   "dry-run"
  ],
  "short": "A run that shows what would happen and changes nothing.",
  "more": "Many tools have an option for it, such as `--dry-run`, or `terraform plan`. In your own script, print the list first, and act only with an extra option such as `--apply`.",
  "ex": "`find /var/log/app -name '*.log' -mtime +30` prints the files. Only after that do you add `-delete`.",
  "vs": "A test on a copy also shows what goes wrong while the change is made. A dry run doesn't.",
  "test": "Count the entries. If the number surprises you, stop.",
  "see": [
   "find",
   "idempotent"
  ],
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
  "from": [
   "support-reports:dry-run"
  ]
 },
 {
  "id": "set-lookup",
  "term": "Set or list",
  "topic": "scripts",
  "match": [
   "set lookup"
  ],
  "short": "To ask \"is this value in there?\" many times, keep the values in a set or a dictionary. A list is searched from the start each time.",
  "more": "A set calculates the place from the value (a hash), so a lookup takes about the same time for 100 values and for 10 million. It uses more memory, and it keeps no order.",
  "ex": "Two million lookups in a list of 100,000 took ten minutes. In a set, they took less than a second.",
  "vs": "A list is right when the order matters, or when you go through it once.",
  "test": "Look for `if x in some_list` inside a loop.",
  "see": [
   "big-o"
  ],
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
  "from": [
   "support-reports:set-lookup"
  ]
 },
 {
  "id": "big-o",
  "term": "Big O",
  "topic": "scripts",
  "match": [
   "Big O",
   "O(n)"
  ],
  "short": "A short way to say how the work grows when the input grows.",
  "more": "O(1): always about the same. O(n): in step with the input. O(n log n): sorting. O(n²): each value is compared with each other one, so 100 times the input means 10,000 times the work.",
  "ex": "A loop inside a loop over the same file is O(n²). One pass with a set is O(n).",
  "vs": "It says nothing about seconds. For small inputs, the simple way is often fast enough.",
  "test": "Ask: what happens if the file is 100 times larger?",
  "see": [
   "set-lookup"
  ],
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
  "from": [
   "support-reports:big-o"
  ]
 },
 {
  "id": "edge-case",
  "term": "Edge case",
  "topic": "scripts",
  "match": [
   "edge case",
   "edge cases"
  ],
  "short": "An unusual input that breaks simple code: an empty file, a line that is cut off, a value that isn't a number, a name with a space.",
  "more": "In a live exercise, name them before you write: \"I expect that some lines don't match, so I count them and go on.\" It shows care, and it saves you a crash.",
  "ex": "An average over an hour without requests divides by zero.",
  "test": "Try an empty file, one line, and one broken line.",
  "see": [
   "dry-run"
  ],
  "topics": [
   "scripts",
   "livecoding",
   "birounds",
   "python"
  ],
  "roles": [
   "support",
   "solutions",
   "devops",
   "bi-ae"
  ],
  "imp": {
   "support": "less",
   "solutions": "more",
   "devops": "less",
   "bi-ae": "more"
  },
  "from": [
   "support-reports:edge-case"
  ]
 },
 {
  "id": "log-level",
  "term": "Log level",
  "topic": "scripts",
  "match": [
   "log level",
   "log levels"
  ],
  "short": "How serious a log line is: DEBUG, INFO, WARN, ERROR and so on.",
  "more": "Production often writes INFO and above. For a short time, DEBUG can show more, but it can fill the disk and write secrets into the log.",
  "ex": "The app fails and the log is empty, because only ERROR is written and the app logs the failure as WARN.",
  "test": "Look for the first WARN or ERROR, not the last. The later ones are often results of the first.",
  "see": [
   "stack-trace",
   "structured-log"
  ],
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
  "from": [
   "support-reports:log-level"
  ]
 },
 {
  "id": "unix-time",
  "term": "Unix time",
  "topic": "scripts",
  "match": [
   "Unix time",
   "epoch time"
  ],
  "short": "Seconds since January 1, 1970, UTC. Many logs, tokens and headers use it.",
  "more": "Ten digits are seconds, thirteen digits are milliseconds. If you mix them up, the date is far in the future or in 1970.",
  "ex": "`date -u -d @1797948130` on Linux, `date -u -r 1797948130` on a Mac.",
  "vs": "A time such as `2026-12-22T14:02:10Z` is written for people. `Z` means UTC.",
  "test": "Turn all times into UTC before you compare two logs.",
  "see": [
   "jwt"
  ],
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
  "from": [
   "support-reports:unix-time"
  ]
 },
 {
  "id": "utc",
  "term": "UTC",
  "full": "Coordinated Universal Time",
  "topic": "scripts",
  "match": [
   "UTC"
  ],
  "short": "The common time without a time zone or summer time. Servers should write their logs in it.",
  "more": "Two logs that differ by exactly five or eight hours usually describe the same moment in two time zones. For a difference of seconds, first check whether one log writes the start and the other the end of a request.",
  "ex": "The load balancer writes 14:02 UTC. The app writes 09:02, because it runs on New York time.",
  "test": "Write the time zone next to every time in a case note.",
  "see": [
   "unix-time"
  ],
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
  "from": [
   "support-reports:utc"
  ]
 },
 {
  "id": "two-pointers",
  "term": "Two pointers",
  "topic": "livecoding",
  "match": [
   "two pointers",
   "two-pointer"
  ],
  "short": "Two positions that walk through a list or a text at the same time, so one pass does the work of a loop inside a loop.",
  "more": "Either one from each end that move toward each other (is it a palindrome?), or one in each of two sorted lists (merge them). Each step moves one pointer forward, so the whole is O(n).",
  "ex": "Merging two sorted lists of a million numbers each: two pointers take two million steps. A general sort of both together takes about forty million comparisons.",
  "vs": "A sliding window is two pointers that both move the same way and keep a range between them.",
  "test": "Ask: is the input sorted, or can I sort it first? Then two pointers may work.",
  "see": [
   "big-o",
   "sliding-window"
  ],
  "topics": [
   "livecoding",
   "python"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "more"
  },
  "from": [
   "support-infra-2026-12-23:two-pointers"
  ]
 },
 {
  "id": "lru-cache",
  "term": "LRU cache",
  "full": "least recently used",
  "topic": "livecoding",
  "match": [
   "LRU",
   "least recently used"
  ],
  "short": "A cache with a size limit that, when it is full, throws out the entry that was used longest ago.",
  "more": "It works best when what was used recently is likely to be used again. In Python, `functools.lru_cache` does it for a function, and an `OrderedDict` with `move_to_end` and `popitem(last=False)` gives you one with get and put in O(1).",
  "ex": "A cache of 2: put a, put b, read a, put c. b is thrown out, because a was read after it.",
  "vs": "A cache without a limit never throws anything out, and grows until memory runs out.",
  "test": "Say what counts as a use: only a read, or a write too.",
  "see": [
   "cache-aside"
  ],
  "topics": [
   "livecoding",
   "python"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-infra-2026-12-23:lru-cache"
  ]
 },
 {
  "id": "inverted-index",
  "term": "Inverted index",
  "topic": "scripts",
  "match": [
   "inverted index"
  ],
  "short": "A map from each word to the places it appears in, such as the files or the lines.",
  "more": "In Python it is a dictionary from a word to a set of file names. You build it in one pass over all files, and then \"which files have this word?\" is a single lookup.",
  "ex": "Ten log files: `{\"timeout\": {\"a.log\", \"c.log\"}, \"refused\": {\"b.log\"}}`.",
  "vs": "A plain count says how often a word appears, not where.",
  "test": "Ask whether the answer needs the places, or only the number.",
  "see": [
   "set-lookup"
  ],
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
  "from": [
   "support-infra-2026-12-23:inverted-index"
  ]
 },
 {
  "id": "sessionization",
  "term": "Sessions from a log",
  "topic": "scripts",
  "match": [
   "sessionization",
   "sessionize"
  ],
  "short": "Grouping one user's events into visits: a new session starts when the user was quiet for longer than a set gap, such as 30 minutes.",
  "more": "Sort each user's times, then count the gaps longer than the limit, plus one. If the lines come from several servers they are out of order, so sort first. In a stream, keep the time of each user's last event instead.",
  "ex": "Events at 10:00, 10:20 and 11:05 with a 30-minute gap: two sessions.",
  "vs": "A sign-in session in a web app is a different thing: a cookie or a token, not a gap in a log.",
  "test": "Ask what happens at exactly the gap: is 30 minutes still the same session?",
  "see": [
   "unix-time"
  ],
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
  "from": [
   "support-infra-2026-12-23:sessionization"
  ]
 },
 {
  "id": "nalsd",
  "term": "NALSD",
  "full": "non-abstract large system design",
  "topic": "design",
  "match": [
   "NALSD",
   "non-abstract large system design"
  ],
  "short": "Google's name for designing a large system with real numbers: how many machines, disks and network links it needs. Google SRE interviews have a round by that name.",
  "more": "Its method asks in turn: is it possible, can we do better, is it feasible at this size, is it resilient, can we do better. The sums are said out loud, and each one should change the design.",
  "ex": "1 million log lines a second at 500 bytes is 500 MB a second, about 43 TB a day. That decides disks and machines before any tool is named.",
  "vs": "A design round without numbers stops at boxes and arrows.",
  "test": "After each sum, say what it decides.",
  "see": [
   "peak-load"
  ],
  "topics": [
   "design"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "more"
  },
  "from": [
   "support-infra-2026-12-23:nalsd"
  ]
 }
]);
