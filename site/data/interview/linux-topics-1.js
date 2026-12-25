// Linux interview guide, part 3a: topics on starting, running, files and disks.
// basis: 'work' ties the answer to real experience, 'bridge' says honestly that it is not done yet, 'know' is plain knowledge.
(function () {
  var G = window.INTERVIEW.linux;
  G.topicGroups = [
    { id: "run", title: "How Linux starts and runs" },
    { id: "disk", title: "Files and disks" },
    { id: "cpu", title: "CPU and memory" },
    { id: "net", title: "Networking on the server" },
    { id: "logs", title: "Logs and scheduled jobs" },
    { id: "ec2", title: "Linux on EC2" },
    { id: "box", title: "Containers" }
  ];
  G.topics = (G.topics || []).concat([
    // ------------------------------------------------------------ how Linux starts and runs
    { id: "boot", group: "run", imp: "more", title: "Boot: from power on to login", diagram: "linux-boot",
      terms: ["grub", "initramfs", "kernel-panic", "status-check", "ec2-system-log", "rescue-instance", "bios-uefi"],
      why: "More important: the boot is the most named Linux theme in AWS support interviews, in 10 of the 16 reports that we counted. Two first-hand AWS reports also name the follow-up: what to do when it fails. A 2026 prep guide to Meta's production engineer screen lists the path from power on to the login too.",
      what: "The boot is the chain of steps that takes a server from power on to a login. The firmware starts GRUB (the boot loader), GRUB loads the kernel (the core of Linux) and the initramfs (a small temporary system that finds the real root disk), and then systemd, the first process, starts the services. [[m-bootup]]",
      more: [
        { title: "An instance that does not come back: what to do", items: ["Look at the status checks first, because a failed system check means the problem is on the AWS side.", "Before any stop, check for instance store disks, because a stop erases them, and the public IP can change.", "Read the last lines of the system log, even if the instance check is green: they show how far the boot came.", "A kernel panic about the root file system points to the kernel or its initramfs, and a failed dependency for local file systems points to fstab.", "Repair it through the serial console if it and a root password were prepared before; if not, stop the instance and attach its root volume to a helper instance in the same Availability Zone.", "Take a snapshot of the root volume first, and then follow the AWS guide step by step."] }
      ],
      short: "Linux starts in a fixed order. The firmware, a small program built into the machine, checks the hardware and starts the boot loader, GRUB. GRUB loads the kernel, the core of Linux, and the initramfs, a small system in memory with the drivers for the real disk. The kernel starts systemd as process 1, which mounts the disks in `/etc/fstab` and starts the services. When a boot fails on EC2, the last lines of the system log show which step stopped.",
      points: ["The firmware, BIOS or UEFI, checks the hardware and starts the boot loader, GRUB.", "GRUB loads the kernel and the initramfs into memory.", "The initramfs has the drivers that the kernel needs to find the real root disk, for example NVMe or LVM.", "The kernel starts systemd as process 1, and systemd starts many services at the same time until the default target is reached.", "On EC2, I read the last lines of the system log to see where the boot stopped."],
      breaks: [
        "After a kernel update, the new kernel or its initramfs does not work. The boot log ends with a kernel panic (the kernel stops), often `VFS: Unable to mount root fs on unknown-block`. [[ec2-trouble-inst kc-panic]]",
        "A disk in `/etc/fstab` (the list of disks that Linux mounts at boot) is missing or wrong. The boot stops in emergency mode, a small repair shell without the normal services. [[kc-emergency m-systemdspecial]]",
        "The root disk is full, or its file system is damaged. [[kc-status ec2-status]]",
        "The instance was changed to a Nitro type (the newer EC2 platform), but the disk driver (NVMe) or the network driver (ENA) is missing. [[kc-nitroboot]]"
      ],
      cmds: [
        { c: "aws ec2 get-console-output --instance-id ID --latest --output text", m: "The boot messages. The last lines show how far the boot came. `--latest` works only on Nitro types. On older types, leave it out. [[v-cliconsole ec2-consoleout]]" },
        { c: "systemctl --failed", m: "The services that failed in this boot. [[m-systemctl]]" },
        { c: "journalctl -b -1 -p err", m: "The errors of the boot before this one, if the log is kept on disk. [[m-journalctl]]" },
        { c: "uname -r", m: "The kernel that runs now. Compare it with the one you expect. [[m-uname]]" }
      ],
      next: [
        { q: "An EC2 instance does not come back after a reboot. How do you find out where the boot stopped?", a: "I can't log in, so I start outside. A failed system status check is on the AWS side, and a stop and start usually moves the instance to a new host. If that check passed, the last lines of the system log show how far the boot came. A kernel panic about the root file system points to the kernel or its initramfs, and a failed dependency for local file systems points to `/etc/fstab`." },
        { q: "The console says: `Cannot open access to console, the root account is locked`. What now?", a: "The boot stopped in emergency mode, so I repair the disk from another instance. The repair shell wants the password of root, and on Amazon Linux root has none, so it stays closed. Stop the instance, attach its root volume to a rescue instance, and correct the file there. The runbook `AWSSupport-ExecuteEC2Rescue` can help, too, but not with an encrypted root volume. [[n-sulogin kc-emergency x-ec2rescue]]" }
      ],
      deep: [
        "**What is the initramfs good for?** The root disk may need a driver, or it lies on LVM or on an encrypted disk. The kernel can't read it yet. The initramfs is a small system in memory with exactly these drivers and tools. It mounts the real root disk and then hands over. [[m-bootup n-dracut]]",
        "**What is the difference between rescue mode and emergency mode?** Rescue mode mounts the file systems and starts the most basic services. Emergency mode gives you only a shell on the console. Linux goes there by itself when a required file system can't be checked or mounted. [[m-systemdspecial kc-emergency]]",
        "**Can another user open the emergency shell, and what is different on Ubuntu?** No, the shell wants the password of root, so a normal user with a password does not help. On Ubuntu you do not see the message about a locked root account: press Enter on the serial console, and you are root. [[n-sulogin f-utilch]]",
        "**The server boots, but it takes five minutes. How do you find out why?** `systemd-analyze blame` lists the services by the time they needed. `systemd-analyze critical-chain` shows which ones the others had to wait for. [[m-analyze]]",
        "**What is the difference between BIOS and UEFI, and what does Secure Boot add?** BIOS is the older kind of firmware. UEFI is the newer one, and it starts a boot program from a small FAT32 partition, the EFI system partition, on a GPT disk. Secure Boot is a UEFI feature: the firmware checks the signature of each boot program and driver against a list of trusted keys, and a list of revoked ones, and refuses anything unsigned or revoked. On most Linux systems the first program is shim, a small boot loader signed by Microsoft. shim checks GRUB with a key built into it, and GRUB asks shim to check the kernel. That stops malware that hides in the boot chain. On EC2, Secure Boot needs the boot mode `uefi`; Graviton types boot with UEFI by default, and Intel and AMD types with legacy BIOS. [[ms-esp ms-secureboot x-shim ms-sbcerts ec2-uefi ec2-bootmode]]"
      ],
      q: "Walk me through the Linux boot.",
      a: "Linux starts in a fixed order, and each step hands over to the next. First the firmware, BIOS or UEFI, checks the hardware, finds the disk and starts the boot loader, GRUB. GRUB loads the kernel and the initramfs into memory. The initramfs is a small system with the drivers that the kernel needs to find the real root disk, for example NVMe or LVM. When the root disk is mounted, systemd starts as process 1. It mounts the disks in /etc/fstab, brings up the network and starts the services, many at the same time, until the default target is reached. Then you can log in. If a boot fails, I ask which step was the last one that worked. On EC2, I read the end of the system log: a kernel panic about the root file system points to the kernel or its initramfs, and a failed dependency for local file systems points to fstab.",
      basis: "know", s: "ec2-status ec2-stopstart ec2-trouble-inst ec2-serial-access kc-emergency kc-panic m-bootup m-systemdspecial youtube-watch" },

    { id: "systemd", group: "run", imp: "more", title: "systemd: services and targets",
      terms: ["systemd", "systemctl", "systemd-target", "daemon", "pid"],
      why: "More important: a service that is down is named in 7 of 17 reports from similar jobs and in 2 of 16 AWS support reports. A junior DevOps interview (2025) also asked for a script that restarts a stopped service. This answer explains the case \"it worked until the server restarted\".",
      what: "systemd is the first process that the kernel starts (PID 1), and it starts, stops and watches all services. A unit file describes one unit, mostly a service, but also a timer or a mount; a target is a named group of units, such as `multi-user.target`, the normal state of a server. [[m-bootup m-systemdunit m-systemdspecial]]",
      short: "Running means the service is active now; enabled means systemd will start it at the next boot. The two are independent, so a service that somebody started by hand can be gone after a reboot. I check with `systemctl status` and `systemctl is-enabled`, and `systemctl enable --now` sets both at once.",
      points: ["Running means that the service is active now.", "Enabled means that systemd starts it at the next boot.", "The two are independent, so a service started by hand can be gone after a reboot.", "`systemctl status` shows if it runs, and `systemctl is-enabled` shows if it starts at boot.", "`systemctl enable --now` fixes it: it starts the service and enables it."],
      breaks: [
        "The service was started but never enabled, so it is gone after a reboot. [[m-systemctl]]",
        "The program path in the unit file is wrong, or the file is not executable. The status shows `203/EXEC`. [[m-systemdexec]]",
        "Somebody edited the unit file, but systemd still uses the old version. Run `sudo systemctl daemon-reload` and then restart the service, because the running one keeps the old settings. [[m-systemctl]]",
        "The service crashes again and again. After 5 starts in 10 seconds, systemd stops trying by default. [[y-sysconf]]",
        "The service starts before the thing it needs. `Requires=` does not set an order. `After=` does. [[m-systemdunit]]"
      ],
      cmds: [
        { c: "systemctl status NAME", m: "Running or failed, the exit code and the last log lines. [[m-systemctl]]" },
        { c: "journalctl -u NAME -b", m: "Everything this service logged since the last boot. [[m-journalctl]]" },
        { c: "systemctl is-enabled NAME", m: "`enabled` means that it starts at boot. [[m-systemctl]]" },
        { c: "systemctl cat NAME", m: "The unit file with all its overrides (small extra files that change single settings). [[m-systemctl]]" }
      ],
      next: [
        { q: "What is the difference between `reload` and `restart`?", a: "`reload` asks the running service to read its own config again, for example nginx. Running requests are finished first. `restart` stops the service and starts it again. Not every service can reload. [[m-systemctl t-ngxctl]]" },
        { q: "A service crashes again and again. Does systemd try forever?", a: "Without the line `Restart=`, it does not start it again at all. With it, systemd gives up after 5 starts in 10 seconds (the default), and the unit is `failed`. With a long pause such as `RestartSec=5`, this limit is never reached, and it tries forever. Find the reason in `journalctl -u NAME`, repair it, then start it. [[m-systemdservice y-sysconf m-systemctl]]" },
        { q: "A service is down. What steps do you take?", a: "`systemctl status NAME` shows if it failed, the exit code and the last log lines. `journalctl -u NAME -n 50` shows more of its log. Read the first error, because the later ones often follow from it, and fix that before you restart: a wrong line in the config, a port that is taken, a missing file or right, or a full disk. Then start it, test it from outside, and check that it is enabled. [[m-systemctl m-journalctl]]" },
        { q: "What are runlevels, and what replaced them?", a: "Runlevels are the old numbers for the state of a server: 0 off, 1 rescue, 3 without a desktop, 5 with a desktop, 6 reboot. systemd uses targets instead, so 3 became `multi-user.target` and 5 became `graphical.target`. `systemctl get-default` shows which one the server boots into. systemd 258 removed the old command `runlevel`: Ubuntu 26.04 no longer has it, and Amazon Linux 2023 still does. [[n-runlevel m-systemctl sd-258]]" }
      ],
      deep: [
        "**You changed a unit file. What now?** First `sudo systemctl daemon-reload`, so that systemd reads the file again. Then restart the service. [[m-systemctl]]"
      ],
      q: "What is the difference between a running service and an enabled service?",
      a: "Running means the service is active now. Enabled means systemd will start it at the next boot. The two are independent. So a service can run today and be gone after a reboot, because somebody started it by hand and never enabled it. That is a common reason for \"it worked until the server restarted\". I check it with systemctl status and systemctl is-enabled, and I fix it with systemctl enable, with the option now, which does both. In my own work, most services ran in containers, on Kubernetes at Volvo Cars and on Render at Proptimal, so the platform kept them running. On a plain Linux server, systemd has that job. So after a reboot I would first run systemctl with the option failed, and then check that the important services are enabled, not only running.",
      basis: "work", s: "m-systemctl m-systemdunit" },

    { id: "process", group: "run", imp: "more", title: "Processes, PIDs and signals",
      terms: ["process", "pid", "signal", "sigterm", "sigkill", "ps"],
      why: "More important: processes are named in 10 of 17 reports from similar jobs and in 4 of 16 AWS support reports. A 2026 prep guide to Meta's production engineer screen lists a hung program and the meaning of `kill -9`, and another lists a process in state D among the questions Google SRE candidates reported.",
      what: "A process is a running program, and its PID is its number. A signal is a short message to a process: SIGTERM (15) asks it to stop, and SIGKILL (9) ends it at once and can't be refused. [[m-signal]]",
      short: "A process is a running program with its own memory and a number, the PID. Threads are lines of work inside it, and they share that memory. `ps` shows the state: R runs, S waits, D waits for a disk and can't be interrupted, Z is dead but not collected yet. To end one, I start with plain `kill`, so it can clean up, and use `kill -9` only when it doesn't react.",
      points: [
        "A running program with its own memory and a number, the PID.",
        "Threads are lines of work inside it, and they share its memory.",
        "States in `ps`: R runs, S waits, D waits for a disk, Z is dead but not collected.",
        "Plain `kill` sends SIGTERM (15), a request to stop, so the program can clean up.",
        "`kill -9` sends SIGKILL, which the program can't catch, so nothing is cleaned up."
      ],
      breaks: [
        "The app needs too long to stop. systemd waits 90 seconds by default and Docker waits 10. Then they send SIGKILL, and unfinished work is lost. [[y-sysconf d-stop]]",
        "The process waits for a disk or for network storage. `ps` shows the state `D`, a sleep that can't be interrupted, so even `kill -9` has to wait. [[m-ps]]",
        "An exit code of 128 plus a signal number usually means that this signal ended the process: 143 is 128 + 15 (SIGTERM), and 137 is 128 + 9 (SIGKILL). Not every high code is a signal: `ssh` returns 255 for its own errors. [[m-bash m-ssh]]"
      ],
      cmds: [
        { c: "pgrep -a NAME", m: "The PID and the full command line. [[x-pgrep]]" },
        { c: "ps -o pid,ppid,user,stat,etime,cmd -p PID", m: "Parent, user, state and running time. `S` (sleeping) and `R` (running) are normal, `D` waits for the disk, `Z` is a zombie. [[m-ps]]" },
        { c: "kill PID", m: "Sends SIGTERM. Always try this first. [[m-kill]]" },
        { c: "kill -9 PID", m: "Sends SIGKILL. The last choice, because the program can't clean up. [[m-kill m-signal]]" }
      ],
      next: [
        { q: "What do the letters R, S, D, Z and T mean in `ps`?", a: "R: it runs or is ready to run. S: it sleeps and waits for something. D: it waits, mostly for a disk, and can't be interrupted. Z: it is dead, but the parent has not collected its exit code. T: it is stopped. [[m-ps]]" },
        { q: "What is the difference between a process and a thread?", a: "A process has its own memory. Threads are lines of work inside one process. They share its memory and its open files, but each one has its own stack (its private notes). So a thread that breaks the memory can crash the whole process. [[n-pthreads]]" },
        { q: "You start a long job over SSH, and the connection breaks. Does the job go on?", a: "Normally not. When the terminal is gone, the shell sends the signal SIGHUP to its jobs, and they end. Start the job in `tmux`, a session that stays open on the server, or with `nohup COMMAND &`, which ignores this signal. [[m-bash n-nohup w-tmux]]" },
        { q: "How do you end a process and all its children?", a: "`kill PID` ends only that process. Its children go on, and PID 1 normally becomes their parent. To end them all, send the signal to the process group, which a child shares with its parent unless it starts its own. `ps -o pgid= -p PID` shows the number of the group, and `kill -- -PGID` ends it. For a service, `systemctl stop NAME` ends all its processes by default. [[m-kill n-credentials m-systemdkill]]" },
        { q: "What is the difference between kill and kill -9? Which one do you use first?", a: "Plain `kill` sends SIGTERM, which asks the process to stop, so it can finish its work and close its files. `kill -9` sends SIGKILL, and the kernel ends the process at once without any cleanup. I always start with plain `kill`, wait some seconds, and use `-9` only if the process doesn't react. Then I check for leftovers, such as half-written files." }
      ],
      deep: [
        "**First `kill`, then `kill -9`.** Start with plain `kill`, wait some seconds, and check if the process is gone. After `kill -9`, check for leftovers such as half-written files. If even `-9` does nothing, look for state `D` in `ps`: the process waits for a disk or network storage. [[m-signal m-ps]]",
        "**The disk is slow and a process is in state D. Why does `kill -9` not help?** The process is waiting inside the kernel, and the signal has to wait too. When the disk answers, the process ends. So repair the storage, or restart the server as the last step. [[m-ps m-signal]]",
        "**What is the difference between Ctrl+C and Ctrl+Z?** Ctrl+C sends SIGINT, and the program normally ends. Ctrl+Z only stops it for now. `bg` lets it go on in the background, and `fg` brings it back to the front. [[m-signal m-bash]]",
        "**Why does a job in tmux survive a broken SSH connection?** The shell in tmux does not belong to your SSH terminal. It belongs to the tmux server, a separate process that keeps running when your client goes away, so no hangup reaches it. One exception: if systemd-logind is set with `KillUserProcesses=yes`, it ends every process of the login session when you log out, tmux included, unless the job was moved out of that session. The topic \"Signals: handlers, masks and protecting a process\" goes deeper. [[w-tmux n-logind]]",
        "In `ps`, a small `t` means that a debugger holds the process. [[m-ps]]"
      ],
      q: "What is a process, which states can it have, and how do you end it?",
      a: "A process is a running program with its own memory and a number, the PID. Threads are lines of work inside it, and they share that memory. ps shows the state: R runs, S waits, D waits for a disk, and Z is dead but not collected yet. There are two ways to end one. Plain kill sends SIGTERM, signal 15. It asks the process to stop, so the program can finish its work and close its files. Kill minus 9 sends SIGKILL. The kernel ends the process at once, and the program can't catch it or clean up. So I always start with plain kill, wait some seconds, and check if the process is gone. I use minus 9 only when it does not react, and then I check for leftovers, such as half-written files. I know the same idea from Docker, which I use every day. Docker stop sends SIGTERM first, waits 10 seconds by default, and then sends SIGKILL. So if a container always needs exactly 10 seconds to stop, the app inside probably does not handle SIGTERM. And if even minus 9 does nothing, I look at the state in ps. The state D means that the process waits for a disk or network storage. Then the storage is the problem, not the process.",
      basis: "work", s: "m-signal m-kill d-stop m-ps" },

    { id: "typels", group: "run", imp: "more", title: "What happens when you type a command",
      terms: ["shell", "path-variable", "fork-exec", "system-call", "exit-status"],
      why: "More important: an Apple SRE candidate (2024) was asked how `ls -l` works at a low level, then about fork, exec and how the shell reads a command. Fork and system calls are also in two of eight first-hand AWS support reports.",
      what: "The shell (the program that reads your commands) finds the program and makes a copy of itself, which is called fork. The copy turns into the new program, which is called exec. [[m-bash n-fork m-execve]]",
      short: "The shell reads the line, splits it into words, and looks for `ls`: an alias, a function, a built-in command, or a program in the PATH. Then it makes a copy of itself, called fork, and the copy becomes the program, called exec. `ls` asks the kernel to open the folder, prints the names and ends with an exit code. The shell takes the code and shows the prompt again.",
      points: ["The shell splits the line into words and finds out what `ls` is: an alias, a function, a built-in command or a program in the PATH.", "The shell makes a copy of itself (fork), and the copy turns into the program (exec).", "`ls` asks the kernel to open the folder, reads the names and writes them to the screen.", "It ends with an exit code, which the shell collects before it shows the prompt again.", "Each step has its own error: `command not found` means the shell didn't find the program, and `Permission denied` means it found it but may not run it, or `ls` may not read the folder."],
      table: { head: ["Step", "What happens", "The error at this step"], rows: [
        ["1. Read", "The shell splits the line into words and fills in aliases, `$NAME` and `*`. [[m-bash]]", "a missing quote"],
        ["2. Find", "It looks for a function, then a built-in command, then in each folder of `PATH`. [[m-bash]]", "`command not found`, exit code 127 [[m-bash]]"],
        ["3. Fork", "The shell makes a copy of itself, with a new process number. [[n-fork]]", "`Resource temporarily unavailable`: too many processes [[n-fork n-errno]]"],
        ["4. Exec", "The copy is replaced by the program. [[m-execve]]", "`Permission denied` (126), or `Exec format error` [[m-bash m-execve]]"],
        ["5. Run", "The program asks the kernel for everything it needs, for example to open a folder. [[n-intro2]]", "`Permission denied` on the folder"],
        ["6. End", "The shell collects the exit code and shows the prompt again. [[m-wait]]", "a parent that does not do this leaves a zombie [[m-wait]]"]
      ] },
      breaks: [
        "The wrong program runs, because another folder comes first in `PATH`, or because of an alias. [[m-bash]]",
        "The user has reached the limit of processes and threads. Then not even `ls` starts. [[n-fork]]",
        "You moved a program, but the shell remembers the old place. `hash -r` clears this memory. [[m-bash]]"
      ],
      cmds: [
        { c: "type -a ls", m: "What the shell will run: alias, function, built-in command or file, and where it is. [[m-bash]]" },
        { c: "echo $?", m: "The exit code of the last command. 0 means success. [[m-bash]]" },
        { c: "strace -c ls", m: "Counts the system calls (requests to the kernel) of a program. [[m-strace]]" }
      ],
      next: [
        { q: "Is `cd` also a program?", a: "The shell uses its own built-in `cd`. A separate program would change only its own folder, and then end. The folder of the shell would stay the same. [[m-bash]]" },
        { q: "What is a system call?", a: "A request from a program to the kernel, for example to open a file or to send data. Programs can't touch the disk or the network themselves. `strace` shows these requests. [[n-intro2 m-strace]]" },
        { q: "You type `ls *.c`. Who turns the star into file names, and what if nothing matches?", a: "The shell does, before `ls` starts, so `ls` only gets a list of names. If no file matches, bash leaves the word as it is, and `ls` complains that a file called `*.c` does not exist. [[m-bash]]" },
        { q: "What does `ls -l` ask the kernel, step by step?", a: "It opens the folder and reads names and inode numbers with the system call `getdents64`. For the long format, it asks for the details of each name with `lstat`. The owner comes back as a number, so the C library looks up the name, maybe in a directory service such as LDAP. That is why `ls -l` can hang while plain `ls` is fast, and `ls -n` (numbers, no lookup) proves it. [[m-getdents m-stat2 m-getpwnam t-ls]]" },
        { q: "What does the child get from fork, and what survives exec?", a: "The child is a copy with a new PID: the same memory, the same open files and the same signal settings. Exec then replaces code and memory with the new program, but keeps the PID and, by default, the open file descriptors. That is how `> out.txt` works: the shell's child opens the file as descriptor 1 and then runs the program, which writes there without knowing. [[n-fork m-signal m-execve m-bash]]" }
      ],
      deep: [
        "**A folder has many thousands of matching files, and `ls` fails with `Argument list too long`. Why, and what works?** With `ls -l *.c`, the shell writes every matching name into one list. It can be bigger than the kernel allows for one program start, and then exec fails. `find . -maxdepth 1 -name '*.c' -exec ls -l {} +` works, because find builds lists that fit. Without `-maxdepth 1`, find also searches the folders below. [[m-bash m-execve m-find]]",
        "**Which other calls belong to `ls -l`?** The C library offers `getdents64` as `readdir`. strace may show `statx` or `newfstatat` instead of `lstat`, newer calls of the same family. `ls` also reads the target of each symbolic link. The C library looks up the names of the owner and the group in the user and group databases, which can be `/etc/passwd` or a directory service such as LDAP. [[m-readdir m-stat2 m-getpwnam t-ls]]",
        "**Does fork copy everything at once?** No. Parent and child share the memory pages until one of them writes, which is called copy-on-write. And not everything is passed on: the child has no signals waiting for it, and exec closes the file descriptors marked close-on-exec. [[n-fork m-signal m-execve]]",
        "**What happens with `ls | wc -l`?** The shell starts both programs and connects them with a pipe: the output of `ls` is the input of `wc`. The exit code is the one of the last program, unless `pipefail` is set. [[m-bash]]",
        "**And what happens on the server when somebody opens a website?** The kernel completes the TCP connection. The web server takes it with the system call `accept` and gets a new file descriptor, a number for this connection. Over it, it reads the request, asks the app or reads a file, and writes the answer. So every open connection counts as an open file, and `Too many open files` can stop a website. [[n-accept m-open]]"
      ],
      q: "What happens when you type `ls` and press Enter?",
      a: "The shell reads the line and splits it into words. Then it has to find out what ls is. It can be an alias, a function or a command that is built into the shell. Normally ls is a program, so the shell looks through the folders in the PATH until it finds it. Then the shell makes a copy of itself. This is called fork. In the copy, the kernel loads the program ls. This is called exec. Now ls runs as a new process. It asks the kernel to open the folder, reads the names and writes them to my screen. When it is done, it ends with an exit code. The shell was waiting for this. It takes the code and shows the prompt again. The steps are useful in support, because each one has its own error. Command not found means that the shell did not find the program. Permission denied means that it found it, but may not run it, or ls may not read the folder. Exec format error often means that the program was built for another processor, or that the file is damaged. So the error already tells me where to look.",
      basis: "know", s: "m-bash n-fork m-execve m-wait" },

    { id: "zombie", group: "run", imp: "more", title: "Zombie processes",
      terms: ["zombie-process", "orphan-process", "pid"],
      why: "More important: an Amazon systems development engineer interview and a junior DevOps interview (both 2025) asked about zombie processes, and a 2026 prep guide lists finding and cleaning them up among the questions Google SRE candidates reported. A search summary of Amazon cloud support reviews (2017 to 2023) names zombies against orphans.",
      what: "A zombie is a process that has ended, but its parent (the process that started it) has not collected its exit status yet. It runs no code and holds only one entry in the process table. [[m-wait]]",
      short: "A zombie is already dead, so I can't kill it, and it uses almost nothing except a place in the process table. I list them with `ps` and look at the parent PID. If they share one parent, that program never collects the exit status of its children. Restarting it clears them now; the real fix is in its code, so I'd tell the developer how fast the number grows.",
      points: ["A zombie is already dead, so `kill` does nothing to it.", "It uses almost nothing, but each one takes a place in the process table, and a full table stops new processes.", "List the zombies with `ps` and look at the parent PID.", "The quick fix is to restart the parent, because then the first process cleans up.", "The real fix is in the parent's code, which has to collect the exit status of its children."],
      breaks: [
        "A few zombies are harmless. Thousands can fill the process table, and then no new process can start. [[m-wait]]",
        "`kill -9` does nothing, because the process is already dead. Fix or restart the parent. When the parent ends, the first process cleans up. [[m-wait]]",
        "In a container, your app is often PID 1. Then it also gets the orphans (processes whose own parent has ended) and may not collect them. `docker run --init` adds a small first process that does. It does not help if the app forgets its own children. [[d-runcli m-wait]]"
      ],
      cmds: [
        { c: "ps -eo pid,ppid,stat,cmd | awk '$3 ~ /^Z/'", m: "All zombies. The second column is the parent, the one to fix. [[m-ps]]" },
        { c: "ps -o pid,etime,cmd -p PARENT_PID", m: "Which program the parent is, and how long it has run. [[m-ps]]" }
      ],
      next: [
        { q: "What is the difference between a zombie and an orphan?", a: "A zombie has ended and waits for its parent to read its exit status. An orphan is still running, but its parent has ended. The kernel gives the orphan a new parent: PID 1, or a closer process that marked itself as a subreaper. When the orphan ends, the new parent collects it, so orphans don't normally stay as zombies. [[m-wait]]" },
        { q: "How does a program avoid leaving zombies?", a: "It calls `wait` or `waitpid` for each child, usually when the signal SIGCHLD tells it that a child ended. A parent that never needs the exit status can set SIGCHLD to be ignored, or use the flag SA_NOCLDWAIT. Then the kernel removes ended children at once, and no zombie is left. [[m-wait m-signal]]" },
        { q: "The parent is a service you can't change today. How do you clear the zombies?", a: "Restart the parent at a quiet time. When it ends, its zombies are handed to PID 1, which collects them at once. Before that, write down the parent's name and how fast the count grows, so the developers can find the missing `wait`. Killing the zombies themselves does nothing. [[m-wait m-kill]]" }
      ],
      deep: [
        "**Why can't a zombie be killed?** It no longer runs, so nothing is there to receive the signal. What is left is an entry with its PID, its exit status and its use of resources, until the parent reads it. [[m-wait]]",
        "**What does it look like when no new process can start?** `fork` fails with `Resource temporarily unavailable` (EAGAIN). Four limits can cause it: the user's limit of processes (`ulimit -u`), the system's limit of threads (`/proc/sys/kernel/threads-max`), the highest PID (`/proc/sys/kernel/pid_max`), and the process limit `pids.max` of its cgroup, the control group that the process runs in. Each zombie still holds a place in the process table, so thousands of them can cause the same error. [[n-fork m-wait]]"
      ],
      q: "You find 300 zombie processes on a server. What do you do?",
      a: "A zombie is already dead, so I can't kill it, and it uses almost nothing. But the number matters, because each one takes a place in the process table. If the table is full, the server can't start new processes. So I look at the parent. I list the zombies with ps and read the parent PID. If all 300 have the same parent, that program has a bug: it starts children and never collects their exit status. The quick fix is to restart the parent, because then the first process cleans up. The real fix is in the code, so I would show the developer which program it is and how fast the number grows. I have not seen this on a production server yet. The place where I would expect it is containers, which I use every day. There the app often runs as PID 1 and also gets processes whose parent has ended. The init option of docker run adds a small first process that collects those. But if the app forgets its own children, only a fix in the code helps.",
      basis: "know", s: "m-wait d-runcli" },

    { id: "users", group: "run", imp: "more", title: "Users, groups and sudo",
      terms: ["linux-group", "sudo", "etc-passwd", "file-permissions"],
      why: "More important: users and file permissions are named in 4 of the 16 AWS support reports that we counted. A 2025 AWS report, seen only as a preview, has nearly this case: a new student can't get into a folder (Linux or Windows isn't said). The topic \"File permissions: rwx, 644 and 755\" covers the other half.",
      what: "Every process runs as a user, and a group gives several users the same access. `sudo` lets a normal user run a command as root (the user who may do everything), if the rules in `/etc/sudoers` allow it. [[s-sudo s-sudoers]]",
      short: "Most likely they haven't logged in again: groups are read at login, so an open session keeps the old list. I compare `id USER`, which shows the groups in the system, with `id` alone in their session. If they differ, a new login fixes it. If both show the group, I check the folder: its group, `r` and `x`, and an `x` on every folder above it.",
      points: ["Groups are read at login, so an open session keeps the old list.", "Compare `id USER`, the groups in the system, with `id` alone in the user's session.", "If the two differ, a new login fixes it.", "If both show the group, check that the group owns the folder and has `r` and `x` there.", "The user also needs `x` on every folder above it."],
      breaks: [
        "A user was added to a group, but the new group counts only after a new login. [[d-postinstall]]",
        "`usermod -G` without `-a` replaces the whole list, and the user loses the other groups. Use `sudo usermod -aG GROUP USER`. [[x-usermod]]",
        "With `sudo`, a command is not found or a variable is empty. sudo can use its own PATH (`secure_path`) and starts with a small, clean environment. [[s-sudoers]]",
        "A mistake in `/etc/sudoers` can take away sudo rights: since sudo 1.9.3 it skips the rest of the broken line, and before that one mistake stopped `sudo` for everybody. Edit it only with `visudo`, which checks the file first. [[x-visudo s-sudoers]]"
      ],
      cmds: [
        { c: "id USER", m: "All groups of this user in the system. [[m-id]]" },
        { c: "id", m: "The groups of this login session. If the new group is missing here, log in again. [[m-id]]" },
        { c: "sudo -l", m: "What you may run with sudo. [[s-sudo]]" },
        { c: "sudo -u app COMMAND", m: "Runs a test as the user `app`, the user of the service. [[s-sudo]]" }
      ],
      next: [
        { q: "What is the difference between `sudo` and `su`?", a: "`sudo` runs one command as another user, normally root. It checks the rules in `/etc/sudoers` and asks for your own password. `su` opens a shell as another user and asks for the password of that user. With `sudo` you can see later who did what. [[s-sudo s-sudoers m-su]]" }
      ],
      deep: [
        "**What is in `/etc/passwd`, and what is in `/etc/shadow`?** `/etc/passwd` has the user name, the number (UID), the home folder and the shell. Everybody can read it. The password hashes (scrambled passwords) are in `/etc/shadow`, which normal users can't read. [[x-passwd5 n-shadow]]",
        "**Why do you edit the sudo rules with `visudo`?** It checks the file before it saves it. A mistake in the wrong line can take away your own sudo rights. In the original sudo before version 1.9.3, one mistake stopped it for everybody. Amazon Linux 2023 has the original sudo, newer than 1.9.3. Ubuntu 26.04 runs sudo-rs by default, a rewrite in Rust with its own version numbers, so this rule does not tell you how it behaves there. The original is still available as `sudo.ws`. [[x-visudo s-sudoers w-alami u-rel2604 u-sudors]]"
      ],
      q: "You added a user to a group, but they still can't open the shared folder. Why?",
      a: "The most likely reason is that the user has not logged in again. The groups are read at login, so an open session keeps the old list. I compare two commands. id with the user name shows the groups in the system, and id alone, in the user's session, shows what the session really has. If they are different, a new login fixes it. If both show the group, I check the folder. Does the group own it, and does it have r and x there? And can this user enter every folder above it? That needs x, for the user, for one of their groups or for all others. I did this kind of support at Volvo Cars. We had a data platform with more than 1,000 users, and I helped people with sign-in and group access. Many of them were not comfortable with the terminal, so I know how important clear steps in plain words are.",
      basis: "work", own: "One real group access case: what the user saw, what was missing, and how you fixed it.", s: "d-postinstall m-id m-pathres" },

    { id: "perms", group: "run", imp: "more", title: "File permissions: rwx, 644 and 755", diagram: "linux-perms",
      terms: ["file-permissions", "chmod", "umask", "sticky-bit", "unprotected-private-key"],
      why: "More important: two candidates with offers from AWS cloud support (2024 and 2025) were asked about `chmod`, and users and file permissions are named in 4 of the 16 AWS support reports that we counted. A 2026 prep guide to Meta's production engineer screen also lists a file in `/tmp` that you have just made and can't run.",
      what: "Every file has an owner, a group and three sets of rights: for the owner, for the group and for all others. Read counts 4, write 2 and execute 1, so 644 means that the owner reads and writes and all others only read, and 755 also lets everybody run the program or enter the folder. [[m-chmod]]",
      short: "The three digits are for the owner, the group and everybody else, and each is a sum: 4 for read, 2 for write, 1 for execute. 644 lets the owner write and the others only read, which is right for normal files. 755 adds execute, which programs need to run and folders need to be entered. For a private key I use 600 or 400, so only the owner can read it.",
      points: ["The three digits are for the owner, the group and everybody else, and each one is a sum: 4 for read, 2 for write and 1 for execute.", "644 is for normal files: the owner reads and writes, and everybody else only reads.", "755 adds execute, which a program needs to run and a folder needs to be entered.", "A secret such as a private key gets 600 or 400, so that only the owner can read it.", "777 only hides the real reason for an error, mostly the wrong owner or a missing `x` on a folder above the file."],
      breaks: [
        "The file is fine, but one folder above it has no `x` for this user. [[m-pathres]]",
        "New files get the wrong rights because of the umask, a setting that takes rights away. With umask 022, a new file gets 644 instead of 666. [[m-umask]]",
        "Somebody ran `chmod -R 777` to fix an error. Now everybody can change everything, and SSH refuses the keys, because others can write to the home folder. [[m-sshdconfig ec2-connecting]]",
        "You can't delete another user's file in `/tmp`. That is the sticky bit, the `t` in `drwxrwxrwt`: only the owner of the file or of the folder, or root, may delete it. [[m-chmod]]"
      ],
      cmds: [
        { c: "ls -l FILE; ls -ld FOLDER", m: "Rights, owner and group of a file, and of a folder itself. [[t-ls]]" },
        { c: "namei -l /full/path/file", m: "The rights of every folder on the way. Look for the first missing `x`. [[m-namei]]" },
        { c: "stat -c \"%a %U:%G %n\" FILE", m: "The rights as a number, the owner and the group. [[m-stat]]" },
        { c: "sudo -u app cat /path/file", m: "A real test as the user of the app. [[s-sudo]]" }
      ],
      next: [
        { q: "What does `x` mean on a folder?", a: "You may enter it and reach the files inside. With `r` alone you see only the names. That is why a missing `x` on one folder in the path blocks everything below it. [[m-inode m-pathres]]" },
        { q: "The rights are correct, but the access is still denied. What else?", a: "Four things: a folder above without `x`, an ACL (extra rights, see them with `getfacl`), SELinux or AppArmor (on Amazon Linux 2023, SELinux only logs by default), and a disk that is mounted read-only or with `noexec`. [[m-pathres x-getfacl al-selinux u-apparmor m-mount]]" },
        { q: "You are root and still get `Operation not permitted` when you change a file. Why?", a: "The file or its folder may be locked. `lsattr FILE` then shows the letter `i` (immutable): nobody can change, rename or delete it. `sudo chattr -i FILE` unlocks it. First ask who locked it, because this is mostly done on purpose. [[n-chattr n-lsattr]]" },
        { q: "You copy a script to `/tmp` and run `./run.sh`. It says `Permission denied`. What are the reasons?", a: "The file has no `x`, `/tmp` is mounted with `noexec`, or SELinux or AppArmor blocks it. `ls -l` shows a missing `x`, and `chmod +x` adds it. `findmnt -T /tmp` shows the option `noexec`, which blocks running any program from `/tmp`, even with `x`. Then `bash run.sh` still works, because bash only reads the file. The audit log shows a block by SELinux or AppArmor. [[m-chmod m-mount m-findmnt x-selinux8]]" }
      ],
      deep: [
        "**Why does a script you just made have no `x`?** Most programs create a new file with 666, which has no `x` for anyone, and the umask takes away more. So with the usual umask 022, `ls -l` shows `-rw-r--r--`. [[m-umask m-chmod]]",
        "**What is SUID?** A flag on a program file, shown as `s` in `-rwsr-xr-x`. The program runs with the rights of its owner, not of the user who starts it. An example is `passwd`: it is owned by root, so it can change `/etc/shadow` for you. [[m-execve m-inode n-passwd1]]",
        "**Instead of 777,** give the file to the right owner or group. 640 is usual for a settings file, and 750 for a script or a folder."
      ],
      q: "What do 644 and 755 mean, and when do you use each one?",
      a: "The three digits are for the owner, the group and everybody else. Each digit is a sum: 4 for read, 2 for write and 1 for execute. So 644 means that the owner can read and write, and the others can only read. That is right for normal files, such as a config file or a web page. 755 adds execute. A program needs it to run, and a folder needs it so that people can enter it. That is why folders are often 755. If a file holds a secret, such as a private key, I use 600 or 400, so that only the owner can read it. SSH even refuses a private key that others can read. One warning: I don't use 777 to make an error go away. It hides the real reason, which is mostly the wrong owner or a missing x on a folder above the file.",
      basis: "know", s: "m-chmod m-pathres ec2-connecting youtube-watch-6 redhat-introduction-chmod" },

    { id: "selinux", group: "run", imp: "less", title: "SELinux and AppArmor (basics)",
      why: "Less important: it is the second thing to check, after the owner and the rights. GitLab's support interview page points candidates to common problems that include SELinux, and the CompTIA Linux+ exam covers it.",
      what: "SELinux is a second permission check after the normal one: every process and file has a label, and only listed combinations are allowed. Amazon Linux 2023 has it switched on in permissive mode, which only writes a log entry and does not block; Ubuntu uses a similar tool, AppArmor. [[x-selinux8 al-selinux u-apparmor]]",
      short: "An extra security layer: SELinux on Amazon Linux and Red Hat systems, AppArmor on Ubuntu. SELinux gives every file and process a label and allows only known combinations. I'd check `getenforce`, because in permissive mode it only logs, then the audit log with `ausearch` for a denial at the same time, then the file's label, which `restorecon` sets back. I would not switch SELinux off to make the error go away.",
      points: ["Think of an extra security layer: SELinux on Amazon Linux and Red Hat systems, AppArmor on Ubuntu.", "Run `getenforce`: permissive mode only writes a log entry and does not block.", "Look in the audit log with `ausearch` for a denial at the same time as the error.", "If the file has the wrong label, `restorecon` sets the default one again.", "Don't switch SELinux off to make the error go away, because that removes the protection for all services."],
      breaks: [
        "In enforcing mode (the mode that blocks), a service gets `Permission denied` although owner and rights are correct. [[x-selinux8]]",
        "A file has the wrong label for its place. `restorecon` sets the default label again. [[x-restorecon]]",
        "Amazon Linux 2027 blocks by default. It has been a preview since September 3, 2026, with no release date as of December 2026. A service that works on 2023 can fail there. [[al27-compare al27-news]]",
        "Somebody switches SELinux off to fix one error. That removes the protection for all services."
      ],
      cmds: [
        { c: "getenforce", m: "`Enforcing` blocks, `Permissive` only logs, `Disabled` is off. [[x-getenforce]]" },
        { c: "sudo ausearch -m avc -ts recent", m: "The denials of the last 10 minutes, so repeat the failing action first. No result makes SELinux unlikely, but it is not a proof. [[x-ausearch]]" },
        { c: "sudo restorecon -Rv /path", m: "Sets the default labels again and lists what it changed. [[x-restorecon]]" },
        { c: "sudo aa-status", m: "The AppArmor profiles on Ubuntu, and which ones block. [[u-apparmor]]" }
      ],
      next: [
        { q: "What is the difference between enforcing and permissive mode?", a: "Enforcing blocks what the rules don't allow, and permissive only writes a log entry. By default, Amazon Linux 2023 is permissive, and the preview of Amazon Linux 2027 blocks. [[x-getenforce al-selinux al27-compare]]" },
        { q: "`ausearch` shows no denial. Is SELinux ruled out?", a: "No, it makes SELinux unlikely, but it is not a proof. `-ts recent` covers only the last 10 minutes, so repeat the failing action first. [[x-ausearch]]" },
        { q: "How do you check the same thing on Ubuntu?", a: "With `sudo aa-status`, which lists the AppArmor profiles and shows which ones block. [[u-apparmor]]" }
      ],
      q: "The file permissions look right, but a service still gets Permission denied. What else can it be?",
      a: "If the normal permissions are right on the whole path, I think of an extra security layer. On Amazon Linux and Red Hat systems that is SELinux. On Ubuntu it is AppArmor. SELinux gives every file and process a label and allows only known combinations. So a web server can be refused a file even when the rights look fine. I check three things. First, getenforce. If it says permissive, SELinux only writes a log entry and does not block. That is the default on Amazon Linux 2023. The next version, a preview as of December 2026, blocks by default. Second, the audit log, with ausearch, for a denial at the same time as the error. Third, the label of the file. If it is wrong, restorecon sets the default one again. I would not switch SELinux off to make the error go away. To be honest, I know only the basics here. I have not written SELinux rules at work, so for more than a wrong label I would use the documentation or ask a colleague.",
      basis: "know", s: "al-selinux al27-compare x-ausearch x-restorecon u-apparmor" },

    // ------------------------------------------------------------ files and disks
    { id: "layout", group: "disk", imp: "less", title: "File system layout: what is where",
      why: "Less important: it's the map behind other topics, such as \"Disk full and inodes full\", so learn it together with them. An AWS support internship interview (published 2024) names the folder layout, and it helps in a live round such as GitLab's, where you repair a broken server over SSH.",
      what: "Linux has one tree of folders that starts at `/`, and every disk is attached to a folder in this tree. Settings live in `/etc`, logs and changing data in `/var`, temporary files in `/tmp`, and `/proc` shows live information from the kernel. [[m-hier]]",
      short: "I start with the service, not the folders: `systemctl status` shows its process, and `systemctl cat` shows its unit file, with the program, the user and often the path of its settings. Settings are in `/etc`, logs in the journal or `/var/log`, and data usually below `/var/lib`. Then `df` and `lsblk` show the disks, and I look at the last reboot and updates. I change nothing before I understand it.",
      points: ["Start with the service: `systemctl status` shows its process, and `systemctl cat` shows the program, the user and often the settings.", "Settings are in `/etc`, and logs are in the journal or in `/var/log`.", "Data is usually below `/var/lib`.", "`df` and `lsblk` show which disks exist and what is mounted where.", "Look at the last reboot and the last package updates, and only read until you understand the server."],
      breaks: [
        "`/var` fills up, because logs, caches and databases grow there. [[al-fsvar m-hier]]",
        "On Amazon Linux 2023, `/tmp` is in memory and may use up to half of the RAM. A big temporary file fails there although the disk has space. Use `/var/tmp`. [[al-tmpfs]]",
        "Files in `/run` are gone after a reboot, because that folder is in memory too. [[al-fsrun]]"
      ],
      cmds: [
        { c: "findmnt -T /path", m: "Which file system holds this path. [[m-findmnt]]" },
        { c: "df -hT /tmp /var", m: "Type, size and use of each one. `tmpfs` means in memory. [[m-df]]" },
        { c: "sudo du -xh -d 1 /var | sort -h", m: "The size of each folder, the biggest last. [[m-du]]" }
      ],
      next: [
        { q: "`/var` is full. How do you find what fills it?", a: "`sudo du -xh -d 1 /var | sort -h` lists the size of each folder, the biggest last. Logs, caches and databases grow there. [[m-du al-fsvar m-hier]]" },
        { q: "A big temporary file fails on Amazon Linux 2023, although the disk has space. Why?", a: "`/tmp` is in memory there and may use up to half of the RAM. Use `/var/tmp` for a big file. [[al-tmpfs]]" },
        { q: "How do you find out which file system holds a folder?", a: "`findmnt -T /path` shows it. `df -hT` adds the type, the size and the use. [[m-findmnt m-df]]" }
      ],
      q: "You log in to a server you have never seen. Where do you look for settings, logs and data?",
      a: "I start with the service, not with the folders. Systemctl status shows me the service and its process. Systemctl cat shows the unit file, and there I find the program, its user and often the path of its settings. Then I look at the standard places. Settings are in /etc. Logs are in the journal or in /var/log. Data is usually below /var/lib. With df and lsblk I see which disks exist and what is mounted where. At the end I look at the recent changes: the last reboot and the last package updates. I like this order because it works on a server without any documentation. I use the command line every day, so finding my way on a new machine is not the hard part. The important thing is that I only read at first, and I change nothing before I understand it.",
      basis: "work", s: "m-hier m-systemctl" },

    { id: "links", group: "disk", imp: "more", title: "Hard links and symbolic links",
      why: "More important: support interviews at NWCD (it runs an AWS region in China, 2024) and Red Hat (2020) name hard and soft links. So do a Google SRE interview (about 2025), a 2026 prep guide to Google SRE interviews, and a search summary of Amazon cloud support reviews (2017 to 2023). Our 16 AWS support reports don't.",
      what: "A symbolic link (also called soft link) is a small file that holds the path of another file. A hard link is a second name for the same file: both names lead to the same inode, the record with the owner, the rights, the size and the place of the data. [[n-symlink m-inode]]",
      short: "A symbolic link is a pointer: it holds only the path of the target. A hard link is a second name for the same file, with the same inode and the same data. So when I delete the original, the symbolic link points to nothing, but the hard link still has the data. A hard link can't point to a folder or go to another file system.",
      points: ["A symbolic link holds only the path of its target.", "A hard link is a second name for the same file, with the same inode.", "If you delete the original, the symbolic link is broken, but the hard link still has the data.", "A hard link can't point to a folder or go to another file system.", "Linux deletes a file only when its last name is gone and no program has it open."],
      breaks: [
        "The target was moved or deleted. The symbolic link is still there, but it leads nowhere. You get `No such file or directory` for a name that `ls` shows. [[n-symlink]]",
        "Somebody moved a symbolic link with a relative path (a path without `/` at the start). The path is no longer right. [[n-symlink]]",
        "A hard link can't point to a folder and can't go to another file system: `Invalid cross-device link`. [[n-symlink n-link2 n-errno]]",
        "You delete a big file, but the space does not come back, because a hard link still leads to the same data. [[m-unlink]]"
      ],
      cmds: [
        { c: "ls -li", m: "First the inode number. Two names with the same number in the same file system are hard links. The arrow `->` shows where a symbolic link points. [[t-ls m-inode f-lsposix]]" },
        { c: "readlink -f NAME", m: "Follows all links and shows the real path. [[n-readlink]]" },
        { c: "find /srv -xtype l", m: "Finds broken symbolic links. [[m-find]]" },
        { c: "sudo find /data -xdev -samefile FILE", m: "Finds all names of the same file. Start at the folder where its file system is mounted: `df FILE` shows it. [[m-find m-df]]" }
      ],
      next: [
        { q: "How do you see how many names a file has?", a: "`ls -l` shows the number right after the rights. `stat FILE` calls it Links. A folder has at least 2 on most file systems, because of its own entry `.`. [[f-lsposix m-find]]" },
        { q: "How do you switch the link `current` without a moment in which it is missing?", a: "Make the new link under another name, then rename it with `mv -T new current`. A rename is one step for the kernel, so every reader sees the old link or the new one. [[m-rename c-mv]]" },
        { q: "You change the original file. What does the hard link show?", a: "The change, because both names lead to the same inode. It's one file with two names. The surprise is a program that writes a new file and renames it to the old name, as `sed -i` does. Then the old name leads to a new inode, and the hard link still shows the old text. A symbolic link shows the new text, because it follows the name. [[m-inode c-sed]]" }
      ],
      q: "What is the difference between a hard link and a symbolic link?",
      a: "A symbolic link is a pointer to a path. Inside there is only the name of the target. A hard link is a second name for the same file, with the same inode and the same data. The difference shows when I delete the original. The symbolic link stays, but it points to nothing. With the hard link, the data is still there, because Linux deletes a file only when the last name is gone and no program has it open. A hard link has two limits. It can't point to a folder, and it can't go to another file system. In deployments you mostly see symbolic links. A typical example is a link called current that points to the folder with the newest version. To go back, you change the link and restart the app. In support I think of links in two cases. Linux says that a file does not exist, but I can see its name. Then the link is probably broken. Or I delete a big file and the disk stays full. Then another name may still hold the data, or a program still has the file open.",
      basis: "know", s: "n-symlink n-link2 m-unlink" },

    { id: "fstab", group: "disk", imp: "more", title: "Mounts and /etc/fstab",
      terms: ["fstab", "mount", "uuid", "systemd-target", "ec2-serial-console", "rescue-instance", "nfs"],
      why: "More important: the boot, with a server that does not start, is the most named Linux theme in AWS support interviews (10 of 16 reports), and a search summary of Amazon cloud support reviews (2017 to 2023) names fstab itself. AWS documents a wrong fstab line as a reason for a failed boot, and its rescue tool checks this file.",
      what: "Mounting connects the file system of a disk to a folder. `/etc/fstab` is the list of mounts that Linux does at every boot. [[m-mount m-fstab]]",
      short: "At boot, systemd mounts every disk in `/etc/fstab`, and a disk without the option `nofail` counts as required. If it's missing or the line has a mistake, the boot stops in emergency mode, and SSH never starts. So I use the UUID, add `nofail` for every disk except the root disk, and test with `findmnt --verify`, `mount -a` and `findmnt` on the folder before I reboot.",
      points: ["systemd mounts every disk in fstab at boot, and without `nofail` a disk counts as required.", "If the disk is missing or the line is wrong, the boot stops in emergency mode and SSH never starts.", "The proof is in the system log: `Dependency failed for Local File Systems`.", "Repair it with the serial console, or attach the root volume to a helper instance and correct the line.", "Prevent it with the UUID, `nofail` for every disk that is not the root disk, and a test before the reboot."],
      ex: { label: "A safe line for an extra disk", code: "UUID=YOUR-UUID  /data  xfs  defaults,nofail  0  2",
        note: "In order: the UUID of the file system (from `lsblk -f`, not the volume ID that starts with `vol-`), the folder, the file system type, the options, the backup flag (leave it 0) and the check order at boot (0 never, 1 root disk, 2 other disks). [[ebs-using m-fstab]]" },
      breaks: [
        "The line is wrong, or the disk is missing. By default systemd waits 90 seconds for the disk, then the boot stops in emergency mode. SSH never starts. The instance status check often fails, but it can still pass on systems that start the network early, such as Amazon Linux 2023. The system log shows the real reason. [[y-sysconf kc-emergency kc-status ec2-status al-net]]",
        "The line uses a name such as `/dev/nvme1n1`. These names can change at the next boot. Use the UUID. [[ebs-nvme kc-status]]",
        "Somebody mounted the disk by hand only. After a reboot, the folder is empty. [[ebs-using]]",
        "A disk is mounted over a folder that already has files. The files are hidden, not lost. [[m-mount]]"
      ],
      cmds: [
        { c: "lsblk -f", m: "Disks, types, UUIDs and where they are mounted. [[m-lsblk]]" },
        { c: "sudo findmnt --verify", m: "Checks `/etc/fstab` for mistakes, for example a UUID that does not exist. It can miss a wrong option, so the next two commands are needed, too. [[m-findmnt m-mount]]" },
        { c: "sudo mount -a", m: "Mounts everything in the file that is not mounted yet. No message is not a proof: with `nofail`, a missing disk gives no message. So check with the next command. [[ebs-using m-mount]]" },
        { c: "findmnt /data", m: "What is really mounted on this folder. No output: nothing. [[m-findmnt]]" }
      ],
      next: [
        { q: "`mount -a` prints nothing. Is the line in fstab right?", a: "Not proven. It skips disks that are already mounted, so a mistake in such a line stays hidden until the next reboot. Unmount the disk first, run it, and check with `findmnt /data` that the disk is back, because `nofail` hides a missing disk. `findmnt --verify` finds a wrong UUID, a wrong type or a missing folder, but not a wrong option. [[m-mount m-findmnt]]" },
        { q: "Users say an NFS share is slow. Is it the network, the server or the client?", a: "Measure on the client first, with `nfsiostat 5 /mnt/share`. It shows avg RTT, the time from sending a request to getting the reply, and avg exe, the whole time including RTT. A high RTT points to the network or a busy server. When avg exe is much larger than RTT, requests wait in the client before they are sent. A growing retrans count points to packet loss or an overloaded server. [[m-nfsiostat]]" },
        { q: "Which NFS mount options matter when a share is slow or stops answering?", a: "`hard` or `soft` decides what happens when the server stops answering, and rsize, wsize and `noac` matter for speed. `hard` is the default: a request is retried forever, so programs wait while the server is gone. `soft` gives up and returns an error, but it can cause silent data corruption. `noac` turns off the cache of file attributes and costs a lot of speed. Read the options in effect with `findmnt -t nfs4,nfs`. [[w-nfs m-findmnt]]" }
      ],
      deep: [
        "**Why use the UUID and not the device name?** On Nitro instances the names can change at a reboot, for example `nvme1n1` and `nvme2n1`. The UUID belongs to the file system and stays the same. [[ebs-using ebs-nvme]]",
        "**What else do the NFS tools show?** `nfsiostat` prints its numbers for reads and for writes. avg queue is the time that requests wait in the client before they are sent, and retrans counts the requests that got no answer in time and were sent again. `nfsstat -c` shows the client counters, `nfsstat -s` on the server shows its side, and `mountstats` gives the counters of one mount in more detail. [[m-nfsiostat m-nfsstat m-mountstats]]",
        "**What do the other NFS mount options do?** rsize and wsize are negotiated: the client and the server use the largest size both support, and `/proc/mounts` shows the real value. Over TCP, the default timeo is 600 tenths of a second (60 seconds) and the default retrans is 2, and the client logs \"server not responding\" after those retries. `nconnect` opens up to 16 connections to the server. Without `vers`, the client tries NFS 4.2 first and goes down until the server agrees. [[w-nfs]]"
      ],
      q: "Why can one wrong line in /etc/fstab stop an EC2 instance from booting?",
      a: "At boot, systemd reads fstab and mounts every disk in it. Without the option nofail, a disk counts as required. If the disk is missing, or the line has a mistake, the boot does not go on. The system goes to emergency mode, and network services such as SSH never start. From the outside, SSH does not work, and the instance status check often fails. The proof is in the system log: \"Dependency failed for Local File Systems\". To repair it, I would use the EC2 serial console, if it is switched on. On Amazon Linux it also needs a password for root. If not, I would stop the instance, attach the root volume to a helper instance, correct the line and attach the volume again. To prevent it, three things help. Use the UUID and not the device name. Add nofail for every disk that is not the root disk. And test the file before a reboot: findmnt with the option verify, then mount minus a, then findmnt with the folder, to see that the disk is really there. The last check matters, because with nofail a missing disk gives no error. I have not had this failure at work, but I know the checks that prevent it, and they take only a minute.",
      basis: "know", s: "kc-emergency kc-status ebs-using m-systemdmount m-mount" },

    { id: "full", group: "disk", imp: "more", title: "Disk full and inodes full",
      terms: ["no-space-left", "inode", "df", "du", "lsof", "rm"],
      why: "More important: a full disk is named in 5 of 16 AWS support interview reports, and it was the cause in a Meta production engineer screen (2025). A 2026 prep guide lists df and du that don't agree among the questions Google SRE candidates reported.",
      what: "A file system can run out of space, or out of inodes, the small records that every file needs. Both give the same message: `No space left on device`. [[m-df m-open m-inode]]",
      short: "`df -h` shows which file system is full, and `df -i` whether it ran out of inodes, the small records that every file needs. Then I look for the biggest folders with `du`, one level deeper each time. Often it's logs or old container images. If `du` finds much less than `df` says, a deleted file is still open in a program: `lsof +L1` names it, and a restart of that service frees the space.",
      points: [
        "`df -h` shows the full file system, and `df -i` if the inodes ran out.",
        "`du`, one level deeper each time, finds the biggest folders.",
        "Often it's logs or old container images.",
        "`du` finds much less than `df`: a deleted file is still open, and `lsof +L1` names it.",
        "Prevent it with log rotation, and empty a big log instead of deleting it."
      ],
      breaks: [
        "Logs or old container images grow until the space is gone. [[al-fsvar d-prune]]",
        "Millions of tiny files, such as sessions or cache files, use all inodes while `df -h` still shows free space. [[m-df]]",
        "A big log was deleted, but the program still has it open. The space comes back only when the program closes it. [[m-unlink]]",
        "On ext4, 5 percent of the space is kept for root by default. Normal users get the error first. [[y-mke2fs]]"
      ],
      cmds: [
        { c: "df -h", m: "`Use%` at 100: no space. [[m-df]]" },
        { c: "df -i", m: "`IUse%` at 100: no inodes, so no new files. [[m-df]]" },
        { c: "sudo du -xh -d 1 / | sort -h | tail", m: "The biggest folders on this file system. Repeat one level deeper. [[m-du]]" },
        { c: "sudo lsof +L1", m: "Deleted files that are still open, with their size and program. [[m-lsof]]" }
      ],
      next: [
        { q: "df says the disk is full, but du finds only half of that. How can both be right?", a: "Both are right because they measure different things: `df` asks the file system how much space is used, and `du` adds up the files it can see. The gap is usually a file deleted while a program still has it open, so the space stays used until the program closes it. I find it with `lsof +L1` and restart the service or make it reopen its log." },
        { q: "What is an inode?", a: "A record with everything about a file except its name: owner, rights, size, times, and where the data is. The name is in the folder. Each file needs one inode, so millions of tiny files can use them all while there is still space. [[m-inode]]" },
        { q: "The disk is full, and you can't stop the service. How do you make space?", a: "Look for old rotated logs and package caches first. Then empty the big log, don't delete it: `sudo truncate -s 0 FILE`. The service keeps the same open file, so the space comes back at once. Save a copy first if somebody needs the log. [[t-truncate m-unlink]]" }
      ],
      q: "A disk is full. How do you find what uses the space?",
      a: "First I see which file system is full with df, and whether it is the space or the inodes. Then I look for the biggest folders with du, one level deeper each time. Often it is logs or old container images. Sometimes df says that the disk is full, but du finds only half of that. Both are right, because they measure different things. df asks the file system how much space is used. du walks through the folders and adds up the files that it can see. The difference is usually a file that was deleted while a program still has it open. The name is gone, so du does not see it. But the space is free only when the last program closes the file. I find it with lsof plus L1, which lists open files without a name. Often it is a log file that somebody removed by hand. Then I restart that service, or make it open a new log, and the space comes back. There are two smaller reasons. Without sudo, du can't read every folder, so it counts too little. And files can be hidden under a mount. To prevent it, I would set up log rotation, which packs and later deletes old logs, and empty a large log instead of deleting it.",
      basis: "know", s: "m-unlink m-lsof m-df m-du m-mount youtube-watch-3 youtube-watch-4" },

    { id: "newdisk", group: "disk", imp: "more", title: "A new disk: from empty to reboot safe",
      terms: ["ebs", "lsblk", "mkfs", "mount", "fstab", "uuid"],
      why: "More important: new disks, file systems and RAID are named in 4 of 16 AWS support interview reports, and one of them, for an internship (published 2024), asked for your own experience with setting up a disk on Linux. Every step has a reason that you can be asked for.",
      what: "A new EBS volume is an empty disk. You put a file system on it with `mkfs`, mount it (connect it to a folder), and add a line to `/etc/fstab`, so that it comes back after a reboot. [[ebs-using]]",
      short: "I create the volume in the instance's Availability Zone, attach it, and run `lsblk -f` to see that it's empty, because `mkfs` erases a disk. Then I make a file system, mount it on a new folder and give the folder to the database user. To survive a reboot it needs a line in `/etc/fstab` with the UUID and `nofail`, which I test with `umount`, `mount -a` and `findmnt`.",
      points: ["Create the volume in the same Availability Zone as the instance, because it can't be attached across zones.", "Run `lsblk -f` first, because `mkfs` erases the disk, and a volume from a snapshot already has data.", "Make a file system, mount it on a folder, and give the folder to the user of the database.", "Add a line to fstab with the UUID and `nofail`: without the line, the folder is empty after the next reboot, and without `nofail`, a missing disk stops the boot.", "Test the line without a reboot: unmount, run `mount -a`, and check with `findmnt`."],
      ex: { label: "The steps for an empty disk", code: "lsblk -f                        # the new disk has no FSTYPE\nsudo file -s /dev/nvme1n1       # \"data\" means: no file system\nsudo mkfs -t xfs /dev/nvme1n1   # ERASES the disk\nsudo mkdir /data\nsudo mount /dev/nvme1n1 /data\nsudo blkid /dev/nvme1n1         # shows the UUID\n\n# the new line in /etc/fstab\nUUID=THE-UUID  /data  xfs  defaults,nofail  0  2",
        note: "Then test the line without a reboot: `sudo umount /data`, `sudo mount -a`, `findmnt /data`. [[ebs-using m-mount m-findmnt]]" },
      breaks: [
        "Somebody ran `mkfs` on a disk that already had data, for example one made from a snapshot. The data is deleted. For XFS, `mkfs` stops when it finds a file system, so never add `-f` without a check. [[ebs-using n-mkfsxfs]]",
        "There is no line in `/etc/fstab`. After a reboot the disk is attached, but the folder is empty. [[ebs-using]]",
        "The line uses the device name. These names can change, so use the UUID (a fixed ID of the file system). [[ebs-using ebs-nvme]]",
        "The app can't write, because the new folder belongs to root. Give it to the user of the app with `chown`. [[ebs-using m-chown]]",
        "The volume is in another Availability Zone than the instance, so it can't be attached. [[n-ec2mount]]"
      ],
      cmds: [
        { c: "lsblk -f", m: "All disks with file system, UUID and folder. No `FSTYPE`: there is no file system yet. [[ebs-using m-lsblk]]" },
        { c: "sudo findmnt --verify", m: "Finds a wrong UUID, a wrong type or a missing folder in `/etc/fstab`, but not a wrong option. [[m-findmnt]]" },
        { c: "df -hT /data", m: "Is the folder really on the new disk? Look at the size and the type. [[m-df]]" }
      ],
      next: [
        { q: "Do you need a partition first?", a: "No. On an extra data disk, the file system can use the whole disk. Then there is also no partition to grow later. [[ebs-using ebs-extend]]" }
      ],
      deep: [
        "**The volume is attached, but you don't see its name in Linux. Why?** On Nitro types, disks have names such as `nvme1n1`, not the name that you chose in the console. `lsblk -o NAME,SIZE,SERIAL` shows the volume ID in the column `SERIAL`. [[ebs-nvme kc-panic]]"
      ],
      q: "A database needs its own disk. How do you add a new EBS volume to a running Linux server, so that it is still there after a reboot?",
      a: "I create the volume in the same Availability Zone as the instance, because it can't be attached across zones. After I attach it, I log in and run lsblk minus f. The new disk has no file system. This check matters, because the next command, mkfs, erases the disk. If the volume was made from a snapshot, it already has data, and I skip mkfs. Then I create a folder, mount the disk there, and give the folder to the user of the database. Now it works, but only until the next reboot. So I add a line to the file fstab. I use the UUID, because device names can change, and the option nofail, so that a missing disk does not stop the boot. Then I test the line without a reboot. I unmount the disk, run mount minus a, and check with findmnt that it is back. I set up an EC2 instance at Volvo Cars, but I have not moved a production database to a new disk. So in a real case I would take a snapshot first, and agree each step with the customer.",
      basis: "know", s: "ebs-using n-ec2mount ebs-nvme m-findmnt" },

    { id: "ebs", group: "disk", imp: "more", title: "EBS volumes: make a disk bigger",
      terms: ["ebs", "lsblk", "growpart", "xfs-ext4", "ebs-snapshot", "config-drift"],
      why: "More important: disks and file systems are named in 4 of 16 AWS support interview reports, and AWS has its own support runbook for growing a volume on Linux. The answer shows that you think in layers: the volume, the partition, the file system.",
      what: "An EBS volume is a network disk for an EC2 instance. After you make it bigger, the layers inside must grow too: first the partition (a section of the disk), if there is one, and then the file system. [[ebs-extend]]",
      short: "They've only done the first step: the console grows the volume, but the partition and the file system inside must grow too. I'd ask for `lsblk` and `df -hT`, and for a snapshot before any change. If the partition is still 50, `growpart` comes next; without a partition I skip it. Then `xfs_growfs` for XFS or `resize2fs` for ext4 grows the file system while the server runs.",
      points: ["The console changes only the volume, so the partition and the file system must still grow.", "Ask for `lsblk` and `df -hT`, which show the layer that is still 50.", "Grow the partition with `growpart`, or skip this step if the disk has no partition.", "Grow the file system: `xfs_growfs` for XFS, `resize2fs` for ext4.", "Take a snapshot first, and remember that a volume can't shrink again."],
      ex: { label: "The three steps, after you change the size in AWS", code: "lsblk                              # disk 100G, partition still 50G\nsudo growpart /dev/nvme0n1 1       # grow partition 1 (mind the space)\nsudo xfs_growfs -d /               # XFS: give the folder\nsudo resize2fs /dev/nvme0n1p1      # ext4: give the partition",
        note: "Use only one of the last two lines. `df -hT` shows the file system type. Does `lsblk` show no partition, as on many extra data disks? Then skip `growpart`, and give `resize2fs` the disk name. Take a snapshot first. [[ebs-extend]]" },
      breaks: [
        "The volume grew, but the partition or the file system did not. `df -h` still shows the old size. [[ebs-extend]]",
        "`growpart` says `NOCHANGE`: the partition already fills the disk. Check that the volume change really started. [[ebs-extend]]",
        "The root disk is 100 percent full, so `growpart` can't write its small temporary file in `/tmp`. Free some space, or mount a small memory file system on `/tmp` for a moment. On Amazon Linux 2023, `/tmp` is already in memory. [[kc-volsize al-tmpfs]]",
        "A volume can't be made smaller. Copy the data to a new, smaller volume. [[ebs-modify]]"
      ],
      cmds: [
        { c: "lsblk", m: "Is the disk bigger than the partition? Then the partition must grow. [[ebs-extend]]" },
        { c: "df -hT", m: "The type and the size that Linux can really use. [[m-df]]" },
        { c: "aws ec2 describe-volumes-modifications --volume-ids ID", m: "The state of the size change. At `optimizing` you can already use the new size. [[ebs-modmon]]" }
      ],
      next: [
        { q: "Can you make a volume smaller?", a: "No. You make a new, smaller volume, copy the data, for example with `rsync`, and change over in a planned pause. [[ebs-modify x-rsync]]" }
      ],
      deep: [
        "**The new size was a mistake. Can the customer change the volume again right away?** Only after the first change is completed, and only to a bigger size. AWS allows up to four changes per volume in 24 hours. [[ebs-modify]]",
        "**Is the server slow while the volume grows?** The volume stays in use. During the change, the speed is between the old and the new setting. [[ebs-modify ebs-modmon]]",
        "**The volume has 3 TiB now, but the partition stops at 2 TiB. Why?** The disk has the old kind of partition table, MBR. It ends at 2 TiB. The new kind, GPT, can use more. `sudo fdisk -l` shows the kind: `dos` means MBR. The change needs a plan and a snapshot first. A new data disk with GPT, or without partitions, is often easier. [[f-volcon n-fdisk]]",
        "**Would you use RAID on EBS volumes?** Only RAID 0, and only when one volume is not fast enough. It spreads the data over several volumes and adds up their speed. But if one volume is lost, all data is lost. AWS does not recommend RAID 1, 5 or 6 on EBS, because they need extra speed for the second copy or for the check data. EBS already keeps copies on several servers in the zone. [[n-ebsraid n-ebswhat]]"
      ],
      q: "A customer grew an EBS volume from 50 to 100 GiB, but the server still shows 50. What is missing?",
      a: "The customer has done only the first step. The console changes only the volume. Inside the server, the partition and the file system must grow too. So I ask for the output of lsblk and df minus h T. If lsblk shows the disk with 100 and a partition with 50, the next step is growpart. If the disk has no partition, as on many extra data disks, I skip that step. Then the file system must grow. For XFS that is xfs_growfs with the folder, and for ext4 it is resize2fs with the partition, or with the disk itself if there is no partition. All this works while the server is running, but I would tell the customer to take a snapshot first. One more point: a volume can't shrink again. I used Terraform at Volvo Cars, so I would also ask if the volume is managed by code. If it is, the new size must go into the code too, or the code and the real volume no longer match.",
      basis: "work", s: "ebs-extend ebs-modify" },

    { id: "lvm", group: "disk", imp: "more", title: "Logical volumes (LVM), the basics",
      terms: ["lvm", "xfs-ext4"],
      why: "More important: a DevOps interview at Siemens (2026) asked what LVM is, and a search summary of Amazon cloud support reviews (2025) names the same question. A prep site's question list for Atlassian support asks how to free space when no new disk is available. The CompTIA Linux+ exam covers LVM too.",
      what: "LVM is a flexible layer between disks and file systems. Disks become physical volumes (PV), several PVs form a volume group (VG), and you cut logical volumes (LV) out of the group. [[m-lvm]]",
      short: "First I look at `pvs`, `vgs` and `lvs`: the important number is the free space in the group. If there's free space, `lvextend -r` grows the logical volume and its file system together. If not, I grow the EBS volume and the partition, if there is one, and run `pvresize`, or add a second volume to the group, and then run `lvextend`. Before any change I take snapshots of all disks in the group.",
      points: ["Look at the layers with `pvs`, `vgs` and `lvs`, and find the free space in the group.", "With free space, `lvextend -r` grows the logical volume and the file system together.", "Without free space, grow the EBS volume, then the partition if there is one, and run `pvresize`.", "Or attach a second volume and add it to the group.", "Take snapshots of all disks in the group before any change."],
      breaks: [
        "The EBS volume is bigger, but LVM still sees the old size. Look at `sudo pvs`. If the physical volume is the whole disk, run `pvresize` on the disk. If it is a partition, run `growpart` first, and then `pvresize` on the partition. [[w-pvresize]]",
        "The group has no free space, so the logical volume can't grow. Add a disk to the group or grow one. [[m-lvm m-lvextend]]",
        "The logical volume grew, but the file system did not, because the option `-r` was missing. [[m-lvextend]]"
      ],
      cmds: [
        { c: "sudo pvs; sudo vgs; sudo lvs", m: "The disks, the groups and the logical volumes. `VFree` is the space you can still use. On Amazon Linux 2023, install the tools first: `sudo dnf install lvm2`. [[w-pvs m-lvm w-alami]]" },
        { c: "sudo pvresize /dev/nvme1n1", m: "Tells LVM that the disk is bigger. [[w-pvresize]]" },
        { c: "sudo lvextend -r -l +100%FREE /dev/GROUP/NAME", m: "Gives all free space to one logical volume and grows its file system. [[m-lvextend]]" }
      ],
      next: [
        { q: "What is LVM for? Why not plain partitions?", a: "LVM puts a pool between the disks and the file systems. You can grow a volume while it is in use, add a disk to the pool, and move data off a disk while the system runs. A plain partition is fixed to one place on one disk, so growing it often means moving other partitions. [[m-lvm m-pvmove]]" },
        { q: "The volume group is full, and you can't add a disk. Where do you find space?", a: "First look inside the group with `lvs`: a volume nobody uses, or an old snapshot, can be removed after the owner agrees. Then think about shrinking another volume, after a backup or snapshot. ext4 can shrink, but only unmounted, so it needs a short stop. XFS can grow, but in practice not shrink. `lvreduce -r` shrinks the file system and the volume together; without `-r`, the data in the part you cut off is lost. [[m-lvm m-lvreduce m-resize2fs m-xfsgrowfs]]" },
        { q: "How do you take a disk out of a volume group?", a: "Move its data to the other disks with `pvmove`, which works while the volumes are in use. Then `vgreduce` removes the empty disk from the group. The other disks need enough free space first, so check `pvs` before you start. [[m-pvmove m-lvm w-pvs]]" },
        { q: "You get two empty disks. How do you build one LVM volume on them, from the start?", a: "Three commands, one for each layer: `pvcreate`, `vgcreate` and `lvcreate`. `pvcreate /dev/nvme1n1 /dev/nvme2n1` prepares each disk for LVM. `vgcreate data /dev/nvme1n1 /dev/nvme2n1` joins them into a volume group called data. `lvcreate -L 100g -n app data` cuts a 100 GiB logical volume out of it, or `-l 100%FREE` for all of it. Then make a file system on `/dev/data/app`, mount it, and add it to fstab. [[m-lvm m-lvcreate]]" },
        { q: "What is an LVM snapshot, and what do you use it for?", a: "A copy of a logical volume at one moment, made with `lvcreate -s` and a size. You can back up from it while the original volume, the origin, stays in use, and `lvconvert --merge` rolls the origin back to it. The usual kind is copy on write: it keeps the old version of each block that changes in the origin, so it needs only enough space for the writes you expect. [[m-lvcreate m-lvconvert]]" }
      ],
      deep: [
        "**Which path do you use for a logical volume?** The `/dev/VG/LV` path, such as `/dev/data/app`. lvm(8) says the `/dev/mapper` names are meant for internal use and may change. [[m-lvm]]",
        "**How big must an LVM snapshot be, and what if the origin is in use when you roll it back?** lvcreate(8) says 20 percent of the origin is often enough. `lvs` shows how full the snapshot is, and `lvextend` gives it more space. If the origin is in use, such as the root file system, the merge waits until the origin is next activated, which for root means a reboot. [[m-lvcreate m-lvconvert]]"
      ],
      q: "How do you give more space to a file system on LVM?",
      a: "First I look at what is there, with pvs, vgs and lvs. They show the disks, the group and the logical volumes. The important number is the free space in the group. If there is free space, one command is enough: lvextend with the option minus r. It grows the logical volume and the file system together. If there is no free space, I have two ways. I grow the EBS volume, then the partition if there is one, and run pvresize, so that LVM sees the new size. Or I attach a second volume and add it to the group. Then I run lvextend. Before any change I take snapshots of all disks in the group. I have not run LVM in production. My experience is with containers and cloud platforms. But the idea is the same as with a partition: every layer must grow, from the outside to the inside.",
      basis: "know", s: "m-lvm w-pvresize m-lvextend" },

    // ------------------------------------------------------------ CPU and memory
    { id: "load", group: "cpu", imp: "more", title: "Load average, CPU use and steal time",
      terms: ["load-average", "top", "iowait", "iostat", "steal-time", "cpu-credits"],
      why: "More important: six of the support, SRE and DevOps questions collected for this site are about load and a slow server. Siemens (2026) asked what load average means, and a 2026 prep guide lists what it measures among the questions Google SRE candidates reported. A slow server is also in 5 of 16 AWS support reports.",
      what: "Load average is the number of tasks that run, wait for a CPU, or are stuck waiting for the disk, as an average over 1, 5 and 15 minutes. Steal time (`st`) is CPU time that your virtual server wanted but the host gave to somebody else. [[m-uptime m-top]]",
      short: "It depends on the number of CPUs and on the reason. With 16 CPUs a load of 8 is usually fine; with 2 CPUs about six tasks are always waiting. I compare the 1, 5 and 15 minute values to see if it's getting worse. Then `top` tells me why: either a process keeps the CPU busy, or the CPU is mostly idle and the tasks are waiting for the disk.",
      points: ["Compare the load with the number of CPUs, which `nproc` shows.", "Read the three numbers, for 1, 5 and 15 minutes, to see if it is getting better or worse.", "If the CPU is busy in `top`, find the process at the top of the list.", "If the CPU is mostly idle, tasks are waiting for the disk, because Linux counts those too, and `iostat` finds the slow disk.", "On a virtual server, also check the steal time, and on a T type instance the CPU credits."],
      breaks: [
        "The load stays above the number of CPUs: tasks have to wait. [[m-uptime]]",
        "The load is high, but the CPU is idle: tasks wait for the disk. `wa` is high. [[m-uptime m-top]]",
        "A T type instance (it saves CPU credits when it is quiet) has used up its credits. In standard mode it falls back to its low baseline speed. [[ec2-burst]]",
        "`st` stays high: the host does not give your server the CPU time it asks for. On a T type instance, check the CPU credits first, because an empty credit balance also shows as steal. If credits are not the reason, a stop and start usually moves the server to another host. A stop erases instance store disks. [[m-top kc-cpu ec2-stopstart]]"
      ],
      cmds: [
        { c: "uptime", m: "The load of the last 1, 5 and 15 minutes. Is it going up or down? [[m-uptime]]" },
        { c: "nproc", m: "The number of CPUs. Compare the load with it. [[w-nproc]]" },
        { c: "top", m: "`us` programs, `sy` kernel, `wa` waiting for the disk, `st` steal. Press `P` to sort by CPU, `M` to sort by memory. [[m-top]]" },
        { c: "vmstat 1", m: "`r` above the number of CPUs: a queue for the CPU. `b`: tasks blocked on the disk. [[m-vmstat]]" },
        { c: "cat /proc/loadavg", m: "The same three numbers, then running and total tasks, then the newest PID. [[m-procloadavg]]" }
      ],
      next: [
        { q: "What does iowait mean?", a: "The CPU has nothing to do, while a request to the disk is still open. So iowait is not CPU work. It is a hint to look at the disk. [[n-mpstat]]" },
        { q: "One CPU is at 100 percent, and the other seven are idle. What does that tell you?", a: "Probably one thread does all the work. More CPUs will not help. The program must split its work, or it needs a faster CPU. `mpstat -P ALL 1` shows each CPU. [[n-60s n-mpstat]]" },
        { q: "What exactly does the load number count, and how is it averaged?", a: "About every 5 seconds the kernel counts the tasks that are running or waiting for a CPU, plus those in state D, the sleep that can't be interrupted. It counts threads, not only processes. The three numbers are averages that fade out old samples over 1, 5 and 15 minutes, so a sudden spike shows in the first number long before the third. [[k-loadavgc k-loadavgh m-procloadavg]]" },
        { q: "How do you keep one busy job from slowing the whole server?", a: "Start it with a lower priority, `nice -n 19 COMMAND`. That puts it behind the other programs of the same session. Against a separate service, such as the web app, it may change nothing. Then use a low weight: `sudo systemd-run -p CPUWeight=5 COMMAND`. A systemd service can get a hard cap instead, such as `CPUQuota=20%`, and `MemoryMax=` ends only that service if it grows too big. `systemd-run` does the same for a one-off command. And set an alarm on load and CPU, so you hear about it before the users do. [[n-nice m-sched n-resourcectl al-reslimit m-systemdexec]]" }
      ],
      deep: [
        "**What is steal time?** The time in which your virtual server wanted to run, but the host did not give it a CPU. On T instances in standard mode, it goes up when the CPU credits are used up. T3 and newer start in unlimited mode: they stay fast, but can cost extra. [[m-top kc-cpu w-unlim]]"
      ],
      q: "The load average is 8. Is that a problem?",
      a: "It depends on two things: the number of CPUs and the reason for the load. I run nproc. With 16 CPUs, a load of 8 is usually fine. With 2 CPUs, about six tasks are waiting all the time. Then I look at the three numbers, for 1, 5 and 15 minutes. They tell me if it is getting better or worse. Next I want to know why. If the CPU is busy in top, I find the process at the top of the list. If the CPU is mostly idle but the load is high, the tasks are waiting for the disk, because Linux counts those too. Then I use iostat to find the slow disk. On a virtual server I also look at the steal time. And on a T type instance I check the CPU credits in CloudWatch. So I never give an answer from the load number alone.",
      basis: "know", s: "m-uptime m-top ec2-burst m-iostat youtube-watch-2 brendangregg-linux-load-averages" },

    { id: "history", group: "cpu", imp: "more", title: "Yesterday's numbers: sar",
      why: "More important: two of eight first-hand AWS support reports name `sar`, and a Red Hat interview (2020) asked for proof that the load was high earlier. It helps only if it was collecting before the problem, so learn what it can show.",
      what: "`sar`, from the package sysstat, saves numbers about CPU, memory, disk and network, by default every 10 minutes. So you can look at a problem that is already over. [[n-sar n-kcatop]]",
      short: "Nobody was watching, so I need numbers that were saved. I look in CloudWatch at the CPU, disk and network for that time, and on the server I use `sar`, which has a value for every ten minutes if the collection was on. Then I ask what ran at that time, such as cron jobs, backups or updates, and read the journal. If nothing was saved, I say so and switch the collection on.",
      points: ["Ask how long it was slow and what the users saw.", "Look in CloudWatch for the CPU, the disk and the network, and remember that memory needs the agent.", "On the server, `sar` has numbers for every ten minutes if the collection was on.", "Compare with the hour before, and ask what ran at that time: cron jobs, timers, backups, updates.", "If nothing was saved, say so, and switch the collection on for the next time."],
      breaks: [
        "The collection was never started, so there is nothing to look at. Check it before you need it. [[n-kcatop]]",
        "The problem lasted one minute. CPU, disk and network are averages of 10 minutes, and memory and load are the value of one moment. So you may not see it. AWS shows how to collect every minute. [[n-kcatop n-sar]]",
        "You look for memory in the standard CloudWatch metrics. They don't have it. The CloudWatch agent adds it. [[ec2-metrics cwagent]]"
      ],
      cmds: [
        { c: "systemctl status sysstat-collect.timer", m: "Does the server collect the numbers? [[n-kcatop]]" },
        { c: "sar -q", m: "The load of today, one line for each 10 minutes. [[n-sar]]" },
        { c: "sar -r -s 02:30:00 -e 03:30:00", m: "Memory between 2:30 and 3:30 today. `-u` shows the CPU, `-d` the disks, `-n DEV` the network. [[n-sar]]" },
        { c: "sar -q -f /var/log/sa/sa21", m: "The load on day 21 of this month. On Ubuntu the folder is `/var/log/sysstat`. [[n-kcatop f-ubsar]]" }
      ],
      next: [
        { q: "Do you have a method for a slow server?", a: "Yes. For each resource (CPU, memory, disk, network) I check three things: how busy it is, if work is waiting, and if there are errors. This is called the USE method: utilization, saturation, errors. [[n-usemethod]]" }
      ],
      deep: [
        "**Which metrics does EC2 not give you by default?** Memory, disk space and single processes, because AWS can't look inside your server. The CloudWatch agent runs inside and sends them. [[ec2-metrics cwagent z-al-cw]]"
      ],
      q: "A server was very slow at three in the morning. Now everything is fine. How do you look for the reason?",
      a: "Nobody was watching at three, so I need numbers that were saved. First I ask how long it was slow, and what the users saw. Then I look in CloudWatch: the CPU, the disk and the network of the instance, and the requests on the load balancer. For memory, CloudWatch needs its agent. On the server I use sar, from the package sysstat. If the collection was on, it has numbers for every ten minutes. I look at the load, the memory and the disk between half past two and half past three, and compare them with the hour before. Then I ask what ran at that time: cron jobs, timers, backups, updates. The journal shows me the messages of these minutes. Often the picture is clear then, for example a backup that keeps the disk busy. If nothing was saved, I say so openly. I switch the collection on, so that we have numbers the next time. I know sar from the manual and from AWS's own guide, not from production work.",
      basis: "know", s: "n-sar n-kcatop ec2-metrics cwagent m-journalctl" },

    { id: "memory", group: "cpu", imp: "more", title: "Memory, cache and swap",
      terms: ["free", "available-memory", "swap", "vmstat", "oom-killer", "page-cache", "swappiness", "transparent-huge-pages"],
      why: "More important: memory is named in 7 of 16 AWS support interview reports and in 7 of 17 from similar jobs, and two Meta production engineer rounds (2025) list memory management. This question also checks that you can calm a customer with a plain explanation.",
      what: "Linux uses spare memory to keep copies of files (the cache), because memory is much faster than a disk, and it gives this memory back when programs need it. Swap is disk space that is used when memory is short, and it is slow. [[m-free k-oom]]",
      short: "With virtual memory, each process gets its own address space, and the kernel maps it to real memory page by page, so one process can't read another's memory. RAM is the real, fast memory. Swap is disk space that the kernel uses when RAM is short: a safety net, but much slower. On a server I read `available` in `free -h`, not `free`, because Linux uses spare memory for copies of files and gives it back.",
      points: [
        "Each process gets its own address space, so it can't read the memory of another one.",
        "The kernel maps it to real memory, page by page.",
        "RAM is the real memory. Swap is disk space, and much slower.",
        "Swap that is busy all the time means that memory is short.",
        "Read `available`, not `free`: Linux uses spare memory for copies of files."
      ],
      breaks: [
        "People see a low `free` value and worry. The important value is `available`: the memory that new programs can still get without swap. [[m-free]]",
        "A real shortage: `available` is near zero. If the server has swap, `si` and `so` in `vmstat` are also above zero: it moves memory to disk and back and gets very slow. Without swap they stay at zero, and the next sign is the OOM killer (the kernel ends a process). [[m-vmstat k-oom]]",
        "A memory leak: one process grows all the time, until the OOM killer ends it. [[k-oom]]",
        "The standard EC2 metrics do not show the memory inside the server. The CloudWatch agent adds it, for example `mem_used_percent`. [[ec2-metrics cwagent]]"
      ],
      cmds: [
        { c: "free -h", m: "Read `available`. `buff/cache` is mostly copies of files, and Linux can give back most of it. [[m-free]]" },
        { c: "vmstat 1", m: "`si` and `so` above zero all the time: real memory pressure. Without swap they are always zero, so zero proves nothing. [[m-vmstat]]" },
        { c: "ps aux --sort=-%mem | head", m: "The biggest processes. `RSS` is the real memory. [[m-ps]]" },
        { c: "swapon --show", m: "Is there swap, and how much is used? No output: no swap. [[m-swapon]]" }
      ],
      next: [
        { q: "A customer says: my server has only 200 MB of free memory. Will it crash?", a: "Probably not, and I'd calm the customer first: Linux uses spare memory to keep copies of files and gives it back when a program needs it, so a low `free` value is normal. The number to read is `available`. Then I check for real pressure: swap that moves all the time, OOM killer messages in the kernel log, or one process that keeps growing. If that's quiet, I'd suggest an alarm on memory." },
        { q: "What is the difference between VSZ and RSS?", a: "VSZ is what the process has reserved. RSS is what is really in memory now. For \"who uses my memory\", look at RSS. Shared libraries are counted in every process, so the sum can be higher than the real use. [[m-ps n-smaps]]" },
        { q: "Is swap good or bad?", a: "It is a safety net. Without swap, the OOM killer ends a process when the memory is full. With swap, the server has a reserve, but it becomes slow, because a disk is much slower than memory. When swap is full, too, the OOM killer still comes. If swap is busy all the time, the server needs more memory. [[d-resource m-vmstat]]" },
        { q: "How does the kernel keep one process out of another's memory?", a: "Each process uses virtual addresses, and the kernel keeps a page table for each process that maps them to real memory. The processor checks every access against this map. If the process has no mapping at that address, or the mapping does not allow the access, the kernel stops it with SIGSEGV, the segmentation fault. So one program can crash itself, but not read another's memory. [[k-oom m-signal m-sigaction]]" },
        { q: "If memory is private, how do two processes share data?", a: "They ask the kernel for a channel. A pipe passes a stream from one to the other, as in `a | b`. A UNIX socket is a two-way connection on the same server, which databases and Docker use. Shared memory maps the same pages into both processes, which is the fastest, but they must take turns. Signals only say that something happened; they carry no data. [[n-ipcs n-unix7 n-svipc m-signal]]" }
      ],
      deep: [
        "**What is swappiness?** The setting `vm.swappiness`, from 0 to 200, tells the kernel how expensive swapping is compared with dropping file cache. The default is 60, and 100 means both cost the same. A low value keeps program memory in RAM longer. MongoDB, for example, asks for 0 or 1 on its servers. [[k-vmsysctl mdb-prod]]",
        "**What are transparent huge pages (THP)?** The kernel uses big pages, usually 2 MB instead of 4 KB, so the processor needs fewer entries to find memory. It can also use more memory and make some page faults slower. Advice differs by product and version: MongoDB 7.0 and older says to turn THP off, MongoDB 8.0 and later say to turn it on (except on PPC64LE and s390x). So read the vendor's notes for the exact version. [[k-thp k-oom mdb-prod mdb-tcmalloc]]",
        "**What are dirty pages?** File data that a program wrote, which is still only in memory. The kernel writes it to disk in the background. When too much is waiting, programs that write must wait too, and that shows up as a sudden stall in writes. `vm.dirty_background_ratio` and `vm.dirty_ratio` set the two limits. [[k-vmsysctl]]",
        "**What happens when an access does not fit the page table?** The processor raises a page fault, and the kernel decides. If the address belongs to the process, the kernel loads the page and the program goes on. If the process has no mapping at that address, or the mapping does not allow the access, such as a write to memory that is read only, the kernel stops it with SIGSEGV. [[k-oom m-signal m-sigaction]]",
        "Linux may promise more memory than it has, because most programs never use all they ask for. This is called overcommit. [[n-overcommit]]"
      ],
      q: "What is virtual memory, and what is the difference between RAM and swap?",
      a: "With virtual memory, each process gets its own address space, and the kernel maps it to real memory page by page. So one process can't read another's memory. RAM is the real, fast memory. Swap is disk space for when RAM is short, and much slower. Customers mostly ask this: \"My server has only 200 MB of free memory. Will it crash?\" I would calm the customer first, because this is often normal. Linux uses spare memory to keep copies of files, the cache, because memory is much faster than a disk. When a program needs the memory, Linux gives it back. So the free column is low on a healthy server. The important number is the column available. If there are 5 GB available, there is no problem. Then I check for real signs of pressure. If the server has swap, do the swap numbers in vmstat move all the time? Are there OOM killer messages in the kernel log? Does one process grow day after day? If all this is quiet, I explain it in plain words and suggest an alarm on memory, with the CloudWatch agent. At Volvo Cars I supported users who were not comfortable with the terminal, so I would keep it short: this is normal, this is the number to watch, and at this value please call us.",
      basis: "work", s: "m-free m-vmstat k-oom cwagent" },

    { id: "oom", group: "cpu", imp: "more", title: "The OOM killer",
      terms: ["oom-killer", "sigkill", "journalctl", "dmesg", "rss", "memory-leak"],
      why: "More important: a 2026 prep guide lists a Pod that keeps restarting with exit code 137, a kill signal, among the questions Google SRE candidates reported, and a 2019 AWS support report has a memory shortage case. AWS's rescue tool also looks for the message `invoked oom-killer`.",
      what: "OOM means out of memory. When the kernel can't get enough memory, its OOM killer chooses a process and ends it, to save the rest of the system. [[k-oom]]",
      short: "When a log just stops, I suspect the OOM killer, because it ends a process with signal 9 and the program can't write a last line. The proof is in the kernel log: `journalctl -k` for that night, searched for `killed process`, with `-b -1` if the server has restarted since. If it's not there, I look for a reboot, an update, a scheduled job or a person who stopped it.",
      points: ["A log that just stops points to something outside the program, first of all the OOM killer, which uses signal 9.", "The proof is in the kernel log: `journalctl -k`, searched for `killed process`.", "If the server restarted since then, add `-b -1`, because `-k` shows only the current boot.", "If nothing is there, look for a reboot, a package update, a scheduled job or a person who stopped it.", "Ask why the memory ran out, because the process that was killed is not always the one that leaked."],
      breaks: [
        "The app is gone, and its own log shows no error. The kernel used SIGKILL, so the app had no time to write a last line. [[m-signal y-oomkill]]",
        "A container reaches its own memory limit. The kernel ends a process inside this container, even if the host has free memory. [[k-cgroup2]]",
        "The process that dies is not always the guilty one. The kernel mostly picks a process that uses a lot of memory. [[w-oomscore]]"
      ],
      cmds: [
        { c: "sudo journalctl -k | grep -i \"killed process\"", m: "The time, the name and the memory of the process that was ended. `-k` shows only the current boot. If the server restarted since then, add `-b -1`. [[y-oomkill m-journalctl]]" },
        { c: "sudo dmesg -T | grep -i oom", m: "The same from the live kernel log, with readable times. [[m-dmesg]]" },
        { c: "systemctl status NAME", m: "`Result: oom-kill` means that this service was the victim. [[m-systemdexec m-systemdservice]]" },
        { c: "docker inspect -f \"{{.State.OOMKilled}}\" NAME", m: "`true`: the container ran out of memory. When it starts again, the value goes back to `false`. Then look at the kernel log. [[w-swagger d-inspect]]" }
      ],
      next: [
        { q: "How does the kernel choose which process dies?", a: "Each process has a score, mostly from the memory it uses. The highest score dies. You can see it in `/proc/PID/oom_score`. So the victim is often the database, even if another program has the leak. [[n-oomscore w-oomscore]]" }
      ],
      deep: [
        "**Can you protect a process?** Yes. In the systemd unit, `OOMScoreAdjust=` moves the score, and -1000 means never. But then another process dies. So it is no replacement for more memory, or for a limit on the program that grows. [[m-systemdexec w-oomscore]]",
        "**Can it happen in a container while the host still has free memory?** Yes. If the container reaches its own memory limit, the kernel ends a process inside it. The host is fine. `docker inspect` shows `OOMKilled: true`. [[k-cgroup2 d-resource w-swagger]]"
      ],
      q: "A process disappeared during the night, and its own log shows no error. How do you find out why?",
      a: "When a log just stops without an error, I think of something outside the program. My first suspect is the OOM killer. It ends a process with signal 9, so the program can't write a last line. The proof is in the kernel log. I run journalctl minus k for that night and search for \"killed process\". Minus k shows only the current boot, so if the server restarted since then, I add minus b minus 1. The entry shows the time, the name and the memory. If I find nothing there, I look for other reasons: a reboot, a package update, a scheduled job, or a person who stopped it. Then I ask why the memory ran out, because the process that was killed is not always the one that leaked. At Proptimal I debugged a production crash from the logs, so the first step is familiar to me: find the exact time, and then read every log around that time, not only the log of the app.",
      basis: "work", own: "One sentence on the Proptimal crash: what the logs showed and what you changed.", s: "k-oom y-oomkill m-journalctl w-oomscore" },

    { id: "limits", group: "cpu", imp: "less", title: "Limits: too many open files",
      why: "Less important: an Apple SRE interview (2024) asked about file descriptors, which the topic \"File descriptors, open files and the VFS\" explains. This one adds the limit, which a busy server can reach because every connection counts.",
      what: "Linux limits how many files and connections one process may have open; each one uses a file descriptor (a number for something that is open). When the limit is reached, the app gets `Too many open files`. [[m-open]]",
      short: "Every open file and network connection uses a file descriptor, and each process has a limit, so more connections at busy times hit it. I read the real limit in `/proc/PID/limits` and count how many are open now. If the number rises and falls with the traffic, I raise the limit with `LimitNOFILE` in the unit file. If it only grows, the app forgets to close something, and the fix is in the code.",
      points: ["Every open file and every network connection uses a file descriptor, and each process has a limit.", "Read the real limit of the running process in `/proc/PID/limits`, and count what is open now.", "If the number follows the traffic up and down, the limit is too low.", "For a systemd service, raise it with `LimitNOFILE=` in the unit file, because the limits file in `/etc/security` is only for login sessions.", "If the number only grows, the app forgets to close something, and the fix is in the code."],
      breaks: [
        "Every client connection needs a descriptor, so the app fails only when it is busy. [[m-open v-procfd]]",
        "You raise the limit in `/etc/security/limits.conf`, and the service does not change. That file is for login sessions. A systemd service needs `LimitNOFILE=` in its unit file. [[m-limits m-systemdexec]]",
        "The app opens files and never closes them. A higher limit only moves the crash to a later time."
      ],
      cmds: [
        { c: "cat /proc/PID/limits", m: "`Max open files` is the real limit of this process. [[v-proclimits]]" },
        { c: "sudo ls /proc/PID/fd | wc -l", m: "How many are open now. Run it twice. Does the number grow? [[v-procfd]]" },
        { c: "sudo lsof -p PID", m: "What they are: files, logs or connections. [[m-lsof]]" }
      ],
      next: [
        { q: "You raised the limit in `/etc/security/limits.conf`, but the service still has the old one. Why?", a: "That file is for login sessions, not for systemd services. Set `LimitNOFILE=` in the unit file of the service. [[m-limits m-systemdexec]]" },
        { q: "How do you tell a leak from a normal need?", a: "Count the open files more than once with `sudo ls /proc/PID/fd | wc -l`: a normal need falls with the traffic, a leak only grows. With a leak, a higher limit only moves the crash to a later time. [[v-procfd]]" },
        { q: "How do you see what the open files are?", a: "`sudo lsof -p PID` lists them: files, logs or connections. [[m-lsof]]" }
      ],
      q: "A service fails with \"Too many open files\", but only at busy times. What do you do?",
      a: "Every open file and every network connection uses one file descriptor, and each process has a limit. At busy times there are more connections, so the service hits the limit. First I read the real limit of the running process, in /proc, in the file limits. Then I count how many are open now. The important question is: is it a normal need or a leak? If the number goes up with the traffic and comes down again, the limit is too low. For a systemd service I raise it in the unit file, with LimitNOFILE, because the limits file in /etc/security is only for login sessions. If the number only grows and never comes down, the app forgets to close something. Then a higher limit gives me some hours, but the fix is in the code. I use Python every day, and there I would first look for files and connections that are opened without a clean close.",
      basis: "work", s: "v-proclimits v-procfd m-limits m-systemdexec" }
  ]);
})();
