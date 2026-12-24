// Quick quiz questions from certification objectives, course topics and the questions that learners ask most, 2026-12-23.
// Linux: services, links, rights, steal time, redirections, pipes and SSH tunnels.
// All original wording. Each fact was checked on the page in s. The ranking behind the choice: research/59-exam-and-course-questions-2026-12-23.md
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "xlin-01",
    "t": "linux",
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "You raise `MemoryMax=` in `/etc/systemd/system/api.service` and run `systemctl restart api`. The old limit is still in force, and systemctl warns that the file changed on disk. What is missing?",
    "o": [
      "`systemctl enable api`, so that systemd saves the change",
      "`systemctl daemon-reload`, to read the file again",
      "`reboot`, because unit files are read only at the start",
      "`kill -HUP` on the app, so that it reads its settings"
    ],
    "a": [1],
    "e": "systemd keeps its own copy of the unit files in memory. After an edit, run `systemctl daemon-reload` and then `systemctl restart api`. `systemctl cat api` shows the file on disk, and `systemctl show api -p MemoryMax` shows the value in use.",
    "w": [
      "`enable` only makes the service start at boot.",
      "",
      "A reboot would work, but `daemon-reload` reads them without one.",
      "systemd sets this limit from outside. The app never reads the unit file."
    ],
    "s": "https://man7.org/linux/man-pages/man1/systemctl.1.html",
    "from": ["exam-course-2026-12-23:xlin-01"]
  },
  {
    "id": "xlin-02",
    "t": "linux",
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "After each reboot of a server, its site is down until somebody runs `systemctl start nginx`. Which command ends this?",
    "o": [
      "`systemctl daemon-reload`, so that systemd finds it",
      "`systemctl unmask nginx`, so that it is allowed to run",
      "`systemctl enable nginx`, so that it starts at boot",
      "`systemctl restart nginx`, so that it starts cleanly"
    ],
    "a": [2],
    "e": "`start` is for now, and `enable` is for the next boot. `systemctl enable --now nginx` does both. `systemctl is-enabled nginx` shows how it is set.",
    "w": [
      "systemd already knows the service, because the start by hand works.",
      "A masked service can't be started at all, not even by hand.",
      "",
      "This also works only for now. The next reboot brings the problem back."
    ],
    "s": "https://man7.org/linux/man-pages/man1/systemctl.1.html",
    "from": ["exam-course-2026-12-23:xlin-02"]
  },
  {
    "id": "xlin-03",
    "t": "linux",
    "topics": ["linux", "osbasics"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "Which of the two new names still opens the text of the report?",
    "x": "$ ln report.txt copy1\n$ ln -s report.txt copy2\n$ rm report.txt",
    "o": [
      "Only `copy1`, because a hard link leads to the data itself",
      "Neither, because `rm` has deleted the data on the disk",
      "Only `copy2`, because a symbolic link keeps a copy of the data",
      "Both, because the data is deleted at the next reboot"
    ],
    "a": [0],
    "e": "A hard link is a second name for the same inode, the record of the file on disk. `rm` takes one name away, and the data stays while another name or an open program uses it. A symbolic link only holds a path, so `copy2` now leads to nothing.",
    "w": [
      "",
      "`rm` removes a name. The data goes when the last name is gone and no program has it open.",
      "It keeps only the path `report.txt`, and that name is gone.",
      "A reboot has nothing to do with it. `copy2` fails with `No such file or directory`."
    ],
    "s": "https://man7.org/linux/man-pages/man2/unlink.2.html",
    "from": ["exam-course-2026-12-23:xlin-03"]
  },
  {
    "id": "xlin-04",
    "t": "linux",
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "q": "Three members of the group `web` put files into `/srv/site`, a folder of that group. Their umask is 002, but each new file gets the private group of its author, so the others can't change it. What fixes this for all new files?",
    "o": [
      "`chmod +t /srv/site`, so that new files belong to everybody",
      "`chmod g+s /srv/site`, so new files take its group",
      "`chmod 777 /srv/site`, so that everybody can write there",
      "`chown -R :web /srv/site`, so that all files are in the group"
    ],
    "a": [1],
    "e": "This is the setgid bit. On a folder, it hands the folder's group down to every new file and subfolder. The umask matters too: with 002 the group may change new files, and with 022 it may only read them.",
    "w": [
      "This is the sticky bit. It stops people from deleting the files of others and changes no group.",
      "",
      "The new files still get the private group of their author, and now every user can add and delete files.",
      "It repairs the files that exist now. The next new file is wrong again."
    ],
    "s": "https://man7.org/linux/man-pages/man7/inode.7.html",
    "from": ["exam-course-2026-12-23:xlin-04"]
  },
  {
    "id": "xlin-05",
    "t": "linux",
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "q": "You run `usermod -G docker anna`. When anna signs in the next day, `sudo` no longer works for her. Why?",
    "o": [
      "A change of groups needs a restart of the server",
      "`usermod` locks the password after each change",
      "Members of the group `docker` may not use `sudo`",
      "Without `-a`, it replaced her other groups"
    ],
    "a": [3],
    "e": "`usermod -G` sets the whole list of extra groups. `usermod -aG docker anna` adds one and keeps the rest. Put her back into `sudo` or `wheel`, and let her sign in again.",
    "w": [
      "A new sign-in is enough, and that is when she lost the right.",
      "It does that only with `-L`, and she could still sign in.",
      "There is no such rule. Many people are in both groups.",
      ""
    ],
    "s": "https://man7.org/linux/man-pages/man8/usermod.8.html",
    "from": ["exam-course-2026-12-23:xlin-05"]
  },
  {
    "id": "xlin-06",
    "t": "linux",
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "An app on a small EC2 instance of the T family is slow. What do these numbers from `vmstat 1` say?",
    "x": "procs  ----memory----  -----cpu-----\n r  b            free  us sy id wa st\n 5  0          812344  17  2  0  0 81",
    "o": [
      "The kernel is busy with network traffic",
      "The app spends its time waiting for the disk",
      "The host gives the instance very little CPU time",
      "The app itself uses all of the CPU time"
    ],
    "a": [2],
    "e": "`st` is steal: time in which the instance wanted to run and the host didn't let it. On a T type, this happens when its CPU credits are used up. Look at `CPUCreditBalance` in CloudWatch, then turn on unlimited mode or take a larger type.",
    "w": [
      "Work in the kernel shows as `sy`, and it is 2 percent.",
      "That is `wa`, and it is 0.",
      "",
      "That is `us`, and it is only 17 percent."
    ],
    "s": "https://man7.org/linux/man-pages/man8/vmstat.8.html",
    "from": ["exam-course-2026-12-23:xlin-06"]
  },
  {
    "id": "xlin-07",
    "t": "scripts",
    "topics": ["scripts", "linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A cron line ends in `2>&1 > /var/log/sync.log`. The errors don't get into the log. Cron sends them by mail. Why?",
    "o": [
      "The part `2>&1` throws the errors away before the log",
      "The order: errors were sent to the old place",
      "Cron doesn't let a job write its errors to a file",
      "The log has to be opened with `>>` to take errors too"
    ],
    "a": [1],
    "e": "The shell reads redirections from left to right. `2>&1` sends errors to where the normal output goes at that moment, which is cron's mail. Only then does `>` move the normal output to the file. Write `> /var/log/sync.log 2>&1`.",
    "w": [
      "`2>/dev/null` would do that. Here, the errors arrive by mail.",
      "",
      "It does, when the redirection is in the right order.",
      "`>>` only adds to the end of the file. It changes nothing for the errors."
    ],
    "s": "https://www.gnu.org/software/bash/manual/html_node/Redirections.html",
    "from": ["exam-course-2026-12-23:xlin-07"]
  },
  {
    "id": "xlin-08",
    "t": "scripts",
    "topics": ["scripts", "linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "less" },
    "q": "`sudo echo '10.0.0.5 db' >> /etc/hosts` fails with `Permission denied`, although you may use `sudo`. Why?",
    "o": [
      "Your own shell opens the file, and only `echo` runs as root",
      "The file `/etc/hosts` is locked while the network is up",
      "`>>` needs the right to execute the file",
      "The command `echo` can't be started with `sudo`"
    ],
    "a": [0],
    "e": "The shell sets up `>>` with your rights, before `sudo` starts. Use `echo '10.0.0.5 db' | sudo tee -a /etc/hosts`. Here the program that writes the file runs as root.",
    "w": [
      "",
      "It can be changed at any time, and the change counts at once.",
      "It needs the right to write to it.",
      "It can. The message is about the file, not about `echo`."
    ],
    "s": "https://man7.org/linux/man-pages/man8/sudo.8.html",
    "from": ["exam-course-2026-12-23:xlin-08"]
  },
  {
    "id": "xlin-09",
    "t": "scripts",
    "topics": ["scripts", "linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A script runs `pg_dump shop | gzip > shop.gz` and then checks `$?`. The dump failed last night, but the script reported success. Which line at the top of the script helps?",
    "o": [
      "`set -u`, so that empty names are refused",
      "`set -e`, so that the script stops at an error",
      "`set -x`, so that each command is shown",
      "`set -o pipefail`, so that any failed part counts"
    ],
    "a": [3],
    "e": "Without it, a pipeline returns the exit code of its last command, and `gzip` worked. With `pipefail`, the dump's error comes through. The best test of a backup is still to restore it.",
    "w": [
      "It stops at variables that were never set. That isn't the problem here.",
      "On its own it doesn't help: the pipeline counts as a success, because `gzip` worked.",
      "You would see the commands, but `$?` stays 0.",
      ""
    ],
    "s": "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html",
    "from": ["exam-course-2026-12-23:xlin-09"]
  },
  {
    "id": "xlin-10",
    "t": "linux",
    "topics": ["linux", "networking"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A PostgreSQL server in a private subnet accepts connections only from the bastion host. You want to use it from the tool on your laptop. Nothing may be opened to the internet. What do you do?",
    "o": [
      "`ssh -R 5433:db.internal:5432 ec2-user@bastion`, then use `localhost:5433`",
      "Give the database a public address, and allow only the address of your laptop",
      "`ssh -L 5433:db.internal:5432 ec2-user@bastion`, then use `localhost:5433`",
      "Copy the files of the database to your laptop with `scp`, and start it there"
    ],
    "a": [2],
    "e": "`-L` opens port 5433 on your laptop and sends all of it through SSH. The bastion then connects to the database for you. On AWS, Session Manager can forward a port in the same way, without an open SSH port.",
    "w": [
      "`-R` works the other way round: it opens the port on the bastion and leads it to your side.",
      "This opens a way in from the internet, which isn't allowed here.",
      "",
      "Files of a running database don't make a usable copy, and you would work on old data."
    ],
    "s": "https://man7.org/linux/man-pages/man1/ssh.1.html",
    "from": ["exam-course-2026-12-23:xlin-10"]
  },
  {
    "id": "xlin-11",
    "t": "scripts",
    "topics": ["scripts", "linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "`users.txt` has 12 lines, but this Bash script prints 0. Why?",
    "x": "n=0\ncat users.txt | while read -r u; do\n  n=$((n+1))\ndone\necho \"$n\"",
    "o": [
      "`n` has to be exported before the loop starts",
      "`cat` is finished before the loop can start",
      "The loop has its own `n`, in a subshell",
      "`read` stops at the first space in each line"
    ],
    "a": [2],
    "e": "Bash runs each part of a pipeline in a copy of the shell. The copy counts to 12 and ends, and the `n` outside is still 0. Feed the loop without a pipe: `while read -r u; do ...; done < users.txt`.",
    "w": [
      "`export` hands a value down to a child process, never back up.",
      "Both run at the same time, and the pipe keeps the text until it is read.",
      "",
      "It puts the whole line into `u`, and the loop still runs 12 times."
    ],
    "s": "https://www.gnu.org/software/bash/manual/html_node/Pipelines.html",
    "from": ["exam-course-2026-12-23:xlin-11"]
  },
  {
    "id": "xlin-12",
    "t": "scripts",
    "topics": ["scripts", "linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "q": "A colleague wrote a script on Windows. On the Linux server it fails with `/bin/bash^M: bad interpreter: No such file or directory`. What is wrong?",
    "o": [
      "The script uses commands that only Windows knows",
      "Bash is installed in another folder on this server",
      "The file doesn't have the right to be executed",
      "Its lines end the Windows way"
    ],
    "a": [3],
    "e": "Windows ends a line with two characters, `\\r\\n`, and `^M` is the `\\r`. So Linux looks for a program named `/bin/bash\\r`. Newer versions of Bash say `cannot execute: required file not found` instead. Convert the file with `dos2unix`. In Git, the line `*.sh text eol=lf` in `.gitattributes` prevents it.",
    "w": [
      "Linux didn't get that far. It couldn't start Bash.",
      "Then the message would name the path without `^M`.",
      "The message for that is `Permission denied`.",
      ""
    ],
    "s": "https://git-scm.com/docs/gitattributes",
    "from": ["exam-course-2026-12-23:xlin-12"]
  }
]);
