// Quiz questions, primary topic Linux. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "lin-01",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "What is the usual order of the Linux boot process?",
    "o": [
      "Kernel, firmware (BIOS or UEFI), bootloader (GRUB), init (systemd)",
      "Firmware (BIOS or UEFI), bootloader (GRUB), kernel, init (systemd)",
      "Bootloader (GRUB), firmware (BIOS or UEFI), init (systemd), kernel",
      "Init (systemd), kernel, bootloader (GRUB), firmware (BIOS or UEFI)"
    ],
    "a": [
      1
    ],
    "e": "Each step loads the next one. Firmware starts the bootloader, GRUB loads the kernel and the initramfs, and the initramfs finds and mounts the real root file system, then hands over to systemd, which runs as process 1. Knowing the order lets you tell from the last message where a failed boot stopped.",
    "w": [
      "The kernel cannot start itself: firmware runs at power-on and starts the bootloader, which loads the kernel.",
      "",
      "Firmware always runs first, and the kernel starts init, so init cannot come before the kernel.",
      "This is the order reversed: systemd comes last, once the root file system is mounted."
    ],
    "s": "https://man7.org/linux/man-pages/man7/bootup.7.html",
    "from": [
      "aws-support-prep:lin-01"
    ]
  },
  {
    "id": "lin-02",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A 4-CPU server shows a load average of `8.00 7.50 7.90`. What does this tell you?",
    "o": [
      "CPU use was about 8% on average over the last minute, so the server is mostly idle",
      "About 8 tasks are running or waiting, twice what 4 CPUs can run at once",
      "About 8 GB of memory was free on average over the last 1, 5 and 15 minutes",
      "About 8 users are logged in, which is two for each CPU"
    ],
    "a": [
      1
    ],
    "e": "Load average is the number of tasks running or waiting to run, averaged over 1, 5 and 15 minutes; on Linux it also counts tasks waiting on disk I/O. Judge it against the CPU count: above it, work is queueing. A high load with idle CPUs points to I/O wait rather than CPU.",
    "w": [
      "Load average is a count of tasks, not a percentage of CPU time.",
      "",
      "Load average says nothing about memory; `free -m` shows memory.",
      "`uptime` prints the user count on the same line, but the three load numbers count tasks, not users."
    ],
    "s": "https://man7.org/linux/man-pages/man1/uptime.1.html",
    "from": [
      "aws-support-prep:lin-02"
    ]
  },
  {
    "id": "lin-03",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "An application fails with \"No space left on device\". `df -h` shows 40% used on that file system. Which command should you run next?",
    "o": [
      "`free -m`",
      "`df -i`",
      "`du -sh /var/*`",
      "`lsof +L1`"
    ],
    "a": [
      1
    ],
    "e": "A new file needs a free inode as well as free blocks, so a file system can run out of inodes while space remains. `df -i` shows inode use per file system; millions of small files, such as session or cache files, are the usual cause.",
    "w": [
      "`free` reports memory; this error comes from the file system.",
      "",
      "`du` adds up how much space files use, but space is not short here: `df -h` shows 40% used.",
      "Deleted files that are still open use space, which `df -h` counts; at 40% used, space is not the problem."
    ],
    "s": "https://man7.org/linux/man-pages/man1/df.1.html",
    "from": [
      "aws-support-prep:lin-03"
    ]
  },
  {
    "id": "lin-04",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "`df -h` shows that the file system holding `/var` is full. Which command shows which directories under `/var` use the most space?",
    "o": [
      "`du -sh /var/*`",
      "`df -h --total /var`",
      "`lsblk -o NAME,SIZE`",
      "`free -h -t`"
    ],
    "a": [
      0
    ],
    "e": "`df` reads each file system's totals, so it tells you which file system is full but not what filled it. `du` walks the files under a path and adds up their sizes, so it shows which directory holds the space.",
    "w": [
      "",
      "`df` shows totals for the whole file system, which you already know is full, not which directory filled it.",
      "`lsblk` lists disks and partitions with their sizes, not what fills them.",
      "`free` reports memory, not disk space."
    ],
    "s": "https://man7.org/linux/man-pages/man1/du.1.html",
    "from": [
      "aws-support-prep:lin-04"
    ]
  },
  {
    "id": "lin-23",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A nightly job on a Linux server stopped partway through. Its own log shows no error, and the wrapper script recorded exit code `137`. What do you check first?",
    "o": [
      "The kernel log, to see whether the OOM killer ended the job",
      "`df -h`, to see whether the disk was full and the job could not write",
      "`top`, to see how much CPU the job uses and what else is running",
      "The security group, to see whether outbound traffic is blocked"
    ],
    "a": [
      0
    ],
    "e": "Exit code `137` is 128 + 9: the process was ended by SIGKILL, which it cannot catch, so it had no chance to log anything. The usual sender is the kernel's OOM killer, which ends a process when memory runs out and records the kill in the kernel log. Look there with `dmesg` or `journalctl -k` for an \"Out of memory: Killed process\" line.",
    "w": [
      "",
      "A full disk makes writes fail with \"No space left on device\". The job may be unable to log that, but it would end with its own error code, not with 137.",
      "The job has already exited, so `top` cannot show it, and busy CPUs slow a process down but never kill it.",
      "Blocked traffic makes connections time out, an error the job would log; it does not end the process with a signal."
    ],
    "s": "https://www.kernel.org/doc/html/latest/admin-guide/mm/concepts.html",
    "from": [
      "aws-support-prep:lin-23"
    ]
  },
  {
    "id": "lin-24",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "An instance has become very slow. `free -m` shows most of its swap in use, and in `vmstat 1` the `si` and `so` columns stay well above zero every second. What is the bottleneck?",
    "o": [
      "Memory: RAM is too small, so pages keep moving between RAM and swap",
      "CPU: the processes need more processor time than the instance has",
      "Network: the instance drops packets, so requests are retried",
      "Disk space: the root file system is full, so writes fail"
    ],
    "a": [
      0
    ],
    "e": "`si` and `so` are memory swapped in from disk and out to disk each second. Steady nonzero values mean the programs' working memory does not fit in RAM, so they keep waiting for pages to come back from disk. Add memory with a larger instance type, or run less on it.",
    "w": [
      "",
      "More CPU would not help: the processes are waiting for memory pages from disk, which is what `si` and `so` show.",
      "`vmstat` and `free` show no network figures, and nothing here points to dropped packets.",
      "A full file system gives \"No space left on device\" errors; `si` and `so` count swap traffic, not file space."
    ],
    "s": "https://man7.org/linux/man-pages/man8/vmstat.8.html",
    "from": [
      "aws-support-prep:lin-24"
    ]
  },
  {
    "id": "lin-07",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "SSH fails with \"Permission denied (publickey)\". Which cause is most likely?",
    "o": [
      "A firewall blocks port 22, so the key does not reach the server",
      "The server rejected the key or the user name",
      "The server is stopped or powered off",
      "DNS cannot resolve the host name to the server's address"
    ],
    "a": [
      1
    ],
    "e": "This message appears after the connection opened and the server checked your key, so the network works and authentication failed. Check the user name for the image (`ec2-user`, `ubuntu`), the key pair the instance was launched with, and the permissions on the home directory, `~/.ssh` (700) and `authorized_keys` (600).",
    "w": [
      "A blocked port gives \"Connection timed out\", with no reply at all. Here the server answered and checked the key.",
      "",
      "A server that is off cannot answer, so the client would time out instead.",
      "If the name did not resolve, `ssh` would stop before connecting, with \"Could not resolve hostname\"."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html",
    "from": [
      "aws-support-prep:lin-07"
    ]
  },
  {
    "id": "lin-25",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "`ssh -i .ssh/my_private_key.pem ec2-user@203.0.113.25` fails with \"WARNING: UNPROTECTED PRIVATE KEY FILE!\" and \"Permissions 0777 for '.ssh/my_private_key.pem' are too open.\" What fixes it?",
    "o": [
      "Run `chmod 400` on the key file, so that only you can read it",
      "Run `chmod 777` on the key file, so that `ssh` can read it",
      "Open port 22 in the security group for your own address",
      "Add the public key to `authorized_keys` on the instance again"
    ],
    "a": [
      0
    ],
    "e": "The `ssh` client refuses to use a private key that other users can read, and says \"This private key will be ignored.\" `chmod 400` (or 600) leaves read access for the owner only. The fix is on your own computer; nothing on the instance needs to change.",
    "w": [
      "",
      "0777 already lets everyone read the file, which is the problem: `ssh` accepts a key only its owner can read.",
      "The warning is about the key file on your own computer; a security group rule cannot change file permissions.",
      "The server never saw the key: your `ssh` client ignored it because of its permissions."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html#troubleshoot-unprotected-key",
    "from": [
      "aws-support-prep:lin-25"
    ]
  },
  {
    "id": "lin-26",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "After a deployment, clients get \"Connection refused\" on port 8080 of a Linux server that you can still log in to. Which command on the server shows whether any process listens on port 8080, and which one?",
    "o": [
      "`ss -tlnp`",
      "`ps aux`",
      "`tcpdump -i any port 8080`",
      "`curl -v http://localhost:8080`"
    ],
    "a": [
      0
    ],
    "e": "\"Connection refused\" means the host answered with a TCP reset because nothing accepted the connection on that port. `ss -tlnp` lists every listening TCP socket with its address and owning process: no line for `:8080` means the app is not running or uses another port, and `127.0.0.1:8080` means it accepts only local connections.",
    "w": [
      "",
      "`ps` lists processes, but not the ports they listen on, so it cannot show who owns port 8080.",
      "`tcpdump` would show the connection attempts and the resets, but not which process, if any, listens.",
      "`curl` tests whether the port answers on the instance, but it cannot name the process behind it."
    ],
    "s": "https://man7.org/linux/man-pages/man8/ss.8.html",
    "from": [
      "aws-support-prep:lin-26"
    ]
  },
  {
    "id": "lin-27",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "Two worker processes stopped overnight. The wrapper script logged exit code `143` for one and `137` for the other. What do the codes tell you?",
    "o": [
      "`143` means SIGTERM, a stop request. `137` means SIGKILL, a forced end",
      "`143` means SIGKILL, a forced end. `137` means SIGTERM, a stop request it could handle",
      "Both are error codes from the programs' own logic, such as an unhandled exception",
      "Both processes finished their work and exited normally, with their own result codes"
    ],
    "a": [
      0
    ],
    "e": "When a signal ends a process, the shell reports 128 plus the signal number. `143` is 128 + 15, SIGTERM, which a program can catch to clean up; it comes from `kill`, a shutdown or a deployment. `137` is 128 + 9, SIGKILL, which cannot be caught, so check the kernel log for an OOM kill.",
    "w": [
      "",
      "The numbers are swapped: `143` is 128 + 15 (SIGTERM) and `137` is 128 + 9 (SIGKILL).",
      "A program's own errors usually exit with small codes such as 1. `143` and `137` are 128 plus a signal number, so a signal ended each process.",
      "A normal, successful exit is code `0`; any other code reports a failure or a signal."
    ],
    "s": "https://man7.org/linux/man-pages/man1/bash.1.html#EXIT_STATUS",
    "from": [
      "aws-support-prep:lin-27"
    ]
  },
  {
    "id": "lin-11",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A systemd service named `nginx` fails to start. Which command shows the error messages it logged?",
    "o": [
      "`journalctl -u nginx`",
      "`dmesg | grep nginx`",
      "`ss -tlnp | grep nginx`",
      "`top -u nginx`"
    ],
    "a": [
      0
    ],
    "e": "systemd keeps what each service prints in its journal: `journalctl -u nginx` shows that unit's lines, and `systemctl status nginx` shows the last few. A configuration error or a port that is already in use shows up there.",
    "w": [
      "",
      "`dmesg` shows kernel messages, such as hardware errors and OOM kills, not what a service printed.",
      "`ss` lists listening sockets. It helps once the log says the port is in use, but it shows no error messages.",
      "`top` shows processes running now; nginx failed to start, and `top` keeps no messages."
    ],
    "s": "https://man7.org/linux/man-pages/man1/journalctl.1.html",
    "from": [
      "aws-support-prep:lin-11"
    ]
  },
  {
    "id": "lin-28",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "A nightly cron job runs `/opt/backup.sh > /var/log/backup.log`. Last night the backup failed, but the log holds only the normal progress lines and no error message. Why?",
    "o": [
      "Errors go to standard error, which `>` does not redirect",
      "cron keeps the last lines that a job prints, and drops the rest",
      "`>` writes the full output to the file only when the job succeeds",
      "Programs started by cron cannot print error messages"
    ],
    "a": [
      0
    ],
    "e": "Programs write normal output to standard output (file descriptor 1) and errors to standard error (descriptor 2). `>` redirects only descriptor 1, so the errors went to cron, which mails such output to the crontab owner. Add `2>&1` after the file name to send both streams to the log.",
    "w": [
      "",
      "cron does not trim output; `>` sends all standard output to the file, as the progress lines show.",
      "The shell opens the file before the job starts, and output is written as it comes, success or not.",
      "They can; the messages go to standard error, which this line does not send to the file."
    ],
    "s": "https://man7.org/linux/man-pages/man1/bash.1.html#REDIRECTION",
    "from": [
      "aws-support-prep:lin-28"
    ]
  },
  {
    "id": "lin-29",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "A database server has two EBS volumes, and its queries became slow. `top` shows a high `wa`. Which command shows which of the two volumes is the busy one?",
    "o": [
      "`iostat -x 1`",
      "`vmstat -w 1 10`",
      "`df -h --total`",
      "`free -m -s 1`"
    ],
    "a": [
      0
    ],
    "e": "`iostat -x` reports each block device separately: reads and writes per second, how long reads and writes take (`r_await`, `w_await`) and how many requests wait (`aqu-sz`). Compare the busy volume with its provisioned IOPS and throughput in CloudWatch; a volume held at its limit needs a higher limit or a faster volume type.",
    "w": [
      "",
      "`vmstat` in this form shows I/O wait for the whole system, with no breakdown by device, so it cannot name the volume.",
      "`df` shows how full each file system is, not how busy the device under it is.",
      "`free` reports memory; it has no figures for disks."
    ],
    "s": "https://man7.org/linux/man-pages/man1/iostat.1.html",
    "from": [
      "aws-support-prep:lin-29"
    ]
  },
  {
    "id": "lin-30",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A script works when you run it from your shell. When cron runs it, the job's log shows \"/opt/report.sh: line 4: aws: command not found\". What is the most likely cause?",
    "o": [
      "cron's `PATH` does not include the directory that holds `aws`",
      "The script is not executable for the user that runs the cron job",
      "The cron daemon has stopped, so no jobs run",
      "The instance's IAM role does not allow the call that `aws` makes"
    ],
    "a": [
      0
    ],
    "e": "cron does not read your login profile: it starts jobs with a few variables and a short default `PATH`, which usually leaves out directories such as `/usr/local/bin`. A command your shell finds can be missing there. Use full paths, such as `/usr/local/bin/aws`, or set `PATH` at the top of the crontab or the script.",
    "w": [
      "",
      "Then cron could not start the script at all; this one ran until line 4.",
      "A stopped daemon runs no jobs, so the job would have written no new log lines.",
      "A role without access makes the AWS call return an access denied error; \"command not found\" means the shell never found `aws` at all."
    ],
    "s": "https://man7.org/linux/man-pages/man5/crontab.5.html",
    "from": [
      "aws-support-prep:lin-30"
    ]
  },
  {
    "id": "lin-16",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "In `top`, a server shows `%Cpu(s): 5.0 us, 3.0 sy, 2.0 id, 90.0 wa, 0.0 st`. What is the server waiting on?",
    "o": [
      "The CPUs: there is more work than processors",
      "Storage: reads and writes to disk",
      "The network: replies from other servers",
      "Other virtual machines on the same host, taking CPU time"
    ],
    "a": [
      1
    ],
    "e": "`wa` (I/O wait) is time the CPUs sat idle while disk requests were outstanding, so 90% means nearly all work is waiting on storage and more CPUs would not help. Find the busy device with `iostat -x`, then compare it with the EBS volume's IOPS and throughput limits.",
    "w": [
      "Only 8% of the time runs code (`us` plus `sy`); the CPUs are idle, waiting for something else.",
      "",
      "Waiting for network replies counts as idle time (`id`), not `wa`, which counts waits for disk I/O.",
      "Time taken by other virtual machines shows as `st` (steal), which is 0.0 here."
    ],
    "s": "https://man7.org/linux/man-pages/man1/top.1.html",
    "from": [
      "aws-support-prep:lin-16"
    ]
  },
  {
    "id": "lin-17",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A log file was deleted with `rm`, but `df` still shows the disk as full. Why?",
    "o": [
      "The file system updates its free space at the next reboot",
      "A running process still has the deleted file open",
      "`rm` moves files to a hidden trash folder until it is emptied",
      "The inode table of the disk is corrupt"
    ],
    "a": [
      1
    ],
    "e": "`rm` removes the file's name, but the kernel frees the data only when no process has the file open. `lsof +L1` lists deleted files that are still open; restart or signal the process to release the space, and next time empty a live log with `: > file` instead.",
    "w": [
      "`df` reads live figures; a reboot would free the space only because it ends the process holding the file.",
      "",
      "`rm` removes the name at once and keeps no copy. The data is still there because a process has the file open.",
      "A corrupt file system logs errors in `dmesg` and may turn read-only; here the space is simply still in use."
    ],
    "s": "https://man7.org/linux/man-pages/man2/unlink.2.html",
    "from": [
      "aws-support-prep:lin-17"
    ]
  },
  {
    "id": "lin-18",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "SSH prints \"WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED\" and \"Host key verification failed\". What does this mean?",
    "o": [
      "Your private key does not match the public key in `authorized_keys` on the server",
      "The server's host key differs from the one saved in `known_hosts`",
      "Your private key file can be read by other users",
      "Port 22 is closed, so the host key cannot be checked"
    ],
    "a": [
      1
    ],
    "e": "Before you log in, `ssh` checks the server's host key against the copy saved in `known_hosts` on earlier visits. A mismatch is expected when an address you used before now leads to another instance, for example after an Elastic IP address moves, but it can also mean someone intercepts the connection. Confirm the cause, then remove the old entry with `ssh-keygen -R host`.",
    "w": [
      "A wrong private key gives \"Permission denied (publickey)\". This check is about the server's key and happens before any login.",
      "",
      "That gives \"UNPROTECTED PRIVATE KEY FILE\", about your own key file, not the server's key.",
      "A closed port gives \"Connection refused\" or a timeout. Here the server answered and sent its host key."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html#troubleshoot-host-key-verification-failed",
    "from": [
      "aws-support-prep:lin-18"
    ]
  },
  {
    "id": "lin-19",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "more"
    },
    "q": "A process has stopped responding: it uses no CPU and writes nothing to its log. Which command traces the system calls it makes, to see where it is blocked?",
    "o": [
      "`strace -p <pid>`",
      "`lsof -nP -p <pid>`",
      "`top -H -p <pid>`",
      "`kill -9 <pid>`"
    ],
    "a": [
      0
    ],
    "e": "`strace` attaches to a running process and prints each system call it makes, so a hung process shows the one call it is waiting in, such as a `read` on a network socket or a `connect` that never completes. That tells you whether it waits on the network, a file or another process.",
    "w": [
      "",
      "`lsof` lists the files and sockets the process has open, but not which call it is stuck in.",
      "`top` shows CPU and memory use; a hung process sits at 0% CPU, with no clue why.",
      "`kill -9` ends the process, and with it the chance to see where it was stuck."
    ],
    "s": "https://man7.org/linux/man-pages/man1/strace.1.html",
    "from": [
      "aws-support-prep:lin-19"
    ]
  },
  {
    "id": "lin-31",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "You launch a new Linux instance in a public subnet. `ssh -i key.pem ec2-user@203.0.113.25` waits, then fails with \"Connection timed out\". What do you check first?",
    "o": [
      "The security group: does it allow port 22 from your address?",
      "The file `key.pem`: can other users on your computer read it?",
      "The file `authorized_keys`: does it hold your public key?",
      "The SSH service: is `sshd` running and listening on port 22?"
    ],
    "a": [
      0
    ],
    "e": "A timeout means no reply came back: something on the network path drops the packets before `ssh` reaches the login step. Check the security group for inbound port 22 from your address first, then the subnet's route to an internet gateway, the network ACL (inbound 22, outbound ephemeral ports 1024-65535) and the instance's public IPv4 address.",
    "w": [
      "",
      "Key file permissions never cause a timeout: a key that is too open gives \"UNPROTECTED PRIVATE KEY FILE\" instead.",
      "The key is checked after the connection opens; a missing key gives \"Permission denied (publickey)\", not a timeout.",
      "If `sshd` were stopped, the instance would answer with a reset: \"Connection refused\", not a timeout."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstancesConnecting.html#TroubleshootingInstancesConnectionTimeout",
    "from": [
      "aws-support-prep:lin-31"
    ]
  },
  {
    "id": "lin-33",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "Every program on a Linux instance that uses an internet host name fails, for example with \"Could not resolve host\". Yet `dig @169.254.169.253 example.com` returns an address. What do you check next?",
    "o": [
      "The `nameserver` lines in `/etc/resolv.conf`",
      "The names and addresses in `/etc/hosts`",
      "The TLS certificate that the site uses",
      "The IAM role attached to the instance"
    ],
    "a": [
      0
    ],
    "e": "\"Could not resolve host\" means the name lookup failed before any connection. `dig` with an explicit server proves that the Amazon DNS server answers, so check which server the system resolver asks: the `nameserver` lines in `/etc/resolv.conf`. On EC2 that is normally the Amazon DNS server, or a local resolver such as systemd-resolved at `127.0.0.53` that forwards to it.",
    "w": [
      "",
      "`/etc/hosts` holds a few fixed names; every other name goes to DNS, so it cannot explain failures for all names.",
      "Certificates are checked after a connection opens; this failed earlier, at the name lookup.",
      "IAM controls calls to AWS APIs; name lookups do not use IAM at all."
    ],
    "s": "https://man7.org/linux/man-pages/man5/resolv.conf.5.html",
    "from": [
      "aws-support-prep:lin-33"
    ]
  },
  {
    "id": "lin-22",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "An EC2 Linux instance fails to boot after someone edited `/etc/fstab`. What is the usual cause?",
    "o": [
      "The security group blocks port 22, so the instance fails its status checks",
      "An entry points to a missing device or UUID, so the boot stops",
      "The instance ran out of CPU credits, so the boot stops halfway through",
      "The key pair that the instance was launched with has expired"
    ],
    "a": [
      1
    ],
    "e": "At boot, systemd mounts every file system listed in `/etc/fstab`, and a required one that is missing stops the boot, often in emergency mode with no network. Read the system log to confirm, then fix the entry through the EC2 serial console or on a rescue instance; use UUIDs, and `nofail` for volumes the system can boot without.",
    "w": [
      "A blocked port stops SSH, not the boot: the instance would still start and pass its status checks.",
      "",
      "CPU credits only limit how fast a burstable instance runs; running out never stops it from booting.",
      "Key pairs do not expire, and keys are checked only at login, after the boot has finished."
    ],
    "s": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html",
    "from": [
      "aws-support-prep:lin-22"
    ]
  },
  {
    "id": "lin-32",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "After a kernel update and a reboot, a Linux instance fails its instance status check. The system log ends with \"Kernel panic - not syncing: VFS: Unable to mount root fs on unknown-block(0,0)\". Where did the boot stop?",
    "o": [
      "In the firmware, before the bootloader could start the kernel",
      "In the kernel: it started but could not mount the root file system",
      "In systemd, while it was starting services such as `sshd` or cron",
      "After the boot: `sshd` rejected the login key of the first user"
    ],
    "a": [
      1
    ],
    "e": "The kernel printed this panic, so firmware and GRUB had done their part, but the kernel and its initramfs could not find or mount the root volume, so systemd never started. After an update, a common cause is an incomplete initramfs or a missing storage driver. Boot the previous kernel from the GRUB menu through the EC2 serial console, or repair the volume from a rescue instance.",
    "w": [
      "The kernel printed this message, so the firmware and the bootloader had already done their part.",
      "",
      "systemd runs from the root file system, which was never mounted, so it never started.",
      "A key problem lets the instance boot and pass its status checks; it shows as \"Permission denied (publickey)\"."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstances.html#FilesystemKernel",
    "from": [
      "aws-support-prep:lin-32"
    ]
  },
  {
    "id": "lin-34",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A customer says their server is almost out of memory and sends this output. What do you tell them?",
    "x": "               total        used        free      shared  buff/cache   available\nMem:           15800        4700         310         120       11390       11100\nSwap:           2047           0        2047",
    "o": [
      "Memory is fine: about 11 GB is available, because cache can be given back",
      "Memory is almost gone: only 310 MB is free, so the server needs a larger type",
      "Memory is leaking: 11 GB of cache belongs to a program that never frees it",
      "Memory is fine: the 2 GB of swap can hold everything that does not fit"
    ],
    "a": [
      0
    ],
    "e": "Linux uses spare memory to cache files, so \"free\" is low on a healthy server. \"Available\" estimates how much new programs can get without swapping, and it counts cache that can be given back. Real signs of memory pressure are a low available value, steady swapping (`si` and `so` in `vmstat`) and messages from the OOM killer.",
    "w": [
      "",
      "\"Free\" counts only memory that is not used for anything. Look at \"available\".",
      "The cache holds file data that Linux keeps to speed up reads. It is not a leak.",
      "Swap is not the reason. It is not used at all here."
    ],
    "s": "https://man7.org/linux/man-pages/man1/free.1.html",
    "from": [
      "support-interview:lin-34"
    ]
  },
  {
    "id": "lin-35",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A web service started by systemd fails with \"Too many open files\". An admin raises the limit in `/etc/security/limits.conf` and restarts the service. Nothing changes. Why?",
    "o": [
      "The file applies only to logins. Set `LimitNOFILE=` in the unit file",
      "The new limit needs a larger disk, because each open file uses space",
      "The limit is fixed when Linux is installed, so the server must be rebuilt",
      "The service must run as root, because only root can open more files"
    ],
    "a": [
      0
    ],
    "e": "`limits.conf` is applied by PAM when a user logs in. A systemd service does not go through a login. Set `LimitNOFILE=` with `systemctl edit <service>`, and restart the service. If you edit the file by hand, run `systemctl daemon-reload` first. Check the result in `/proc/<pid>/limits`. Also ask why so many files are open: `ls /proc/<pid>/fd` or `lsof -p <pid>` may show a leak.",
    "w": [
      "",
      "The limit counts open files and sockets in one process. It has nothing to do with disk space.",
      "Limits can be changed at any time for new processes.",
      "The limit for the process decides. A normal user can have a high limit."
    ],
    "s": "https://man7.org/linux/man-pages/man5/limits.conf.5.html",
    "from": [
      "support-interview:lin-35"
    ]
  },
  {
    "id": "lin-36",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "`ps` shows 300 processes in state `Z` with the same parent. `kill -9` on them does nothing. What is the right step?",
    "o": [
      "Fix or restart the parent, which has not collected their exit status",
      "Reboot into rescue mode, because zombies damage the file system",
      "Add memory, because each zombie still holds the memory it had",
      "Run `kill -15` on them, because zombies ignore only signal 9"
    ],
    "a": [
      0
    ],
    "e": "A zombie is a process that has ended, but its parent has not yet read its exit status. If the parent ends, the zombies pass to init (PID 1), which clears them. A few are harmless. A growing number shows a bug in the parent and can use up process ids.",
    "w": [
      "",
      "A zombie has already ended and touches no files.",
      "A zombie keeps only an entry in the process table.",
      "They have already ended, so no signal has an effect."
    ],
    "s": "https://man7.org/linux/man-pages/man2/wait.2.html",
    "from": [
      "support-interview:lin-36"
    ]
  },
  {
    "id": "lin-37",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "The unit file of `app.service` contains `Requires=postgresql.service`. After a reboot, the app sometimes starts before the database and fails. What is missing?",
    "o": [
      "`After=postgresql.service`, because `Requires=` does not set the order",
      "`Restart=no`, so that the app waits until the database answers",
      "`Wants=postgresql.service`, because it is stricter than `Requires=`",
      "`systemctl reload app` in the boot script, to start it again"
    ],
    "a": [
      0
    ],
    "e": "In systemd, whether a unit is needed and when it starts are two separate settings. Without `After=`, both start at the same time. After you change a unit file, run `systemctl daemon-reload`. The app should also retry its first database connection, because \"started\" does not always mean \"ready\".",
    "w": [
      "",
      "`Restart=` decides what happens after a failure. `no` is the default.",
      "`Wants=` is the weaker of the two, and it does not set the order either.",
      "This makes a running service read its configuration again."
    ],
    "s": "https://man7.org/linux/man-pages/man5/systemd.unit.5.html",
    "from": [
      "support-interview:lin-37"
    ]
  },
  {
    "id": "lin-38",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "less"
    },
    "q": "On a RHEL server, nginx gets \"Permission denied\" on a new folder. The owner and mode are right, and even `chmod 777` does not help. What do you check next?",
    "o": [
      "SELinux: look for `avc: denied` in the audit log",
      "Disk: look for bad sectors with `fsck`",
      "Firewall: look for a block with `iptables -L`",
      "Memory: look for the OOM killer in `dmesg`"
    ],
    "a": [
      0
    ],
    "e": "Linux checks the normal permissions first and SELinux second, so opening up the mode cannot fix an SELinux denial. `getenforce` shows whether it is enforcing, `ls -Z` shows the label, and `restorecon -R <folder>` sets the default label for that path. If the policy does not know the folder, such as `/web`, first run `semanage fcontext -a -t httpd_sys_content_t \"/web(/.*)?\"`. Fix the label. Do not turn SELinux off. For normal permissions, remember that every folder on the path needs execute permission too.",
    "w": [
      "",
      "A disk fault gives input/output errors, not \"Permission denied\".",
      "Reading a local folder does not use the network.",
      "The OOM killer ends processes. It does not deny access to files."
    ],
    "s": "https://github.com/SELinuxProject/selinux-notebook/blob/main/src/auditing.md",
    "from": [
      "support-interview:lin-38"
    ]
  },
  {
    "id": "lin-39",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "One of ten identical servers reports \"certificate is not yet valid\" for every HTTPS site. The other nine work. What do you check first?",
    "o": [
      "The system clock on that server, for example with `timedatectl`",
      "The certificates of the sites, for example with an online checker",
      "The DNS server, for example with `dig`",
      "The security group, for example for outbound port 443"
    ],
    "a": [
      0
    ],
    "e": "A client compares a certificate's dates with its own clock. If the clock is far behind, every certificate looks as if it is not valid yet. If it is far ahead, they look expired. A wrong clock can also make AWS reject signed API requests. `chronyc tracking` shows how far the clock is off. The approach that finds this fast: compare the broken server with a working one.",
    "w": [
      "",
      "The other nine servers accept the same certificates.",
      "The server reaches the sites and reads their certificates, so DNS works.",
      "The connection is made. It fails when the certificate's dates are checked."
    ],
    "s": "https://docs.openssl.org/3.4/man3/X509_STORE_CTX_get_error/",
    "from": [
      "support-interview:lin-39"
    ]
  },
  {
    "id": "lin-40",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A customer grew an EBS volume from 50 to 100 GiB, but `df -h /` still shows 50 GiB. `lsblk` shows this. What is the next step?",
    "x": "NAME          SIZE TYPE MOUNTPOINTS\nnvme0n1       100G disk\n`-nvme0n1p1    50G part /",
    "o": [
      "Extend the partition with `growpart`, and then the file system",
      "Extend the file system now: the partition is already bigger",
      "Grow the EBS volume again, because the first change failed",
      "Restart the instance: a new size is only read at boot"
    ],
    "a": [
      0
    ],
    "e": "There are three layers: disk, partition and file system. Each can only use the space that the layer below it has. Compare the sizes in `lsblk` to see where it stopped. Here: take a snapshot, run `growpart /dev/nvme0n1 1`, then `resize2fs` for ext4 or `xfs_growfs` for XFS. `df -hT` shows the file system type.",
    "w": [
      "",
      "The partition, `nvme0n1p1`, is still 50 GiB, and the file system cannot be larger than it.",
      "The disk shows 100 GiB, so the change worked.",
      "The disk already shows its new size. No restart is needed."
    ],
    "s": "https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html",
    "from": [
      "support-interview:lin-40"
    ]
  },
  {
    "id": "lin-41",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "An API call is slow. You measure it with `curl -w` and get these times, counted from the start of the request. Where is the time spent?",
    "x": "time_namelookup:    0.012\ntime_connect:       0.034\ntime_appconnect:    0.095\ntime_starttransfer: 4.190\ntime_total:         4.198",
    "o": [
      "In the server, which takes about 4 seconds to begin its answer",
      "In DNS, which takes about 4 seconds to resolve the name",
      "In the TLS handshake, which takes about 4 seconds to finish",
      "In the download, which takes about 4 seconds for all the data"
    ],
    "a": [
      0
    ],
    "e": "The times add up from the start, so look at the differences. DNS took 12 ms, TCP about 22 ms and TLS about 61 ms. From there to the first byte took about 4.1 seconds, and that is the server working. Look at the application and its database, not at the network. The option is `-w` with names such as `%{time_starttransfer}`.",
    "w": [
      "",
      "The name was resolved after 0.012 seconds.",
      "TLS was finished after 0.095 seconds.",
      "The download took only the last 0.008 seconds."
    ],
    "s": "https://man7.org/linux/man-pages/man1/curl.1.html",
    "from": [
      "support-interview:lin-41"
    ]
  },
  {
    "id": "lin-42",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A `t2.small` server is fast every morning and slow from the afternoon on. In CloudWatch, `CPUCreditBalance` falls to zero around noon. What is happening?",
    "o": [
      "It has used up its CPU credits and is held to its baseline speed",
      "It has run out of memory, so it uses swap in the afternoon",
      "Its EBS volume runs out of space at noon, so every write has to wait",
      "Another customer on the same host takes its CPU in the afternoon"
    ],
    "a": [
      0
    ],
    "e": "T instances earn CPU credits at a fixed rate. The balance grows while the CPU is below its baseline and shrinks while it is above. In standard mode, the default for T2, an instance with no credits slows down to its baseline. Turn on unlimited mode, which can cost extra, or choose a larger or non-burstable type. T3 starts in unlimited mode by default, so it normally does not slow down in this way.",
    "w": [
      "",
      "Memory has nothing to do with CPU credits.",
      "A full disk gives write errors, and the credit metric is about CPU.",
      "The falling credit balance already explains the slowdown."
    ],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-credits-baseline-concepts.html",
    "from": [
      "support-interview:lin-42"
    ]
  },
  {
    "id": "lin-43",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A colleague runs `nc -zvu 10.0.4.8 514`, sees \"succeeded\", and says that the UDP port is open. Why is this not proof?",
    "o": [
      "UDP has no handshake, so `nc` can succeed without an answer",
      "`nc` tests port 80 when you add `-z`, whatever port you give it",
      "`nc` needs root rights to test UDP, and reports success without them",
      "Port 514 is reserved for syslog, so `nc` reports it as open on every host"
    ],
    "a": [
      0
    ],
    "e": "TCP answers a connection attempt, so `nc -zv` is a good test for TCP. UDP has no handshake, and no answer can mean either \"open\" or \"dropped\". To test UDP, send a real request and look for the reply, or run `tcpdump` on the server to see whether the packets arrive.",
    "w": [
      "",
      "It uses the port you give it.",
      "The result does not depend on root rights here.",
      "The port number makes no difference."
    ],
    "s": "https://man.openbsd.org/nc.1",
    "from": [
      "support-interview:lin-43"
    ]
  },
  {
    "id": "lin-44",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A process in a container is killed. `dmesg` on the host shows \"Memory cgroup out of memory: Killed process 4711\". The host has 20 GB of memory available. Why was it killed?",
    "o": [
      "The container reached its own memory limit, not the limit of the host",
      "The host was out of memory for a moment, and then it recovered",
      "The process used too much CPU, and the kernel stopped it",
      "The disk was full, and the kernel reports this as a memory problem"
    ],
    "a": [
      0
    ],
    "e": "Containers get their limits from cgroups. When a group reaches its limit and cannot free any memory, the kernel kills a process inside it, even if the host has plenty left. The two messages differ: \"Out of memory\" alone is about the whole machine. Raise the container's limit, or find out why the process needs so much.",
    "w": [
      "",
      "The message says that a memory cgroup, meaning one group of processes, was out of memory.",
      "The CPU is slowed down when it reaches a limit. Processes are not killed for that.",
      "A full disk gives \"No space left on device\"."
    ],
    "s": "https://docs.kernel.org/admin-guide/cgroup-v2.html",
    "from": [
      "support-interview:lin-44"
    ]
  },
  {
    "id": "lin-45",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "You type `df` in a shell and press Enter. How does the shell start the program?",
    "o": [
      "It copies itself (fork), and the copy becomes `df` (exec). The shell waits.",
      "It loads `df` into its own memory, goes on as `df`, and becomes a shell again at the end",
      "It asks systemd to start `df` as a service, and shows what the service prints",
      "It sends a signal to a `df` process that was started at boot"
    ],
    "a": [
      0
    ],
    "e": "Every new process starts as a copy of another one. The copy gets its own PID and then runs the new program. The shell is the parent. It waits, collects the exit code and shows the prompt again. The steps have different errors. If the shell does not find the name, you see `command not found`. If exec fails, you see `Permission denied` or `Exec format error`.",
    "w": [
      "",
      "A program that was replaced does not come back. This happens only if you type `exec df`, and then the shell is gone.",
      "systemd starts services, not the commands that you type.",
      "A signal is a short message to a process that already runs. It does not start one."
    ],
    "s": "https://man7.org/linux/man-pages/man2/fork.2.html",
    "from": [
      "linux-interview:lin-45"
    ]
  },
  {
    "id": "lin-46",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "You create an EBS volume from a snapshot of a database disk and attach it to a new server. `lsblk -f` shows the volume with `xfs` in the column `FSTYPE`. What do you do next?",
    "o": [
      "Create a folder and mount the volume there",
      "Run `mkfs -t xfs` on it, then mount it",
      "Run `mkfs -t xfs -f` on it, because the normal command refuses",
      "Restart the server, so that Linux mounts it by itself"
    ],
    "a": [
      0
    ],
    "e": "The volume already has a file system with the data from the snapshot. You only mount it. `mkfs` makes a new, empty file system. For XFS it refuses when it finds an old one, and `-f` overrides this protection.",
    "w": [
      "",
      "It would delete the data that you wanted from the snapshot. XFS stops here only because it finds the old file system.",
      "This is the dangerous one: `-f` overwrites the file system, and the data is gone.",
      "Linux mounts at boot only what is in `/etc/fstab`."
    ],
    "s": "https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html",
    "from": [
      "linux-interview:lin-46"
    ]
  },
  {
    "id": "lin-47",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "`/data` is mounted. You change its options in `/etc/fstab` and run `sudo mount -a`. It prints no error. What does that prove?",
    "o": [
      "Nothing about the new options: `mount -a` skips a disk that is already mounted",
      "That the line is right, so the next boot is safe and the disk will be there",
      "That the new options are active now, because `mount -a` reads the whole file again",
      "That the UUID is right, but not the folder"
    ],
    "a": [
      0
    ],
    "e": "`mount -a` mounts only what is not mounted yet. A mistake in this line shows up at the next boot, and then the server may stop in emergency mode. To test it, unmount `/data`, run `sudo mount -a`, and check with `findmnt /data`.",
    "w": [
      "",
      "The new options were not tried. A mistake in them shows up only at the next boot.",
      "New options need an unmount and a mount, or `mount -o remount`.",
      "It only compares both with what is mounted now. They match, so it skips the line."
    ],
    "s": "https://man7.org/linux/man-pages/man8/mount.8.html",
    "from": [
      "linux-interview:lin-47"
    ]
  },
  {
    "id": "lin-48",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "The first column of `access.log` is the address of the client. Which command shows the ten addresses with the most requests?",
    "o": [
      "`awk '{print $1}' access.log | sort | uniq -c | sort -rn | head`",
      "`awk '{print $1}' access.log | uniq -c | sort -rn | head`",
      "`grep -c '$1' access.log | sort -rn | head`",
      "`sort access.log | uniq -c | awk '{print $1}' | sort -rn | head -n 10`"
    ],
    "a": [
      0
    ],
    "e": "`awk` takes the first column. `uniq -c` counts equal lines, but only if they stand next to each other. So `sort` must come first. Then `sort -rn` puts the highest numbers on top.",
    "w": [
      "",
      "Without the first `sort`, the same address is counted many times in small groups.",
      "`grep -c` counts lines that contain a text. It does not know columns.",
      "This counts whole lines that are equal, and then it prints only the numbers."
    ],
    "s": "https://man7.org/linux/man-pages/man1/uniq.1.html",
    "from": [
      "linux-interview:lin-48"
    ]
  },
  {
    "id": "lin-49",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A website had a problem between 3:00 and 3:20 last night. Now all is fine. The server is Amazon Linux 2023 and collects system statistics. Which tool shows the load and the memory of that time?",
    "o": [
      "`sar` with `-s` and `-e`, and the file of that day",
      "`top`, sorted by memory, because it also shows old processes",
      "`vmstat 1`, because its first line shows the average of last night",
      "`uptime`, because it shows the load of the last days"
    ],
    "a": [
      0
    ],
    "e": "`sar` reads the numbers that the package sysstat saves, by default every 10 minutes. `-q` shows the load and `-r` the memory. For disk, CPU and network of an EC2 instance, CloudWatch has a history too. It has no memory numbers without the CloudWatch agent.",
    "w": [
      "",
      "`top` shows only this moment.",
      "The first line is an average since the last boot, not one night.",
      "It shows the last 1, 5 and 15 minutes."
    ],
    "s": "https://man7.org/linux/man-pages/man1/sar.1.html",
    "from": [
      "linux-interview:lin-49"
    ]
  },
  {
    "id": "lin-50",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "A job has become slow. The server has 8 CPUs. `mpstat -P ALL 1` shows one CPU at 100 percent and seven almost idle. What is the best explanation?",
    "o": [
      "One thread does all the work",
      "Seven CPUs are broken, so you need a new instance",
      "The server needs more memory",
      "The disk is too slow for eight CPUs"
    ],
    "a": [
      0
    ],
    "e": "One thread can use only one CPU at a time. An instance with more CPUs of the same speed will not make this job faster. Either the program splits its work, or it needs a faster CPU.",
    "w": [
      "",
      "Idle is the normal state of a CPU without work.",
      "A lack of memory shows in swap activity or in OOM messages, not in one busy CPU.",
      "Then the process would wait, and the CPU time would show as `%iowait`, not as busy."
    ],
    "s": "https://www.brendangregg.com/Articles/Netflix_Linux_Perf_Analysis_60s.pdf",
    "from": [
      "linux-interview:lin-50"
    ]
  },
  {
    "id": "lin-51",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "The memory of a server is almost full. `ps aux` shows this. Which process do you look at first?",
    "x": "USER   PID  %CPU %MEM      VSZ      RSS COMMAND\nmonit  811   0.1  1.0 12582912   163840 agent\napp   1204   3.0 45.0  8388608  7340032 api\nroot     1   0.0  0.1   172032    13312 systemd",
    "o": [
      "`api`, because its RSS is about 7 GB",
      "`agent`, because its VSZ is 12 GB",
      "`systemd`, because it started everything",
      "None, because the sum of all VSZ is higher than the memory"
    ],
    "a": [
      0
    ],
    "e": "RSS is the memory that a process really uses now. VSZ is only reserved, and much of it may never be used. So `agent` uses about 160 MB, and `api` uses about 7 GB. Watch if the RSS of `api` keeps growing, which points to a memory leak.",
    "w": [
      "",
      "VSZ is a promise, not real use.",
      "It uses 13 MB.",
      "This is normal, because Linux lets processes reserve more than there is."
    ],
    "s": "https://man7.org/linux/man-pages/man1/ps.1.html",
    "from": [
      "linux-interview:lin-51"
    ]
  },
  {
    "id": "lin-52",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "The OOM killer has ended a database at night. The customer wants to know why the database used too much memory. What do you tell them?",
    "o": [
      "Perhaps another program has grown, and the database was only the biggest one",
      "The kernel ends only the program that has the memory leak, so it was the database",
      "The database has crashed because of a mistake in its own code, not because of memory",
      "The disk was full, so the kernel had to end a process to get space back"
    ],
    "a": [
      0
    ],
    "e": "The kernel gives every process a score, mostly from the memory that it uses. The highest score is ended. A database is often the biggest process, even if a script or an update has used up the rest. The kernel log lists all processes and their memory at that moment, so compare them.",
    "w": [
      "",
      "The kernel does not know who leaks. It looks at the size.",
      "It was ended from outside with SIGKILL.",
      "The OOM killer is about memory, not about disk space."
    ],
    "s": "https://man7.org/linux/man-pages/man5/proc_pid_oom_score_adj.5.html",
    "from": [
      "linux-interview:lin-52"
    ]
  },
  {
    "id": "lin-53",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "After a deployment, the app reports `No such file or directory` for `/srv/app/current/config.yml`. `ls -l /srv/app` shows `current -> releases/42`, but the folder `releases` has only `41` and `43`. What happened?",
    "o": [
      "The symbolic link points to a folder that is gone",
      "The rights are wrong, so the link is blocked",
      "The hard link `current` was deleted by mistake",
      "The disk is full, so the link could not be made"
    ],
    "a": [
      0
    ],
    "e": "A symbolic link holds only a path. When the target is deleted, the link stays, and every access through it fails. Point the link to the right release: make a new link, then rename it over the old one, so that there is no moment without a link.",
    "w": [
      "",
      "Then the error would be `Permission denied`.",
      "The link is still there. And a hard link can't point to a folder.",
      "Then a write would fail with `No space left on device`."
    ],
    "s": "https://man7.org/linux/man-pages/man7/symlink.7.html",
    "from": [
      "linux-interview:lin-53"
    ]
  },
  {
    "id": "lin-54",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "An app connects to an old address of the database. `dig db.example.com` on the same server (Amazon Linux 2023) shows the new address. What do you check first?",
    "o": [
      "`getent hosts db.example.com`, and the file `/etc/hosts`",
      "The TTL of the record in Route 53, because the old address is still in a cache",
      "The security group of the database, because it blocks the new address",
      "The firewall of the server, because it can change the address"
    ],
    "a": [
      0
    ],
    "e": "`dig` asks a DNS server. Most programs ask the system, which normally looks into `/etc/hosts` first. `getent hosts` shows the answer that programs get. If this is right too, the app itself keeps an old address, and a restart helps. On Ubuntu, `dig` asks a local resolver that reads `/etc/hosts`, too. There, use `dig @SERVER NAME`.",
    "w": [
      "",
      "The DNS server already gives the new address, so the TTL is not the reason here.",
      "It decides who may connect, not which address a name has.",
      "It allows or drops packets. It does not change what a name means."
    ],
    "s": "https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html",
    "from": [
      "linux-interview:lin-54"
    ]
  },
  {
    "id": "lin-55",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A server with Amazon Linux 2023 was restarted an hour ago after a crash. `journalctl -b -1` says that there is no data for the boot before. Why is the old journal missing?",
    "o": [
      "The folder `/var/log/journal` was missing, so the journal was only in memory",
      "The journal is always deleted at a reboot, and only the files in `/var/log` stay",
      "`journalctl` can only read the log of one service, and only since its last start",
      "The crash has damaged the disk, so Linux has made a new and empty one"
    ],
    "a": [
      0
    ],
    "e": "With the setting `Storage=auto`, the default on Amazon Linux 2023 (systemd 252, as of December 2026), journald writes to `/var/log/journal` only if this folder exists. Normally it does. If not, it writes to `/run/log/journal`, which is in memory. Create the folder or set `Storage=persistent`, and the next crash leaves its logs. Since systemd 259 (December 2025) the default is `persistent`, as on Ubuntu 26.04, so the linked man page shows that newer default.",
    "w": [
      "",
      "It survives a reboot when it is on the disk.",
      "Without `-u` it shows all services and the kernel.",
      "Linux does not replace a disk by itself. Without its disk, the server would not have started again."
    ],
    "s": "https://man7.org/linux/man-pages/man5/journald.conf.5.html",
    "from": [
      "linux-interview:lin-55"
    ]
  },
  {
    "id": "lin-56",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A cron job runs every 5 minutes. On busy days it needs 12 minutes, and then its report has double lines. What is the simplest safe fix?",
    "o": [
      "Start it with `flock -n`, so that only one copy runs at a time",
      "Run it every minute, so that each run has less to do and ends sooner",
      "Restart cron before each run, so that the old copy ends",
      "Give the job more rights with sudo, so that it works faster"
    ],
    "a": [
      0
    ],
    "e": "Cron does not check if the last run is finished. So two or three copies work on the same data. `flock -n LOCKFILE COMMAND` starts the command only if nobody holds the lock. Then also ask why the job became slow.",
    "w": [
      "",
      "Then even more copies run at the same time.",
      "This does not stop the copy that is still running.",
      "Rights are not the problem. Two copies are."
    ],
    "s": "https://man7.org/linux/man-pages/man1/flock.1.html",
    "from": [
      "linux-interview:lin-56"
    ]
  },
  {
    "id": "lin-57",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "The file `/srv/app/report.csv` has the rights 644. The user `anna` still gets `Permission denied`. `ls -ld /srv/app` shows this. What is the reason?",
    "x": "drwxr-x--- 5 app app 4096 Dec 20 09:14 /srv/app",
    "o": [
      "`anna` is not in the group `app` and can't enter the folder",
      "The file needs the rights 755, because a program of `anna` wants to read it",
      "The file belongs to root, so only root can read it",
      "The disk is mounted read-only"
    ],
    "a": [
      0
    ],
    "e": "To open a file you need `x` on every folder in its path. Here only the owner and the group `app` have it. Everybody else has no rights on the folder, so the rights of the file do not matter. Add `anna` to the group. It works after a new login.",
    "w": [
      "",
      "`x` on a file is for programs that you start, not for reading.",
      "644 lets everybody read, no matter who owns the file.",
      "Then reading would still work, and only writing would fail."
    ],
    "s": "https://man7.org/linux/man-pages/man7/path_resolution.7.html",
    "from": [
      "linux-interview:lin-57"
    ]
  },
  {
    "id": "lin-58",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A container has stopped with exit code 137. `docker inspect` shows `OOMKilled: false`. What is a likely reason?",
    "o": [
      "`docker stop` was used, and the app did not react to SIGTERM in time",
      "The app ended normally, because it had no more work",
      "The start command in the image was not found, so Docker could not start the app",
      "The image was built for another CPU type, so it stopped at once"
    ],
    "a": [
      0
    ],
    "e": "137 is 128 plus 9: SIGKILL ended the process. Memory is only one possible reason. `docker stop` sends SIGTERM first, and SIGKILL after a waiting time, which is 10 seconds by default on Linux. A platform that finds the container unhealthy can do the same.",
    "w": [
      "",
      "Then the code would be 0.",
      "That is code 127.",
      "That fails at the start with `exec format error`."
    ],
    "s": "https://docs.docker.com/reference/cli/docker/container/stop/",
    "from": [
      "linux-interview:lin-58"
    ]
  },
  {
    "id": "lin-59",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "`tcpdump` on the server shows a packet with the flag `[S]` from the client, and right after it a packet `[R.]` from the server. What does this tell you?",
    "o": [
      "The network works, but no program listens on this port",
      "The security group blocks the port and sends an error back to the client",
      "The connection was opened and works",
      "The client has the wrong DNS name, so it asks another server"
    ],
    "a": [
      0
    ],
    "e": "`[S]` is the start of a TCP connection. `[R.]` is a reset: the server refuses. The client sees `Connection refused`. So check with `sudo ss -tlnp` if the service runs, and on which port and address it listens. A firewall rule that rejects can look the same.",
    "w": [
      "",
      "A security group drops packets without an answer. The packet would not reach the server, and you would see nothing.",
      "Then the server would answer with `[S.]`.",
      "The packet has reached a server, so the name was turned into an address. If it is the wrong server, check that address."
    ],
    "s": "https://www.tcpdump.org/manpages/tcpdump.1.html",
    "from": [
      "linux-interview:lin-59"
    ]
  },
  {
    "id": "lin-60",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "You are root and want to delete an old settings file. What do you do next?",
    "x": "# rm /srv/app/settings.conf\nrm: cannot remove '/srv/app/settings.conf': Operation not permitted\n# lsattr /srv/app/settings.conf\n----i---------e------- /srv/app/settings.conf",
    "o": [
      "Ask why the file is locked, then run `chattr -i` on it",
      "Run `chmod 777` on the file and try again",
      "Use `rm -f` instead of `rm`, because `-f` ignores all errors",
      "Mount the disk again with the option `rw`, because it is read-only"
    ],
    "a": [
      0
    ],
    "e": "The letter `i` stands for immutable. Nobody can change, rename or delete such a file, not even root. `chattr -i` removes the lock. Somebody mostly sets it on purpose, so ask first.",
    "w": [
      "",
      "The rights are not the problem: root does not need them. And a locked file can't get new rights.",
      "`-f` only leaves out the questions. The kernel still refuses.",
      "A disk that is mounted read-only gives another text: `Read-only file system`."
    ],
    "s": "https://man7.org/linux/man-pages/man1/chattr.1.html",
    "from": [
      "linux-interview:lin-60"
    ]
  },
  {
    "id": "lin-61",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "Since a network change, every call from one server to a partner is slow. `curl` shows these times, in seconds from the start of the call. What do you check first?",
    "x": "lookup 5.01   connect 5.03   first byte 5.12",
    "o": [
      "The DNS servers in `/etc/resolv.conf`: does the first one still answer?",
      "The server of the partner: it needs more than 5 seconds to answer",
      "The size of the instance: its CPU is too slow",
      "The certificate of the partner: it may be too old"
    ],
    "a": [
      0
    ],
    "e": "The numbers count from the start. The lookup of the name needs 5.01 seconds, and the rest only 0.11 seconds. By default, the system waits 5 seconds for a DNS server and then asks the next one. So the first server probably does not answer any more.",
    "w": [
      "",
      "From the connection to the first byte it takes only 0.09 seconds. The partner is fast.",
      "A slow CPU would not wait almost exactly 5 seconds in the lookup.",
      "A bad certificate gives an error, not a wait of 5 seconds."
    ],
    "s": "https://man7.org/linux/man-pages/man5/resolv.conf.5.html",
    "from": [
      "linux-interview:lin-61"
    ]
  },
  {
    "id": "lin-62",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "New connections to a server normally need 0.02 seconds. Now some of them need 1.02 seconds, and a few need 2.02. What is the most likely reason?",
    "o": [
      "The first packet got lost, and TCP sent it again",
      "The certificate of the server is too old, so the client checks it again",
      "The disk of the server is full, so it answers in steps",
      "The user has no right to connect, so the server waits"
    ],
    "a": [
      0
    ],
    "e": "TCP waits 1 second for the answer to its first packet, then it sends the packet again. From version 6.5 on, the client's kernel repeats it every second for the first four tries (`tcp_syn_linear_timeouts`). Older ones, such as 6.1, wait 2 more seconds, so there you see 1 and 3 seconds. Look for lost packets on the way, or for a limit that drops them. A program that accepts new connections too slowly can cause this, too.",
    "w": [
      "",
      "It is checked only after the connection is open. And an old one gives an error, not a wait.",
      "A full disk does not change the time of a new connection in steps of 1 second.",
      "Then the connection would fail, not wait."
    ],
    "s": "https://docs.kernel.org/networking/ip-sysctl.html",
    "from": [
      "linux-interview:lin-62"
    ]
  },
  {
    "id": "lin-63",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "A customer wants to join two EBS volumes with RAID, so that the data is safer. What do you say?",
    "o": [
      "Don't use RAID for this. EBS already keeps copies. Take snapshots.",
      "Take RAID 0, because then the data is on two volumes and nothing gets lost",
      "Take RAID 5 with three volumes, because AWS recommends it for EBS",
      "EBS volumes can't be used with RAID"
    ],
    "a": [
      0
    ],
    "e": "EBS keeps the data on several servers in the Availability Zone. AWS does not recommend RAID 1 on EBS: it writes everything twice, so it needs more bandwidth and does not write faster. RAID 0 makes the storage faster, but not safer. Snapshots protect against deleted data and against the loss of a zone.",
    "w": [
      "",
      "RAID 0 spreads the data over both volumes. If one is lost, all data is lost.",
      "AWS does not recommend RAID 5 and 6 on EBS, because they use up a part of the speed.",
      "They can. RAID 0 is used when one volume is not fast enough."
    ],
    "s": "https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html",
    "from": [
      "linux-interview:lin-63"
    ]
  },
  {
    "id": "lin-64",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "The kernel log shows `task postgres:2214 blocked for more than 120 seconds`. What does it tell you?",
    "o": [
      "A process waits very long, mostly for the disk. Look at `iostat`.",
      "The CPU was at 100 percent for 120 seconds, so it had to wait",
      "The kernel ended the database, because the memory was full",
      "Nobody used the database for two minutes, so it went to sleep"
    ],
    "a": [
      0
    ],
    "e": "The kernel writes this line when a process can't go on for a long time, mostly because a request to the disk does not come back. The volume may be too slow for the work (compare `iostat` with its limits), or the storage has a problem. The process still exists.",
    "w": [
      "",
      "A busy CPU alone gives no message in the kernel log.",
      "Then the line says `Out of memory: Killed process`.",
      "A program that waits for work sleeps normally. The kernel does not write a warning about it."
    ],
    "s": "https://github.com/awslabs/aws-ec2rescue-linux/blob/master/docs/modules/hungtasks.md",
    "from": [
      "linux-interview:lin-64"
    ]
  },
  {
    "id": "lin-65",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "After a reboot, SSH does not answer. The EC2 serial console shows this text. What helps?",
    "x": "You are in emergency mode.\nCannot open access to console, the root account is locked.",
    "o": [
      "Stop the instance, and repair its root volume on a rescue instance",
      "Log in on the serial console as `ec2-user`, and then use `sudo` to repair it",
      "Wait: the boot goes on after 90 seconds",
      "Reboot the instance once more"
    ],
    "a": [
      0
    ],
    "e": "In emergency mode there is only a repair shell, and it asks for the password of root. Here root has none, so nobody gets in. A rescue instance can mount the volume, and you correct the file there, often `/etc/fstab`. The runbook `AWSSupport-ExecuteEC2Rescue` can help, but not with an encrypted root volume.",
    "w": [
      "",
      "The repair shell accepts only root. The normal login has not started.",
      "The 90 seconds of waiting for the disk are already over. The boot stays where it is.",
      "The cause is still there, so the next boot stops at the same place."
    ],
    "s": "https://repost.aws/knowledge-center/ec2-linux-emergency-mode",
    "from": [
      "linux-interview:lin-65"
    ]
  },
  {
    "id": "lin-66",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "less",
      "devops": "less"
    },
    "q": "You started a long copy in an SSH session. After an hour, your connection broke. What happened to the copy?",
    "o": [
      "It probably ended, because the shell sends SIGHUP to its jobs",
      "It goes on, because the server itself is still running",
      "It waits, and it goes on as soon as you log in again",
      "It goes on, but only if you are root"
    ],
    "a": [
      0
    ],
    "e": "When the terminal is gone, the shell gets the signal SIGHUP (hang up) and sends it to its jobs. Most programs end then. For long work, use `tmux`, or start it with `nohup` and `&`.",
    "w": [
      "",
      "The server runs, but the copy belongs to your session.",
      "Nothing waits. In `tmux`, the copy would go on without you.",
      "The signal ends the programs of root, too."
    ],
    "s": "https://man7.org/linux/man-pages/man1/bash.1.html",
    "from": [
      "linux-interview:lin-66"
    ]
  },
  {
    "id": "lin-67",
    "t": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "more",
      "devops": "more"
    },
    "q": "`top` shows a process `python3` with the number 2214. It uses a whole CPU. How do you find out most quickly which service it belongs to?",
    "o": [
      "`systemctl status 2214`",
      "`ls -l $(which python3)`",
      "`journalctl -k | grep 2214`",
      "`sudo kill -s TERM 2214`"
    ],
    "a": [
      0
    ],
    "e": "`systemctl status` also takes the number of a process. It shows the service of this process, since when it runs, and its last log lines. `ls -l /proc/2214/cwd` also shows the folder in which it works.",
    "w": [
      "",
      "This shows only where the program `python3` is. Many services can use it.",
      "This is the log of the kernel. It does not know your services.",
      "Then the process is gone, and you still do not know what it was."
    ],
    "s": "https://man7.org/linux/man-pages/man1/systemctl.1.html",
    "from": [
      "linux-interview:lin-67"
    ]
  },
  // Added 2026-12-23: Linux internals that SRE and production engineer screens ask.
  {
    "id": "lin-68", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "more", "devops": "more" },
    "q": "A developer says their program handles every signal cleanly. Which two signals can no program catch, block or ignore?",
    "o": ["SIGKILL and SIGSTOP", "SIGTERM and SIGINT", "SIGHUP and SIGQUIT", "SIGSEGV and SIGCHLD"],
    "a": [0],
    "e": "SIGKILL ends the process and SIGSTOP pauses it, and the kernel does both without asking the program. That is why `kill -9` works when `kill` does not, and why the program can't clean up after it.",
    "w": ["", "Both can be caught. SIGTERM is the polite stop that services should handle.", "Both can be caught or ignored. `nohup` ignores SIGHUP.", "Both can be caught. Crash reporters catch SIGSEGV, and many daemons ignore SIGCHLD."],
    "s": "https://man7.org/linux/man-pages/man7/signal.7.html",
    "from": ["linux-bank-2026-12-23:lin-68"]
  },
  {
    "id": "lin-69", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "more" },
    "q": "A process blocks SIGTERM for two seconds while it writes a record. A SIGTERM arrives during that time. What happens?",
    "o": ["The signal waits as pending and arrives when the process unblocks it", "The signal is lost", "The kernel sends SIGKILL instead", "The process ends at once anyway"],
    "a": [0],
    "e": "Blocking delays a signal, it does not throw it away. An ignored signal is the one that is thrown away. Each thread keeps its own set of blocked signals, its signal mask.",
    "w": ["", "That is what happens to an ignored signal, not a blocked one.", "The kernel never swaps one signal for another.", "A blocked signal is not delivered until it is unblocked."],
    "s": "https://man7.org/linux/man-pages/man7/signal.7.html",
    "from": ["linux-bank-2026-12-23:lin-69"]
  },
  {
    "id": "lin-70", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "more", "devops": "more" },
    "q": "Why does a job started with `nohup ./job.sh &` keep running after the SSH session ends?",
    "o": ["nohup starts it with the SIGHUP signal ignored", "nohup moves the job into a tmux session of its own", "nohup makes PID 1 its parent at once", "nohup protects it from SIGKILL"],
    "a": [0],
    "e": "When the SSH session ends, the shell sends SIGHUP to its jobs. nohup sets SIGHUP to ignored and then runs the command, and exec keeps ignored signals ignored. Output goes to `nohup.out` if it would go to the terminal.",
    "w": ["", "nohup has nothing to do with tmux. tmux keeps a whole session alive in its own server process.", "The parent stays the same until the shell ends.", "Nothing protects a process from SIGKILL."],
    "s": "https://man7.org/linux/man-pages/man1/nohup.1.html",
    "from": ["linux-bank-2026-12-23:lin-70"]
  },
  {
    "id": "lin-71", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "more" },
    "q": "A program opens a log file, then calls fork. Parent and child both write to the file. What happens to the position in the file?",
    "o": ["They share one position, so each write lands after the last one from either process", "Each has its own position, so they overwrite each other", "fork closes the file in the child", "The child can only read the file"],
    "a": [0],
    "e": "The child's descriptors point to the same open file description as the parent's, and that is where the position lives. Two processes that call `open` on their own get separate positions instead.",
    "w": ["", "That happens when two processes open the file separately, without O_APPEND.", "fork keeps all open descriptors in the child.", "The child gets the same mode as the parent."],
    "s": "https://man7.org/linux/man-pages/man2/fork.2.html",
    "from": ["linux-bank-2026-12-23:lin-71"]
  },
  {
    "id": "lin-72", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "more" },
    "q": "A start script ends with `exec python3 app.py`. After that line, what is still the same as in the script?",
    "o": ["The PID, and the open file descriptors that are not marked close-on-exec", "The memory and the code of the shell", "The signal handlers that the script set with trap", "Nothing: a new process with a new PID starts"],
    "a": [0],
    "e": "exec replaces the program in the same process. The PID stays, so a supervisor still sees the same process, and open descriptors such as stdout stay. Handlers are reset to the default, because their code is gone; ignored signals stay ignored.",
    "w": ["", "Code, data and stack are replaced by the new program.", "Caught signals go back to their default action after exec.", "That is what fork does. exec keeps the PID."],
    "s": "https://man7.org/linux/man-pages/man2/execve.2.html",
    "from": ["linux-bank-2026-12-23:lin-72"]
  },
  {
    "id": "lin-73", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "more", "devops": "more" },
    "q": "A folder has no `.log` files. A bash script with default settings runs `rm *.log`. What does `rm` receive?",
    "o": ["The text `*.log` itself, so it says that this file does not exist", "No arguments at all", "Every file in the folder", "Nothing, because bash stops the script with an error first"],
    "a": [0],
    "e": "The shell, not `rm`, expands the star. When nothing matches and the option `nullglob` is off, bash leaves the word as it is. So scripts should check that files exist, or set `nullglob`.",
    "w": ["", "That happens only with `shopt -s nullglob`.", "`*.log` matches only names that end in `.log`.", "Bash runs the command. Only the option `failglob` turns this into an error."],
    "s": "https://man7.org/linux/man-pages/man1/bash.1.html",
    "from": ["linux-bank-2026-12-23:lin-73"]
  },
  {
    "id": "lin-74", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "more" },
    "q": "This is a later line of `vmstat 1` on a slow server with 4 CPUs. What is the best next step?",
    "x": " r  b   swpd   free   buff  cache   si   so    bi    bo    in     cs us sy id wa st\n12  0      0 912340  20432 5210340  0    0    10    40  9100  98000  9 61 30  0  0",
    "o": ["Find which process switches the most, with `pidstat -w 1`", "Add swap, because memory is short", "Check the disk with `iostat`, because I/O is the problem", "Do nothing, because 30 percent idle is fine"],
    "a": [0],
    "e": "The CPUs spend 61 percent in the kernel (`sy`) and only 9 percent on programs (`us`), with 98,000 context switches a second and 12 runnable tasks. Many threads are waking each other or making tiny system calls. `pidstat -w` finds the process, and `strace -c -p PID` shows its calls.",
    "w": ["", "`si` and `so` are 0, and `swpd` is 0, so there is no swapping.", "`b` is 0, `wa` is 0 and `bi` and `bo` are small, so the disk is not the problem.", "A queue of 12 on 4 CPUs, mostly kernel time, is not fine."],
    "s": "https://man7.org/linux/man-pages/man8/vmstat.8.html",
    "from": ["linux-bank-2026-12-23:lin-74"]
  },
  {
    "id": "lin-75", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "more", "devops": "more" },
    "q": "During an incident you run `vmstat 5`. The first line shows `wa` 1, and the next lines show `wa` 45. Which numbers describe the server now?",
    "o": ["The later lines; the first is an average since boot", "The first line; the later lines are only rough estimates", "Neither. vmstat mixes the two", "The first line, because it covers more time"],
    "a": [0],
    "e": "vmstat's first report averages everything since the last boot. Each later line covers only the 5 seconds before it. iostat does the same, and `iostat -y` leaves the first report out.",
    "w": ["", "The later lines are measured, not estimated.", "Each line is its own interval.", "An average over days hides what is happening now."],
    "s": "https://man7.org/linux/man-pages/man8/vmstat.8.html",
    "from": ["linux-bank-2026-12-23:lin-75"]
  },
  {
    "id": "lin-76", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "more", "devops": "more" },
    "q": "After a deploy, one server still answers with the old version. `ls -l /proc/4120/exe` ends with `(deleted)`. What does that mean?",
    "o": ["The process still runs the old program file, which was replaced", "The process has ended and is a zombie", "The new program file is damaged", "The process can no longer reach its own working folder on the disk"],
    "a": [0],
    "e": "The kernel adds `(deleted)` when the file a process started from is gone. The old code is still in memory, so the process keeps running it until it is restarted.",
    "w": ["", "A zombie runs no code at all. This process is answering requests.", "The link points to the old file, so it says nothing about the new one.", "That would be the link `/proc/PID/cwd`, not `exe`."],
    "s": "https://man7.org/linux/man-pages/man5/proc_pid_exe.5.html",
    "from": ["linux-bank-2026-12-23:lin-76"]
  },
  {
    "id": "lin-77", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "more" },
    "q": "A daemon starts many children and never calls `wait`, yet it leaves no zombies. What is the most likely reason?",
    "o": ["It set SIGCHLD to be ignored, so the kernel removes ended children at once", "Its children all end with SIGKILL", "cron removes zombies every minute", "The kernel removes zombies after 60 seconds"],
    "a": [0],
    "e": "A zombie waits for its parent to read its exit status. If the parent sets SIGCHLD to SIG_IGN, or uses the flag SA_NOCLDWAIT, the kernel does not keep ended children. Otherwise they stay as zombies until the parent waits or ends.",
    "w": ["", "How a child ends does not matter. Every ended child waits for its parent.", "cron can't remove zombies. Only the parent, or a new parent, can.", "The kernel keeps zombies until they are collected."],
    "s": "https://man7.org/linux/man-pages/man2/wait.2.html",
    "from": ["linux-bank-2026-12-23:lin-77"]
  },
  {
    "id": "lin-78", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
    "q": "A volume group is full. You want to shrink a logical volume that holds an XFS file system, to free space for another one. What is the honest answer?",
    "o": ["XFS can grow but in practice not shrink. Copy the data to a new, smaller volume instead", "`lvreduce -r` shrinks it while it is mounted", "`resize2fs` shrinks it", "Unmount it, and `xfs_growfs` shrinks it"],
    "a": [0],
    "e": "xfs_growfs grows a mounted XFS file system, and shrinking is only implemented in a very limited form. ext4 can shrink, but only when it is not mounted, with `resize2fs` or `lvreduce -r`.",
    "w": ["", "lvreduce can't shrink XFS, and without a smaller file system it would cut off data.", "resize2fs is for ext2, ext3 and ext4.", "xfs_growfs needs the file system mounted, and it grows it."],
    "s": "https://man7.org/linux/man-pages/man8/xfs_growfs.8.html",
    "from": ["linux-bank-2026-12-23:lin-78"]
  },
  {
    "id": "lin-79", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
    "q": "An instance boots with UEFI Secure Boot switched on. What does the firmware do with a boot loader that is not signed with a trusted key?",
    "o": ["It refuses to run it", "It runs it and writes a warning", "It asks for the root password", "It starts it in rescue mode"],
    "a": [0],
    "e": "Secure Boot runs only boot software signed with keys stored in the firmware. That stops changed or unknown code in the boot chain. On EC2 it needs the boot mode `uefi`.",
    "w": ["", "Warning and going on would defeat the purpose.", "The firmware knows nothing about Linux passwords.", "Rescue mode is a systemd target, long after the firmware."],
    "s": "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/uefi-secure-boot.html",
    "from": ["linux-bank-2026-12-23:lin-79"]
  },
  {
    "id": "lin-80", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
    "q": "A database vendor asks you to set `vm.swappiness=1`. What does that do?",
    "o": ["The kernel strongly prefers dropping file cache to swapping out program memory", "It turns swap off", "It limits swap to 1 percent of the disk", "It makes the kernel swap once a second"],
    "a": [0],
    "e": "Swappiness, from 0 to 200, says how costly swapping is compared with dropping file cache. The default is 60. A low value keeps the database's memory in RAM, but swap is still there as a last reserve.",
    "w": ["", "Swap stays on. `swapoff` turns it off.", "It is a weight, not a size.", "It is a weight, not a timer."],
    "s": "https://docs.kernel.org/admin-guide/sysctl/vm.html",
    "from": ["linux-bank-2026-12-23:lin-80"]
  },
  {
    "id": "lin-81", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "more", "devops": "more" },
    "q": "In a big folder, `ls` is instant, but `ls -l` takes 30 seconds. `ls -n` is instant too. What is slow?",
    "o": ["Looking up the names of users and groups", "Reading the names of all the folder's entries", "The disk, which reads each file's details", "The terminal, which prints each line"],
    "a": [0],
    "e": "`ls -l` asks for the owner of each file as a number and then looks the name up. `ls -n` prints the numbers and skips the lookup. If it is fast, the user and group lookups are slow, often a network directory such as LDAP.",
    "w": ["", "Plain `ls` reads the same entries and is fast.", "`ls -n` reads the same details from the disk and is fast.", "All three print to the same terminal."],
    "s": "https://man7.org/linux/man-pages/man3/getpwnam.3.html",
    "from": ["linux-bank-2026-12-23:lin-81"]
  },
  {
    "id": "lin-82", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "more" },
    "q": "`ps` lists `[kworker/2:1]`, in square brackets, and it uses a lot of CPU. What is it?",
    "o": ["A kernel thread that runs queued kernel work, so the cause is whatever keeps the kernel busy, not a program", "A program whose file was deleted", "A zombie process that waits for its parent", "The main process of a container"],
    "a": [0],
    "e": "ps prints a name in brackets when there is no command line to show, which is how kernel threads appear. kworker threads run queued work requests for the kernel, so look at what feeds them, such as a device, the disk or the network.",
    "w": ["", "A deleted program file shows as `(deleted)` after the path in `/proc/PID/exe`, not as brackets.", "A zombie has finished, shows state Z, and uses no CPU.", "The processes in a container are ordinary processes with command lines."],
    "s": "https://docs.kernel.org/admin-guide/kernel-per-CPU-kthreads.html",
    "from": ["infra-bank-2026-12-23:lin-82"]
  },
  {
    "id": "lin-83", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "more", "devops": "more" },
    "q": "A program calls `open()` on a file it may not read. What does the C library function return, and where is the reason?",
    "o": ["-1, with the error number, here EACCES, in `errno`", "0, and the error is printed on the screen", "Nothing: the kernel ends the program with SIGSEGV", "A negative number that the program must turn into a name itself"],
    "a": [0],
    "e": "On an error, most system calls return a negative error number from the kernel. The wrapper in the C library copies its value into `errno` and returns -1, so the program checks for -1 and then reads `errno`. strace shows the same call ending in `= -1 EACCES (Permission denied)`.",
    "w": ["", "0 means success for most calls, and nothing is printed by itself.", "SIGSEGV is for a bad memory access, not a refused file.", "That is what the kernel returns, but the wrapper hides it from the program."],
    "s": "https://man7.org/linux/man-pages/man2/intro.2.html",
    "from": ["infra-bank-2026-12-23:lin-83"]
  },
  {
    "id": "lin-84", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
    "q": "`nfsiostat` on a client shows, for writes, avg RTT 2 ms but avg exe 400 ms. Where does the time go?",
    "o": ["The requests wait in the client before they are sent, so look at the client side", "The network is slow", "The NFS server's disk is slow", "Each write looks up the server's name in DNS"],
    "a": [0],
    "e": "avg RTT runs from sending the request to getting the reply, so it covers the network and the server. avg exe is the whole time and includes RTT. When exe is far above RTT, the gap is time before the request goes out, which the avg queue column shows.",
    "w": ["", "A slow network would raise RTT, and RTT is only 2 ms.", "A slow server would raise RTT too.", "Name lookups are not part of each write's time."],
    "s": "https://man7.org/linux/man-pages/man8/nfsiostat.8.html",
    "from": ["infra-bank-2026-12-23:lin-84"]
  },
  {
    "id": "lin-85", "t": "linux", "topics": ["linux"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
    "q": "You run `lvconvert --merge` to roll the root volume back to an LVM snapshot, and nothing seems to change. Why?",
    "o": ["The origin is in use, so the merge waits until it is next activated, which for root means the next boot", "Merging works only on XFS", "The snapshot must be removed first", "lvconvert needs the option `-r` for root"],
    "a": [0],
    "e": "A merge starts at once only when neither the origin nor the snapshot is open. A root file system can't be closed, so the merge is deferred until the origin is activated again. When the merge finishes, the snapshot is removed.",
    "w": ["", "The merge works on the block device, whatever the file system.", "Removing the snapshot would throw away the copy you want to go back to.", "`-r` is the option of lvextend and lvreduce that resizes the file system."],
    "s": "https://man7.org/linux/man-pages/man8/lvconvert.8.html",
    "from": ["infra-bank-2026-12-23:lin-85"]
  }
]);
