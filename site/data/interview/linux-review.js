// Linux interview guide, part 2: the one-page quick review, how to answer, and the commands by question.
// Text markup: `code`, **bold**, and [[key other-key]] for sources (keys of linux-sources.js).
(function () {
  var G = window.INTERVIEW.linux;

  // ---------------------------------------------------------------- the 15 ideas
  G.ideas = [
    { imp: "more", t: "Timed out and refused are two different clues.",
      d: "**Timed out**: no answer came back. Check the address, the security group (the AWS firewall of a server) and the route. **Refused**: you reached the server, but no program listens on that port, or the server's own firewall said no. [[kc-sshconn m-connect]]" },
    { imp: "more", t: "Status checks tell you who must act.",
      d: "System check failed: the AWS host has a problem, so stop and start the instance (your virtual server) to move it. Instance check failed: the problem is inside your server, such as boot, disk, memory or network settings. [[ec2-status]]" },
    { imp: "more", t: "The boot is a chain. Find the last link that worked.",
      d: "Firmware, GRUB (the boot loader), the kernel (the core of Linux), the root disk, systemd (the first process), then the services. [[m-bootup]]" },
    { imp: "more", t: "One bad line in `/etc/fstab` can stop the boot.",
      d: "This file lists the disks to mount (connect to a folder) at boot. For extra disks use the UUID (a fixed ID) and `nofail`. Test it before you reboot: `sudo findmnt --verify`, `sudo mount -a`, then `findmnt /data`. [[ebs-using m-mount m-findmnt]]" },
    { imp: "more", t: "\"Disk full\" has three forms.",
      d: "The space is used up (`df -h`). The inodes are used up (`df -i`); every file needs one inode, a small record. Or a deleted file is still open in a program and keeps its space (`sudo lsof +L1`). [[m-df m-lsof]]" },
    { imp: "more", t: "A bigger EBS disk needs three steps.",
      d: "Grow the volume, then the partition, if there is one (`growpart`), then the file system (`xfs_growfs` or `resize2fs`). [[ebs-extend]]" },
    { imp: "more", t: "Load is not the same as CPU use.",
      d: "Load average counts tasks that run, wait for a CPU, or are stuck waiting for the disk. Compare it with the number of CPUs (`nproc`). High load with an idle CPU points to the disk. [[m-uptime]]" },
    { imp: "more", t: "Low free memory is normal.",
      d: "Linux fills spare memory with cached files and gives it back when a program needs it. Read the `available` column of `free -h`. [[m-free]]" },
    { imp: "more", t: "Exit code 137 means killed by signal 9.",
      d: "137 is 128 plus 9. A common reason is the OOM killer: when memory runs out, the kernel ends a process. The proof is in the kernel log, not in the app's log. [[m-bash k-oom]]" },
    { imp: "more", t: "Started and enabled are different.",
      d: "`systemctl start` runs a service now. `systemctl enable` makes it start at boot. `enable --now` does both. [[m-systemctl]]" },
    { imp: "more", t: "Permission needs the whole path.",
      d: "A user needs `x` (enter) on every folder above the file, not only `r` (read) on the file. `namei -l /path/file` shows every step. [[m-pathres m-namei]]" },
    { imp: "more", t: "Cron and systemd do not use your login shell.",
      d: "They have their own user, folder and PATH (the list of folders searched for commands). Most \"works by hand, fails at night\" cases are this. Use full paths and send the output to a log. [[m-crontab5 m-systemdexec]]" },
    { imp: "more", t: "A publickey error is about identity, not the network.",
      d: "The server answered and said no. Check the user name, the key and the file rights. Session Manager is a way in without SSH keys or open ports. [[ec2-connecting ssm-sm]]" },
    { imp: "less", t: "A reboot is not a stop and start.",
      d: "A reboot keeps the host, the public IP and the instance store (disks inside the host). A stop and start usually moves to a new host, changes the public IPv4 address unless it is an Elastic IP, and erases the instance store. [[ec2-lifecycle]]" },
    { imp: "more", t: "A container is a normal process with limits.",
      d: "Namespaces decide what it can see. Cgroups decide how much it can use. It stops when its main process ends. Look at `docker ps -a`, then `docker logs`. [[m-namespaces m-cgroups d-run]]" }
  ];

  // ---------------------------------------------------------------- if you see X, check Y first
  G.symptoms = [
    { imp: "more", see: "SSH: `Connection timed out`", check: "Security group, public IP address and route. Nothing answered.", cmd: "nc -zv HOST 22", s: "kc-sshconn" },
    { imp: "more", see: "`Connection refused`", check: "Is the program running, and does it listen on that port?", cmd: "sudo ss -tlnp", s: "kc-sshconn m-ss" },
    { imp: "more", see: "`Permission denied (publickey)`", check: "The user name first, then the key.", cmd: "ssh -v -i key.pem ec2-user@HOST", s: "ec2-connecting" },
    { imp: "more", see: "`Permission denied` on a file", check: "The owner and rights of the file and of every folder above it.", cmd: "namei -l /path/file", s: "m-namei m-pathres" },
    { imp: "more", see: "`No space left on device`", check: "Space first, then inodes.", cmd: "df -h; df -i", s: "m-df" },
    { imp: "more", see: "`df` says full, `du` finds much less", check: "Deleted files that a program still has open.", cmd: "sudo lsof +L1", s: "m-lsof m-unlink" },
    { imp: "more", see: "A service will not start", check: "Its own last log lines.", cmd: "journalctl -u NAME -n 50", s: "m-journalctl" },
    { imp: "more", see: "A process vanished, or exit code 137", check: "The OOM killer, in the kernel log. After a reboot, add `-b -1`.", cmd: "sudo journalctl -k | grep -i \"killed process\"", s: "k-oom y-oomkill m-journalctl" },
    { imp: "more", see: "Instance status check failed", check: "The last lines of the boot log. (Old types such as T2: without `--latest`.)", cmd: "aws ec2 get-console-output --instance-id ID --latest --output text", s: "ec2-trouble-inst ec2-consoleout" },
    { imp: "more", see: "System status check failed", check: "The AWS side. Stop and start an EBS-backed instance.", cmd: "aws ec2 describe-instance-status --instance-ids ID", s: "ec2-status t-descstatus" },
    { imp: "more", see: "High load, but the CPU is idle", check: "Tasks that wait for the disk: columns `b` and `wa`.", cmd: "vmstat 1", s: "m-vmstat m-uptime" },
    { imp: "more", see: "CPU at 100 percent", check: "Which process, and since when.", cmd: "top", s: "m-top" },
    { imp: "more", see: "`Could not resolve host`", check: "DNS: one name or all names?", cmd: "dig NAME; resolvectl status", s: "u-dig2 m-resolvectl" },
    { imp: "more", see: "The app cannot reach the database", check: "The database port, tested from the app server.", cmd: "nc -zv DBHOST 5432", s: "rds-connect u-nc2" },
    { imp: "more", see: "A cron job did not run", check: "Did cron start it? (Ubuntu: `-u cron`)", cmd: "journalctl -u crond --since today", s: "m-cron m-journalctl" },
    { imp: "more", see: "A container stops or restarts", check: "The exit code, then the last output.", cmd: "docker ps -a; docker logs NAME", s: "d-ps d-logs" },
    { imp: "more", see: "Bigger EBS volume, same size in Linux", check: "The partition and the file system did not grow yet.", cmd: "lsblk; df -hT", s: "ebs-extend" },
    { imp: "less", see: "Slow at the same time every day (T type instance)", check: "CPU credits are used up. This slows only the standard mode.", cmd: "CloudWatch metric CPUCreditBalance", s: "ec2-burst w-unlim" },
    { imp: "less", see: "`Too many open files`", check: "The real limit of that process.", cmd: "cat /proc/PID/limits", s: "v-proclimits m-open" },
    { imp: "less", see: "`401` from `169.254.169.254`", check: "The request has no IMDSv2 token.", cmd: "curl -X PUT http://169.254.169.254/latest/api/token -H \"X-aws-ec2-metadata-token-ttl-seconds: 300\"", s: "ec2-imds" },
    { imp: "less", see: "`Exec format error`", check: "The CPU type of the server and of the program.", cmd: "uname -m; file PROGRAM", s: "m-execve w-file" }
  ];

  // The three question patterns, one line each, for the quick review.
  G.patternLines = [
    { t: "It stopped halfway.", d: "What is finished, what is half done, what never started? Make it safe first. Then run it again or go back." },
    { t: "It fails sometimes.", d: "Put good and bad cases side by side: time, load, server, input. Find what is always there in the bad cases." },
    { t: "It works here but fails there.", d: "List what differs: user, folder, version, network, settings. Change one thing at a time." }
  ];

  // ---------------------------------------------------------------- how to answer
  G.method = {
    intro: "Interviewers do not need the perfect command. They want to hear a clear order. Use the same six steps for every troubleshooting question.",
    steps: [
      { imp: "more", t: "Ask.", d: "What exactly fails? Since when? For whom? What changed just before?" },
      { imp: "more", t: "Protect.", d: "If users are down, bring the service back first: send traffic to a healthy server, or go back to the last version. Save the logs or take a snapshot (a copy of the disk) before you change anything." },
      { imp: "more", t: "Split the problem in two.", d: "Choose the check that removes half of the possible causes. Example: does `curl http://localhost` work on the server itself? Yes: look at the listen address, then the network. No: look at the app." },
      { imp: "more", t: "Say what each result means.", d: "\"If it is refused, I look at the service. If it times out, I look at the network.\" This sentence shows that you understand, and do not only know commands." },
      { imp: "more", t: "Fix the smallest thing. Then test like the customer.", d: "Change one thing at a time, and repeat exactly what the customer did." },
      { imp: "less", t: "Prevent.", d: "An alarm, a test, a limit, or a note in the runbook (the team's how-to page)." }
    ],
    phrases: [
      "First I want to know what changed and who is affected.",
      "The cheapest check that splits this problem in two is ...",
      "If that is fine, the next layer is ...",
      "I am not sure yet. To prove it, I would look for ...",
      "I have not done this at work. The closest thing I have done is ... Here is how I would approach it.",
      "Shall I go deeper into one of these steps?"
    ],
    tip: "Speak for 30 to 90 seconds, then stop and ask if they want more detail. If you do not know something, say so and say how you would find out. An honest \"I have not done this yet\" is better than a story that breaks at the first follow-up question."
  };

  // ---------------------------------------------------------------- commands by question
  G.commands = [
    { q: "Is it running?", rows: [
      { imp: "more", c: "systemctl status NAME", m: "Running or failed, the exit code, and the last log lines of a service. [[m-systemctl]]" },
      { imp: "more", c: "systemctl --failed", m: "Every service that failed. An empty list is good. [[m-systemctl]]" },
      { imp: "more", c: "ps aux", m: "All processes with user, PID (process number), CPU, memory and state. `pgrep -a NAME` finds one by name. [[m-ps x-pgrep]]" },
      { imp: "more", c: "top", m: "A live list: load, CPU, memory and the busiest processes. `htop` is easier to read, but Amazon Linux 2023 does not include it by default. [[m-top w-alimage]]" },
      { imp: "more", c: "journalctl -u NAME -n 50", m: "The last 50 log lines of one service. [[m-journalctl]]" },
      { imp: "more", c: "docker ps -a", m: "All containers, also the stopped ones, with their exit codes. [[d-ps]]" },
      { imp: "less", c: "sudo strace -f -p PID", m: "The requests (system calls) that a running process sends to the kernel. If it hangs, the last line shows what it waits for. It slows the process, so use it only for a short time. [[m-strace]]" }
    ] },
    { q: "Is it listening?", rows: [
      { imp: "more", c: "sudo ss -tlnp", m: "Every TCP port that is open for connections, and the program behind it. `127.0.0.1:8080` means local only. `netstat -tlnp` is the older tool for the same job, and Ubuntu 24.04 does not include it by default. [[m-ss m-netstat w-ubman24]]" },
      { imp: "more", c: "curl -v http://localhost:8080/", m: "Does the app answer on the server itself? Yes: check the listen address with `ss`, then the network. No: look at the app. [[m-curl]]" },
      { imp: "less", c: "sudo lsof -i :8080", m: "Which process uses this port. [[m-lsof]]" }
    ] },
    { q: "Is the disk full?", rows: [
      { imp: "more", c: "df -h", m: "How full each file system is. `Use%` at 100 means no space. Add `T` to see the type. [[m-df]]" },
      { imp: "more", c: "df -i", m: "How many inodes are used. `IUse%` at 100 means that no new file can be made. [[m-df]]" },
      { imp: "more", c: "sudo du -xh -d 1 /var | sort -h", m: "The size of each folder, the biggest last. Go into the biggest one and repeat. [[m-du v-sort]]" },
      { imp: "more", c: "sudo lsof +L1", m: "Deleted files that are still open. They keep their space until the program closes them. [[m-lsof m-unlink]]" },
      { imp: "less", c: "sudo find /var -xdev -type f -size +500M", m: "Files larger than 500 MiB on this file system. [[m-find]]" },
      { imp: "less", c: "lsblk -f", m: "Disks, partitions, file system types, UUIDs, and where they are mounted (connected to a folder). [[m-lsblk]]" },
      { imp: "less", c: "iostat -xz 1", m: "Is the disk slow? `r_await` and `w_await` are the average time of one read or write in milliseconds. Skip the first report. [[m-iostat]]" }
    ] },
    { q: "Is memory full? Is the CPU busy?", rows: [
      { imp: "more", c: "free -h", m: "Read `available`, not `free`. [[m-free]]" },
      { imp: "more", c: "vmstat 1", m: "`r`: tasks that run or wait for a CPU (compare it with `nproc`). `b`: tasks blocked on the disk. `si` and `so`: memory moved from and to swap (disk used as memory). `st`: steal, the CPU time that the host gave to others. Skip the first line. [[m-vmstat]]" },
      { imp: "more", c: "ps aux --sort=-%mem | head", m: "The processes that use the most memory. `RSS` is the real memory, in KiB. [[m-ps]]" },
      { imp: "more", c: "uptime; nproc", m: "The load average, and the number of CPUs to compare it with. [[m-uptime w-nproc]]" },
      { imp: "more", c: "sudo journalctl -k | grep -i \"killed process\"", m: "Did the OOM killer end a process? The line names it. This shows only the time since the last boot. Add `-b -1` for the boot before. [[m-journalctl y-oomkill]]" }
    ] },
    { q: "What changed?", rows: [
      { imp: "more", c: "uptime -s", m: "When the server started. `last reboot` lists the earlier restarts. [[m-uptime m-last]]" },
      { imp: "more", c: "sudo dnf history", m: "Package changes on Amazon Linux, with date and time. On Ubuntu, read `/var/log/dpkg.log`. [[s-dnf u-pkg]]" },
      { imp: "more", c: "journalctl --since \"1 hour ago\" -p err", m: "Messages with the level error or worse, from every service. An error that an app only prints has the level info, so read `journalctl -u NAME` too. [[m-journalctl m-systemdexec]]" },
      { imp: "less", c: "sudo find /etc -type f -mmin -60", m: "Settings files that changed in the last 60 minutes. [[m-find]]" },
      { imp: "less", c: "systemctl list-timers", m: "Scheduled jobs: when each one ran last and runs next. [[m-systemctl]]" },
      { imp: "less", c: "CloudTrail event history", m: "Who changed something in the AWS account, for example a security group. [[y-cloudtrail]]" }
    ] },
    { q: "Can it reach X?", rows: [
      { imp: "more", c: "dig NAME", m: "Does the name have an address? `nslookup NAME` gives a shorter answer. [[u-dig2 u-nslookup2]]" },
      { imp: "more", c: "nc -zv HOST PORT", m: "Can I open a connection to this port? Succeeded, refused and timed out mean three different things. [[u-nc2]]" },
      { imp: "less", c: "timeout 3 bash -c '</dev/tcp/HOST/PORT' && echo open", m: "The same test without `nc`, which Amazon Linux 2023 does not include by default. [[m-bash w-alimage]]" },
      { imp: "more", c: "curl -v https://HOST/", m: "Shows every step: the name, the connection, the TLS (encryption) certificate and the answer. [[m-curl]]" },
      { imp: "less", c: "ping HOST", m: "Does the host answer at all? No answer proves little, because many firewalls block ping. [[m-ping ec2-connecting]]" },
      { imp: "less", c: "sudo traceroute -T -p 443 HOST", m: "The path to the host, step by step. `*` means that this step did not answer. Ubuntu 24.04 does not include it by default. [[m-traceroute w-ubman24]]" },
      { imp: "more", c: "ip addr", m: "The network interfaces and IP addresses of this server. [[m-ipaddress]]" },
      { imp: "less", c: "ip route get 10.0.5.10", m: "Which interface and gateway (next step) the server uses for this address. [[m-iproute]]" }
    ] },
    { q: "Working with files", rows: [
      { imp: "more", c: "tail -F FILE", m: "Follow a log live. It keeps working when the log is rotated (replaced by a new file). [[m-tail]]" },
      { imp: "more", c: "grep -i -n -C 3 \"error\" FILE", m: "Find a word, upper or lower case, with line numbers and 3 lines around it. [[m-grep]]" },
      { imp: "more", c: "chmod 640 FILE", m: "The owner may read and write, the group may read, others nothing. [[m-chmod]]" },
      { imp: "more", c: "sudo chown app:app FILE", m: "Set the owner and the group. [[m-chown]]" },
      { imp: "less", c: "find /var/log -name \"*.log\" -mtime +7", m: "Log files last changed at least 8 days ago (`+7` means more than 7 full days). [[m-find]]" },
      { imp: "less", c: "tar -czf backup.tar.gz DIR", m: "Pack a folder into one file. `tar -tzf` lists what is inside, `tar -xzf` unpacks it. [[m-tar]]" },
      { imp: "less", c: "crontab -l", m: "Show your cron jobs. `crontab -e` edits them. Amazon Linux 2023 does not include cron by default. [[m-crontab1 al-crontimers]]" }
    ] }
  ];
})();
