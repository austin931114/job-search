// Linux interview guide, part 2: the one-page quick review, how to answer, and the commands by question.
// Text markup: `code`, **bold**, and [[key other-key]] for sources (keys of linux-sources.js).
(function () {
  var G = window.INTERVIEW.linux;

  // ---------------------------------------------------------------- the 15 ideas
  G.ideas = [
    { same: "sup-linux", imp: "more", t: "Timed out and refused are two different clues.",
      d: "**Timed out**: no answer came back. Check the address, the security group (the AWS firewall of a server) and the route. **Refused**: you reached the server, but no program listens on that port, or the server's own firewall said no. [[kc-sshconn m-connect]]" },
    { same: "linux#checks", imp: "more", t: "Status checks tell you who must act.",
      d: "System check failed: the AWS host has a problem, so stop and start the instance (your virtual server) to move it. Instance check failed: the problem is inside your server, such as boot, disk, memory or network settings. [[ec2-status]]" },
    { same: "linux#boot", imp: "more", t: "The boot is a chain. Find the last link that worked.",
      d: "Firmware, GRUB (the boot loader), the kernel (the core of Linux), the root disk, systemd (the first process), then the services. [[m-bootup]]" },
    { same: "linux#fstab", imp: "more", t: "One bad line in `/etc/fstab` can stop the boot.",
      d: "This file lists the disks to mount (connect to a folder) at boot. For extra disks use the UUID (a fixed ID) and `nofail`. Test it before you reboot: `sudo findmnt --verify`, `sudo mount -a`, then `findmnt /data`. [[ebs-using m-mount m-findmnt]]" },
    { same: "linux#full", imp: "more", t: "\"Disk full\" has three forms.",
      d: "The space is used up (`df -h`). The inodes are used up (`df -i`); every file needs one inode, a small record. Or a deleted file is still open in a program and keeps its space (`sudo lsof +L1`). [[m-df m-lsof]]" },
    { same: "linux#ebs", imp: "more", t: "A bigger EBS disk needs three steps.",
      d: "Grow the volume, then the partition, if there is one (`growpart`), then the file system (`xfs_growfs` or `resize2fs`). [[ebs-extend]]" },
    { same: "linux#load", imp: "more", t: "Load is not the same as CPU use.",
      d: "Load average counts tasks that run, wait for a CPU, or are stuck waiting for the disk. Compare it with the number of CPUs (`nproc`). High load with an idle CPU points to the disk. [[m-uptime]]" },
    { same: "linux#memory", imp: "more", t: "Low free memory is normal.",
      d: "Linux fills spare memory with cached files and gives it back when a program needs it. Read the `available` column of `free -h`. [[m-free]]" },
    { same: "sup-linux", imp: "more", t: "Exit code 137 means killed by signal 9.",
      d: "137 is 128 plus 9. A common reason is the OOM killer: when memory runs out, the kernel ends a process. The proof is in the kernel log, not in the app's log. [[m-bash k-oom]]" },
    { same: "linux#systemd", imp: "more", t: "Started and enabled are different.",
      d: "`systemctl start` runs a service now. `systemctl enable` makes it start at boot. `enable --now` does both. [[m-systemctl]]" },
    { same: "linux#perms", imp: "more", t: "Permission needs the whole path.",
      d: "A user needs `x` (enter) on every folder above the file, not only `r` (read) on the file. `namei -l /path/file` shows every step. [[m-pathres m-namei]]" },
    { at: "linux-logs", imp: "more", t: "Cron and systemd do not use your login shell.",
      d: "They have their own user, folder and PATH (the list of folders searched for commands). Most \"works by hand, fails at night\" cases are this. Use full paths and send the output to a log. [[m-crontab5 m-systemdexec]]" },
    { same: "linux#pubkey", imp: "more", t: "A publickey error is about identity, not the network.",
      d: "The server answered and said no. Check the user name, the key and the file rights. Session Manager is a way in without SSH keys or open ports. [[ec2-connecting ssm-sm]]" },
    { same: "sup-ch-ec2", imp: "less", t: "A reboot is not a stop and start.",
      d: "A reboot keeps the host, the public IP and the instance store (disks inside the host). A stop and start usually moves to a new host, changes the public IPv4 address unless it is an Elastic IP, and erases the instance store. [[ec2-lifecycle]]" },
    { same: "linux#container", imp: "more", t: "A container is a normal process with limits.",
      d: "Namespaces decide what it can see. Cgroups decide how much it can use. It stops when its main process ends. Look at `docker ps -a`, then `docker logs`. [[m-namespaces m-cgroups d-run]]" }
  ];

  // ---------------------------------------------------------------- if you see X, check Y first
  G.symptoms = [
    { same: "sup-linux", imp: "more", see: "SSH: `Connection timed out`", check: "Security group, public IP address and route. Nothing answered.", cmd: "nc -zv HOST 22", s: "kc-sshconn" },
    { same: "linux#ports", imp: "more", see: "`Connection refused`", check: "Is the program running, and does it listen on that port?", cmd: "sudo ss -tlnp", s: "kc-sshconn m-ss" },
    { same: "linux#pubkey", imp: "more", see: "`Permission denied (publickey)`", check: "The user name first, then the key.", cmd: "ssh -v -i key.pem ec2-user@HOST", s: "ec2-connecting" },
    { same: "linux#perms", imp: "more", see: "`Permission denied` on a file", check: "The owner and rights of the file and of every folder above it.", cmd: "namei -l /path/file", s: "m-namei m-pathres" },
    { same: "linux#full", imp: "more", see: "`No space left on device`", check: "Space first, then inodes.", cmd: "df -h; df -i", s: "m-df" },
    { same: "linux#full", imp: "more", see: "`df` says full, `du` finds much less", check: "Deleted files that a program still has open.", cmd: "sudo lsof +L1", s: "m-lsof m-unlink" },
    { same: "sup-linux", imp: "more", see: "A service will not start", check: "Its own last log lines.", cmd: "journalctl -u NAME -n 50", s: "m-journalctl" },
    { same: "linux#oom", imp: "more", see: "A process vanished, or exit code 137", check: "The OOM killer, in the kernel log. After a reboot, add `-b -1`.", cmd: "sudo journalctl -k | grep -i \"killed process\"", s: "k-oom y-oomkill m-journalctl" },
    { same: "linux#boot", imp: "more", see: "Instance status check failed", check: "The last lines of the boot log. (Old types such as T2: without `--latest`.)", cmd: "aws ec2 get-console-output --instance-id ID --latest --output text", s: "ec2-trouble-inst ec2-consoleout" },
    { same: "linux#checks", imp: "more", see: "System status check failed", check: "The AWS side. Stop and start an EBS-backed instance.", cmd: "aws ec2 describe-instance-status --instance-ids ID", s: "ec2-status t-descstatus" },
    { same: "linux#load", imp: "more", see: "High load, but the CPU is idle", check: "Tasks that wait for the disk: columns `b` and `wa`.", cmd: "vmstat 1", s: "m-vmstat m-uptime" },
    { same: "linux#load", imp: "more", see: "CPU at 100 percent", check: "Which process, and since when.", cmd: "top", s: "m-top" },
    { same: "linux#dns", imp: "more", see: "`Could not resolve host`", check: "DNS: one name or all names?", cmd: "dig NAME; resolvectl status", s: "u-dig2 m-resolvectl" },
    { same: "network#nc", imp: "more", see: "The app cannot reach the database", check: "The database port, tested from the app server.", cmd: "nc -zv DBHOST 5432", s: "rds-connect u-nc2" },
    { same: "linux#cron", imp: "more", see: "A cron job did not run", check: "Did cron start it? (Ubuntu: `-u cron`)", cmd: "journalctl -u crond --since today", s: "m-cron m-journalctl" },
    { same: "dev-docker", imp: "more", see: "A container stops or restarts", check: "The exit code, then the last output.", cmd: "docker ps -a; docker logs NAME", s: "d-ps d-logs" },
    { same: "linux#ebs", imp: "more", see: "Bigger EBS volume, same size in Linux", check: "The partition and the file system did not grow yet.", cmd: "lsblk; df -hT", s: "ebs-extend" },
    { at: "load", imp: "less", see: "Slow at the same time every day (T type instance)", check: "CPU credits are used up. This slows only the standard mode.", cmd: "CloudWatch metric CPUCreditBalance", s: "ec2-burst w-unlim" },
    { same: "linux#limits", imp: "less", see: "`Too many open files`", check: "The real limit of that process.", cmd: "cat /proc/PID/limits", s: "v-proclimits m-open" },
    { same: "linux#imds", imp: "less", see: "`401` from `169.254.169.254`", check: "The request has no IMDSv2 token.", cmd: "curl -X PUT http://169.254.169.254/latest/api/token -H \"X-aws-ec2-metadata-token-ttl-seconds: 300\"", s: "ec2-imds" },
    { at: "process", imp: "less", see: "`Exec format error`", check: "The CPU type of the server and of the program.", cmd: "uname -m; file PROGRAM", s: "m-execve w-file" }
  ];

  // The three question patterns, one line each, for the quick review.
  G.patternLines = [
    { t: "It stopped halfway.", d: "What is finished, what is half done, what never started? Make it safe first. Then run it again or go back." },
    { t: "It fails sometimes.", d: "Put good and bad cases side by side: time, load, server, input. Find what is always there in the bad cases." },
    { t: "It works here but fails there.", d: "List what differs: user, folder, version, network, settings. Change one thing at a time." }
  ];

  // ---------------------------------------------------------------- how to answer
  G.method = {
    intro: "Interviewers do not need the perfect command. They want to hear a clear order. Use the same six steps for every troubleshooting question. And remember the job: AWS Support has no access to the customer's server. You ask the customer to run a command and to send you the output. In a shared screen you can look, but not type. [[g-supfaq]]",
    steps: [
      { imp: "more", t: "Ask.", d: "What exactly fails? Since when? For whom? What changed just before?" },
      { imp: "more", t: "Protect.", d: "If users are down, bring the service back first: send traffic to a healthy server, or go back to the last version. Save the logs or take a snapshot (a copy of the disk) before you change anything." },
      { imp: "more", t: "Split the problem in two.", d: "Choose the check that removes half of the possible causes. Example: does `curl http://localhost` work on the server itself? Yes: look at the listen address, then the network. No: look at the app." },
      { imp: "more", t: "Say what each result means.", d: "\"If it is refused, I look at the service. If it times out, I look at the network.\" This sentence shows that you understand, and do not only know commands." },
      { imp: "more", t: "Fix the smallest thing. Then test like the customer.", d: "Change one thing at a time, and repeat exactly what the customer did." },
      { imp: "less", t: "Prevent.", d: "An alarm, a test, a limit, or a note in the runbook (the team's how-to page)." }
    ],
    table: { title: "What candidates report", note: "The base: 16 reports of interviews for AWS support jobs, 2017 to 2026. Most are from junior jobs. Only one is from the area Web and Mobile, and none is from Deployment. So use the numbers for the order of your study, not as a forecast. Reports from similar jobs (Red Hat, GitLab, MongoDB, Google, Meta and others) name processes, memory, a service that is down and a slow server most often.", head: ["Theme", "Reports that name it, of 16", "Practice it here"], rows: [
      ["Boot: the steps, and a server that does not start", "10", "Topic Boot, simulation 5"],
      ["Everyday commands, and what their output means", "8", "The fast round, under Commands by question"],
      ["Memory: virtual memory, swap, the OOM killer", "7", "Topics Memory and The OOM killer"],
      ["SSH that does not answer", "5", "The first cases under Troubleshooting scenarios, topic Four ways into an instance"],
      ["A slow server", "5", "Topic Load average, simulation 2"],
      ["A full disk, or a file that can't be created", "5", "Topic Disk full, simulation 1"],
      ["Processes: states, fork, threads", "4", "Topics Processes, and What happens when you type a command"],
      ["Users and file permissions", "4", "Topic File permissions, simulation 3"],
      ["A new disk, file systems, RAID", "4", "Topic A new disk"],
      ["University theory: scheduling, deadlocks", "4, all for graduates", "Can skip. The study guide has a short part on it: Operating system basics"],
      ["Ports, cron, logs, a service that is down", "2 or 3 each", "The cases under Troubleshooting scenarios"],
      ["Repair tasks on a real server", "2, and 5 of 17 in similar jobs", "All five simulations, with a terminal"],
      ["A small script that reads a log", "1, for an experienced support engineer", "Topics Find the pattern in a big log, and A small shell script"]
    ] },
    phrases: [
      "First I want to know what changed and who is affected.",
      "The cheapest check that splits this problem in two is ...",
      "If that is fine, the next layer is ...",
      "I am not sure yet. To prove it, I would look for ...",
      "I have not done this at work. The closest thing I have done is ... Here is how I would approach it.",
      "Please run this command and send me the output. It only reads, it changes nothing. I expect to see ...",
      "Shall I go deeper into one of these steps?"
    ],
    tip: "Speak for 30 to 90 seconds, then stop and ask if they want more detail. Some interviewers ask many short questions instead: candidates report up to 40 in 45 minutes. Then one or two sentences are enough. Train this with the fast round, under Commands by question. If you do not know something, say so and say how you would find out. An honest \"I have not done this yet\" is better than a story that breaks at the first follow-up question."
  };

  // ---------------------------------------------------------------- commands by question
  G.commands = [
    { q: "Is it running?", rows: [
      { same: "linux#systemd", imp: "more", c: "systemctl status NAME", m: "Running or failed, the exit code, and the last log lines of a service. [[m-systemctl]]" },
      { same: "linux#boot", imp: "more", c: "systemctl --failed", m: "Every service that failed. An empty list is good. [[m-systemctl]]" },
      { at: "process", imp: "more", c: "ps aux", m: "All processes with user, PID (process number), CPU, memory and state. `pgrep -a NAME` finds one by name. [[m-ps x-pgrep]]" },
      { same: "linux#load", imp: "more", c: "top", m: "A live list: load, CPU, memory and the busiest processes. `htop` is easier to read, but Amazon Linux 2023 does not include it by default. [[m-top w-alimage]]" },
      { same: "sup-linux", imp: "more", c: "journalctl -u NAME -n 50", m: "The last 50 log lines of one service. [[m-journalctl]]" },
      { same: "devops#dexit", imp: "more", c: "docker ps -a", m: "All containers, also the stopped ones, with their exit codes. [[d-ps]]" },
      { same: "linux#strace", imp: "less", c: "sudo strace -f -p PID", m: "The requests (system calls) that a running process sends to the kernel. If it hangs, the last line shows what it waits for. It slows the process, so use it only for a short time. [[m-strace]]" }
    ] },
    { q: "Is it listening?", rows: [
      { at: "linux-net", imp: "more", c: "sudo ss -tlnp", m: "Every TCP port that is open for connections, and the program behind it. `127.0.0.1:8080` means local only. `netstat -tlnp` is the older tool for the same job, and Ubuntu 24.04 does not include it by default. [[m-ss m-netstat w-ubman24]]" },
      { same: "linux#ports", imp: "more", c: "curl -v http://localhost:8080/", m: "Does the app answer on the server itself? Yes: check the listen address with `ss`, then the network. No: look at the app. [[m-curl]]" },
      { same: "linux#ports", imp: "less", c: "sudo lsof -i :8080", m: "Which process uses this port. [[m-lsof]]" }
    ] },
    { q: "Is the disk full?", rows: [
      { same: "linux#full", imp: "more", c: "df -h", m: "How full each file system is. `Use%` at 100 means no space. Add `T` to see the type. [[m-df]]" },
      { same: "linux#full", imp: "more", c: "df -i", m: "How many inodes are used. `IUse%` at 100 means that no new file can be made. [[m-df]]" },
      { same: "linux#layout", imp: "more", c: "sudo du -xh -d 1 /var | sort -h", m: "The size of each folder, the biggest last. Go into the biggest one and repeat. [[m-du v-sort]]" },
      { same: "linux#full", imp: "more", c: "sudo lsof +L1", m: "Deleted files that are still open. They keep their space until the program closes them. [[m-lsof m-unlink]]" },
      { at: "disk", imp: "less", c: "sudo find /var -xdev -type f -size +500M", m: "Files larger than 500 MiB on this file system. [[m-find]]" },
      { same: "linux#fstab", imp: "less", c: "lsblk -f", m: "Disks, partitions, file system types, UUIDs, and where they are mounted (connected to a folder). [[m-lsblk]]" },
      { same: "linux#vmstat", imp: "less", c: "iostat -xz 1", m: "Is the disk slow? `r_await` and `w_await` are the average time of one read or write in milliseconds. Skip the first report. [[m-iostat]]" }
    ] },
    { q: "Is memory full? Is the CPU busy?", rows: [
      { same: "linux#memory", imp: "more", c: "free -h", m: "Read `available`, not `free`. [[m-free]]" },
      { same: "linux#vmstat", imp: "more", c: "vmstat 1", m: "`r`: tasks that run or wait for a CPU (compare it with `nproc`). `b`: tasks blocked on the disk. `si` and `so`: memory moved from and to swap (disk used as memory). `st`: steal, the CPU time that the host gave to others. Skip the first line. [[m-vmstat]]" },
      { same: "linux#memory", imp: "more", c: "ps aux --sort=-%mem | head", m: "The processes that use the most memory. `RSS` is the real memory, in KiB. [[m-ps]]" },
      { same: "linux#load", imp: "more", c: "uptime; nproc", m: "The load average, and the number of CPUs to compare it with. [[m-uptime w-nproc]]" },
      { same: "linux#oom", imp: "more", c: "sudo journalctl -k | grep -i \"killed process\"", m: "Did the OOM killer end a process? The line names it. This shows only the time since the last boot. Add `-b -1` for the boot before. [[m-journalctl y-oomkill]]" }
    ] },
    { q: "What changed?", rows: [
      { at: "boot", imp: "more", c: "uptime -s", m: "When the server started. `journalctl --list-boots` lists the earlier starts. On Ubuntu 26.04, the older `last reboot` works only after you install the package wtmpdb. [[m-uptime m-journalctl m-last u-last u-wtmpdb]]" },
      { at: "linux-in", imp: "more", c: "sudo dnf history", m: "Package changes on Amazon Linux, with date and time. On Ubuntu, read `/var/log/dpkg.log`. [[s-dnf u-pkg]]" },
      { at: "linux-logs", imp: "more", c: "journalctl --since \"1 hour ago\" -p err", m: "Messages with the level error or worse, from every service. An error that an app only prints has the level info, so read `journalctl -u NAME` too. [[m-journalctl m-systemdexec]]" },
      { at: "disk", imp: "less", c: "sudo find /etc -type f -mmin -60", m: "Settings files that changed in the last 60 minutes. [[m-find]]" },
      { same: "linux#cron", imp: "less", c: "systemctl list-timers", m: "Scheduled jobs: when each one ran last and runs next. [[m-systemctl]]" },
      { same: "web#trail", imp: "less", c: "CloudTrail event history", m: "Who changed something in the AWS account, for example a security group. [[y-cloudtrail]]" }
    ] },
    { q: "Can it reach X?", rows: [
      { same: "linux#dns", imp: "more", c: "dig NAME", m: "Does the name have an address? `nslookup NAME` gives a shorter answer. [[u-dig2 u-nslookup2]]" },
      { same: "network#nc", imp: "more", c: "nc -zv HOST PORT", m: "Can I open a connection to this port? Succeeded, refused and timed out mean three different things. [[u-nc2]]" },
      { at: "linux-net", imp: "less", c: "timeout 3 bash -c '</dev/tcp/HOST/PORT' && echo open", m: "The same test without `nc`, which Amazon Linux 2023 does not include by default. [[m-bash w-alimage]]" },
      { same: "network#curl", imp: "more", c: "curl -v https://HOST/", m: "Shows every step: the name, the connection, the TLS (encryption) certificate and the answer. [[m-curl]]" },
      { same: "network#ping", imp: "less", c: "ping HOST", m: "Does the host answer at all? No answer proves little, because many firewalls block ping. [[m-ping ec2-connecting]]" },
      { same: "network#trace", imp: "less", c: "sudo traceroute -T -p 443 HOST", m: "The path to the host, step by step. `*` means that this step did not answer. Ubuntu 24.04 does not include it by default. [[m-traceroute w-ubman24]]" },
      { same: "linux#ip", imp: "more", c: "ip addr", m: "The network interfaces and IP addresses of this server. [[m-ipaddress]]" },
      { same: "linux#ip", imp: "less", c: "ip route get 10.0.5.10", m: "Which interface and gateway (next step) the server uses for this address. [[m-iproute]]" }
    ] },
    { q: "Working with files", rows: [
      { same: "linux#logs", imp: "more", c: "tail -F FILE", m: "Follow a log live. It keeps working when the log is rotated (replaced by a new file). [[m-tail]]" },
      { same: "linux#logs", imp: "more", c: "grep -i -n -C 3 \"error\" FILE", m: "Find a word, upper or lower case, with line numbers and 3 lines around it. [[m-grep]]" },
      { same: "linux#perms", imp: "more", c: "chmod 640 FILE", m: "The owner may read and write, the group may read, others nothing. [[m-chmod]]" },
      { at: "process", imp: "more", c: "sudo chown app:app FILE", m: "Set the owner and the group. [[m-chown]]" },
      { at: "disk", imp: "less", c: "find /var/log -name \"*.log\" -mtime +7", m: "Log files last changed at least 8 days ago (`+7` means more than 7 full days). [[m-find]]" },
      { at: "disk", imp: "less", c: "tar -czf backup.tar.gz DIR", m: "Pack a folder into one file. `tar -tzf` lists what is inside, `tar -xzf` unpacks it. [[m-tar]]" },
      { same: "linux#cron", imp: "less", c: "crontab -l", m: "Show your cron jobs. `crontab -e` edits them. Amazon Linux 2023 does not include cron by default. [[m-crontab1 al-crontimers]]" }
    ] },
    { q: "What is slow? The first minute", rows: [
      { same: "linux#load", imp: "more", c: "uptime", m: "The load. Is it going up or down? [[n-60s m-uptime]]" },
      { same: "sup-linux", imp: "more", c: "sudo dmesg -T | tail", m: "The last messages of the kernel: OOM killer, disk errors, dropped connections. [[n-60s m-dmesg]]" },
      { same: "linux#vmstat", imp: "more", c: "vmstat 1 5", m: "`r`: runs or waits for a CPU. More than the number of CPUs means waiting. `b`: waits for the disk. `si` and `so`: memory is short. [[n-60s m-vmstat]]" },
      { same: "linux#vmstat", imp: "more", c: "iostat -xz 1 3", m: "`r_await` and `w_await`: how long a read and a write take, in milliseconds. `aqu-sz`: how many requests wait. [[n-60s m-iostat]]" },
      { same: "sup-linux", imp: "more", c: "free -m", m: "The column `available`: is there memory left? [[n-60s m-free]]" },
      { same: "linux#load", imp: "less", c: "mpstat -P ALL 1 3", m: "Every CPU alone. One busy CPU means one busy thread. [[n-60s n-mpstat]]" },
      { at: "load", imp: "less", c: "pidstat 1 3", m: "Which process uses the CPU, second by second. [[n-60s n-pidstat]]" },
      { at: "load", imp: "less", c: "sar -n DEV 1 3", m: "How much each network interface receives and sends. [[n-60s n-sar]]" },
      { at: "load", imp: "less", c: "sar -n TCP,ETCP 1 3", m: "New connections, and `retrans/s`: packets that had to be sent again. [[n-60s n-sar]]" },
      { same: "linux#load", imp: "more", c: "top", m: "The overview at the end. Now you know what to look for. [[n-60s m-top]]" }
    ] }
  ];

  // ---------------------------------------------------------------- fast round: short questions, and from the task to the command
  G.drill = [
    { title: "How Linux starts and runs", rows: [
      { at: "boot", imp: "more", q: "Say the steps of the boot in order.", m: "Firmware, GRUB (the boot loader), the kernel with its initramfs, then systemd, which starts the services.", s: "m-bootup" },
      { at: "boot", imp: "more", q: "What is systemd?", m: "The first process, with the number 1. It starts the services, watches them, and starts them again if you want that.", s: "m-bootup m-systemdservice" },
      { at: "boot", imp: "less", q: "What is a target? And what was a run level?", m: "A target is a state of the system with all the units that belong to it. Run level is the old name. Run level 3 is now `multi-user.target`, a normal server. 5 is `graphical.target`, for a desktop, but many servers use it without one. 1 is `rescue.target`.", s: "m-systemdspecial n-runlevel" },
      { at: "process", imp: "more", q: "What is the difference between a process and a thread?", m: "A process is a running program with its own memory. Threads are lines of work inside one process, and they share its memory.", s: "n-pthreads" },
      { at: "process", imp: "more", q: "What is a zombie?", m: "A process that has ended, but its parent did not ask for the exit code yet. It uses no CPU and no memory, only a place in the process list.", s: "m-wait" },
      { at: "process", imp: "more", q: "What is the difference between SIGTERM and SIGKILL?", m: "SIGTERM asks the program to end, so it can clean up. SIGKILL ends it at once, and the program can't catch it.", s: "m-signal" },
      { at: "process", imp: "more", q: "What is a system call?", m: "The way in which a program asks the kernel for something, for example to open a file or to send data.", s: "n-syscalls" },
      { at: "process", imp: "more", q: "What is the difference between a zombie and an orphan?", m: "A zombie has ended, and its parent has not read the exit status. An orphan still runs, but its parent has ended, so PID 1 or a subreaper becomes its new parent.", s: "m-wait" },
      { at: "linux-inside", imp: "more", q: "Which signals can't be caught, blocked or ignored?", m: "SIGKILL and SIGSTOP. A blocked signal waits until it is unblocked; an ignored one is thrown away.", s: "m-signal" },
      { at: "linux-short", imp: "less", q: "Show the last five logins.", c: "last -n 5", m: "Reads the history of logins. On Ubuntu 26.04 it comes from the package wtmpdb.", s: "m-last u-wtmpdb" }
    ] },
    { title: "Files, rights and disks", rows: [
      { at: "process", imp: "more", q: "What do the columns of `ls -l` mean?", m: "Type and rights, number of hard links, owner, group, size in bytes, time of the last change, and the name.", s: "f-lsposix" },
      { at: "process", imp: "more", q: "What do the numbers in `chmod 754` mean?", m: "4 is read, 2 is write, 1 is execute, and you add them up. So the owner may do everything (7), the group may read and execute (5), and all others may only read (4).", s: "m-chmod" },
      { at: "process", imp: "more", q: "What does `x` mean on a folder?", m: "You may go into it and reach the files in it. Without it, good rights on the file itself do not help.", s: "m-pathres" },
      { at: "disk", imp: "more", q: "What is an inode?", m: "The record of a file: owner, rights, size, times and where its data is. The name is not in it. The name is in the folder.", s: "m-inode n-symlink" },
      { at: "disk", imp: "more", q: "What is the difference between a hard link and a symbolic link?", m: "A hard link is one more name for the same file, on the same file system. A symbolic link is a small file with a path in it. It breaks when the target is gone.", s: "n-ln n-symlink" },
      { at: "disk", imp: "more", q: "What is in `/etc`, `/var`, `/tmp`, `/proc` and `/boot`?", m: "`/etc`: settings. `/var`: data that grows, such as logs. `/tmp`: temporary files. `/proc`: a view into the kernel and the processes. `/boot`: the kernel and GRUB.", s: "m-hier" },
      { at: "disk", imp: "more", q: "What does it mean to mount a disk?", m: "To connect its file system to a folder. `/etc/fstab` lists what Linux mounts at boot.", s: "m-mount" },
      { at: "process", imp: "less", q: "What does the umask do?", m: "It takes rights away from every new file. With 022, a new file gets 644 and a new folder 755.", s: "m-umask" }
    ] },
    { title: "Memory and CPU", rows: [
      { at: "load", imp: "more", q: "What does the load average tell you?", m: "How many processes use a CPU or wait for one, as an average over 1, 5 and 15 minutes. On Linux, processes that wait for the disk count, too. Compare it with the number of CPUs.", s: "m-procloadavg m-uptime" },
      { at: "load", imp: "more", q: "What is swap?", m: "Space on a disk for memory that does not fit into the RAM. It helps for a short time, but it is much slower.", s: "n-mmconcepts n-ec2swap" },
      { at: "load", imp: "more", q: "Why is `free` memory almost zero on a healthy server?", m: "Linux uses free memory as a cache for files. It gives it back when a program needs it. So look at `available`.", s: "m-free" },
      { at: "load", imp: "more", q: "What does the OOM killer do?", m: "When no memory is left, the kernel ends one process, mostly the one that uses the most, so that the system goes on.", s: "k-oom n-oomscore" },
      { at: "load", imp: "less", q: "Can a program use more memory than the server has?", m: "Yes. Every program sees virtual memory. The kernel gives it real memory only when it is used, and it can move parts to swap. If it really uses more than RAM and swap together, the OOM killer comes.", s: "n-mmconcepts n-overcommit" }
    ] },
    { title: "Network, logs and AWS", rows: [
      { at: "linux-short", imp: "more", q: "What is the difference between refused and timeout?", m: "Refused: the answer is no. Mostly nothing listens on this port. Sometimes a firewall on the server refuses. Timeout: no answer came, often because of a security group, a firewall, a route, or a server that is down.", s: "m-connect kc-sshconn" },
      { at: "aws-core", imp: "more", q: "What does a server need to reach the internet?", m: "An IP address, a default route, and a DNS server for the names. On AWS, in a public subnet: an internet gateway and a public IP address. In a private subnet: a NAT gateway. The security group and the network ACL must allow it, too.", s: "m-iproute m-resolvconf f-igw vpc-nat" },
      { at: "linux-logs", imp: "more", q: "Where do you look for logs?", m: "In the journal with `journalctl`, in the files under `/var/log`, and where the app itself writes.", s: "m-journalctl al-fsvar" },
      { at: "linux-logs", imp: "less", q: "The kernel crashed. Where is the memory dump?", m: "Often in `/var/crash`, but only if kdump was set up before. Since 24.10, the Ubuntu installer turns it on by itself on machines with at least 4 CPU threads and 6 GB of memory. A cloud image is not set up by the installer, so check that the package kdump-tools is there. Without kdump there is no dump. Then the system log of EC2 is the best trace.", s: "f-ubkdump n-ec2diag" },
      { at: "boot", imp: "more", q: "What do the EC2 status checks test?", m: "System check: the host of AWS, its power and its network. Instance check: does your operating system answer on the network? Attached EBS check: can the server reach its EBS volumes, and read and write? (Its metric exists only on Nitro instances.) Two more are not on every instance: opt-in application checks over HTTP or HTTPS, and performance checks on some GPU types.", s: "ec2-status" },
      { at: "boot", imp: "more", q: "What is the difference between a reboot and a stop and start?", m: "A reboot keeps the host, the addresses and the instance store. A stop and start usually moves the instance to another host. The public IP changes, unless it is an Elastic IP, and the data on the instance store is lost.", s: "ec2-lifecycle ec2-reboot" },
      { at: "boot", imp: "more", q: "What is user data?", m: "A script that runs at the first start of the instance, by cloud-init. Its output is in `/var/log/cloud-init-output.log`.", s: "ec2-userdata" },
      { at: "docker", imp: "more", q: "What is the difference between a container and a virtual machine?", m: "A virtual machine has its own kernel. A container is a normal process on the kernel of the host. Namespaces hide the rest from it, and cgroups limit it.", s: "d-overview m-namespaces m-cgroups" }
    ] },
    { title: "Files and folders", rows: [
      { at: "disk", imp: "more", q: "Find all files bigger than 500 MB on the root disk.", c: "sudo find / -xdev -type f -size +500M", m: "`-xdev` stays on this file system.", s: "m-find" },
      { at: "disk", imp: "more", q: "Delete the logs in `/var/log/app` that are older than 30 days.", c: ["sudo find /var/log/app -type f -name \"*.log*\" -mtime +30", "sudo find /var/log/app -type f -name \"*.log*\" -mtime +30 -delete"], m: "First only list them. The second `*` also finds `app.log.1` and `app.log.2.gz`. `-delete` must stand at the end. At the beginning, it deletes everything in the folder.", s: "m-find" },
      { at: "disk", imp: "more", q: "Find a file when you know only a part of its name.", c: "sudo find / -xdev -iname \"*nginx*\"", m: "`-iname` does not care about upper and lower case.", s: "m-find" },
      { at: "scripts", imp: "more", q: "Which files under `/etc` contain a certain word?", c: "sudo grep -rl \"old-db.example.com\" /etc", m: "`-r` goes into the folders, `-l` shows only the file names.", s: "m-grep" },
      { at: "disk", imp: "more", q: "Which files under `/etc` were changed in the last hour?", c: "sudo find /etc -type f -mmin -60", s: "m-find" },
      { at: "disk", imp: "less", q: "Delete a folder with everything in it.", c: "rm -r FOLDER", m: "There is no way back. Run `pwd` and `ls FOLDER` first.", s: "n-rm1" },
      { at: "disk", imp: "less", q: "Copy a folder to another server.", c: "rsync -av FOLDER/ USER@HOST:/srv/FOLDER/", m: "`-a` keeps rights and times. It copies only what is new or different.", s: "x-rsync" },
      { at: "disk", imp: "less", q: "Make a symbolic link `current` that points to `v2`.", c: "ln -s v2 current", m: "First the target, then the new name. If `current` exists already, use `ln -sfn v2 current`.", s: "n-ln" },
      { at: "disk", imp: "less", q: "Pack a folder into one file, and unpack it again.", c: ["tar -czf backup.tar.gz FOLDER", "tar -xzf backup.tar.gz"], m: "`c` create, `x` extract, `z` gzip, `f` file.", s: "m-tar" },
      { at: "scripts", imp: "less", q: "What is different between two versions of a settings file?", c: "diff -u old.conf new.conf", s: "t-diff" }
    ] },
    { title: "Text and logs", rows: [
      { at: "linux-logs", imp: "more", q: "Show the last 100 lines of a log, and then every new line.", c: "tail -n 100 -F app.log", s: "m-tail" },
      { at: "scripts", imp: "more", q: "How many lines contain ERROR?", c: "grep -c ERROR app.log", s: "m-grep" },
      { at: "scripts", imp: "more", q: "Show each ERROR with 3 lines before and after.", c: "grep -C 3 ERROR app.log", s: "m-grep" },
      { at: "scripts", imp: "more", q: "Which 10 addresses sent the most requests to the web server?", c: "awk '{print $1}' access.log | sort | uniq -c | sort -rn | head", s: "n-gawk n-uniq" },
      { at: "scripts", imp: "more", q: "Show the log of one service between 2:55 and 3:10 today.", c: "journalctl -u NAME --since \"02:55\" --until \"03:10\"", s: "m-journalctl" },
      { at: "boot", imp: "more", q: "Show the errors from before the last reboot.", c: "journalctl -b -1 -p err", s: "m-journalctl" },
      { at: "linux-logs", imp: "more", q: "Show the messages of the kernel.", c: "sudo journalctl -k", m: "Or `sudo dmesg -T`.", s: "m-journalctl m-dmesg" },
      { at: "scripts", imp: "less", q: "Search in an old log that is compressed.", c: "zgrep ERROR app.log.2.gz", s: "n-zgrep" },
      { at: "scripts", imp: "less", q: "Replace a word in a file, and keep a copy of the old file.", c: "sed -i.bak 's/\\bold\\b/new/g' app.conf", m: "The old file is then `app.conf.bak`. Run it only once, because a second run overwrites this copy. `\\b` is the edge of a word: without it, `gold` becomes `gnew`.", s: "n-sed" },
      { at: "scripts", imp: "less", q: "Show only the lines 100 to 120 of a file.", c: "sed -n '100,120p' FILE", s: "n-sed" }
    ] },
    { title: "Processes and services", rows: [
      { at: "load", imp: "more", q: "Which processes use the most memory?", c: "ps aux --sort=-%mem | head", s: "m-ps" },
      { at: "process", imp: "more", q: "Find the process number of nginx.", c: "pgrep -a nginx", s: "x-pgrep" },
      { at: "process", imp: "more", q: "End a process politely. And if it does not react?", c: ["kill PID", "kill -9 PID"], m: "The first one sends SIGTERM, so the program can clean up. SIGKILL is the last step.", s: "m-signal" },
      { at: "boot", imp: "more", q: "Does a service run, and does it start at boot?", c: ["systemctl status NAME", "systemctl is-enabled NAME"], s: "m-systemctl" },
      { at: "boot", imp: "more", q: "Start a service now, and also at every boot.", c: "sudo systemctl enable --now NAME", s: "m-systemctl" },
      { at: "boot", imp: "more", q: "Which services have failed?", c: "systemctl --failed", s: "m-systemctl" },
      { at: "linux-logs", imp: "less", q: "Run a script every day at 2:30.", c: ["crontab -e", "30 2 * * * /opt/backup.sh"], m: "Minute, hour, day of the month, month, day of the week. On Amazon Linux 2023, first `sudo dnf install cronie` and `sudo systemctl enable --now crond`.", s: "m-crontab5 al-crontimers" },
      { at: "linux-logs", imp: "less", q: "Which jobs start by a timer of systemd?", c: "systemctl list-timers", s: "m-systemctl" }
    ] },
    { title: "Disk and memory", rows: [
      { at: "disk", imp: "more", q: "How full are the file systems? And how many inodes are left?", c: ["df -h", "df -i"], s: "m-df" },
      { at: "disk", imp: "more", q: "Which folder under `/var` is the biggest?", c: "sudo du -xh -d 1 /var | sort -h", s: "m-du" },
      { at: "disk", imp: "more", q: "Which deleted files still use space?", c: "sudo lsof +L1", s: "m-lsof" },
      { at: "disk", imp: "more", q: "Which disks are there, and where are they mounted?", c: "lsblk -f", s: "m-lsblk" },
      { at: "load", imp: "more", q: "How much memory is left?", c: "free -h", m: "Look at the column `available`.", s: "m-free" },
      { at: "disk", imp: "less", q: "You made the root volume bigger. Now grow the partition and the file system.", c: ["sudo growpart /dev/nvme0n1 1", "sudo xfs_growfs -d /", "sudo resize2fs /dev/nvme0n1p1"], m: "Line 2 is for XFS (Amazon Linux), line 3 for ext4 (Ubuntu).", s: "ebs-extend" }
    ] },
    { title: "Network", rows: [
      { at: "linux-net", imp: "more", q: "Which program listens on port 8080?", c: "sudo ss -tlnp | grep :8080", s: "m-ss" },
      { at: "linux-net", imp: "more", q: "Can this server reach port 5432 of another server?", c: "nc -zv HOST 5432", m: "On Amazon Linux, first `sudo dnf install nmap-ncat`.", s: "u-nc2" },
      { at: "linux-net", imp: "more", q: "Which address does a name have? And which one do the programs here see?", c: ["dig +short NAME", "getent ahosts NAME"], m: "The second one asks like most programs do. It also looks into `/etc/hosts`.", s: "u-dig2 x-getent" },
      { at: "linux-net", imp: "more", q: "Show the addresses and the routes of this server.", c: ["ip addr", "ip route"], s: "m-ipaddress m-iproute" },
      { at: "linux-net", imp: "more", q: "Which status code does a page send?", c: "curl -sS -o /dev/null -w '%{http_code}\\n' https://HOST/", m: "It shows only the code. `000` means that no answer came.", s: "m-curl" },
      { at: "net-tools", imp: "less", q: "Where on the way to port 443 does it stop?", c: "sudo traceroute -T -p 443 HOST", m: "On Ubuntu, first `sudo apt install traceroute`.", s: "m-traceroute" },
      { at: "linux-net", imp: "less", q: "Watch the packets on port 443.", c: "sudo tcpdump -nn -i any port 443", s: "n-tcpdump" }
    ] },
    { title: "Users, rights and system", rows: [
      { at: "process", imp: "more", q: "Which user am I, and in which groups?", c: "id", s: "m-id" },
      { at: "process", imp: "more", q: "Make a script executable.", c: "chmod +x script.sh", s: "m-chmod" },
      { at: "process", imp: "more", q: "Give a folder and everything in it to the user `app`.", c: "sudo chown -R app:app /srv/app", s: "m-chown" },
      { at: "process", imp: "more", q: "May the user `app` read this file? Test it.", c: "sudo -u app head -n 1 FILE", s: "s-sudo" },
      { at: "linux-in", imp: "more", q: "Which Linux is this, and which kernel?", c: ["cat /etc/os-release", "uname -r"], s: "n-osrelease m-uname" },
      { at: "process", imp: "less", q: "Add the user `anna` to the group `docker`.", c: "sudo usermod -aG docker anna", m: "Never forget `-a`: without it, the user leaves all other groups. It counts from the next login. Careful: this group is as strong as root.", s: "x-usermod d-postinstall" },
      { at: "process", imp: "less", q: "Who is logged in now?", c: "w", s: "n-w" },
      { at: "linux-in", imp: "less", q: "Which package does a file belong to?", c: ["rpm -qf /usr/sbin/nginx", "dpkg -S /usr/sbin/nginx"], m: "Line 1 on Amazon Linux, line 2 on Ubuntu.", s: "m-rpm u-dpkg" },
      { at: "linux-in", imp: "less", q: "What was installed or updated lately?", c: ["sudo dnf history", "less /var/log/apt/history.log"], m: "Line 1 on Amazon Linux, line 2 on Ubuntu.", s: "s-dnf t-apt" }
    ] }
  ];
})();
