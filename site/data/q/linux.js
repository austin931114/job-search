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
      "support"
    ],
    "q": "What is the usual order of the Linux boot process?",
    "o": [
      "Kernel, firmware (BIOS or UEFI), bootloader, init",
      "Firmware (BIOS or UEFI), bootloader (GRUB), kernel with initramfs, init (systemd)",
      "Bootloader, firmware, init, kernel",
      "Init (systemd), kernel, bootloader, firmware"
    ],
    "a": [
      1
    ],
    "e": "Each step loads the next one. Firmware starts the bootloader, GRUB loads the kernel and the initramfs, and the initramfs finds and mounts the real root file system, then hands over to systemd, which runs as process 1. Knowing the order lets you tell from the last message where a failed boot stopped.",
    "w": [
      "The kernel cannot start itself: firmware runs at power-on and starts the bootloader, which loads the kernel.",
      "",
      "Firmware always runs first, and the kernel starts init, so init cannot come before the kernel.",
      "This is the order reversed: systemd comes last, once the kernel has mounted the root file system."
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
      "support"
    ],
    "q": "A 4-CPU server shows a load average of `8.00 7.50 7.90`. What does this tell you?",
    "o": [
      "CPU use is 8%",
      "On average about 8 tasks are running or waiting, which is about twice what 4 CPUs can run at once",
      "The server has 8 GB of free memory",
      "Eight users are logged in"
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
      "support"
    ],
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
      "support"
    ],
    "q": "`df -h` shows that the file system holding `/var` is full. Which command shows which directories under `/var` use the most space?",
    "o": [
      "`du -sh /var/*`",
      "`df -h /var`",
      "`lsblk`",
      "`free -h`"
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
      "support"
    ],
    "q": "A nightly job on a Linux server stopped partway through. Its own log shows no error, and the wrapper script recorded exit code `137`. What do you check first?",
    "o": [
      "The kernel log, with `dmesg` or `journalctl -k`, for an \"Out of memory: Killed process\" line",
      "`df -h`, to see whether the disk is full",
      "`top`, to see how much CPU the job uses",
      "The security group, to see whether outbound traffic is blocked"
    ],
    "a": [
      0
    ],
    "e": "Exit code `137` is 128 + 9: the process was ended by SIGKILL, which it cannot catch, so it had no chance to log anything. The usual sender is the kernel's OOM killer, which ends a process when memory runs out and records the kill in the kernel log.",
    "w": [
      "",
      "A full disk makes writes fail with \"No space left on device\", an error the job would log; it does not kill the process.",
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
      "support"
    ],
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
      "support"
    ],
    "q": "SSH fails with \"Permission denied (publickey)\". Which cause is most likely?",
    "o": [
      "Port 22 is blocked by a firewall",
      "The server rejected the key: wrong key, wrong user name, or wrong permissions on `~/.ssh/authorized_keys`",
      "The server is powered off",
      "DNS cannot resolve the host"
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
      "support"
    ],
    "q": "`ssh -i .ssh/my_private_key.pem ec2-user@203.0.113.25` fails with \"WARNING: UNPROTECTED PRIVATE KEY FILE!\" and \"Permissions 0777 for '.ssh/my_private_key.pem' are too open.\" What fixes it?",
    "o": [
      "Run `chmod 400` on the key file, so that only you can read it",
      "Run `chmod 777` on the key file, so that `ssh` can read it",
      "Open port 22 in the instance's security group",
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
      "support"
    ],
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
      "support"
    ],
    "q": "Two worker processes stopped overnight. The wrapper script logged exit code `143` for one and `137` for the other. What do the codes tell you?",
    "o": [
      "`143`: it received SIGTERM, a stop request it could handle. `137`: SIGKILL ended it at once, often sent by the OOM killer",
      "`143`: SIGKILL ended it at once. `137`: it received SIGTERM, a stop request it could handle",
      "Both are error codes from the programs' own logic, such as an unhandled exception",
      "Both processes finished their work and exited normally"
    ],
    "a": [
      0
    ],
    "e": "When a signal ends a process, the shell reports 128 plus the signal number. `143` is 128 + 15, SIGTERM, which a program can catch to clean up; it comes from `kill`, a shutdown or a deployment. `137` is 128 + 9, SIGKILL, which cannot be caught, so check the kernel log for an OOM kill.",
    "w": [
      "",
      "The numbers are swapped: `143` is 128 + 15 (SIGTERM) and `137` is 128 + 9 (SIGKILL).",
      "A program's own errors usually exit with small codes such as 1; codes above 128 mean a signal ended it.",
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
      "support"
    ],
    "q": "A systemd service named `nginx` fails to start. Which command shows the error messages it logged?",
    "o": [
      "`journalctl -u nginx`",
      "`dmesg`",
      "`ss -tlnp`",
      "`top`"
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
      "support"
    ],
    "q": "A nightly cron job runs `/opt/backup.sh > /var/log/backup.log`. Last night the backup failed, but the log holds only the normal progress lines and no error message. Why?",
    "o": [
      "The script writes errors to standard error, and the line redirects only standard output",
      "cron keeps only the last line that a job prints",
      "`>` writes to the file only when the job succeeds",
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
      "support"
    ],
    "q": "A database server has two EBS volumes, and its queries became slow. `top` shows a high `wa`. Which command shows which of the two volumes is the busy one?",
    "o": [
      "`iostat -x 1`",
      "`vmstat 1`",
      "`df -h`",
      "`free -m`"
    ],
    "a": [
      0
    ],
    "e": "`iostat -x` reports each block device separately: reads and writes per second, how long requests wait (`await`) and the queue length. Compare the busy volume with its provisioned IOPS and throughput in CloudWatch; a volume held at its limit needs a higher limit or a faster volume type.",
    "w": [
      "",
      "`vmstat 1` shows I/O wait for the whole system, with no breakdown by device, so it cannot name the volume.",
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
      "support"
    ],
    "q": "A script works when you run it from your shell. When cron runs it, the job's log shows \"/opt/report.sh: line 4: aws: command not found\". What is the most likely cause?",
    "o": [
      "cron runs jobs with a minimal environment whose `PATH` lacks the directory that holds `aws`",
      "The script is not executable, so cron cannot run it",
      "The cron daemon has stopped, so no jobs run",
      "The instance's IAM role does not allow the AWS call"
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
      "support"
    ],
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
      "support"
    ],
    "q": "A log file was deleted with `rm`, but `df` still shows the disk as full. Why?",
    "o": [
      "The file system needs a reboot to update",
      "A running process still holds the deleted file open, so the space is not freed",
      "`rm` only hides files",
      "The inode table is corrupt"
    ],
    "a": [
      1
    ],
    "e": "`rm` removes the file's name, but the kernel frees the data only when no process has the file open. `lsof +L1` lists deleted files that are still open; restart or signal the process to release the space, and next time empty a live log with `: > file` instead.",
    "w": [
      "`df` reads live figures; a reboot would free the space only because it ends the process holding the file.",
      "",
      "`rm` removes the name at once; the data stays only while some process keeps the file open.",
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
      "support"
    ],
    "q": "SSH prints \"WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED\" and \"Host key verification failed\". What does this mean?",
    "o": [
      "Your private key is wrong",
      "The host key the server presents differs from the one saved in `known_hosts`",
      "Your private key file can be read by other users",
      "Port 22 is closed"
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
      "support"
    ],
    "q": "A process has stopped responding: it uses no CPU and writes nothing to its log. Which command traces the system calls it makes, to see where it is blocked?",
    "o": [
      "`strace -p <pid>`",
      "`lsof -p <pid>`",
      "`top -p <pid>`",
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
      "support"
    ],
    "q": "You launch a new Linux instance in a public subnet. `ssh -i key.pem ec2-user@203.0.113.25` waits, then fails with \"Connection timed out\". What do you check first?",
    "o": [
      "The security group: it must allow inbound TCP port 22 from your IP address",
      "The permissions on `key.pem`, which must let only you read it",
      "The public key in `~/.ssh/authorized_keys` on the instance",
      "Whether `sshd` is running on the instance"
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
      "support"
    ],
    "q": "Every program on a Linux instance that uses an internet host name fails, for example with \"Could not resolve host\". Yet `dig @169.254.169.253 example.com` returns an address. What do you check next?",
    "o": [
      "The `nameserver` lines in `/etc/resolv.conf`",
      "The entries in `/etc/hosts`",
      "The TLS certificate of the site",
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
      "support"
    ],
    "q": "An EC2 Linux instance fails to boot after someone edited `/etc/fstab`. What is the usual cause?",
    "o": [
      "The security group blocks port 22",
      "An entry points to a device or UUID that does not exist, so the boot stops while mounting",
      "The instance ran out of CPU credits",
      "The key pair expired"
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
      "support"
    ],
    "q": "After a kernel update and a reboot, a Linux instance fails its instance status check. The system log ends with \"Kernel panic - not syncing: VFS: Unable to mount root fs on unknown-block(0,0)\". Where did the boot stop?",
    "o": [
      "In the firmware, before the bootloader could start the kernel",
      "In the kernel: it started but could not mount the root file system",
      "In systemd, while it was starting services such as `sshd`",
      "After boot: `sshd` rejected the login key"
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
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer says their server is almost out of memory and sends this output. What do you tell them?",
    "x": "               total        used        free      shared  buff/cache   available\nMem:           15800        4700         310         120       11390       11100\nSwap:           2047           0        2047",
    "o": [
      "Memory is fine: about 11 GB is available, because cache can be given back",
      "Memory is almost gone: only 310 MB is free, so add more",
      "Memory is leaking: 11 GB of cache belongs to a broken program",
      "Memory is fine: the 2 GB of swap can hold the rest"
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
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A web service started by systemd fails with \"Too many open files\". An admin raises the limit in `/etc/security/limits.conf` and restarts the service. Nothing changes. Why?",
    "o": [
      "That file applies to login sessions. Set `LimitNOFILE=` in the service's unit file.",
      "The new limit needs a larger disk, because each open file uses space",
      "The limit is fixed when Linux is installed. Rebuild the server.",
      "The service must run as root to open more files"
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
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "`ps` shows 300 processes in state `Z` with the same parent. `kill -9` on them does nothing. What is the right step?",
    "o": [
      "Fix or restart the parent, which has not collected their exit status",
      "Reboot into rescue mode, because zombies damage the file system",
      "Add memory, because each zombie keeps all of its memory",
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
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "The unit file of `app.service` contains `Requires=postgresql.service`. After a reboot, the app sometimes starts before the database and fails. What is missing?",
    "o": [
      "`After=postgresql.service`, because `Requires=` does not set the order",
      "`Restart=no`, so that the app waits for the database",
      "`Wants=postgresql.service`, because it is stricter than `Requires=`",
      "`systemctl reload` in the boot script"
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
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "On a RHEL server, nginx gets \"Permission denied\" on a new folder. The owner and mode are right, and even `chmod 777` does not help. What do you check next?",
    "o": [
      "SELinux: look for `avc: denied` in the audit log and check the folder's label",
      "The disk: look for bad sectors with `fsck`",
      "The firewall: look for a blocked port with `iptables -L`",
      "The memory: look for the OOM killer in `dmesg`"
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
      "support"
    ],
    "imp": {
      "support": "more"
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
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "A customer grew an EBS volume from 50 to 100 GiB, but `df -h /` still shows 50 GiB. `lsblk` shows this. What is the next step?",
    "x": "NAME          SIZE TYPE MOUNTPOINTS\nnvme0n1       100G disk\n`-nvme0n1p1    50G part /",
    "o": [
      "Extend the partition with `growpart`, and then the file system",
      "Extend the file system now, because the partition is already 100 GiB",
      "Grow the EBS volume again, because the first change failed",
      "Restart the instance, because volumes are resized only at boot"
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
      "support"
    ],
    "imp": {
      "support": "more"
    },
    "q": "An API call is slow. You measure it with `curl -w` and get these times, counted from the start of the request. Where is the time spent?",
    "x": "time_namelookup:    0.012\ntime_connect:       0.034\ntime_appconnect:    0.095\ntime_starttransfer: 4.190\ntime_total:         4.198",
    "o": [
      "In the server, which takes about 4 seconds to begin its answer",
      "In DNS, which takes about 4 seconds to resolve the name",
      "In the TLS handshake, which takes about 4 seconds",
      "In the download, which takes about 4 seconds"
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
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A `t2.small` server is fast every morning and slow from the afternoon on. In CloudWatch, `CPUCreditBalance` falls to zero around noon. What is happening?",
    "o": [
      "It has used up its CPU credits and is held to its baseline speed",
      "It has run out of memory, so it uses swap in the afternoon",
      "Its EBS volume has run out of space by noon",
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
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A colleague runs `nc -zvu 10.0.4.8 514`, sees \"succeeded\", and says that the UDP port is open. Why is this not proof?",
    "o": [
      "UDP has no handshake, so `nc` can report success even when nothing answers",
      "`nc` tests only port 80, whatever port you give it",
      "`nc` needs root rights to test UDP, or it reports success",
      "Port 514 is reserved, so `nc` always reports it as open"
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
      "support"
    ],
    "imp": {
      "support": "less"
    },
    "q": "A process in a container is killed. `dmesg` on the host shows \"Memory cgroup out of memory: Killed process 4711\". The host has 20 GB of memory available. Why was it killed?",
    "o": [
      "The container reached its own memory limit, not the limit of the host",
      "The host was out of memory for a moment, and it recovered before you looked",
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
  }
]);
