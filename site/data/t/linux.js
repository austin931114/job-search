// Term cards, primary topic Linux. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "ssh",
    "term": "SSH",
    "full": "Secure Shell",
    "topic": "linux",
    "match": [
      "SSH",
      "sshd"
    ],
    "short": "The encrypted way to log in to a remote Linux shell: the `ssh` client talks to the `sshd` server on TCP port 22.",
    "more": "The client checks the server's host key, then logs in, usually with a key pair. The user name depends on the image: `ec2-user` on Amazon Linux, `ubuntu` on Ubuntu, `admin` on Debian. OpenSSH 10.0 (April 2025) dropped DSA keys. A post-quantum key exchange, one meant to resist future quantum computers, has been the default since 9.0 (April 2022). Since 10.1 (October 2025) the client warns when the server cannot do it; the fix is a newer OpenSSH on the server. Ubuntu 26.04 has OpenSSH 10.2.",
    "ex": "`ssh -v -i mykey.pem ec2-user@203.0.113.10` prints each step; where the output stops shows whether the network, the host key or the login failed.",
    "vs": "Session Manager, part of AWS Systems Manager, opens a shell with no inbound port and no SSH key.",
    "test": "`Connection timed out`: network path (security group, network ACL, route, public IP). `Connection refused`: `sshd` down or on another port. `Permission denied (publickey)`: user name, key or permissions. Host key warning: the server changed.",
    "see": [
      "connection-timed-out",
      "connection-refused",
      "ssh-permission-denied",
      "host-key"
    ],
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
    "from": [
      "aws-support-prep:ssh"
    ]
  },
  {
    "id": "ssh-key",
    "term": "SSH key pair",
    "topic": "linux",
    "local": true,
    "match": [
      "private key",
      "key pair"
    ],
    "short": "Two matching keys that replace a password: the public key sits on the server in `authorized_keys`, and the private key stays with you.",
    "more": "At first boot, EC2 places the public key of the launch key pair in `~/.ssh/authorized_keys` of the default user. AWS keeps no copy of the private key, so a lost `.pem` file cannot be downloaded again.",
    "ex": "Lost `.pem` file: connect another way, such as Session Manager, or attach the root volume to a rescue instance and add a new public key to `authorized_keys`.",
    "test": "Key trouble shows only at login, as `Permission denied (publickey)`; it never stops an instance from booting. `ssh` also refuses a private key file that others can read: `chmod 400 mykey.pem`.",
    "see": [
      "authorized-keys",
      "ssh-permission-denied",
      "unprotected-private-key",
      "rescue-instance"
    ],
    "topics": [
      "linux",
      "networking",
      "aws-core",
      "deployops",
      "deploytrouble",
      "itsupport"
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
      "aws-support-prep:ssh-key"
    ]
  },
  {
    "id": "process",
    "term": "Process",
    "topic": "linux",
    "match": [
      "running process",
      "hung process",
      "process name"
    ],
    "short": "A running program, with its own memory, open files and process ID (PID). The kernel shares the CPUs among all processes.",
    "more": "Each process runs as a user and has a state: running (R), sleeping (S), uninterruptible wait on disk or network storage (D), or zombie (Z): finished, waiting for its parent to collect it.",
    "ex": "`ps aux` lists every process with its CPU and memory use. One stuck in state D for minutes is waiting on slow storage.",
    "vs": "A program is the file on disk; a process is one running copy of it.",
    "test": "Hung process: find its PID with `ps`, then see what it waits on with `strace -p PID`. One that survives `kill -9` is in state D or is a zombie.",
    "see": [
      "pid",
      "ps",
      "strace",
      "signal"
    ],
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
    "from": [
      "aws-support-prep:process"
    ]
  },
  {
    "id": "pid",
    "term": "PID",
    "full": "Process ID",
    "topic": "linux",
    "match": [
      "PID",
      "process ID"
    ],
    "short": "The number the kernel gives each running process. Commands such as `kill`, `strace -p` and `top -p` take it to pick a process.",
    "more": "PID 1 is the first process the kernel starts, usually systemd, and every other process descends from it. In a shell, `$$` holds the shell's own PID.",
    "ex": "`ss -tlnp` shows `pid=812` next to port 80. `ps -p 812 -o user,etime,cmd` then shows who runs it, for how long, and the full command line.",
    "test": "Find the PID before you act: `pgrep name`, `systemctl status name`, or `ss -tlnp` for a port. A PID changes on every restart, so never reuse an old one from notes or logs.",
    "see": [
      "process",
      "ps",
      "systemd",
      "special-parameters"
    ],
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
    "from": [
      "aws-support-prep:pid"
    ]
  },
  {
    "id": "signal",
    "term": "Signal",
    "full": "SIGTERM, SIGKILL and other process signals",
    "topic": "linux",
    "local": true,
    "match": [
      "signal"
    ],
    "short": "A short notice the kernel delivers to a process, such as a request to stop. Each has a name and a number, for example SIGTERM (15).",
    "more": "A process can catch most signals and run its own handler; SIGKILL cannot be caught. When a signal ends a process, the shell reports 128 plus the signal number.",
    "ex": "`kill 812` sends SIGTERM. `systemctl stop nginx` does the same, then sends SIGKILL if nginx is still running after a timeout.",
    "vs": "The `kill` command sends any signal, not only kill: plain `kill PID` sends SIGTERM, and `kill -9 PID` sends SIGKILL.",
    "test": "Two matter day to day: SIGTERM (15) asks a process to stop and SIGKILL (9) forces it. Exit code 143 means SIGTERM ended the process; 137 means SIGKILL, often from the OOM killer.",
    "see": [
      "sigterm",
      "sigkill",
      "process",
      "exit-status"
    ],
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
    "from": [
      "aws-support-prep:signal"
    ]
  },
  {
    "id": "systemd",
    "term": "systemd",
    "full": "Linux init and service manager",
    "topic": "linux",
    "match": [
      "systemd",
      "system manager"
    ],
    "short": "The init process on most current Linux systems: the first program the kernel starts (PID 1). It starts services in order, restarts them, and collects their logs.",
    "more": "Each service is a unit file, such as `nginx.service`: what to run, as which user, after what, and whether to restart it. `systemctl` controls units; `journalctl` reads their logs.",
    "ex": "`systemctl status nginx` shows `Active: failed (Result: exit-code)`, the main PID and the last log lines. `journalctl -u nginx -n 50` shows more.",
    "vs": "Init is the role, process 1; systemd is the program that fills it on most distributions.",
    "test": "When a service fails, read before you change anything: `systemctl status name`, then `journalctl -u name`. If boot stops in emergency mode, a unit failed early, often a mount from `/etc/fstab`.",
    "see": [
      "systemctl",
      "journalctl",
      "pid",
      "fstab"
    ],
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
    "from": [
      "aws-support-prep:systemd"
    ]
  },
  {
    "id": "journalctl",
    "term": "journalctl",
    "full": "systemd journal reader",
    "topic": "linux",
    "match": [
      "journalctl"
    ],
    "short": "The command that reads the systemd journal, the log store for services, the kernel and boot.",
    "more": "It answers: what did this service print before it failed? The journal keeps structured logs from every unit, so one command can filter by service (`-u name`), by boot (`-b`) or to kernel messages (`-k`), instead of searching many files.",
    "ex": "`journalctl -u nginx -n 50` ends with `bind() to 0.0.0.0:80 failed (98: Address already in use)`. Another process holds port 80, and `ss -tlnp` names it.",
    "vs": "`dmesg` shows only kernel messages; `journalctl -k` shows the same, next to the service logs.",
    "test": "Service failed: `systemctl status name` for the state and last lines, `journalctl -u name` for the full story. Process killed with nothing in its own log: `journalctl -k` or `dmesg`.",
    "see": [
      "systemd",
      "systemctl",
      "dmesg"
    ],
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
    "from": [
      "aws-support-prep:journalctl"
    ]
  },
  {
    "id": "cron",
    "term": "cron",
    "full": "Linux job scheduler",
    "topic": "linux",
    "match": [
      "cron",
      "crontab"
    ],
    "short": "The service that runs commands on a schedule, one job per line in each user's crontab.",
    "more": "Jobs start with `/bin/sh` and only a few variables, not your login profile, so their `PATH` is short. Output that a job does not redirect is mailed to the crontab owner.",
    "ex": "`0 3 * * * /opt/backup.sh >> /var/log/backup.log 2>&1` runs a backup daily at 03:00 instance time, UTC by default on EC2, and keeps both output and errors in the log.",
    "test": "Works by hand, fails from cron: cron runs with a minimal environment and `PATH`, so use full paths and log output (`>> /var/log/job.log 2>&1`). Runs at the wrong hour: EC2 instances use UTC by default.",
    "see": [
      "path-variable",
      "redirection",
      "systemd",
      "journalctl"
    ],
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
    "from": [
      "aws-support-prep:cron"
    ]
  },
  {
    "id": "path-variable",
    "term": "PATH",
    "full": "Shell command search path",
    "topic": "linux",
    "match": [
      "PATH"
    ],
    "short": "The environment variable that lists the directories the shell searches, in order, for a command typed without a full path. `echo $PATH` shows it.",
    "more": "Cron jobs and systemd services start with their own, usually shorter PATH, without the additions your login shell makes.",
    "ex": "A backup script that calls `aws` works by hand but fails from cron with a command not found error: cron's PATH lacks `/usr/local/bin`. Calling `/usr/local/bin/aws` fixes it.",
    "test": "Works in your shell, fails from cron or a service: a different PATH or working directory. Use full paths for commands and files, or set PATH at the top of the crontab.",
    "see": [
      "cron",
      "systemd"
    ],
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
    "from": [
      "aws-support-prep:path-variable"
    ]
  },
  {
    "id": "file-permissions",
    "term": "File permissions",
    "topic": "linux",
    "local": true,
    "match": [
      "permission",
      "file permission"
    ],
    "short": "The read, write and execute rights on a file or directory, set separately for its owner, its group and everyone else.",
    "more": "`ls -l` shows them as `-rw-r-----`: owner read and write, group read, others nothing. On a directory, execute lets you enter it and write lets you create or delete files.",
    "ex": "`ls -ld ~/.ssh` shows `drwxrwxr-x`. The group can write there, so `sshd` ignores the user's keys; `chmod 700 ~/.ssh` fixes the login.",
    "vs": "IAM permissions control AWS API actions; file permissions control what a Linux user can do inside the instance. Fixing one never fixes the other.",
    "test": "`Permission denied` on a file: check owner and mode with `ls -l`, and execute on every parent directory. For SSH, too open matters too: `sshd` won't use `authorized_keys` if other users can write to it, to `~/.ssh` or to the home folder. The recommended values are `~/.ssh` 700 and `authorized_keys` 600.",
    "see": [
      "chmod",
      "authorized-keys",
      "ssh-permission-denied"
    ],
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
    "from": [
      "aws-support-prep:file-permissions"
    ]
  },
  {
    "id": "chmod",
    "term": "chmod",
    "full": "Change mode, Linux command",
    "topic": "linux",
    "match": [
      "chmod"
    ],
    "short": "The command that changes a file's permissions: who may read, write or execute it.",
    "more": "Each digit adds read 4, write 2 and execute 1, for owner, group and others in that order, so `400` means read for the owner only. `chmod u+x script.sh` changes one right instead.",
    "ex": "`chmod 400 mykey.pem` makes a private key readable only by you, which `ssh` requires. On the server, the usual settings are `chmod 700 ~/.ssh` and `chmod 600 ~/.ssh/authorized_keys`.",
    "vs": "`chown` changes who owns the file; `chmod` changes what the owner, group and others may do with it.",
    "test": "For SSH, too open is wrong: the `ssh` client ignores a private key that others can access (use `400` or `600`), and `sshd` won't use `authorized_keys` if other users can write to it, to `~/.ssh` or to the home folder. The recommended values are `~/.ssh` 700 and `authorized_keys` 600. `chmod 777` is never the fix for a permission error: find who needs which right.",
    "see": [
      "file-permissions",
      "authorized-keys",
      "unprotected-private-key"
    ],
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
    "from": [
      "aws-support-prep:chmod"
    ]
  },
  {
    "id": "inode",
    "term": "Inode",
    "full": "Index node",
    "topic": "linux",
    "match": [
      "inode"
    ],
    "short": "The record a Linux file system keeps for each file: owner, permissions, size and where the data sits. The file name lives in the directory, not here.",
    "more": "Every file uses one inode. ext4 fixes the inode count when the file system is created, so millions of tiny files can use them all while space remains. XFS adds inodes as needed.",
    "ex": "Writes fail with `No space left on device`, but `df -h` shows 40% used. `df -i` shows `IUse%` at 100%: a cache directory holds millions of small files.",
    "test": "`No space left on device` while `df -h` shows free space: run `df -i`. `df -h` counts space, `df -i` counts inodes. At 100%, find the directory with the most files and clean it up.",
    "see": [
      "df",
      "no-space-left",
      "file-system"
    ],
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
    "from": [
      "aws-support-prep:inode"
    ]
  },
  {
    "id": "swap",
    "term": "Swap",
    "full": "Swap space",
    "topic": "linux",
    "local": true,
    "match": [
      "swap",
      "swapping"
    ],
    "short": "Disk space the kernel uses as overflow memory: when RAM is short, it moves memory pages that have not been used recently out to disk.",
    "more": "Swap lets a system survive a memory spike, but disk is far slower than RAM, so constant swapping makes everything crawl.",
    "ex": "`free -m` shows swap nearly full, and `vmstat 1` shows nonzero `si` and `so` every second: pages move in and out all the time. Add memory or cut the workload.",
    "vs": "The page cache is RAM lent to file data and given back on demand, so a big cache is no shortage. Steady swap traffic is.",
    "test": "Slow server, swap almost full, nonzero `si`/`so`: memory shortage, not a disk fault. When RAM and swap are both exhausted, the OOM killer ends a process.",
    "see": [
      "free",
      "vmstat",
      "oom-killer"
    ],
    "topics": [
      "linux",
      "osbasics",
      "databases",
      "itsupport"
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
      "aws-support-prep:swap"
    ]
  },
  {
    "id": "oom-killer",
    "term": "OOM killer",
    "full": "Out-of-memory killer",
    "topic": "linux",
    "match": [
      "OOM killer",
      "out-of-memory killer",
      "Out of memory: Killed process"
    ],
    "short": "The Linux kernel's last resort when memory and swap run out: it picks a process and kills it with SIGKILL.",
    "more": "It usually picks the biggest memory user, often a database or a Java application. The victim logs nothing; only the kernel log records it.",
    "ex": "A service restarted at 03:12 and its own log just stops. `dmesg -T` shows `Out of memory: Killed process 2314 (java)` at that minute.",
    "vs": "A Java `OutOfMemoryError` is the JVM's own heap running out, and the program reports it. The OOM killer is the kernel ending a process silently.",
    "test": "Process vanished with no error in its own log: search `dmesg` or `journalctl -k` for `Killed process`. Exit status 137 (128 + 9) also points to SIGKILL. Fix: use less memory, add RAM, or set limits.",
    "see": [
      "dmesg",
      "swap",
      "sigkill",
      "java-heap-oom"
    ],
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
    "from": [
      "aws-support-prep:oom-killer"
    ]
  },
  {
    "id": "load-average",
    "term": "Load average",
    "topic": "linux",
    "match": [
      "load average",
      "run queue"
    ],
    "short": "Three numbers from `uptime` and `top`: the average count of tasks running or waiting to run over the last 1, 5 and 15 minutes.",
    "more": "Compare it with the CPU count (`nproc`). Linux also counts tasks waiting on disk (state D), so slow storage can push load high while the CPUs sit idle.",
    "ex": "`load average: 8.00, 7.50, 7.90` on 4 CPUs: twice as many tasks as CPUs, for at least 15 minutes.",
    "vs": "CPU utilization is a percentage of busy time; load average is a count of tasks, so judge it against the CPU count.",
    "test": "Load above the CPU count: work is waiting. High load with idle CPUs: I/O wait, so check `wa` in `top`, then `iostat -x 1`. 1-minute value above the 15-minute value: load is rising.",
    "see": [
      "top",
      "uptime",
      "iowait",
      "iostat"
    ],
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
    "from": [
      "aws-support-prep:load-average"
    ]
  },
  {
    "id": "kernel",
    "term": "Kernel",
    "full": "Core of the operating system",
    "topic": "linux",
    "match": [
      "kernel"
    ],
    "short": "The core of the operating system: it runs processes, manages memory, drives disks and network cards, and enforces permissions. Programs ask it for things through system calls.",
    "more": "GRUB loads the kernel at boot, together with an initramfs that holds the drivers needed to reach the root disk. `uname -r` shows the running version. Kernel messages go to `dmesg` and `journalctl -k`.",
    "ex": "After a kernel update, an instance fails its instance status check, and the system log shows `Kernel panic - not syncing: VFS: Unable to mount root fs`.",
    "test": "A kernel panic in the system log is a guest operating system problem the customer fixes (boot the previous kernel, rebuild the initramfs, repair from a rescue instance), not an AWS hardware fault, so a stop and start alone rarely fixes it.",
    "see": [
      "kernel-panic",
      "initramfs",
      "instance-status-check",
      "ec2-system-log"
    ],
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
    "from": [
      "aws-support-prep:kernel"
    ]
  },
  {
    "id": "kernel-panic",
    "term": "Kernel panic",
    "full": "Fatal kernel error that stops the system",
    "topic": "linux",
    "match": [
      "kernel panic"
    ],
    "short": "A fatal error the Linux kernel cannot recover from: it prints a message and halts the whole system.",
    "more": "The text after `Kernel panic - not syncing:` names the cause. `VFS: Unable to mount root fs` means the root file system could not be found or mounted.",
    "ex": "Moved to a Nitro-based instance type, an instance panics at boot: its initramfs lacks the NVMe driver, so the kernel cannot see the root volume.",
    "vs": "An OOM kill or a failed service leaves the kernel running; a panic stops everything, and the instance fails its instance status check.",
    "test": "Read the panic line in the system log. After a kernel update, boot the previous kernel through the EC2 serial console, or rebuild the initramfs on a rescue instance.",
    "see": [
      "kernel",
      "initramfs",
      "ec2-system-log",
      "ec2-serial-console"
    ],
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
    "from": [
      "aws-support-prep:kernel-panic"
    ]
  },
  {
    "id": "stdout-stderr",
    "local": true,
    "term": "Standard output and standard error",
    "full": "stdout and stderr",
    "topic": "linux",
    "match": [
      "standard output",
      "standard error",
      "stdout",
      "stderr"
    ],
    "short": "The two output streams every process gets: standard output (file descriptor 1) for normal results and standard error (file descriptor 2) for errors and diagnostics.",
    "more": "Both print to the terminal by default, so they look like one stream. Redirect them separately: `> out.log` takes only stdout, `2> err.log` only stderr. Standard input (descriptor 0) is the third stream.",
    "ex": "`./job.sh > job.log` leaves `job.log` without the error messages, which still print on screen: the script writes them to stderr. Add `2>&1` after the file name to capture both.",
    "test": "A log file that is missing the errors usually means only stdout was redirected. When a failed job saves its streams as separate `stdout` and `stderr` files, read `stderr` first.",
    "see": [
      "redirection",
      "file-descriptor",
      "exit-status"
    ],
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
    "from": [
      "aws-support-prep:stdout-stderr"
    ]
  },
  {
    "id": "exit-status",
    "term": "Exit status",
    "full": "Exit code, read with $?",
    "topic": "linux",
    "match": [
      "exit status",
      "exit code",
      "$?",
      "exit codes"
    ],
    "short": "The number a command returns when it ends: 0 means success, anything from 1 to 255 means failure. The shell keeps the last one in `$?`.",
    "more": "Scripts branch on it: `if command; then` runs the block only on 0, and `set -e` stops at the first failure. A value above 128 usually means that a signal ended the process: 128 plus the signal number. But `ssh` returns 255 for its own errors.",
    "ex": "`grep -q ERROR app.log; echo $?` prints 0 if a line matched and 1 if none did.",
    "vs": "A command can print errors and still exit 0, or print nothing and exit 1. Test the status, not the text.",
    "test": "0 = success, anything else = failure. 137 = killed by SIGKILL (128 + 9): think OOM killer. 143 = SIGTERM (128 + 15): a normal stop request.",
    "see": [
      "signal",
      "oom-killer",
      "special-parameters",
      "stdout-stderr",
      "bom",
      "transaction",
      "explain"
    ],
    "topics": [
      "linux",
      "sql"
    ],
    "roles": [
      "support",
      "solutions",
      "devops"
    ],
    "imp": {
      "support": "more",
      "solutions": "less",
      "devops": "more"
    },
    "from": [
      "aws-support-prep:exit-status",
      "solutions-prep:exit-status"
    ],
    "also": [
      {
        "from": "solutions-prep:exit-status",
        "term": "Exit status",
        "short": "The number a command returns when it ends, where 0 means success to the shell.",
        "more": "grep returns 0 when it selects a line, 1 when it selects none, and 2 on an error. A pipeline returns the status of its last command unless `pipefail` is set, which makes it return the status of the last command that failed. `jq -e` returns 1 when the last output is `false` or `null`.",
        "ex": "`grep -q FATAL app.log; echo $?` prints 1 when the log has no FATAL line.",
        "vs": "Output text is what a command prints. The exit status is a separate number in `$?`.",
        "test": "In a script, treat grep's 1 as a normal no-match result and only 2 as a failure."
      }
    ]
  },
  {
    "id": "file-system",
    "term": "File system",
    "topic": "linux",
    "match": [
      "file system",
      "root file system"
    ],
    "short": "The structure that organizes storage into files and directories and records where each file's data lives. Common Linux ones are ext4 and XFS.",
    "more": "A disk or EBS volume holds partitions; each holds one file system, mounted at a directory such as `/data`. The root file system, mounted at `/`, holds the operating system.",
    "ex": "`df -hT` lists each mounted file system with its type and use, for example XFS on `/dev/nvme1n1` mounted at `/data`, 98% used.",
    "vs": "A volume is the raw disk; the file system is the structure on it. Growing an EBS volume does not grow its file system.",
    "test": "Volume grown but `df -h` shows the old size: extend the partition (`growpart`), then the file system (`xfs_growfs` or `resize2fs`). Read-only after errors: check `dmesg` and repair it unmounted.",
    "see": [
      "mount",
      "fstab",
      "df",
      "ebs"
    ],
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
    "from": [
      "aws-support-prep:file-system"
    ]
  },
  {
    "id": "bios-uefi",
    "term": "BIOS or UEFI",
    "full": "Basic Input/Output System; Unified Extensible Firmware Interface",
    "topic": "linux",
    "match": [
      "BIOS",
      "UEFI",
      "firmware"
    ],
    "short": "The firmware that runs first when a machine powers on: it checks the hardware, finds a boot disk and starts the bootloader. UEFI is the modern replacement for BIOS.",
    "more": "Legacy BIOS runs boot code from the first sector of the disk. UEFI loads a bootloader file from a small EFI system partition and can enforce Secure Boot.",
    "ex": "An EC2 AMI has a boot mode parameter: `legacy-bios`, `uefi` or `uefi-preferred`. Graviton instances boot with UEFI; many Intel and AMD instance types default to legacy BIOS.",
    "test": "On EC2 you rarely debug firmware: if the system log shows GRUB or kernel messages, firmware already did its job. Boot mode matters when you build or import an image: it must match what the operating system supports.",
    "see": [
      "grub",
      "kernel",
      "ec2-system-log"
    ],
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
    "from": [
      "aws-support-prep:bios-uefi"
    ]
  },
  {
    "id": "grub",
    "term": "GRUB",
    "full": "GRand Unified Bootloader",
    "topic": "linux",
    "match": [
      "GRUB",
      "bootloader"
    ],
    "short": "The bootloader on most Linux systems: the small program that firmware starts, which loads the chosen kernel and initramfs into memory and hands over control.",
    "more": "Its menu lists the installed kernels, so you can boot an older one; on EC2 you reach it through the EC2 serial console.",
    "ex": "A kernel update leaves an instance unbootable. From the GRUB menu in the serial console, start the previous kernel, then fix or remove the bad one.",
    "vs": "GRUB only loads the kernel. If kernel messages appear before boot stops, GRUB worked.",
    "test": "Find the step where boot stopped. A `grub rescue>` prompt or no kernel messages: bootloader. Kernel panic or root not found: kernel or initramfs. Stuck at mounts or in emergency mode: `/etc/fstab`.",
    "see": [
      "bios-uefi",
      "kernel",
      "initramfs",
      "ec2-serial-console"
    ],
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
    "from": [
      "aws-support-prep:grub"
    ]
  },
  {
    "id": "initramfs",
    "term": "initramfs",
    "full": "Initial RAM file system",
    "topic": "linux",
    "match": [
      "initramfs"
    ],
    "short": "A small temporary root file system that GRUB loads with the kernel. It holds the drivers and tools needed to find and mount the real root disk.",
    "more": "The kernel unpacks it into memory and runs it; once the real root file system is mounted, control passes to systemd. `dracut` or `update-initramfs` rebuilds it.",
    "ex": "An older instance moved to a Nitro type does not boot: its initramfs lacks the NVMe driver, so the root EBS volume is never found. Rebuild it with the driver (`dracut -f`) before changing the type.",
    "test": "`Unable to mount root fs` or a dracut emergency shell right after a kernel update or instance type change: a driver is missing from the initramfs, or the root device is wrong.",
    "see": [
      "kernel",
      "grub",
      "rescue-instance",
      "file-system"
    ],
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
    "from": [
      "aws-support-prep:initramfs"
    ]
  },
  {
    "id": "systemctl",
    "term": "systemctl",
    "full": "systemd control command",
    "topic": "linux",
    "match": [
      "systemctl"
    ],
    "short": "The command that controls systemd services.",
    "more": "It answers: is this service running, did it fail, and will it start at boot? `status` shows the state, main PID and last log lines. `start`, `stop` and `restart` act now; `enable` and `disable` change only what happens at boot. `systemctl --failed` lists every failed unit.",
    "ex": "`systemctl status httpd` shows `Active: failed` and `code=exited, status=1/FAILURE`. `journalctl -u httpd -n 50` then shows the reason, such as a syntax error in the configuration.",
    "vs": "`enable` is not `start`: enable sets what happens at boot, start acts now. `enable --now` does both.",
    "test": "Works until a reboot, then gone: the service was started but never enabled. Service failed: `systemctl status`, then `journalctl -u`, before changing anything.",
    "see": [
      "systemd",
      "journalctl",
      "pid"
    ],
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
    "from": [
      "aws-support-prep:systemctl"
    ]
  },
  {
    "id": "top",
    "term": "top",
    "full": "Live process monitor",
    "topic": "linux",
    "code": true,
    "match": [
      "top"
    ],
    "short": "A live, refreshing view of the busiest processes plus a CPU and memory summary.",
    "more": "It answers: what is using the CPU or memory right now? The header shows the load average, then the CPU split: `us` user programs, `sy` kernel, `id` idle, `wa` waiting for I/O, `st` time taken by the hypervisor for other virtual machines.",
    "ex": "`%Cpu(s): 5 us, 3 sy, 2 id, 90 wa`: the CPUs are almost all waiting for I/O, so run `iostat -x 1` next.",
    "vs": "`uptime` prints only the load line. `ps` takes one snapshot of processes; `top` refreshes it every few seconds.",
    "test": "High `us`: an application burns CPU. High `sy`: kernel work. High `wa`: storage is the bottleneck. High `st`: the hypervisor is taking CPU time from this instance. High load with idle CPUs: I/O wait.",
    "see": [
      "load-average",
      "iowait",
      "iostat",
      "steal-time"
    ],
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
    "from": [
      "aws-support-prep:top"
    ]
  },
  {
    "id": "uptime",
    "code": true,
    "term": "uptime",
    "full": "Linux command",
    "topic": "linux",
    "match": [
      "uptime"
    ],
    "short": "A one-line command that shows how long the system has run, how many users are logged in, and the load average over 1, 5 and 15 minutes.",
    "more": "It answers two quick questions: did this machine reboot recently, and is the load rising or falling? Compare the three numbers with each other and with the CPU count from `nproc`.",
    "ex": "`up 3 min, 1 user, load average: 0.95, 0.40, 0.15` explains a customer's dropped sessions: the instance restarted three minutes ago.",
    "vs": "`top` shows the same load line plus the processes behind it. `uptime` is the quick first look.",
    "test": "Load numbers are counts, not percentages: judge them against the CPU count. An uptime shorter than anyone expected means an unplanned reboot: look for a kernel panic or a maintenance event.",
    "see": [
      "load-average",
      "top"
    ],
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
    "from": [
      "aws-support-prep:uptime"
    ]
  },
  {
    "id": "iowait",
    "term": "wa",
    "full": "I/O wait, a CPU figure in top",
    "topic": "linux",
    "code": true,
    "match": [
      "wa"
    ],
    "short": "The share of time the CPUs sat idle while tasks waited for disk or other I/O to finish. Shown as `wa` in `top` and `vmstat`.",
    "more": "High `wa` does not mean the CPU is busy: storage is too slow for the work. The waiting tasks also count in the load average, so load rises while the CPUs do little.",
    "ex": "`top` shows `90 wa` and load far above the CPU count. `iostat -x 1` shows a high `w_await` on the data volume: writes take long, and requests queue.",
    "vs": "`st` (steal) is CPU time the hypervisor gave to other virtual machines; `wa` is waiting on storage.",
    "test": "High `wa` = storage bottleneck, not CPU, so more CPUs will not help. Next: `iostat -x 1` for the busy device, then the EBS volume's limits and its CloudWatch metrics.",
    "see": [
      "iostat",
      "top",
      "steal-time",
      "iops"
    ],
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
    "from": [
      "aws-support-prep:iowait"
    ]
  },
  {
    "id": "steal-time",
    "term": "st",
    "full": "Steal time, a CPU figure in top",
    "topic": "linux",
    "code": true,
    "local": true,
    "match": [
      "st"
    ],
    "short": "The share of time this virtual machine wanted to run but the hypervisor gave the physical CPU to other work. Shown as `st` in `top` and `vmstat`.",
    "more": "The guest operating system cannot see or tune what happens on the host; it can only count the time it lost.",
    "ex": "`%Cpu(s): 40.0 us, 5.0 sy, 15.0 id, 0.0 wa, 40.0 st`: the instance loses much of its CPU time to the hypervisor and is not waiting on disk.",
    "vs": "`wa` is time spent waiting for disk I/O; `st` is time the hypervisor gave to others. Neither is time spent running your code.",
    "test": "High `st`: the instance gets less CPU than it asks for, a limit outside the guest operating system. High `wa` points to storage instead.",
    "see": [
      "iowait",
      "top",
      "hypervisor"
    ],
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
    "from": [
      "aws-support-prep:steal-time"
    ]
  },
  {
    "id": "free",
    "term": "free",
    "full": "Memory usage, Linux command",
    "topic": "linux",
    "code": true,
    "local": true,
    "match": [
      "free",
      "free -m",
      "free -h"
    ],
    "short": "The command that shows total, used and available memory and swap.",
    "more": "It answers: is this machine short of memory? Linux uses spare RAM to cache files, so the `free` column often looks near zero on a healthy server. The `available` column estimates what programs can still get, counting cache the kernel can drop.",
    "ex": "`free -m` shows `free` at 150 but `available` at 5800 (MiB): plenty of memory, mostly used as cache. `available` near 90 with swap nearly full would be a real shortage.",
    "vs": "`df` reports disk space; `free` reports memory and takes no path, so `free -h /var` means nothing.",
    "test": "Judge memory by `available`, not `free`. Low `available`, swap in use and nonzero `si`/`so` in `vmstat` mean a real shortage, the road to the OOM killer.",
    "see": [
      "swap",
      "vmstat",
      "oom-killer",
      "df"
    ],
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
    "from": [
      "aws-support-prep:free"
    ]
  },
  {
    "id": "vmstat",
    "term": "vmstat",
    "full": "Virtual memory statistics, Linux command",
    "topic": "linux",
    "match": [
      "vmstat"
    ],
    "short": "A command that prints one line of system statistics per interval: run queue, memory, swapping, disk activity and CPU.",
    "more": "It answers: which resource is under pressure? `vmstat 1` prints a line every second. Key columns: `r` tasks waiting for CPU, `b` tasks blocked on I/O, `si`/`so` swap in and out, and the CPU split. Skip the first line: it averages since boot.",
    "ex": "`r` at 12 on 4 CPUs: CPU shortage. `b` at 6 with `wa` at 70: storage. `si` and `so` in the hundreds: memory.",
    "vs": "`top` shows which process is busy; `vmstat` shows which resource is short, over time.",
    "test": "Map columns to the bottleneck: `r` above the CPU count = CPU, high `b` and `wa` = I/O, `si`/`so` above zero = memory.",
    "see": [
      "load-average",
      "swap",
      "iowait",
      "top"
    ],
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
    "from": [
      "aws-support-prep:vmstat"
    ]
  },
  {
    "id": "dmesg",
    "term": "dmesg",
    "full": "Kernel message buffer, Linux command",
    "topic": "linux",
    "match": [
      "dmesg",
      "kernel log"
    ],
    "short": "The command that prints the kernel's messages: hardware, drivers, disks, file systems and the OOM killer.",
    "more": "It answers: did the kernel see something go wrong? The messages sit in a memory buffer, so old lines roll off and a reboot clears them. `dmesg -T` shows readable times; `journalctl -k` shows the current boot, and `journalctl -k -b -1` the boot before, when the journal is persistent.",
    "ex": "A process vanished at 03:12, and `dmesg -T` shows `Out of memory: Killed process 2314 (java)` at that minute.",
    "vs": "`journalctl -u name` shows what a service logged. `dmesg` shows what the kernel logged, including kills the service never had a chance to log.",
    "test": "Process killed with no trace in its own log, disk errors, or a file system suddenly read-only: check `dmesg` or `journalctl -k`. Boot messages are also in the EC2 system log.",
    "see": [
      "oom-killer",
      "journalctl",
      "kernel",
      "ec2-system-log",
      "sel"
    ],
    "topics": [
      "linux",
      "linuxnet"
    ],
    "roles": [
      "support",
      "dc-tech",
      "devops"
    ],
    "imp": {
      "support": "less",
      "dc-tech": "more",
      "devops": "less"
    },
    "from": [
      "aws-support-prep:dmesg",
      "technician-prep:dmesg"
    ],
    "code": true,
    "also": [
      {
        "from": "technician-prep:dmesg",
        "term": "dmesg",
        "short": "Prints kernel messages: link changes, disk I/O errors, machine checks.",
        "more": "`journalctl -k` shows kernel messages for the current boot from the journal.",
        "ex": "`dmesg -T | grep -i error`",
        "vs": "The BMC SEL keeps hardware events even when the OS is down.",
        "test": "Read times and match them to the BMC log."
      }
    ]
  },
  {
    "id": "df",
    "term": "df",
    "full": "Disk free, Linux command",
    "topic": "linux",
    "code": true,
    "local": true,
    "match": [
      "df",
      "df -h",
      "df -i"
    ],
    "short": "The command that shows size, used and free space for every mounted file system.",
    "more": "It answers: which file system is full? `df -h` shows space in readable units, `df -i` shows inodes. It counts deleted files that a process still holds open, which `du` cannot see.",
    "ex": "`df -h` shows `/` at 100%, but `du -sh /*` adds up to far less. `lsof +L1` finds a deleted 40 GB log that the application still holds open.",
    "vs": "`du` adds up the files under a path; `df` reads the file system's totals.",
    "test": "Full disk, in order: `df -h` (space), `df -i` (inodes), `du` (which directory), `lsof +L1` (deleted but open). `No space left on device` with `df -h` at 40%: inodes.",
    "see": [
      "du",
      "inode",
      "lsof",
      "no-space-left"
    ],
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
    "from": [
      "aws-support-prep:df"
    ]
  },
  {
    "id": "du",
    "term": "du",
    "full": "Disk usage, Linux command",
    "topic": "linux",
    "local": true,
    "match": [
      "du"
    ],
    "short": "The command that adds up the space used by files and directories under a path.",
    "more": "It answers: what is filling this disk? `du -sh /var/*` gives one total per directory; piping it to `sort -h` puts the biggest last.",
    "ex": "`/var` is full. `du -sh /var/* | sort -h` ends with `38G /var/log`; running it again on `/var/log/*` points to one runaway application log.",
    "vs": "`df` gives totals per file system. `du` walks the files under a path and cannot see deleted files that are still open, so it can show less than `df`.",
    "test": "`df` says which file system is full; `du` says which directory filled it. When `du` finds far less than `df` reports, run `lsof +L1` for deleted files still held open.",
    "see": [
      "df",
      "lsof",
      "rm",
      "file-system"
    ],
    "topics": [
      "linux",
      "osbasics",
      "scripts",
      "customers",
      "deploytrouble",
      "databases"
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
      "aws-support-prep:du"
    ]
  },
  {
    "id": "lsof",
    "term": "lsof",
    "full": "List open files, Linux command",
    "topic": "linux",
    "match": [
      "lsof"
    ],
    "short": "The command that lists open files and the processes holding them, including network sockets.",
    "more": "It answers: who has this file or port open? On Linux almost everything a process uses is a file: logs, libraries, devices and sockets. `lsof +L1` lists open files with no remaining name, meaning deleted but still held open.",
    "ex": "`/var` stays full after `rm` of a 40 GB log. `sudo lsof +L1` shows `java` holding `/var/log/app.log (deleted)`. Restarting the service frees the space.",
    "vs": "`ss -tlnp` is quicker for listening ports; `lsof` covers every kind of open file.",
    "test": "Space not freed after deleting a file: `lsof +L1`, then restart or signal the process that holds it. Next time, empty a live log with `: > file` instead of deleting it.",
    "see": [
      "rm",
      "df",
      "file-descriptor",
      "ss"
    ],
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
    "from": [
      "aws-support-prep:lsof"
    ]
  },
  {
    "id": "iostat",
    "term": "iostat",
    "full": "Input/output statistics, Linux command",
    "topic": "linux",
    "match": [
      "iostat"
    ],
    "short": "The command that shows reads, writes and wait times for each disk.",
    "more": "It answers: is a disk slow or saturated, and which one? `iostat -x 1` prints a line per device every second, including operations per second, `r_await` and `w_await` (how many milliseconds a read and a write take) and `aqu-sz` (how many requests wait). It comes in the `sysstat` package.",
    "ex": "`nvme1n1` shows operations flat at the volume's provisioned IOPS and `w_await` climbing: the EBS volume is at its limit.",
    "vs": "`df` and `du` measure how full a disk is; `iostat` measures how busy and slow it is.",
    "test": "High `wa` in `top` leads to `iostat -x`. A high `r_await` or `w_await` with operations flat at a ceiling means the volume hit its IOPS or throughput limit: compare with the EBS volume type and its CloudWatch metrics.",
    "see": [
      "iowait",
      "iops",
      "ebs",
      "cloudwatch"
    ],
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
    "from": [
      "aws-support-prep:iostat"
    ]
  },
  {
    "id": "ss",
    "term": "ss",
    "full": "Socket statistics, Linux command",
    "topic": "linux",
    "match": [
      "ss",
      "netstat"
    ],
    "short": "The command that lists network sockets.",
    "more": "It answers: what is listening on which port, and which process owns it? `ss -tlnp` shows TCP (`t`) listening (`l`) sockets with numeric ports (`n`) and the owning process (`p`, which needs `sudo` for other users' processes). `netstat -tlnp` is the older equivalent.",
    "ex": "`ss -tlnp` shows `127.0.0.1:8080` owned by `users:((\"java\",pid=812,fd=40))`. The application listens only on localhost, so other hosts get `Connection refused`. It must listen on `0.0.0.0`.",
    "vs": "`ps` lists processes but not their ports. `lsof -i :8080` also answers who uses one port.",
    "test": "Connection refused: run `ss -tlnp` on the server. No line for the port: the service is down or on another port. `127.0.0.1:port`: localhost only. `0.0.0.0` or `*`: listening everywhere, so look at the network path.",
    "see": [
      "socket",
      "loopback-address",
      "connection-refused",
      "lsof"
    ],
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
    "from": [
      "aws-support-prep:ss"
    ]
  },
  {
    "id": "socket",
    "term": "Socket",
    "topic": "linux",
    "local": true,
    "match": [
      "socket"
    ],
    "short": "One end of a network connection as a program sees it: an IP address, a port and a protocol, opened through the kernel.",
    "more": "A server opens a listening socket on a port and gets a new socket for each client that connects. Every open socket uses a file descriptor, so a busy server can hit its open-file limit.",
    "ex": "`ss -tn` lists open TCP connections; hundreds of idle ones from one application to its database suggest a connection leak.",
    "vs": "A port is a number; a socket is a live endpoint using it, and many sockets can share one port.",
    "test": "Listening socket on `127.0.0.1`: reachable only from the host itself. `Too many open files` under load: the process ran out of file descriptors, because every socket uses one.",
    "see": [
      "ss",
      "port",
      "file-descriptor",
      "connection-pooling"
    ],
    "topics": [
      "linux",
      "netdeep",
      "osbasics",
      "k8s",
      "web"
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
      "aws-support-prep:socket"
    ]
  },
  {
    "id": "strace",
    "term": "strace",
    "full": "System call tracer, Linux command",
    "topic": "linux",
    "match": [
      "strace"
    ],
    "short": "The command that shows every system call a process makes, live.",
    "more": "It answers: what is this stuck or failing process actually doing? `strace -p PID` attaches to a running process; `-f` also follows its child processes. It slows the target down a lot, so attach only briefly in production.",
    "ex": "A worker hangs. `sudo strace -p 812` shows it stuck in `read(7, ...)`, and `ls -l /proc/812/fd/7` shows a socket: it waits for a remote service.",
    "vs": "`tcpdump` shows packets on the wire; `strace` shows a program's requests to its own kernel.",
    "test": "Hung process: `strace -p PID` shows the call it waits in. Stuck in `read` or `connect` on a socket: waiting on the network. A failing `open` with `ENOENT` or `EACCES`: a missing file or wrong permissions.",
    "see": [
      "system-call",
      "process",
      "pid",
      "file-descriptor"
    ],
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
    "from": [
      "aws-support-prep:strace"
    ]
  },
  {
    "id": "system-call",
    "term": "System call",
    "full": "syscall",
    "topic": "linux",
    "match": [
      "system call"
    ],
    "short": "A request a program makes to the kernel for anything it cannot do alone, such as opening a file, reading a socket or starting a process.",
    "more": "Programs cannot touch disks, network cards or other processes directly. Calls such as `open`, `read` and `connect` ask the kernel, which checks permissions and returns a result or an error.",
    "ex": "In `strace` output, `openat(AT_FDCWD, \"/etc/app.conf\", O_RDONLY) = -1 EACCES (Permission denied)` shows exactly which file the program could not read, and why.",
    "vs": "A system call goes into the program's own kernel; an API call goes over the network to a service.",
    "test": "Time spent in system calls shows as `sy` in `top`. A process blocked in a system call on a slow disk is in state D and ignores even `kill -9` until the call returns.",
    "see": [
      "strace",
      "kernel",
      "process",
      "top"
    ],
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
    "from": [
      "aws-support-prep:system-call"
    ]
  },
  {
    "id": "ps",
    "term": "ps",
    "full": "Process status, Linux command",
    "topic": "linux",
    "match": [
      "ps"
    ],
    "short": "The command that prints a snapshot of running processes.",
    "more": "It answers: what runs on this machine, as which user, with which PID and state? `ps aux` and `ps -ef` both list every process, in two traditional styles. The `STAT` column shows the state: `R` running, `S` sleeping, `D` waiting on I/O, `Z` zombie.",
    "ex": "`ps aux --sort=-%mem | head` lists the biggest memory users first. Several processes with `D` in `STAT` are stuck waiting on disk or network storage.",
    "vs": "`ps` takes one snapshot; `top` keeps refreshing. Neither shows ports: use `ss -tlnp` for that.",
    "test": "Several `D` processes plus high load and high `wa`: a storage problem. Many `Z` (zombie) entries: a parent that does not collect its finished children; killing a zombie does nothing, so fix or restart the parent.",
    "see": [
      "process",
      "pid",
      "top",
      "ss"
    ],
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
    "from": [
      "aws-support-prep:ps"
    ]
  },
  {
    "id": "no-space-left",
    "term": "No space left on device",
    "full": "ENOSPC error",
    "topic": "linux",
    "match": [
      "No space left on device"
    ],
    "short": "The error a write gets when the file system has no free blocks or no free inodes left. Applications fail, logs stop and services may not start.",
    "more": "The kernel returns it as `ENOSPC`. Space can be gone even when files look small: deleted files still held open, or millions of tiny files using up the inodes.",
    "ex": "`df -h` shows 40% used yet writes fail: `df -i` shows inodes at 100% from millions of session files.",
    "vs": "`Disk quota exceeded` is a per-user limit, and `Read-only file system` means the kernel stopped writes after errors. Neither means the disk is full.",
    "test": "Check in order: `df -h` (blocks), `df -i` (inodes), `lsof +L1` (deleted but open). If the EBS volume was just grown, the partition and file system may still need extending.",
    "see": [
      "df",
      "inode",
      "lsof",
      "file-system"
    ],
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
    "from": [
      "aws-support-prep:no-space-left"
    ]
  },
  {
    "id": "rm",
    "term": "rm",
    "full": "Remove, Linux command",
    "topic": "linux",
    "match": [
      "rm",
      "unlinked"
    ],
    "short": "The command that deletes a file's name from its directory. The data is freed only when no name and no open handle remain.",
    "more": "A file can have several names (hard links), and every process that opened it holds it. Space returns only when the last name is gone and the last process closes the file.",
    "ex": "A customer deletes a 30 GB log with `rm`, but `df` still shows the disk full: the application still holds the file, and `lsof +L1` lists it.",
    "vs": "Truncating with `: > app.log` or `truncate -s 0 app.log` empties a file in place, freeing the space at once.",
    "test": "`rm` of an open file frees nothing until the process lets go: find it with `lsof +L1`, then restart or signal it. For live logs, truncate instead.",
    "see": [
      "lsof",
      "df",
      "inode",
      "du"
    ],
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
    "from": [
      "aws-support-prep:rm"
    ]
  },
  {
    "id": "ssh-permission-denied",
    "term": "Permission denied (publickey)",
    "full": "SSH login error",
    "topic": "linux",
    "match": [
      "Permission denied (publickey)"
    ],
    "short": "The message `ssh` prints when public key login fails. The word in brackets lists the login methods the server still allows; here only keys.",
    "more": "It means the network and `sshd` work, but the server rejected every key offered for that user. A key works only if its public half is in that user's `authorized_keys` and the home directory, `~/.ssh` and that file are not writable by others.",
    "ex": "`ssh -i key.pem ubuntu@203.0.113.10` fails on Amazon Linux, whose user is `ec2-user`. Other causes: the wrong `.pem`, or a home directory others can write to.",
    "vs": "`Connection timed out` and `Connection refused` mean you never reached the login step.",
    "test": "Check three things: the user name for the image (`ec2-user`, `ubuntu`, `admin`), the key pair the instance was launched with, and permissions (`~/.ssh` 700, `authorized_keys` 600, home directory not writable by others).",
    "see": [
      "ssh",
      "ssh-key",
      "authorized-keys",
      "rescue-instance"
    ],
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
    "from": [
      "aws-support-prep:ssh-permission-denied"
    ]
  },
  {
    "id": "host-key",
    "term": "Host key",
    "full": "SSH server identity key",
    "topic": "linux",
    "match": [
      "host key",
      "Host key verification failed",
      "REMOTE HOST IDENTIFICATION HAS CHANGED",
      "known_hosts",
      "ssh-keygen -R"
    ],
    "short": "The server's own SSH key, which proves to clients that they reached the same server as last time. Clients save it in `~/.ssh/known_hosts`.",
    "more": "On the first connection `ssh` asks you to accept the key. If that name or address later presents a different key, `ssh` prints `WARNING: REMOTE HOST IDENTIFICATION HAS CHANGED` and stops with `Host key verification failed`.",
    "ex": "An instance was replaced and its Elastic IP moved to the new one, which has a new host key, so the saved entry no longer matches.",
    "vs": "Your key pair proves who you are to the server; the host key proves who the server is to you.",
    "test": "Expected change (rebuilt server, address moved): remove the old entry with `ssh-keygen -R host`, then reconnect. Unexpected change: stop and verify; someone may be intercepting the connection.",
    "see": [
      "ssh",
      "ssh-key",
      "ssh-permission-denied",
      "elastic-ip"
    ],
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
    "from": [
      "aws-support-prep:host-key"
    ]
  },
  {
    "id": "authorized-keys",
    "term": "authorized_keys",
    "full": "SSH list of allowed public keys",
    "topic": "linux",
    "match": [
      "authorized_keys",
      "~/.ssh"
    ],
    "short": "The file `~/.ssh/authorized_keys` in a user's home directory: one public key per line, each allowed to log in as that user.",
    "more": "`sshd` ignores the file if it, `~/.ssh` or the home directory can be written by other users, since someone else could have added a key. Hence `~/.ssh` 700 and `authorized_keys` 600.",
    "ex": "To give a colleague access, append their public key as a new line. To replace a lost key, add a new public key from a rescue instance.",
    "vs": "`known_hosts` is on the client and lists servers you trust. `authorized_keys` is on the server and lists keys allowed to log in.",
    "test": "`Permission denied (publickey)` after permission changes in the home directory: run `chmod 700 ~/.ssh` and `chmod 600 ~/.ssh/authorized_keys`, and make the user the owner, from a rescue instance or Session Manager.",
    "see": [
      "ssh-permission-denied",
      "ssh-key",
      "file-permissions",
      "host-key"
    ],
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
    "from": [
      "aws-support-prep:authorized-keys"
    ]
  },
  {
    "id": "unprotected-private-key",
    "term": "UNPROTECTED PRIVATE KEY FILE",
    "full": "SSH client key permission warning",
    "topic": "linux",
    "match": [
      "UNPROTECTED PRIVATE KEY FILE"
    ],
    "short": "The warning the `ssh` client prints when other users can read your private key file. It then ignores the key, so the login fails.",
    "more": "The full message adds `Permissions 0644 for 'mykey.pem' are too open` and `This private key will be ignored.` The check runs in your own `ssh` client, which then never offers the key to the server.",
    "ex": "A customer downloads `mykey.pem`, and `ssh -i mykey.pem ec2-user@203.0.113.10` stops with this warning. `chmod 400 mykey.pem` fixes it; nothing on the instance needs to change.",
    "vs": "`Permission denied (publickey)` comes from the server rejecting the key. This warning comes from your own client, which refuses to use the key at all.",
    "test": "Fix it on the client: `chmod 400` (or 600) on the key file. Security groups and settings on the instance play no part.",
    "see": [
      "ssh-key",
      "chmod",
      "ssh-permission-denied"
    ],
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
    "from": [
      "aws-support-prep:unprotected-private-key"
    ]
  },
  {
    "id": "sigterm",
    "term": "SIGTERM",
    "full": "Signal 15, terminate",
    "topic": "linux",
    "match": [
      "SIGTERM",
      "kill -15"
    ],
    "short": "The polite stop signal, number 15: it asks a process to exit and lets it clean up first. `kill PID` sends it by default.",
    "more": "A process can catch SIGTERM and run its shutdown code, or even ignore it. `systemctl stop` sends SIGTERM, waits, then sends SIGKILL if the service has not exited.",
    "ex": "`kill -15 812` lets a database flush and close cleanly. If it is still running a minute later, check what it is doing before `kill -9`.",
    "vs": "SIGKILL (9) cannot be caught: the kernel ends the process at once, with no cleanup.",
    "test": "Always try SIGTERM first and use SIGKILL only if the process will not exit. A process killed by an unhandled SIGTERM shows exit status 143 (128 + 15).",
    "see": [
      "sigkill",
      "signal",
      "systemctl",
      "exit-status"
    ],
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
    "from": [
      "aws-support-prep:sigterm"
    ]
  },
  {
    "id": "sigkill",
    "term": "SIGKILL",
    "full": "Signal 9, kill",
    "topic": "linux",
    "match": [
      "SIGKILL",
      "kill -9"
    ],
    "short": "The signal, number 9, that ends a process at once. The process cannot catch, block or ignore it, so it gets no chance to clean up.",
    "more": "The kernel removes the process directly. Unsaved data is lost and temporary or lock files stay behind. The OOM killer uses SIGKILL too.",
    "ex": "`kill -9` on a database can leave it needing crash recovery. A process stuck in state D on a hung network file system still survives until its I/O returns.",
    "vs": "SIGTERM (15) asks; SIGKILL (9) forces. `kill` with no number sends SIGTERM, not SIGKILL.",
    "test": "SIGKILL is the last resort after SIGTERM. Exit status 137 (128 + 9) means something sent SIGKILL, usually the OOM killer or a timeout. If `kill -9` has no effect, the process is in state D or a zombie.",
    "see": [
      "sigterm",
      "signal",
      "oom-killer",
      "exit-status"
    ],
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
    "from": [
      "aws-support-prep:sigkill"
    ]
  },
  {
    "id": "kill",
    "term": "kill",
    "full": "Send a signal, Linux command",
    "topic": "linux",
    "code": true,
    "match": [
      "kill"
    ],
    "short": "The command that sends a signal to a process, chosen by PID. Despite its name, it sends SIGTERM by default: a request to stop, not a forced kill.",
    "more": "`kill -9 PID` sends SIGKILL instead, and `kill -HUP PID` often makes a daemon reload its configuration. `pkill name` chooses processes by name instead of PID.",
    "ex": "A nightly script restarts an application with `kill -9`, and every start then runs crash recovery. Plain `kill` lets the application shut down cleanly first.",
    "test": "Plain `kill` asks (SIGTERM); `kill -9` forces (SIGKILL). Use the second only when the first fails, because SIGKILL allows no cleanup.",
    "see": [
      "sigterm",
      "sigkill",
      "signal",
      "pid"
    ],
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
    "from": [
      "aws-support-prep:kill"
    ]
  },
  {
    "id": "special-parameters",
    "term": "Shell special parameters",
    "full": "$?, $$, $#, $0",
    "topic": "linux",
    "local": true,
    "match": [
      "$$",
      "$#",
      "$0"
    ],
    "short": "Variables the shell sets for you: `$?` the last exit status, `$$` the shell's PID, `$#` the number of arguments, `$0` the script name, `$1` the first argument.",
    "more": "`$@` expands to all the arguments; quoted as `\"$@\"`, it keeps each one separate even when it contains spaces.",
    "ex": "A script starts with `if [ $# -lt 1 ]; then echo \"usage: $0 file\"; exit 1; fi`: it refuses to run without an argument and names itself in the message.",
    "vs": "`$?` is a result (the exit status, 0 = success); `$$` is an identity (the shell's process ID).",
    "test": "Know the four: `$?` exit status, `$$` PID of the shell, `$#` argument count, `$0` script name. `$?` changes after every command, so read it right after the command you care about.",
    "see": [
      "exit-status",
      "pid"
    ],
    "topics": [
      "linux",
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
      "aws-support-prep:special-parameters"
    ]
  },
  {
    "id": "redirection",
    "term": "Redirection and pipes",
    "full": "Shell syntax: >, >>, 2>&1, |",
    "topic": "linux",
    "local": true,
    "match": [
      "2>&1",
      "pipe"
    ],
    "short": "Shell syntax that sends a command's output somewhere other than the screen: `>` to a file, `>>` to the end of a file, `|` into the next command.",
    "more": "`2>&1` sends file descriptor 2 (standard error) where descriptor 1 (standard output) goes now. Order matters: `> out.log 2>&1` puts both in the file; `2>&1 > out.log` does not.",
    "ex": "`/opt/job.sh >> /var/log/job.log 2>&1` in a crontab keeps every run's output and errors. `du -sh /var/* | sort -h` pipes sizes into `sort` to list the biggest last.",
    "test": "Errors missing from a log: standard error was not redirected, so add `2>&1` after the file name. `> file` on an important file empties it at once, so use `>>` when unsure.",
    "see": [
      "stdout-stderr",
      "file-descriptor",
      "cron"
    ],
    "topics": [
      "linux",
      "osbasics",
      "pipetools",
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
      "aws-support-prep:redirection"
    ]
  },
  {
    "id": "file-descriptor",
    "term": "File descriptor",
    "full": "fd",
    "topic": "linux",
    "match": [
      "file descriptor"
    ],
    "short": "The small number a process uses to refer to an open file, socket or pipe. 0 is standard input, 1 standard output, 2 standard error.",
    "more": "Every open file and network connection uses one, and each process has a limit: `ulimit -n` in a shell, `LimitNOFILE` in a systemd unit. `ls /proc/PID/fd` lists what a process holds open.",
    "ex": "Under load, a web server logs `Too many open files` and refuses connections: it has hit its limit. Raise `LimitNOFILE`, then look for leaked connections.",
    "test": "`Too many open files` means the process hit its file descriptor limit, not that the disk is full. Raise the limit and check for leaks. `2>&1` reads: send descriptor 2 where descriptor 1 goes.",
    "see": [
      "stdout-stderr",
      "redirection",
      "socket",
      "proc"
    ],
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
    "from": [
      "aws-support-prep:file-descriptor"
    ]
  },
  {
    "id": "grep",
    "term": "grep",
    "full": "Text search, Linux command",
    "topic": "linux",
    "match": [
      "grep"
    ],
    "short": "The command that prints the lines of text that match a pattern.",
    "more": "It answers: where in these logs or files does this text appear? It reads files, or the output of another command through a pipe. `-i` ignores case, `-n` adds line numbers, `-c` counts matching lines, `-v` keeps the lines that do not match, and `-r` searches a directory tree.",
    "ex": "`grep -in error app.log` finds `ERROR` and `Error` lines with their line numbers. `journalctl -u app | grep -i timeout` filters one service's journal for timeouts.",
    "vs": "`find` searches for files by name, size or age; `grep` searches the text inside them.",
    "test": "Text inside files: `grep`. Files by name, size or age: `find`. A column from each line: `awk`. Replacing text in a stream: `sed`.",
    "see": [
      "find",
      "awk",
      "sed",
      "redirection"
    ],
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
    "from": [
      "aws-support-prep:grep"
    ]
  },
  {
    "id": "find",
    "term": "find",
    "full": "File search, Linux command",
    "topic": "linux",
    "code": true,
    "match": [
      "find"
    ],
    "short": "The command that searches a directory tree for files by name, type, size, age or owner.",
    "more": "It answers: which files match these conditions? Conditions combine: `-type f` for files only, `-size +1G` above 1 GiB, `-mtime +30` for files modified more than 30 whole days ago, `-name '*.log'` by pattern. `-delete` acts on every match, so run without it first.",
    "ex": "`/data` is full. `find /data -type f -size +1G` lists the large files, and `find /var/log -name '*.gz' -mtime +30` finds old compressed logs to archive.",
    "vs": "`du` totals space per directory; `find -size` names the individual big files. `grep` searches inside files, not for them.",
    "test": "Big files: `find PATH -type f -size +1G`. Old files: `-mtime +N`. Always run the search without `-delete` first and read the list.",
    "see": [
      "grep",
      "du",
      "df"
    ],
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
    "from": [
      "aws-support-prep:find"
    ]
  },
  {
    "id": "awk",
    "term": "awk",
    "full": "Text-processing language",
    "topic": "linux",
    "match": [
      "awk"
    ],
    "short": "A small language for text in columns.",
    "more": "It answers: what is in field N of each line, and what do those values add up to? It splits each line on spaces by default: `$1` is the first field, `$NF` the last. `-F` sets another separator, such as `-F:` for colon-separated files. A pattern before the braces picks the lines to act on.",
    "ex": "`awk '{print $1}' access.log | sort | uniq -c | sort -n` counts requests per client IP address.",
    "vs": "`grep` finds lines; `awk` picks columns and can count or sum; `sed` edits text. Inside single quotes, `$1` is awk's first field, not the shell's first argument.",
    "test": "Extract a column: `awk '{print $N}'`. Simple search: `grep`. Find and replace: `sed`.",
    "see": [
      "grep",
      "sed",
      "redirection"
    ],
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
    "from": [
      "aws-support-prep:awk"
    ]
  },
  {
    "id": "sed",
    "term": "sed",
    "full": "Stream editor, Linux command",
    "topic": "linux",
    "match": [
      "sed"
    ],
    "short": "The stream editor: it changes text line by line as it flows past, most often to find and replace, without opening an editor.",
    "more": "`s/old/new/` replaces the first match on each line; add `g` to replace every match. `-n` with `p` prints only chosen lines, and `-i` edits a file in place.",
    "ex": "`sed -n '100,120p' app.log` prints lines 100 to 120. `sed -i.bak 's/8080/9090/' app.conf` changes a port and keeps the original as `app.conf.bak`.",
    "vs": "`grep` only finds; `sed` changes. `awk` is the better tool for columns or arithmetic.",
    "test": "`sed 's/a/b/' file` only prints the changed text and leaves the file alone. `sed -i` rewrites the file at once, so keep a backup (`-i.bak`) when editing configuration.",
    "see": [
      "grep",
      "awk",
      "redirection"
    ],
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
    "from": [
      "aws-support-prep:sed"
    ]
  },
  {
    "id": "resolv-conf",
    "term": "/etc/resolv.conf",
    "full": "DNS resolver settings",
    "topic": "linux",
    "match": [
      "/etc/resolv.conf",
      "resolv.conf"
    ],
    "short": "The file that tells a Linux host which DNS resolvers to ask (`nameserver` lines) and which domains to try for short names (`search`).",
    "more": "On EC2 it is usually generated at boot, pointing at the Amazon-provided resolver (the VPC base address plus two) or at a local stub such as `127.0.0.53` on Ubuntu, so hand edits are often overwritten.",
    "ex": "One instance cannot resolve any name: `/etc/resolv.conf` lists a `nameserver` that someone typed in by hand and that no longer answers.",
    "vs": "`/etc/hosts` holds fixed name-to-address pairs that are usually checked before DNS. `resolv.conf` only says which DNS servers to ask.",
    "test": "Name resolution fails on one host only: check `/etc/resolv.conf`, then `/etc/hosts` and the order in `/etc/nsswitch.conf`. Manual edits that vanish after a reboot: the file is generated, so change the DHCP or network settings.",
    "see": [
      "etc-hosts",
      "dns",
      "recursive-resolver",
      "dig"
    ],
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
    "from": [
      "aws-support-prep:resolv-conf"
    ]
  },
  {
    "id": "etc-hosts",
    "term": "/etc/hosts",
    "full": "Static name-to-address file",
    "topic": "linux",
    "match": [
      "/etc/hosts",
      "/etc/nsswitch.conf"
    ],
    "short": "A plain file of fixed name-to-IP-address pairs that a host checks before, or instead of, DNS, one line per address: `10.0.1.25 db.internal`.",
    "more": "The `hosts:` line in `/etc/nsswitch.conf` sets the lookup order, usually `files dns`: `/etc/hosts` first, then the resolvers in `/etc/resolv.conf`. A stale entry here silently wins over DNS.",
    "ex": "After a database failover, one server still connects to the old address. `/etc/hosts` holds an old line for the database name. `getent hosts dbname` shows what applications really get; `dig` skips the file.",
    "vs": "`dig` and `nslookup` ask a DNS server, not `/etc/hosts`. On Ubuntu they ask a local resolver that also reads the file, so name the real server: `dig @SERVER NAME`. Applications go through `nsswitch.conf`, so test with `getent hosts name`.",
    "test": "One host resolves a name differently from the rest while `dig` looks right: check `/etc/hosts` for a stale entry. Use `getent hosts`, not `dig`, to see what the application sees.",
    "see": [
      "resolv-conf",
      "dns",
      "dig",
      "failover"
    ],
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
    "from": [
      "aws-support-prep:etc-hosts"
    ]
  },
  {
    "id": "etc-passwd",
    "term": "/etc/passwd",
    "full": "Linux user account list",
    "topic": "linux",
    "match": [
      "/etc/passwd"
    ],
    "short": "The file that lists local user accounts: one line per user with name, user ID, group ID, home directory and login shell.",
    "more": "Despite the name, current systems keep password hashes in `/etc/shadow`, which only root can read. Fields are separated by colons.",
    "ex": "`getent passwd ec2-user` shows the account's line, ending in `/home/ec2-user:/bin/bash`: the user exists, its home is `/home/ec2-user` and it logs in with bash.",
    "test": "A login fails for one user: confirm the account exists with `getent passwd name` and that its home directory is right. A home directory owned by the wrong user also breaks SSH key login.",
    "see": [
      "authorized-keys",
      "file-permissions",
      "etc-hosts"
    ],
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
    "from": [
      "aws-support-prep:etc-passwd"
    ]
  },
  {
    "id": "fstab",
    "term": "/etc/fstab",
    "full": "File systems to mount at boot",
    "topic": "linux",
    "match": [
      "/etc/fstab",
      "fstab",
      "nofail"
    ],
    "short": "The file that lists the file systems to mount at boot: one line each with device, mount point, type, options and two check numbers.",
    "more": "On EC2, name devices by `UUID=`, not `/dev/xvdf` or `/dev/nvme1n1`: device names can change, the UUID does not. The `nofail` option lets boot continue when that volume is missing.",
    "ex": "`UUID=aebf131c-6957-451e-8d34-ec978d9581ae /data xfs defaults,nofail 0 2` mounts a data volume. After editing, unmount it and run `sudo mount -a` before any reboot.",
    "vs": "`mount` attaches a file system only until the next reboot. `/etc/fstab` makes it permanent, and its mistakes stop the next boot.",
    "test": "Instance unreachable after an `/etc/fstab` edit: a wrong UUID, device or type blocks boot, often in emergency mode. Fix it from the serial console or a rescue instance; use `nofail` for non-root volumes.",
    "see": [
      "uuid",
      "mount",
      "rescue-instance",
      "ec2-serial-console"
    ],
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
    "from": [
      "aws-support-prep:fstab"
    ]
  },
  {
    "id": "proc",
    "term": "/proc",
    "full": "Virtual file system of process data",
    "topic": "linux",
    "match": [
      "/proc"
    ],
    "short": "A virtual file system the kernel builds in memory, showing live system and process information as files. Nothing in it is stored on disk.",
    "more": "`/proc/meminfo` and `/proc/cpuinfo` describe memory and CPUs. Each process has a directory `/proc/PID` with its command line, limits and open file descriptors.",
    "ex": "`cat /proc/812/limits` shows the open-file limit of PID 812, and `ls -l /proc/812/fd` shows what it holds open.",
    "vs": "`/var/log` holds log files on disk. `/proc` holds live kernel data that vanishes at shutdown.",
    "test": "Use `/proc/PID` to inspect a live process: limits, open files, environment. Service logs are in `journalctl` or `/var/log`, never in `/proc`.",
    "see": [
      "pid",
      "file-descriptor",
      "journalctl"
    ],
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
    "from": [
      "aws-support-prep:proc"
    ]
  },
  {
    "id": "uuid",
    "term": "UUID",
    "full": "Universally unique identifier",
    "topic": "linux",
    "match": [
      "UUID"
    ],
    "short": "A 128-bit ID that is unique in practice. Linux stamps one on each file system when it is created, so a volume can be found whatever its device name.",
    "more": "`sudo blkid` or `lsblk -f` shows the UUID of each file system.",
    "ex": "A volume was `/dev/xvdf` at launch but appears as `/dev/nvme1n1` on a Nitro instance. An `/etc/fstab` line with `UUID=` still finds it; a line with `/dev/xvdf` fails.",
    "vs": "A device name such as `/dev/nvme1n1` depends on attach order and instance type. A UUID belongs to the file system and moves with it.",
    "test": "In `/etc/fstab`, refer to volumes by UUID so a new device name cannot break boot. On a rescue instance, a root volume from the same AMI has a duplicate XFS UUID: mount it with `-o nouuid`.",
    "see": [
      "fstab",
      "lsblk",
      "rescue-instance",
      "file-system"
    ],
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
    "from": [
      "aws-support-prep:uuid"
    ]
  },
  {
    "id": "mount",
    "term": "Mount",
    "full": "Attach a file system",
    "topic": "linux",
    "match": [
      "mount"
    ],
    "short": "To attach a file system to a directory, its mount point, so its files appear under that path. `mount` with no arguments lists what is mounted.",
    "more": "`sudo mount /dev/nvme1n1 /data` lasts until the next reboot; a line in `/etc/fstab` makes it permanent.",
    "ex": "A new EBS volume does not appear under `/data`: it is attached but not mounted, or has no file system yet. `lsblk -f` shows which.",
    "vs": "Attaching a volume in the EC2 console connects the disk; mounting happens inside Linux and makes its file system usable.",
    "test": "Volume attached but data missing: `lsblk` (does Linux see it), `df -h` (is it mounted), `/etc/fstab` (will it mount at boot). Never run `mkfs` on a volume that already holds data: it erases it.",
    "see": [
      "fstab",
      "lsblk",
      "file-system",
      "ebs"
    ],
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
    "from": [
      "aws-support-prep:mount"
    ]
  },
  {
    "id": "lsblk",
    "term": "lsblk",
    "full": "List block devices, Linux command",
    "topic": "linux",
    "match": [
      "lsblk",
      "block device"
    ],
    "short": "The command that lists block devices, meaning disks, partitions and volumes, as a tree with sizes and mount points.",
    "more": "It answers: which disks does this machine see? A block device is storage read in fixed-size blocks, such as an EBS volume (`/dev/nvme1n1`) and its partitions. `lsblk -f` adds the file system type and UUID.",
    "ex": "After an EBS volume grows to 200 GiB, `lsblk` shows `nvme0n1` at 200G but its partition `nvme0n1p1` at 100G: extend the partition, then the file system.",
    "vs": "`df` shows mounted file systems and how full they are. `lsblk` shows every device, mounted or not, but not how full it is.",
    "test": "Volume missing from `df`: `lsblk` shows whether Linux sees it. In `lsblk` but not `df`: not mounted. Disk bigger than its partition: grow the partition, then the file system.",
    "see": [
      "mount",
      "df",
      "uuid",
      "ebs",
      "drive"
    ],
    "topics": [
      "linux",
      "linuxnet"
    ],
    "roles": [
      "support",
      "dc-tech",
      "devops"
    ],
    "imp": {
      "support": "less",
      "dc-tech": "more",
      "devops": "less"
    },
    "from": [
      "aws-support-prep:lsblk",
      "technician-prep:lsblk"
    ],
    "code": true,
    "also": [
      {
        "from": "technician-prep:lsblk",
        "term": "lsblk",
        "short": "Lists block devices (drives and partitions) as a tree.",
        "more": "`lsblk -o NAME,SIZE,SERIAL` adds serial numbers you can match to drive labels.",
        "ex": "`lsblk -o NAME,SIZE,SERIAL`",
        "vs": "`lspci` lists PCI devices such as controllers.",
        "test": "Use it to check that a new drive appears."
      }
    ]
  },
  {
    "id": "rescue-instance",
    "term": "Rescue instance",
    "full": "Helper EC2 instance for repairs",
    "topic": "linux",
    "match": [
      "rescue instance"
    ],
    "short": "A temporary EC2 instance used to repair a broken one: attach the broken root volume to it as an extra disk, fix files, then move the volume back.",
    "more": "Stop the broken instance, detach its root volume, attach it to a rescue instance in the same Availability Zone, mount, fix, then reattach it with the original device name, such as `/dev/xvda`. The `AWSSupport-ExecuteEC2Rescue` runbook automates much of this.",
    "ex": "A typo in `/etc/fstab` stops boot. Mount the volume at `/mnt/rescue` (add `-o nouuid` for XFS from the same AMI), fix `/mnt/rescue/etc/fstab`, and move it back.",
    "test": "Unbootable or locked-out instance with an EBS root volume: rescue instance, same Availability Zone. Reattach with the original root device name, or the instance will not start.",
    "see": [
      "ec2-serial-console",
      "fstab",
      "ebs",
      "availability-zone"
    ],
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
    "from": [
      "aws-support-prep:rescue-instance"
    ]
  },
  {
    "id": "ec2-serial-console",
    "term": "EC2 serial console",
    "topic": "linux",
    "match": [
      "serial console"
    ],
    "short": "Text access to an EC2 instance's serial port, as if a keyboard and screen were attached. It works even when networking and SSH are broken.",
    "more": "It does not use the network, so security groups do not matter. It is off by default and must be allowed per account and Region. Linux login needs a password user, which AWS AMIs do not include.",
    "ex": "A bad `/etc/fstab` line drops the instance into emergency mode. Through the serial console you log in, fix the line and reboot, with no volume moves.",
    "vs": "The system log and screenshot are read-only; the serial console lets you type.",
    "test": "No SSH because of a boot or network fault: serial console if it is allowed, the instance is Nitro-based and a password user exists; otherwise a rescue instance.",
    "see": [
      "rescue-instance",
      "ec2-system-log",
      "grub",
      "fstab"
    ],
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
    "from": [
      "aws-support-prep:ec2-serial-console"
    ]
  },
  {
    "id": "ec2-system-log",
    "term": "Instance system log",
    "full": "EC2 console output",
    "topic": "linux",
    "match": [
      "system log",
      "console screenshot"
    ],
    "short": "The boot and kernel messages an EC2 instance printed to its serial port, readable from the EC2 console without logging in. A screenshot of the screen is also available.",
    "more": "In the EC2 console choose Actions, Monitor and troubleshoot, then Get system log or Get instance screenshot. From the CLI: `aws ec2 get-console-output` and `aws ec2 get-console-screenshot`. Both are read-only.",
    "ex": "The system log of an instance that failed its instance status check ends in emergency mode, after waiting for the `/data` device: a bad `/etc/fstab` line.",
    "test": "Instance will not boot or fails its instance status check: read the system log or screenshot first to find the failed step, then fix it through the serial console or a rescue instance.",
    "see": [
      "ec2-serial-console",
      "instance-status-check",
      "rescue-instance",
      "fstab"
    ],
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
    "from": [
      "aws-support-prep:ec2-system-log"
    ]
  },
  {
    "id": "cpu-credits",
    "term": "CPU credits",
    "full": "Burstable T instance CPU budget",
    "topic": "linux",
    "match": [
      "CPU credit"
    ],
    "short": "The budget that lets a burstable T instance, such as `t3.micro`, run above its baseline CPU level: it earns credits below the baseline and spends them above it.",
    "more": "In standard mode, a zero balance holds CPU at the baseline, so the instance slows but keeps running. In unlimited mode it keeps bursting, and sustained use costs extra. T3 and newer default to unlimited.",
    "ex": "A `t2.micro` web server slows every afternoon as CloudWatch `CPUCreditBalance` falls to zero. Move to a larger or non-burstable type, or use unlimited mode.",
    "test": "Burstable instance slow under steady load with `CPUCreditBalance` near zero: credits are exhausted. A performance limit, not an outage: it cannot explain a boot failure.",
    "see": [
      "ec2",
      "cloudwatch",
      "top"
    ],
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
    "from": [
      "aws-support-prep:cpu-credits"
    ]
  },
  {
    "id": "available-memory",
    "term": "Available memory",
    "topic": "linux",
    "match": [
      "available memory"
    ],
    "short": "An estimate of how much memory new programs can get without swapping.",
    "more": "It counts file cache that Linux can give back, so it is much larger than \"free\" on a healthy server.",
    "ex": "`free -m` shows 310 free and 11,100 available. The server has plenty of memory.",
    "vs": "\"Free\" is memory that is not used for anything.",
    "test": "Read \"available\", then swap activity, then the kernel log for the OOM killer.",
    "see": [
      "oom-killer"
    ],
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
    "from": [
      "support-interview:available-memory"
    ]
  },
  {
    "id": "selinux",
    "term": "SELinux",
    "topic": "linux",
    "match": [
      "SELinux"
    ],
    "short": "A second set of access rules in Linux that is checked after the normal file permissions.",
    "more": "Files and processes have labels, and a policy says which may work together. Denials appear as `avc: denied` in the audit log.",
    "ex": "nginx cannot read a new folder, even with mode 777, because the folder has the wrong label.",
    "vs": "`chmod` and `chown` change the normal permissions only.",
    "test": "`getenforce` shows the mode, `ls -Z` the labels, and `restorecon` sets the default label for the path. A folder in an unusual place needs a `semanage fcontext` rule first. Do not turn SELinux off.",
    "see": [],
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
    "from": [
      "support-interview:selinux"
    ]
  },
  {
    "id": "zombie-process",
    "term": "Zombie process",
    "topic": "linux",
    "match": [
      "zombie",
      "zombie process",
      "zombies"
    ],
    "short": "A process that has ended but is still listed, because its parent has not read its exit status.",
    "more": "It uses no memory or CPU, only an entry in the process table. `ps` shows state `Z`.",
    "ex": "300 zombies share one parent, a script that starts programs and never waits for them.",
    "vs": "A process in state `D` is alive and waiting, usually for a disk.",
    "test": "You cannot kill it. Fix or restart the parent.",
    "see": [],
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
    "from": [
      "support-interview:zombie-process"
    ]
  },
  {
    "id": "fork-exec",
    "term": "fork and exec",
    "topic": "linux",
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
    "match": [
      "fork and exec",
      "fork"
    ],
    "local": true,
    "short": "The two steps with which Linux starts a program: `fork` makes a copy of the running process, then `exec` replaces the copy with the new program.",
    "more": "The copy has its own PID, and its parent is the process that made it. It is cheap, because both share their memory until one of them writes. When the program ends, the parent collects its exit code.",
    "ex": "You type `ls`: the shell forks, the copy becomes `ls`, the shell waits and then shows the prompt again.",
    "vs": "A thread is not a new process. It works inside the same process and shares its memory.",
    "test": "`fork: Resource temporarily unavailable`: a limit on processes is reached. `Exec format error`: the program was built for another CPU type, or a script has no `#!` line.",
    "see": [
      "process",
      "pid",
      "zombie-process",
      "thread",
      "system-call"
    ],
    "from": [
      "linux-interview:fork-exec"
    ]
  },
  {
    "id": "thread",
    "term": "Thread",
    "topic": "linux",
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
    "match": [
      "thread"
    ],
    "local": true,
    "short": "A line of work inside a process. All threads of a process share its memory and its open files.",
    "more": "Each thread has its own stack, which is private memory for the function that it is running. Threads of one process can run on different CPUs at the same time.",
    "ex": "`top -H -p PID` shows the threads of one process. `ps -o pid,nlwp,cmd -p PID` shows how many there are, in the column `NLWP`.",
    "vs": "A process has its own memory, so it can't damage another process so easily.",
    "test": "One CPU at 100 percent and the others idle: probably one thread does all the work. More CPUs will not help.",
    "see": [
      "process",
      "fork-exec",
      "context-switch"
    ],
    "from": [
      "linux-interview:thread"
    ]
  },
  {
    "id": "virtual-memory",
    "term": "Virtual memory",
    "topic": "linux",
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
    "match": [
      "virtual memory"
    ],
    "short": "Each process sees its own private range of memory addresses. The kernel connects an address to real memory only when the process uses it.",
    "more": "Memory is handled in pages, usually 4 KiB each. Processes can't see each other's memory, and together they can reserve more than the server has.",
    "ex": "`ps aux` shows both sides: `VSZ` is what a process has reserved, `RSS` is what is really in memory.",
    "vs": "Swap is only one part of it: disk space for pages that have no room in memory.",
    "test": "A huge `VSZ` is not a problem. Look at `RSS`, and at `available` in `free -h`.",
    "see": [
      "rss",
      "page-fault",
      "swap",
      "available-memory"
    ],
    "from": [
      "linux-interview:virtual-memory"
    ]
  },
  {
    "id": "rss",
    "term": "RSS",
    "full": "Resident set size",
    "topic": "linux",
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
    "match": [
      "RSS",
      "VSZ",
      "resident set size"
    ],
    "short": "The part of a process that is really in memory now, without swap. The column `RSS` in `ps aux`, in KiB.",
    "more": "`VSZ` (virtual size) is everything that the process has reserved, and it can be much bigger. Shared libraries count in the RSS of every process that uses them, so the sum of all processes is higher than the real use.",
    "ex": "`ps aux --sort=-rss | head` shows the biggest processes first.",
    "test": "RSS that grows day after day and never falls: probably a memory leak in this program.",
    "see": [
      "virtual-memory",
      "oom-killer",
      "available-memory",
      "ps"
    ],
    "from": [
      "linux-interview:rss"
    ]
  },
  {
    "id": "page-fault",
    "term": "Page fault",
    "topic": "linux",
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
    "match": [
      "page fault"
    ],
    "short": "A process uses a page of memory that is not ready for it yet, so the kernel has to prepare it.",
    "more": "A minor fault needs no disk and is normal. A major fault has to read the page from the disk, which is slow.",
    "ex": "`sar -B 1` shows the major faults per second in the column `majflt/s`.",
    "test": "Many major faults together with busy swap: the server is short of memory.",
    "see": [
      "virtual-memory",
      "swap",
      "vmstat"
    ],
    "from": [
      "linux-interview:page-fault"
    ]
  },
  {
    "id": "context-switch",
    "term": "Context switch",
    "topic": "linux",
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
    "match": [
      "context switch"
    ],
    "short": "The CPU stops one task, saves its state, and goes on with another one.",
    "more": "This is normal and happens thousands of times per second. Each switch costs a little time, so a program with far too many threads can waste CPU on it.",
    "ex": "The column `cs` in `vmstat 1`.",
    "test": "The number alone says little. Compare it with a normal day.",
    "see": [
      "thread",
      "vmstat",
      "load-average"
    ],
    "from": [
      "linux-interview:context-switch"
    ]
  },
  {
    "id": "symbolic-link",
    "term": "Symbolic link",
    "full": "Soft link, symlink",
    "topic": "linux",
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
    "match": [
      "symbolic link",
      "symlink",
      "soft link"
    ],
    "short": "A small file that holds only the path of another file or folder.",
    "more": "It can point to a folder and to another file system. If the target is moved or deleted, the link stays and leads nowhere.",
    "ex": "`ls -l` shows it with an arrow: `current -> /srv/app/v42`. `readlink -f current` shows the real path.",
    "vs": "A hard link is a second name for the same file, not a pointer to a name.",
    "test": "`No such file or directory`, but `ls` shows the name: probably a broken link.",
    "see": [
      "hard-link",
      "inode"
    ],
    "from": [
      "linux-interview:symbolic-link"
    ]
  },
  {
    "id": "hard-link",
    "term": "Hard link",
    "topic": "linux",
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
    "match": [
      "hard link"
    ],
    "short": "A second name for the same file. Both names lead to the same inode, so they have the same content and the same rights.",
    "more": "The data is deleted only when the last name is gone and no process has the file open. A hard link can't point to a folder and can't go to another file system.",
    "ex": "`ls -li` shows the inode number first. Equal numbers in one file system: the same file.",
    "vs": "A symbolic link breaks when its target is deleted. A hard link does not.",
    "test": "You delete a big file, but no space comes back: another hard link or an open file may still hold it.",
    "see": [
      "symbolic-link",
      "inode",
      "rm",
      "lsof"
    ],
    "from": [
      "linux-interview:hard-link"
    ]
  },
  {
    "id": "suid",
    "term": "SUID and SGID",
    "full": "Set user ID, set group ID",
    "topic": "linux",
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
    "match": [
      "SUID",
      "SGID",
      "setuid"
    ],
    "short": "Flags on a program file. With SUID the program runs with the rights of the file's owner, with SGID with the rights of its group.",
    "more": "On a folder, SGID means something else: new files in it get the group of the folder. That is useful for a shared folder.",
    "ex": "`-rwsr-xr-x root /usr/bin/passwd`: a normal user can change their own password, although only root can write the password file.",
    "test": "The `s` in place of the `x` in `ls -l`. A program with SUID root that nobody knows is a security risk.",
    "see": [
      "file-permissions",
      "sticky-bit",
      "chmod"
    ],
    "from": [
      "linux-interview:suid"
    ]
  },
  {
    "id": "sticky-bit",
    "term": "Sticky bit",
    "topic": "linux",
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
    "match": [
      "sticky bit"
    ],
    "short": "A flag on a shared folder: everybody may create files there, but only the owner of a file, the owner of the folder and root may delete it.",
    "ex": "`drwxrwxrwt /tmp`: the `t` at the end is the sticky bit.",
    "test": "`/tmp` must have the rights 1777. If somebody changed them, many programs fail with `Permission denied`.",
    "see": [
      "file-permissions",
      "suid",
      "chmod"
    ],
    "from": [
      "linux-interview:sticky-bit"
    ]
  },
  {
    "id": "umask",
    "term": "umask",
    "topic": "linux",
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
    "match": [
      "umask"
    ],
    "short": "A number that takes rights away from every new file or folder.",
    "more": "Programs usually ask for 666 for a file and 777 for a folder. With the umask 022, the result is 644 and 755.",
    "ex": "`umask` shows the value of your shell. For a service, `UMask=` in the unit file sets it.",
    "test": "New files always have the wrong rights, but old files are fine: look at the umask of the program that makes them.",
    "see": [
      "file-permissions",
      "chmod"
    ],
    "from": [
      "linux-interview:umask"
    ]
  },
  {
    "id": "sudo",
    "term": "sudo",
    "topic": "linux",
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
    "match": [
      "sudo"
    ],
    "short": "Runs one command with the rights of another user, normally root, the user who may do everything.",
    "more": "The rules are in `/etc/sudoers` and `/etc/sudoers.d/`. Edit them only with `visudo`, which checks for mistakes before it saves.",
    "ex": "`sudo -l` shows what you may run. `sudo -u app cat FILE` tests if the user `app` can read a file.",
    "vs": "`su` opens a shell as another user and asks for that user's password. `sudo` normally asks for your own.",
    "test": "`sudo echo text > /etc/file` still fails: the `>` is done by your own shell, without the rights of root.",
    "see": [
      "file-permissions",
      "etc-passwd"
    ],
    "from": [
      "linux-interview:sudo"
    ]
  },
  {
    "id": "daemon",
    "term": "Daemon",
    "topic": "linux",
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
    "match": [
      "daemon"
    ],
    "local": true,
    "short": "A program that runs in the background and waits for work, such as a web server or `sshd`. Another word for a service.",
    "more": "The names often end in d: `sshd`, `crond`, `dockerd`. On a modern Linux system, systemd starts and watches them.",
    "ex": "`systemctl status sshd` (on Ubuntu 24.04 the name is `ssh`).",
    "test": "`systemctl daemon-reload` does not restart any daemon. systemd only reads its unit files again.",
    "see": [
      "systemd",
      "systemctl",
      "process"
    ],
    "from": [
      "linux-interview:daemon"
    ]
  },
  {
    "id": "systemd-target",
    "term": "Target (systemd)",
    "topic": "linux",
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
    "match": [
      "multi-user.target",
      "emergency mode",
      "rescue mode",
      "systemd target"
    ],
    "short": "A group of units that together make a state of the system. A server boots to `multi-user.target` (the services run, no desktop) or to `graphical.target`, which includes it.",
    "more": "`rescue.target` mounts the disks and starts only the most basic services. `emergency.target` gives only a shell on the console.",
    "ex": "`systemctl get-default` shows the target that is used at boot.",
    "vs": "In the past these states were called runlevels. Runlevel 3 is now `multi-user.target`.",
    "test": "`You are in emergency mode` in the system log: often a wrong line in `/etc/fstab`.",
    "see": [
      "systemd",
      "fstab",
      "ec2-serial-console"
    ],
    "from": [
      "linux-interview:systemd-target"
    ]
  },
  {
    "id": "systemd-timer",
    "term": "Timer (systemd)",
    "topic": "linux",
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
    "match": [
      "systemd timer"
    ],
    "short": "A unit that starts another unit at certain times. The modern way to do what cron does.",
    "more": "The output of the job is in the journal. With `Persistent=true`, a run that was missed while the server was off is done later.",
    "ex": "`systemctl list-timers` shows the last and the next run of every active timer.",
    "vs": "Cron is older and simpler, but it does not catch up on missed runs. Amazon Linux 2023 does not install it by default.",
    "test": "A job runs, but `crontab -l` is empty: look at the timers too.",
    "see": [
      "cron",
      "systemd",
      "journalctl"
    ],
    "from": [
      "linux-interview:systemd-timer"
    ]
  },
  {
    "id": "logrotate",
    "term": "logrotate",
    "topic": "linux",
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
    "match": [
      "logrotate",
      "log rotation"
    ],
    "short": "The tool that renames old logs, packs them, and deletes the oldest ones, so that logs do not fill the disk.",
    "more": "After the rename, the program must open a new file. That is why a rotation often sends a signal to the service, or uses `copytruncate`.",
    "ex": "On Ubuntu, `app.log` becomes `app.log.1`. On Amazon Linux 2023 it becomes `app.log-20261222`, with the date. With `compress`, old files end in `.gz`. `sudo logrotate -d /etc/logrotate.conf` only shows what it would do.",
    "test": "A service has a short problem every night at the same time: look at the rotation, and at what it runs afterwards.",
    "see": [
      "journalctl",
      "cron",
      "systemd-timer"
    ],
    "from": [
      "linux-interview:logrotate"
    ]
  },
  {
    "id": "journald",
    "term": "journald",
    "full": "systemd-journald",
    "topic": "linux",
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
    "match": [
      "journald",
      "systemd journal"
    ],
    "short": "The part of systemd that collects the log messages of the kernel and of all services in one place, the journal.",
    "more": "It limits its own size. On Amazon Linux 2023 and Ubuntu 24.04, the journal is only in memory if the folder `/var/log/journal` is missing, and then a reboot deletes it. Normally the folder exists. On Ubuntu 26.04 (systemd 259) the journal stays on disk by default. A service that writes too fast loses messages.",
    "ex": "You read it with `journalctl`.",
    "test": "Nothing in `/var/log/messages` on Amazon Linux 2023 is normal: use `journalctl`.",
    "see": [
      "journalctl",
      "systemd",
      "logrotate"
    ],
    "from": [
      "linux-interview:journald"
    ]
  },
  {
    "id": "cloud-init",
    "term": "cloud-init",
    "topic": "linux",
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
    "match": [
      "cloud-init"
    ],
    "short": "The program that sets up a cloud server at its first start: SSH keys, network, and your user data script.",
    "more": "By default the user data script runs only at the first boot of an instance, not after every restart.",
    "ex": "`cloud-init status --long` shows if it finished. The output of the script is in `/var/log/cloud-init-output.log`.",
    "test": "The script did not work: read this log first. `status: done` does not prove that every command in your script worked.",
    "see": [
      "user-data",
      "imds"
    ],
    "from": [
      "linux-interview:cloud-init"
    ]
  },
  {
    "id": "linux-namespace",
    "term": "Namespace (Linux)",
    "topic": "linux",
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
    "match": [
      "namespace",
      "PID namespace",
      "network namespace"
    ],
    "local": true,
    "short": "A wall around a process: it sees only its own list of processes, its own network and its own files.",
    "more": "There is one kind for each area, such as PID, network, mount, user and host name. A container is a process with its own namespaces.",
    "ex": "Inside a container, `ps aux` shows only its own processes. On the host you see all of them.",
    "vs": "A Kubernetes namespace is something else: a name for a group of objects in a cluster.",
    "test": "Namespaces decide what a process sees. Cgroups decide how much it may use.",
    "see": [
      "cgroup",
      "process"
    ],
    "from": [
      "linux-interview:linux-namespace"
    ]
  },
  {
    "id": "cgroup",
    "term": "cgroup",
    "full": "Control group",
    "topic": "linux",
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
    "match": [
      "cgroup"
    ],
    "short": "A group of processes with a budget: how much memory, CPU and disk traffic they may use together.",
    "more": "The memory limit of a container is a cgroup limit. When the container needs more, the kernel ends a process inside it, even if the host has plenty of free memory. New systems have only cgroup v2, the second version: systemd 258 (September 2025) removed v1, Ubuntu 26.04 has no v1, Amazon Linux 2023 uses v2, and since Kubernetes 1.35 the kubelet, the Kubernetes agent on each node, refuses to start on a v1 node by default.",
    "ex": "`docker run -m 512m` sets a memory limit. systemd puts every service into its own cgroup.",
    "vs": "Namespaces decide what a process sees. Cgroups decide how much it may use.",
    "test": "`Memory cgroup out of memory` in the kernel log: the group reached its own limit. The server may still have free memory.",
    "see": [
      "linux-namespace",
      "oom-killer",
      "systemd"
    ],
    "from": [
      "linux-interview:cgroup"
    ]
  },
  {
    "id": "lvm",
    "term": "LVM",
    "full": "Logical Volume Manager",
    "topic": "linux",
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
    "match": [
      "LVM",
      "logical volume",
      "volume group"
    ],
    "short": "A layer between the disks and the file systems. It puts disks into a pool (volume group) and cuts logical volumes out of it.",
    "more": "You can add a disk to the pool later and make a file system bigger while it is in use.",
    "ex": "`sudo pvs`, `sudo vgs` and `sudo lvs` show the disks, the pools and the volumes. `sudo lvextend -r` grows a volume together with its file system.",
    "test": "The EBS volume is bigger, but the file system is not, and `lsblk` shows the type `lvm`. If LVM is on a partition, use `growpart` first. Then `pvresize`, then `lvextend -r`.",
    "see": [
      "lsblk",
      "mount",
      "xfs-ext4"
    ],
    "from": [
      "linux-interview:lvm"
    ]
  },
  {
    "id": "xfs-ext4",
    "term": "XFS and ext4",
    "topic": "linux",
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
    "match": [
      "XFS",
      "ext4"
    ],
    "short": "The two most common Linux file systems. Amazon Linux 2023 uses XFS for its root disk, Ubuntu uses ext4.",
    "more": "Both can grow while they are in use. XFS grows with `xfs_growfs` and the folder, ext4 with `resize2fs` and the device. ext4 gets more inodes only when you make it bigger, XFS adds them as needed.",
    "ex": "`df -hT` shows the type of each file system.",
    "test": "`resize2fs` fails with `Bad magic number`: it is probably XFS, so use `xfs_growfs`.",
    "see": [
      "file-system",
      "inode",
      "growpart"
    ],
    "from": [
      "linux-interview:xfs-ext4"
    ]
  },
  {
    "id": "mkfs",
    "term": "mkfs",
    "topic": "linux",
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
    "match": [
      "mkfs"
    ],
    "short": "Creates a file system on an empty disk. Whatever was on the disk is lost.",
    "more": "For XFS it stops if it finds an old file system, and only `-f` overrides that. Never add `-f` before you have checked the disk.",
    "ex": "`sudo mkfs -t xfs /dev/nvme1n1`, after `lsblk -f` shows no `FSTYPE` and no partitions for this disk.",
    "test": "A volume from a snapshot already has a file system. Only mount it.",
    "see": [
      "mount",
      "fstab",
      "lsblk",
      "xfs-ext4"
    ],
    "from": [
      "linux-interview:mkfs"
    ]
  },
  {
    "id": "growpart",
    "term": "growpart",
    "topic": "linux",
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
    "match": [
      "growpart",
      "xfs_growfs",
      "resize2fs"
    ],
    "short": "Makes a partition bigger, so that it uses the new space of a disk that has grown.",
    "more": "It is the middle one of three steps: grow the EBS volume, grow the partition, grow the file system (`xfs_growfs` or `resize2fs`).",
    "ex": "`sudo growpart /dev/nvme0n1 1`: the disk, a space, and the number of the partition.",
    "test": "`df -h` still shows the old size after the volume has grown: look at `lsblk` to see which step is missing. A disk without a partition does not need this step.",
    "see": [
      "lsblk",
      "xfs-ext4",
      "df"
    ],
    "from": [
      "linux-interview:growpart"
    ]
  },
  {
    "id": "open-files-limit",
    "term": "Limit on open files",
    "full": "ulimit, nofile",
    "topic": "linux",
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
    "match": [
      "ulimit",
      "Too many open files",
      "LimitNOFILE"
    ],
    "short": "The most files and network connections that one process may have open at the same time.",
    "more": "For a service under systemd, only `LimitNOFILE=` in the unit counts. Without it, systemd gives a service 1024, and a program may raise that itself up to 524288 (`DefaultLimitNOFILE=1024:524288` in systemd-system.conf). `/etc/security/limits.conf` is for logins, cron and sudo, not for services. `ulimit -n` shows the limit of your own shell.",
    "ex": "`cat /proc/PID/limits` shows the limit of a running process. `sudo ls /proc/PID/fd | wc -l` shows how many it uses.",
    "test": "`Too many open files` only at busy times. Raise the limit, but also ask if the program forgets to close its connections.",
    "see": [
      "file-descriptor",
      "lsof",
      "systemd"
    ],
    "from": [
      "linux-interview:open-files-limit"
    ]
  },
  {
    "id": "sar",
    "term": "sar",
    "full": "System activity report, from the package sysstat",
    "topic": "linux",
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
    "match": [
      "sar",
      "sysstat"
    ],
    "short": "Shows saved numbers about CPU, memory, disk and network, also for yesterday.",
    "more": "By default, the server collects them every 10 minutes. The files are in `/var/log/sa` on Amazon Linux and in `/var/log/sysstat` on Ubuntu.",
    "ex": "`sar -q` shows the load of today, `sar -r` the memory, `sar -u` the CPU, `sar -n DEV` the network. For yesterday, add `-1`.",
    "vs": "`top` and `vmstat` show only this moment.",
    "test": "The server was slow last night: use `sar` with `-s` and `-e` for the time. It works only if the collection was on.",
    "see": [
      "top",
      "vmstat",
      "iostat"
    ],
    "from": [
      "linux-interview:sar"
    ]
  },
  {
    "id": "sysctl",
    "term": "sysctl",
    "topic": "linux",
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
    "match": [
      "sysctl"
    ],
    "short": "Reads and changes settings of the running kernel, such as limits for the network and the memory.",
    "more": "`sysctl -w` works only until the next reboot. To keep a value, write it into a file in `/etc/sysctl.d/`.",
    "ex": "`sysctl vm.swappiness` shows one value.",
    "test": "A kernel setting is back to the old value after a reboot: probably it is not in a `.conf` file in `/etc/sysctl.d/`.",
    "see": [
      "kernel",
      "proc"
    ],
    "from": [
      "linux-interview:sysctl"
    ]
  },
  {
    "id": "core-dump",
    "term": "Core dump",
    "topic": "linux",
    "topics": [
      "linux"
    ],
    "roles": [
      "support",
      "devops"
    ],
    "imp": {
      "support": "skip",
      "devops": "skip"
    },
    "match": [
      "core dump",
      "coredump"
    ],
    "short": "A copy of the memory of a program at the moment when it crashed, for a developer to read.",
    "more": "Signals such as SIGSEGV (a wrong memory access) and SIGABRT make one, if the limits allow it. It can be very big, and it can hold secrets.",
    "ex": "On a system with systemd-coredump, `coredumpctl list` shows them.",
    "test": "`signal=SEGV` in `systemctl status`, or exit code 139 (128 + 11): a mistake in the program, not in the server.",
    "see": [
      "signal",
      "exit-status"
    ],
    "from": [
      "linux-interview:core-dump"
    ]
  },
  {
    "id": "shebang",
    "term": "Shebang",
    "full": "The first line of a script, #!",
    "topic": "linux",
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
    "match": [
      "shebang"
    ],
    "short": "The first line of a script, such as `#!/bin/bash`. It tells the kernel which program reads the script.",
    "more": "On Ubuntu, `/bin/sh` is dash, a smaller shell that does not know all features of bash. On Amazon Linux it is bash.",
    "ex": "`#!/usr/bin/env python3` takes the first Python 3 in the `PATH`.",
    "test": "`required file not found`, `bad interpreter` or `No such file or directory`, but the script is there: the program in the first line is missing, or the file has Windows line ends.",
    "see": [
      "path-variable",
      "exit-status"
    ],
    "from": [
      "linux-interview:shebang"
    ]
  },
  {
    "id": "environment-variable",
    "term": "Environment variable",
    "topic": "linux",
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
    "match": [
      "environment variable"
    ],
    "short": "A name with a value that a program gets when it starts, for example `DB_HOST` or `PATH`.",
    "more": "A program gets a copy from the process that starts it. So a change in your shell does not reach a service that is already running, and cron and systemd do not read your login settings.",
    "ex": "`sudo cat /proc/PID/environ | tr '\\0' '\\n'` shows what a running process got at its start.",
    "test": "It works in your shell, but not as a service, in cron or in a container: compare the environment variables first.",
    "see": [
      "path-variable",
      "cron",
      "systemd"
    ],
    "from": [
      "linux-interview:environment-variable"
    ]
  },
  {
    "id": "package-manager",
    "term": "dnf and apt",
    "full": "Package managers",
    "topic": "linux",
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
    "match": [
      "dnf",
      "apt",
      "package manager"
    ],
    "short": "The tools that install and update software: `dnf` on Amazon Linux 2023 and Red Hat, `apt` on Ubuntu and Debian.",
    "more": "They download packages from a repository (a server with packages) and also install what a package needs.",
    "ex": "`sudo dnf history` and `/var/log/apt/history.log` show what was installed, and when.",
    "test": "Amazon Linux 2023 stays on one release of the repository. So `dnf` can say `Nothing to do` although newer packages exist: use `dnf check-release-update`.",
    "see": [
      "kernel"
    ],
    "from": [
      "linux-interview:package-manager"
    ]
  },
  {
    "id": "apparmor",
    "term": "AppArmor",
    "topic": "linux",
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
    "match": [
      "AppArmor"
    ],
    "short": "An extra security layer on Ubuntu. A profile says which files and rights one program may use.",
    "ex": "`sudo aa-status` shows the profiles. `sudo dmesg | grep DENIED` shows what was blocked.",
    "vs": "SELinux does the same job on Amazon Linux and Red Hat, but it works with labels on files.",
    "test": "The file rights are fine, but the program still gets `Permission denied`: look here on Ubuntu, and at SELinux on Red Hat. On Amazon Linux 2023, SELinux only logs by default.",
    "see": [
      "selinux",
      "file-permissions"
    ],
    "from": [
      "linux-interview:apparmor"
    ]
  },
  {
    "id": "ec2-instance-connect",
    "term": "EC2 Instance Connect",
    "topic": "linux",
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
    "match": [
      "EC2 Instance Connect"
    ],
    "short": "Logs you in to an instance from the AWS console without your own key file. AWS puts a temporary public key on the instance for 60 seconds.",
    "more": "It still uses SSH, so port 22 must be open, for the address range of the service or for your own address. IAM decides who may use it.",
    "vs": "Session Manager needs no open port and no SSH. The serial console works even if the network is broken.",
    "test": "It is no help if `sshd` does not run or the network is broken.",
    "see": [
      "ssh",
      "session-manager",
      "ec2-serial-console",
      "authorized-keys"
    ],
    "from": [
      "linux-interview:ec2-instance-connect"
    ]
  },
  {
    "id": "ntp",
    "term": "NTP and chrony",
    "full": "Network Time Protocol",
    "topic": "linux",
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
    "match": [
      "NTP",
      "chrony",
      "chronyc"
    ],
    "short": "NTP keeps the clock of a server right. `chrony` is the program that does it on Amazon Linux and on new Ubuntu versions.",
    "more": "On EC2, the Amazon Time Sync Service answers at `169.254.169.123`, without internet access.",
    "ex": "`chronyc sources -v` shows the time servers. `timedatectl` shows if the clock is in sync.",
    "test": "`Signature expired` from an AWS API, or a certificate that is `not yet valid`, on one server only: check its clock.",
    "see": [
      "systemd"
    ],
    "from": [
      "linux-interview:ntp"
    ]
  },
  {
    "id": "immutable-file",
    "term": "Locked file (immutable)",
    "topic": "linux",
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
    "match": [
      "chattr",
      "lsattr",
      "immutable"
    ],
    "local": true,
    "short": "A file with the attribute `i`. Nobody can change, rename or delete it, not even root.",
    "more": "`lsattr FILE` shows the attributes. `chattr -i FILE` takes the lock away, and `chattr +i FILE` sets it. Admins use it to protect important settings.",
    "ex": "`rm: cannot remove 'app.conf': Operation not permitted`, although you are root.",
    "vs": "Normal rights such as 644: root does not need them. `Read-only file system`: then the whole disk is protected, not one file.",
    "test": "Root gets `Operation not permitted` on one file only: check it with `lsattr`.",
    "see": [
      "file-permissions",
      "inode",
      "chmod"
    ],
    "from": [
      "linux-interview:immutable-file"
    ]
  },
  {
    "id": "background-job",
    "term": "Background job",
    "topic": "linux",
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
    "match": [
      "nohup",
      "background job"
    ],
    "short": "A command that works while you go on typing. You start it with `&` at the end of the line.",
    "more": "Ctrl+Z stops the running command for now, `bg` lets it go on in the background, and `fg` brings it back. When your SSH connection breaks, the shell sends SIGHUP to its jobs, and most of them end. `nohup` or `tmux` protects them.",
    "ex": "`nohup ./copy.sh > copy.log 2>&1 &`",
    "vs": "A service of systemd needs no login, and it can start again by itself.",
    "test": "A long job ends when the SSH connection breaks: it was tied to the terminal.",
    "see": [
      "signal",
      "stdout-stderr",
      "systemd"
    ],
    "from": [
      "linux-interview:background-job"
    ]
  },
  {
    "id": "systemd-resolved",
    "term": "systemd-resolved",
    "topic": "linux",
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
    "match": [
      "systemd-resolved",
      "resolvectl"
    ],
    "short": "A local service on many Linux systems, such as Ubuntu, that answers the DNS questions of programs and passes them on to the real DNS servers.",
    "more": "It listens on `127.0.0.53`. In the setup that its manual recommends, `/etc/resolv.conf` is a link to a file that the service keeps, and that file names only this local address. `resolvectl status` shows the DNS servers in use, for the whole machine and for each network interface.",
    "ex": "`resolvectl query db.example.com` asks through the service. `dig @169.254.169.253 db.example.com` asks the VPC's DNS server directly, without the service.",
    "vs": "`/etc/resolv.conf` is only the file that programs read. When the service keeps it, change the DNS settings of the network, not the file.",
    "test": "`/etc/resolv.conf` shows only `127.0.0.53`, so it does not tell you the real DNS server: run `resolvectl status`.",
    "see": [
      "resolv-conf",
      "dig",
      "etc-hosts",
      "vpc-resolver"
    ],
    "from": [
      "linux-interview:systemd-resolved"
    ]
  },
  {
    "id": "linux-group",
    "term": "Group (Linux)",
    "topic": "linux",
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
    "match": [
      "supplementary group",
      "group membership",
      "Linux group"
    ],
    "short": "A named set of users. Every file has one owner and one group, and the rights of the group apply to all its members.",
    "more": "A process inherits its groups from the process that started it, and the list is read when the user logs in. So after `usermod -aG`, a session that is already open keeps the old list.",
    "ex": "`id alice` shows the new group, but `id` in the open session of that user does not. A new login, or `newgrp devs` in that shell, gives the new group.",
    "vs": "The primary group is the one in `/etc/passwd`. The other groups of a user are called supplementary groups.",
    "test": "A user was added to one group and lost the rights of the others: `usermod -G` without `-a` takes the user out of every group that is not in the list. Use `usermod -aG GROUP USER`.",
    "see": [
      "file-permissions",
      "etc-passwd",
      "sudo",
      "chmod"
    ],
    "from": [
      "linux-interview:linux-group"
    ]
  },
  {
    "id": "shell",
    "term": "Shell",
    "topic": "linux",
    "local": true,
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
    "match": [
      "shell",
      "login shell"
    ],
    "short": "The program that reads the commands you type and starts them, such as `bash`.",
    "more": "For a name without a slash, bash looks for a function, then for a built-in command such as `cd`, and then in each folder of `PATH`. Aliases are replaced before that, when the line is read. A program then runs in a new process, and the shell waits for its exit status.",
    "ex": "`type cd` prints `cd is a shell builtin`. `type python3` prints `python3 is /usr/bin/python3`.",
    "vs": "The terminal is the window that shows the text. The shell is the program inside it that reads your commands.",
    "test": "Exit status 127: the shell did not find the command. 126: it found the file but can't run it, for example because the file has no execute right.",
    "see": [
      "path-variable",
      "fork-exec",
      "exit-status",
      "special-parameters"
    ],
    "from": [
      "linux-interview:shell"
    ]
  },
  {
    "id": "orphan-process",
    "term": "Orphan process",
    "topic": "linux",
    "match": ["orphan", "orphan process", "orphans"],
    "short": "A process that is still running after its parent has ended.",
    "more": "The kernel gives it a new parent: PID 1, or a closer process that marked itself as a subreaper. The new parent collects its exit status when it ends.",
    "ex": "A script starts a backup in the background and exits. The backup goes on, and `ps -o ppid` shows 1 as its parent.",
    "vs": "A zombie has already ended and waits for its parent. An orphan is alive and has lost its parent.",
    "test": "A container whose app runs as PID 1 inherits the orphans. If the app never collects them, they turn into zombies; `docker run --init` adds a first process that does.",
    "see": ["zombie-process", "pid", "fork-exec"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "from": ["linux-bank-2026-12-23:orphan-process"]
  },
  {
    "id": "signal-mask",
    "term": "Signal mask",
    "topic": "linux",
    "match": ["signal mask", "blocked signal", "blocked signals"],
    "short": "The set of signals that a thread blocks for now. A blocked signal is not lost: it waits as pending until it is unblocked.",
    "more": "Each thread has its own mask. A child made by fork gets a copy of the parent's mask, and exec keeps it. SIGKILL and SIGSTOP can't be blocked.",
    "ex": "`grep SigBlk /proc/PID/status` shows `0000000000004000`: bit 15 counted from 1, SIGTERM, is blocked, so `kill PID` seems to do nothing.",
    "vs": "An ignored signal is thrown away when it arrives. A blocked one is kept and delivered later.",
    "test": "A process does not react to SIGTERM: read `SigBlk`, `SigIgn` and `SigCgt` in `/proc/PID/status` to see whether it is blocked, ignored or caught.",
    "see": ["signal", "sigterm", "sigkill"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "from": ["linux-bank-2026-12-23:signal-mask"]
  },
  {
    "id": "interrupt",
    "term": "Interrupt",
    "topic": "linux",
    "local": true,
    "match": ["interrupt", "interrupts", "hardware interrupt", "IRQ"],
    "short": "A signal from hardware, such as a network card, a disk or the timer, that makes the CPU stop and run kernel code for that device.",
    "more": "`/proc/interrupts` counts them per CPU and per device. The `in` column of `vmstat` is the number per second, the clock included.",
    "ex": "All interrupts of a busy network card land on CPU 0, so CPU 0 is at 100 percent in the kernel while the other CPUs are idle.",
    "vs": "A Linux signal, such as SIGTERM, goes from the kernel to a process. An interrupt goes from hardware to the kernel.",
    "test": "One CPU is busy in the kernel and the others are idle: compare the rows of `/proc/interrupts` across the CPUs. `mpstat -P ALL 1` shows `%irq` and `%soft` for each CPU.",
    "see": ["signal", "vmstat", "kernel"],
    "topics": ["linux", "osbasics", "netdeep"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "from": ["linux-bank-2026-12-23:interrupt"]
  },
  {
    "id": "page-cache",
    "term": "Page cache",
    "topic": "linux",
    "match": ["page cache", "file cache", "buff/cache"],
    "short": "Memory that Linux uses to keep copies of file contents, so the next read does not need the disk.",
    "more": "It uses memory that programs do not need, and gives it back when they do. That is why `free` is low on a healthy server and `available` is the number to watch. File data that was written but not yet saved to disk is called dirty.",
    "ex": "The first `grep` through a 2 GB log takes 20 seconds, the second one 1 second, because the file is now in the page cache.",
    "vs": "Swap moves program memory to disk. The page cache keeps disk data in memory.",
    "test": "`free -h` shows `buff/cache` large and `available` still high: no memory problem.",
    "see": ["free", "available-memory", "swap", "swappiness"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "more", "devops": "more" },
    "from": ["linux-bank-2026-12-23:page-cache"]
  },
  {
    "id": "swappiness",
    "term": "Swappiness",
    "full": "vm.swappiness",
    "topic": "linux",
    "match": ["swappiness", "vm.swappiness"],
    "short": "A kernel setting from 0 to 200 that says how expensive swapping is compared with dropping file cache. The default is 60.",
    "more": "100 means both cost the same. A lower value keeps program memory in RAM longer and drops cache first. It is a preference, not a switch that turns swap off.",
    "ex": "MongoDB's production notes ask for `vm.swappiness` 0 or 1, and 1 when other software runs on the same server, so the database is not swapped out.",
    "vs": "`swapoff` removes swap. Swappiness only changes how willing the kernel is to use it.",
    "test": "`sysctl vm.swappiness` shows the value. Change it for good in a file under `/etc/sysctl.d/`.",
    "see": ["swap", "sysctl", "page-cache"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "from": ["linux-bank-2026-12-23:swappiness"]
  },
  {
    "id": "transparent-huge-pages",
    "term": "Transparent huge pages",
    "full": "THP",
    "topic": "linux",
    "match": ["transparent huge pages", "THP", "huge pages", "hugepages"],
    "short": "A kernel feature that uses big memory pages, such as 2 MB instead of 4 KB on x86, without the program asking, so the CPU needs fewer lookups.",
    "more": "It can speed up programs with much memory, but it can also use more memory and make some page faults slower. The modes are `always`, `madvise` (only where the program asks) and `never`.",
    "ex": "MongoDB 7.0 and older say to turn THP off. MongoDB 8.0 and later say to turn it on, except on PPC64LE and s390x. Same product, opposite advice, so check the version.",
    "test": "`cat /sys/kernel/mm/transparent_hugepage/enabled` shows the mode in brackets, such as `[madvise]`.",
    "see": ["virtual-memory", "page-fault"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "from": ["linux-bank-2026-12-23:transparent-huge-pages"]
  },
  {
    "id": "vfs",
    "term": "VFS",
    "full": "Virtual file system",
    "topic": "linux",
    "match": ["VFS", "virtual file system", "dentry cache"],
    "short": "The layer in the kernel that gives every file system the same interface, so `open`, `read` and `write` work the same on ext4, XFS, NFS or `/proc`.",
    "more": "It also keeps the dentry cache, which maps paths to files, so a path does not have to be read from disk each time.",
    "ex": "`cat /proc/loadavg` reads a file that exists on no disk. The VFS passes the read to procfs, which makes the text on the spot.",
    "see": ["file-system", "inode", "file-descriptor", "proc"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "from": ["linux-bank-2026-12-23:vfs"]
  },
  {
    "id": "open-file-description",
    "term": "Open file description",
    "topic": "linux",
    "match": ["open file description", "open file table"],
    "short": "The kernel's record of one `open` call: the current position in the file and the mode, such as read only or append. File descriptors point to it.",
    "more": "After fork or `dup`, two descriptors point to the same description and share one position. Two separate `open` calls make two descriptions with their own positions.",
    "ex": "`cmd > log 2>&1` makes descriptor 2 a copy of 1, so both write through one description and their lines don't overwrite each other.",
    "vs": "A file descriptor is the number in one process. The inode is the file itself. The open file description sits between them.",
    "see": ["file-descriptor", "inode", "redirection"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "from": ["linux-bank-2026-12-23:open-file-description"]
  },
  {
    "id": "listen-backlog",
    "term": "Listen backlog",
    "topic": "linux",
    "local": true,
    "match": ["listen backlog", "backlog", "accept queue", "somaxconn"],
    "short": "The queue of new TCP connections that finished the handshake and wait for the program to accept them.",
    "more": "The program asks for a length when it calls `listen`, and the kernel caps it at `net.core.somaxconn`, 4096 on kernels since 5.4 and 128 before. When the queue is full, Linux by default ignores new connections instead of refusing them, and clients retry.",
    "ex": "During a traffic spike, new connections take an extra 1 to 3 seconds while CPU is low: the app accepts too slowly, the queue overflows, and the handshakes are retried.",
    "test": "`sysctl net.core.somaxconn` shows the cap. The app's own backlog setting must be raised too.",
    "see": ["socket", "ss", "sysctl"],
    "topics": ["linux", "netdeep", "k8s"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "from": ["linux-bank-2026-12-23:listen-backlog"]
  },
  {
    "id": "kernel-thread",
    "term": "Kernel thread",
    "topic": "linux",
    "match": ["kernel thread", "kernel threads", "kworker", "ksoftirqd"],
    "short": "A task that the kernel runs for its own work. It has no command line, so `ps` shows its name in square brackets, such as `[kworker/0:1]`.",
    "more": "kworker threads run queued kernel work requests, and ksoftirqd runs softirq handlers when they are under heavy load. State `I` in ps is an idle kernel thread.",
    "ex": "`[kworker/2:1]` high in `top`: the cause is what keeps the kernel busy, such as a device or the disk, not a program you can restart.",
    "vs": "A user process runs a program in user mode, in its own memory. A kernel thread runs only kernel code.",
    "see": ["kernel", "system-call", "context-switch"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "more" },
    "from": ["infra-bank-2026-12-23:kernel-thread"]
  },
  {
    "id": "nfs",
    "term": "NFS",
    "full": "Network File System",
    "topic": "linux",
    "match": ["NFS", "nfs4"],
    "short": "A way to mount a folder from a server over the network, so that it looks like a local folder on each client.",
    "more": "By default a mount is `hard`: a request is retried until the server answers, so programs wait while it is away. Over TCP the client waits 60 seconds (`timeo=600`) and tries twice before it logs \"server not responding\". The read and write sizes are agreed with the server, and `/proc/mounts` shows the real values.",
    "ex": "`nfsiostat 5 /mnt/share` shows, for reads and writes, avg RTT (the network and the server) and avg exe (the whole time).",
    "vs": "SMB is the Windows way to share folders.",
    "test": "`findmnt -t nfs4,nfs` lists the NFS mounts and the options in effect.",
    "see": ["mount", "fstab", "smb"],
    "topics": ["linux"],
    "roles": ["support", "devops"],
    "imp": { "support": "less", "devops": "less" },
    "from": ["infra-bank-2026-12-23:nfs"]
  },
  {
    "id": "pxe",
    "term": "PXE",
    "full": "Preboot Execution Environment",
    "topic": "linux",
    "match": [
      "PXE",
      "network boot"
    ],
    "short": "A server starts from the network and not from its own disk.",
    "more": "DHCP gives it an address and the name of a boot file, TFTP delivers the file, and the file starts the installer, for example.",
    "ex": "Forty new servers start from the network and install themselves with the same answer file.",
    "vs": "With virtual media, the BMC shows one server a disc image. PXE is for many servers.",
    "test": "It stops before the address: cable, VLAN or DHCP. It stops after it: name of the file or TFTP.",
    "see": [
      "dhcp",
      "bios-uefi",
      "answer-file",
      "bmc"
    ],
    "topics": [
      "linux",
      "linuxnet",
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  },
  {
    "id": "answer-file",
    "term": "Answer file",
    "full": "",
    "topic": "linux",
    "match": [
      "answer file",
      "answer files",
      "Kickstart",
      "autoinstall"
    ],
    "short": "A file with the answers to everything that an installer asks, so that nobody has to type.",
    "more": "It names the disks, the network, the users and the packages. Red Hat calls it Kickstart, Ubuntu calls it autoinstall.",
    "ex": "One Kickstart file on a server, and a hundred machines that read it during the installation.",
    "vs": "An image is a finished copy of a system. An answer file describes how to install one.",
    "test": "Check it on one server first. A mistake in the file goes to all of them.",
    "see": [
      "pxe"
    ],
    "topics": [
      "linux",
      "linuxnet",
      "hardware"
    ],
    "roles": [
      "dc-tech"
    ],
    "imp": {
      "dc-tech": "more"
    },
    "from": [
      "research/72-plan-review-datacenter-program.md"
    ]
  }
]);
