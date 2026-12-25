// Linux interview guide, part 3c: the Linux internals that SRE and production engineer screens ask (added 2026-12-23).
// Signals, file descriptors, vmstat and iostat, strace and /proc, the kernel against user space, at the level of a spoken answer with follow-ups.
// Load it after linux-topics-2.js. The sources that only these topics cite are added here; the others are in linux-sources.js.
// Each page was opened and checked on 2026-12-23.
(function () {
  var G = window.INTERVIEW.linux;
  // A subject page may load this file without the files that set the groups and topics, so make sure the lists exist.
  G.sources = G.sources || {};
  G.topicGroups = G.topicGroups || [];
  G.topics = G.topics || [];
  Object.assign(G.sources, {
    "m-dup": { t: "man page: dup(2)", u: "https://man7.org/linux/man-pages/man2/dup.2.html" },
    "k-vfs": { t: "Linux kernel docs: Overview of the Linux Virtual File System", u: "https://docs.kernel.org/filesystems/vfs.html" },
    "n-wchan": { t: "man page: proc_pid_wchan(5)", u: "https://man7.org/linux/man-pages/man5/proc_pid_wchan.5.html" },
    "n-pstack": { t: "man page: proc_pid_stack(5)", u: "https://man7.org/linux/man-pages/man5/proc_pid_stack.5.html" },
    "n-pstatus": { t: "man page: proc_pid_status(5)", u: "https://man7.org/linux/man-pages/man5/proc_pid_status.5.html" },
    "n-interrupts": { t: "man page: proc_interrupts(5)", u: "https://man7.org/linux/man-pages/man5/proc_interrupts.5.html" },
    "n-sigsafety": { t: "man page: signal-safety(7)", u: "https://man7.org/linux/man-pages/man7/signal-safety.7.html" },
    "n-setsid": { t: "man page: setsid(1)", u: "https://man7.org/linux/man-pages/man1/setsid.1.html" },
    "m-syscall2": { t: "man page: syscall(2)", u: "https://man7.org/linux/man-pages/man2/syscall.2.html" },
    "n-procstat": { t: "man page: proc_pid_stat(5)", u: "https://man7.org/linux/man-pages/man5/proc_pid_stat.5.html" },
    "n-vdso": { t: "man page: vdso(7)", u: "https://man7.org/linux/man-pages/man7/vdso.7.html" },
    "k-kthreads": { t: "Linux kernel docs: Reducing OS jitter due to per-cpu kthreads", u: "https://docs.kernel.org/admin-guide/kernel-per-CPU-kthreads.html" },
    // Added by the review on 2026-12-23.
    "k-dpath": { t: "Linux kernel source: fs/d_path.c (a deleted file's path gets \" (deleted)\")", u: "https://raw.githubusercontent.com/torvalds/linux/master/fs/d_path.c" },
    "m-setbuf": { t: "man page: setbuf(3) (files are block buffered, stderr is not buffered)", u: "https://man7.org/linux/man-pages/man3/setbuf.3.html" }
  });
  G.topicGroups.push({ id: "inside", title: "Inside Linux: what SRE screens ask" });
  G.topics = G.topics.concat([
    { id: "signals", group: "inside", imp: "more", title: "Signals: handlers, masks and protecting a process",
      terms: ["signal", "sigterm", "sigkill", "signal-mask", "interrupt"],
      why: "More important: a search snippet of a Meta production engineer report (about 2026) names Linux signals in the onsite systems round. One prep guide for Meta's screen goes from stopping a hung program to shielding one, and another lists signal handlers and the signal mask among the questions Google SRE candidates reported.",
      what: "A signal is a short notice from the kernel to a process, such as SIGTERM (please stop) or SIGSEGV (a bad memory access). For each signal, a process keeps the default action, ignores the signal, or runs its own function, called a handler. SIGKILL and SIGSTOP can't be caught, blocked or ignored. [[m-signal]]",
      short: "The kernel marks the signal as pending, and delivers it when the process next returns to its own code. For most signals the default action ends the process, unless it ignores the signal or has a handler for it. A process can also block a signal for a while, but none of this works for SIGKILL and SIGSTOP. Without changing the code, I'd start it with `nohup` or `setsid`, or as a systemd service.",
      points: ["The kernel marks the signal as pending and delivers it when the process next goes back to its own code.", "For each signal there are three choices: the default action, ignoring it, or running a handler.", "A blocked signal waits and arrives when it is unblocked.", "SIGKILL and SIGSTOP can't be caught, blocked or ignored, though a process in state D must first leave its wait in the kernel.", "To protect a program without changing its code, start it with `nohup` or `setsid`, or run it as a systemd service."],
      breaks: [
        "A service does not react to SIGTERM, so every stop waits for the timeout. systemd sends SIGTERM to the processes of the service, waits `TimeoutStopSec=`, and then sends SIGKILL. [[m-systemdkill]]",
        "You send SIGHUP to make a program read its settings again, and it ends instead. It has no handler for SIGHUP, and the default action of SIGHUP is to end the process. Check `SigCgt` in `/proc/PID/status` first. [[m-signal n-pstatus]]",
        "A program blocked a signal and never unblocked it, so the signal waits as pending and nothing seems to happen. In `/proc/PID/status`, `SigBlk` shows the blocked signals and `ShdPnd` the ones pending for the whole process, which is where a signal from `kill` waits. `SigPnd` lists only those sent to one thread. [[n-pstatus m-signal]]",
        "A handler calls `printf` or allocates memory, and the program hangs or crashes now and then. Only functions that are async-signal-safe may run in a handler. [[n-sigsafety]]"
      ],
      cmds: [
        { c: "kill -L", m: "The names and numbers of all signals, as a table. `kill -l` lists the names; the bash built-in `kill` treats `-L` the same as `-l`. [[m-kill m-bash]]" },
        { c: "kill -s HUP PID", m: "Sends one signal by name. Without `-s`, `kill` sends SIGTERM. [[m-kill]]" },
        { c: "grep -E 'ShdPnd|Sig(Pnd|Blk|Ign|Cgt)' /proc/PID/status", m: "Pending (`ShdPnd` for the whole process, `SigPnd` for this thread), blocked, ignored and caught signals, as hex masks. Bit N-1 stands for signal N, so SIGTERM (15) is `0x4000`. [[n-pstatus]]" },
        { c: "trap 'echo stopping; exit 1' TERM", m: "In a shell script: run this text when SIGTERM arrives. `trap '' HUP` ignores the signal, for the script and the commands it starts. [[m-bash]]" },
        { c: "cat /proc/interrupts", m: "Hardware interrupts, counted per CPU and per device. [[n-interrupts]]" }
      ],
      next: [
        { q: "What is the difference between an interrupt and a signal?", a: "An interrupt goes from hardware, such as a network card or the timer, to the kernel. The CPU stops what it is doing and runs the kernel's code for that device. A signal goes from the kernel to a process, and the process sees it the next time it goes from the kernel back to its own code. So interrupts are for the kernel and devices, and signals are for programs. [[n-interrupts m-signal]]" },
        { q: "What is the difference between blocking a signal and ignoring it?", a: "An ignored signal is thrown away when it arrives. A blocked signal is kept as pending and delivered as soon as the process unblocks it. Programs block signals for a short time to protect work that must not be interrupted. Each thread has its own signal mask, the set of signals it blocks. [[m-signal]]" },
        { q: "How do you protect a program from a hangup or Ctrl+C without changing its code?", a: "Start it so that the signal is ignored, or never reaches it. `nohup` starts it with SIGHUP ignored. `setsid` starts it in a new session, away from your terminal, so neither a hangup nor Ctrl+C from that terminal reaches it. The cleanest way is a systemd service, which does not belong to your login at all. Nothing protects a process from SIGKILL. [[n-nohup n-setsid m-signal]]" }
      ],
      deep: [
        "**What exactly happens when you run `kill -9 PID`?** The kernel marks SIGKILL as pending, and the process can't catch, block or ignore it. The process ends without running any more of its own code, so it can't flush buffers or remove lock files. Its parent gets SIGCHLD and must collect the exit status. A process in state D ends only when its wait inside the kernel is over. [[m-kill m-signal m-wait m-ps]]",
        "**Why should a handler do almost nothing?** The signal can arrive in the middle of any function, for example while `malloc` is changing its lists. If the handler calls the same function, that data can break. So a handler only sets a flag, and the main loop does the real work. signal-safety(7) lists the safe functions. [[n-sigsafety]]",
        "**What happens to a system call that a signal interrupts?** If the handler was set with the flag `SA_RESTART`, many calls start again by themselves. Otherwise the call fails with the error `EINTR`, and the program must try again. [[m-signal]]",
        "**Why does `docker stop` always take 10 seconds for some apps?** The app runs as PID 1 in its container. The first process of a PID namespace gets only the signals it has a handler for, so SIGTERM with the default action is dropped. Docker waits 10 seconds and then sends SIGKILL, which still works from outside. Add a SIGTERM handler, or run with `--init`. [[x-pidns d-stop d-runcli]]",
        "**`nohup` only starts the program. Why does the program still ignore the hangup?** An ignored signal stays ignored after exec, so the program keeps the setting that `nohup` made. [[n-nohup m-execve]]"
      ],
      q: "What happens when you send a signal to a process, and how can a process protect itself from one?",
      a: "A signal is a short notice that the kernel delivers to a process. When I run kill, the kernel marks the signal as pending for that process. The next time the process goes from the kernel back to its own code, the kernel checks what the process wants for this signal. There are three choices: the default action, which for most signals ends the process; ignoring it; or running a handler, a function that the program registered. A process can also block a signal for a while. Then the signal waits and arrives when it is unblocked. Two signals are special. SIGKILL and SIGSTOP can't be caught, blocked or ignored, so they always work, though a process in state D must first leave its wait in the kernel. To protect a program without changing its code, I start it with nohup or setsid, or better as a systemd service, so the hangup of my terminal never reaches it. To see what a running process does with signals, I read the lines SigBlk, SigIgn and SigCgt in /proc/PID/status.",
      basis: "know", s: "m-signal m-kill n-nohup n-setsid n-pstatus" },

    { id: "fds", group: "inside", imp: "more", title: "File descriptors, open files and the VFS",
      terms: ["file-descriptor", "open-file-description", "inode", "vfs", "lsof", "redirection"],
      why: "More important: an Apple SRE interview (2024) asked about file descriptors and inodes, and a Meta operating systems round (2025) covered the VFS. It also explains two support cases: too many open files, and a deleted log that still fills the disk.",
      what: "A file descriptor is a small number that a process uses for something it has open: a file, a pipe, a network connection or a device. 0, 1 and 2 are input, output and errors. Each number points to an open file in the kernel, which holds the position and the mode, and that points to the inode, the file itself. [[m-open k-vfs]]",
      short: "A file descriptor is a small number that a process uses for anything it has open: a file, a pipe, a network connection or a device. When it calls `open`, the kernel follows the path, checks the rights and finds the inode, which is the file itself. Then it makes an open file entry with the position and the mode, and gives the process the lowest free number, which points to that entry.",
      points: ["A file descriptor is a small number for something a process has open, such as a file, a pipe or a network connection.", "0, 1 and 2 are input, output and errors.", "On `open`, the kernel follows the path, checks the rights and finds the inode, the file itself.", "It makes an open file entry with the position and the mode, and returns the lowest free number.", "`Too many open files` means that the process reached its limit, and network connections count too."],
      breaks: [
        "A deleted log still fills the disk, because a process holds it open. `lsof +L1` finds it. Restart the process, or empty the file through `/proc/PID/fd/N`. [[m-lsof m-unlink v-procfd]]",
        "`Too many open files` (EMFILE) means that this process reached its own limit. `ENFILE` means that the whole system ran out. [[m-open]]",
        "A program starts another program and passes on descriptors it should not have, such as a listening socket, so the port stays busy after a restart. Opening with `O_CLOEXEC` prevents it. [[m-open m-execve]]"
      ],
      cmds: [
        { c: "sudo ls -l /proc/PID/fd", m: "Every descriptor of the process and what it points to. `socket:[12345]` is a socket, such as a network connection, and `(deleted)` after a path is a removed file. [[v-procfd k-dpath]]" },
        { c: "sudo lsof -p PID", m: "The same, with file names, ports and types. [[m-lsof]]" },
        { c: "sudo lsof +L1", m: "Open files that were deleted. [[m-lsof]]" },
        { c: "stat FILE", m: "The inode number, the number of links, the size and the times. [[m-stat]]" }
      ],
      next: [
        { q: "What is the difference between a file descriptor and an inode?", a: "The inode is the file on the disk: its owner, rights, size, times and where the data is, but not its name. A name is only an entry in a folder that points to the inode. A file descriptor belongs to one process and points, through an open file in the kernel, to the inode. So a file can have several names, and many processes can have it open at once. [[m-inode m-open]]" },
        { q: "What does `2>&1` do in the kernel?", a: "The shell calls `dup2(1, 2)`: descriptor 2 becomes a copy of descriptor 1. Both now point to the same open file and share its position, so errors and normal output land in the same file without writing over each other. That is why the order on the line matters: `> out.txt 2>&1` sends both to the file, but `2>&1 > out.txt` sends errors to the old output, the terminal. [[m-dup m-bash]]" },
        { q: "What is the VFS?", a: "The virtual file system is the layer in the kernel that gives every file system the same interface. A program calls `open`, `read` and `write` the same way for ext4, XFS, NFS or `/proc`, and the VFS passes the call to the right file system. It also keeps a cache of names, the dentry cache, so a path does not have to be read from the disk each time. [[k-vfs]]" }
      ],
      deep: [
        "**After fork, parent and child write to the same file. Do they overwrite each other?** No. The child's descriptors point to the same open file as the parent's, so they share one position, and each write moves it on for both. Two processes that opened the file on their own have separate positions, and they do overwrite each other, unless the file was opened with `O_APPEND`. [[n-fork m-open]]",
        "**Why does deleting an open file not free the space?** Deleting removes a name. The file stays until its last name is gone and the last process has closed it. [[m-unlink]]",
        "**Which number does a new descriptor get?** The lowest one that is free. Old programs used this to redirect output: close 1, then open a file, which then gets 1. [[m-open]]",
        "**With `> out.txt 2>&1`, why can the lines in the file come out of order?** A program may hold its normal output in a buffer for a while. [[m-setbuf]]"
      ],
      q: "What is a file descriptor, and what happens when a process opens a file?",
      a: "A file descriptor is a small number that a process uses for anything it has open: a file, a pipe, a network connection or a device. Every process starts with three. Zero is input, one is output and two is errors. When a program calls open, the kernel follows the path through each folder, checks the rights, and finds the inode, which is the file itself, with its owner, size and data. Then it creates an open file entry that holds the current position and the mode, and gives the process the lowest free number, which points to that entry. The virtual file system layer makes this work the same way for ext4, XFS, NFS or /proc. In support this explains two common problems. Too many open files means that the process reached its limit of descriptors, and every network connection counts. And a deleted log that still fills the disk is a file that a process still holds open, which lsof plus L1 shows.",
      basis: "know", s: "m-open k-vfs m-inode m-lsof" },

    { id: "vmstat", group: "inside", imp: "more", title: "vmstat and iostat, column by column",
      terms: ["vmstat", "iostat", "iowait", "context-switch", "page-cache", "swap"],
      why: "More important: two undated Meta production engineer reports, seen only as search snippets, ask you to read `vmstat` output and say how the server is doing. A slow server is also in 5 of 16 AWS support interview reports, and `vmstat` points to one of four causes.",
      what: "`vmstat 1` prints one line per second about processes, memory, swap, disks, interrupts and CPU. `iostat -x 1` shows each disk: how many requests, how long they take, and how long the queue is. The first report of both is an average since the boot, so read from the second one. [[m-vmstat m-iostat]]",
      short: "I skip the first line, an average since the boot, and read from left to right. If `r` stays above the number of CPUs, there's a queue; `b` counts tasks blocked on I/O. `si` and `so` above zero every second mean real swapping. With the CPU split at the end, I have one of four answers: the CPU is busy, memory is short, the disk is slow, or the host takes our time.",
      points: ["Skip the first line, because it is an average since the boot.", "If `r` stays above the number of CPUs, there is a queue for the CPU, and `b` counts tasks blocked on I/O.", "A low `free` value is normal, but `si` and `so` above zero every second mean real swapping.", "In the CPU split, `us` is programs, `sy` the kernel, `wa` waiting for I/O and `st` time the host gave to someone else.", "End with one of four answers: the CPU is busy, memory is short, the disk is slow, or the host takes our time."],
      table: { head: ["Column", "Means", "Worry when"], rows: [
        ["`r`", "Tasks running or waiting for a CPU [[m-vmstat]]", "It stays above the number of CPUs"],
        ["`b`", "Tasks blocked, waiting for I/O [[m-vmstat]]", "It stays above zero, and `wa` is high"],
        ["`free`, `buff`, `cache`", "Unused memory, and memory that holds disk data [[m-vmstat]]", "Low `free` alone is normal. Check `available` in `free -h`"],
        ["`si`, `so`", "Memory read from swap and written to swap, per second [[m-vmstat]]", "Above zero every second"],
        ["`bi`, `bo`", "Data read from and written to disks, in KiB per second [[m-vmstat]]", "High while `b` and `wa` are high"],
        ["`in`, `cs`", "Interrupts and context switches per second [[m-vmstat]]", "`cs` very high, together with high `sy`"],
        ["`us`, `sy`, `id`, `wa`, `st`", "CPU time: programs, kernel, idle, waiting for I/O, taken by the host [[m-vmstat]]", "`wa` or `st` high for minutes"]
      ] },
      breaks: [
        "You read only the first line, a calm average since the boot, while the server is busy now. [[m-vmstat m-iostat]]",
        "`%util` in iostat is near 100, and you call the disk overloaded. For devices that serve many requests at once, such as SSDs and RAID, `%util` does not show the limit. Look at `r_await`, `w_await` and `aqu-sz`. [[m-iostat]]",
        "`wa` is high, and somebody wants more CPUs. The CPUs are waiting for the disk, so more of them will not help. [[m-vmstat n-mpstat]]"
      ],
      cmds: [
        { c: "vmstat 1 5", m: "Five reports, one per second. Skip the first. [[m-vmstat]]" },
        { c: "iostat -xz 1", m: "Extended numbers for each disk that is busy. `r_await` and `w_await` are milliseconds per request, time in the queue included. [[m-iostat]]" },
        { c: "pidstat -d 1", m: "Which process reads and writes the disk, in KiB per second. [[n-pidstat]]" },
        { c: "pidstat -w 1", m: "Context switches per process: `cswch/s` when it waits, `nvcswch/s` when it is pushed off the CPU. [[n-pidstat]]" }
      ],
      next: [
        { q: "In vmstat, `b` is 6, `wa` is 40, `bi` is high and `us` is low. What is going on?", a: "Six tasks are blocked on I/O, the CPU waits for the disk 40 percent of the time, and a lot is read from disk. The server waits for its disk; it is not short of CPU. I go to `iostat -xz 1` for the slow device and `pidstat -d 1` for the process that reads. The load average is high too, because tasks in state D count. [[m-vmstat m-iostat n-pidstat m-procloadavg]]" },
        { q: "`si` and `so` are not zero. Is that bad?", a: "A few pages now and then are normal: the kernel moves memory that nobody uses to swap. If both stay high every second, the server keeps moving memory back and forth, and everything gets slow. Then `free -h` shows little `available`, and the fix is more memory or a program that uses less. [[m-vmstat m-free]]" },
        { q: "`cs` is very high and `sy` is high, but `us` is low. What do you look at?", a: "The CPU spends its time in the kernel, switching between tasks, instead of doing the programs' work. Typical reasons are many threads that wake each other, tiny reads and writes, or threads that fight for a lock. `pidstat -w 1` shows which process switches the most, and `strace -c -p PID` shows which system calls it makes. [[m-vmstat n-pidstat m-strace]]" }
      ],
      deep: [
        "**Why does the first line differ from the rest?** vmstat and iostat first print averages since the last boot. Every later report covers only the interval you asked for. `iostat -y` leaves out the first one. [[m-vmstat m-iostat]]",
        "**What is the difference between `buff` and `cache`?** `cache` is mostly the page cache, copies of file contents. `buff` is memory for kernel buffers, usually a smaller part. The kernel can give back most of both when programs need memory. [[m-free]]",
        "**What does `st` mean on a cloud server?** Time in which the virtual server was ready to run, but the host ran something else. The topic \"Load average, CPU use and steal time\" explains what to do about it. [[m-vmstat]]"
      ],
      q: "Walk me through the output of vmstat 1 on a slow server. What do you read first?",
      a: "I skip the first line, because it is an average since the boot. Then I read from left to right. The r column is the number of tasks that run or wait for a CPU. If it stays above the number of CPUs, there is a queue for the CPU. The b column counts tasks blocked on I/O. Next come the memory columns. A low free value is normal, because the cache uses spare memory. What worries me is si and so above zero every second, which means real swapping. Then bi and bo, the data read from and written to disks. And last the CPU split: us for programs, sy for the kernel, wa for waiting on I/O, and st for time the host gave to someone else. So I end with one of four answers: the CPU is busy, memory is short, the disk is slow, or the host takes our time. Each one has its next tool: top, free, iostat, or the cloud console.",
      basis: "know", s: "m-vmstat m-iostat m-free" },

    { id: "strace", group: "inside", imp: "more", title: "strace and /proc: what is this process doing?",
      terms: ["strace", "system-call", "proc", "file-descriptor"],
      why: "More important: an Apple SRE round (2024) went into `/proc`, and a 2026 prep guide lists a process stuck in state D among the questions Google SRE candidates reported. A search snippet of a Meta screen (about 2026) names a deployment version problem to debug on a host. This topic has tools for all three.",
      what: "`/proc/PID` is a folder that the kernel makes for each process: its state, memory, open files, limits, and where it waits. `strace` shows every system call that a process makes, with its arguments and its result. Together they show what a process is doing, without a debugger. [[n-pstatus m-strace]]",
      short: "I start with its state in `ps`. If it uses a full CPU, it's busy in its own code, and strace may show nothing. If it sleeps, `strace -p PID` usually shows one call that doesn't return: a `read` on a socket points to a slow server on the other side, a `futex` to a lock or another thread. In state D, `wchan` and `stack` in `/proc` show where in the kernel it waits.",
      points: ["Start with the state: running, sleeping, or D, the wait that can't be interrupted.", "Running with a full CPU means it is busy in its own code, and strace may show nothing.", "When it sleeps, `strace -p PID` usually shows one call that does not return, such as `read` on a socket or `futex` for a lock or another thread.", "The file descriptor number in the call leads to `/proc/PID/fd`, which shows the file or connection.", "In state D, read `wchan` and `stack` in `/proc`, and keep strace short, because it slows the process down."],
      breaks: [
        "A process hangs. `strace -p PID` shows one call that never returns, such as `read` on a socket, or `futex`, which waits for a lock or another thread. [[m-strace]]",
        "A program fails with a vague error. `strace -f -e trace=%file` shows the file it looked for and the error `ENOENT` (no such file) that it got. [[m-strace n-errno]]",
        "strace slows the traced process down. Don't leave it on a busy production process for long. [[m-strace]]"
      ],
      cmds: [
        { c: "strace -f -tt -T -o /tmp/trace.txt COMMAND", m: "Traces the command and its children, with the time of day and the time spent in each call, into a file. [[m-strace]]" },
        { c: "sudo strace -p PID", m: "Attaches to a running process. Ctrl+C detaches, and the process goes on. [[m-strace]]" },
        { c: "sudo strace -c -p PID", m: "Counts the calls and the time per system call, and prints the table when you stop it. [[m-strace]]" },
        { c: "grep -E 'State|PPid|Threads|VmRSS|VmSwap' /proc/PID/status", m: "The state, the parent, the threads, the memory in RAM and the memory in swap. [[n-pstatus]]" },
        { c: "sudo cat /proc/PID/wchan /proc/PID/stack", m: "Where in the kernel a sleeping process waits. `stack` needs root and a kernel built with it. [[n-wchan n-pstack]]" },
        { c: "sudo ls -l /proc/PID/exe /proc/PID/cwd", m: "The program file it runs, and its working folder. [[n-procexe n-proccwd]]" }
      ],
      next: [
        { q: "A process is stuck, and strace shows nothing at all. What does that mean?", a: "It makes no new system calls. Either it is in a loop in its own code, which shows as 100 percent CPU in top, or it is stuck in the kernel in state D, inside a call that started before you attached. Check the state: R means it computes, D means it waits in the kernel. For D, `/proc/PID/wchan` and `/proc/PID/stack` show where in the kernel, often the file system or NFS. [[m-strace m-ps n-wchan n-pstack]]" },
        { q: "How do you find out which config file a program really reads?", a: "Run it under `strace -f -e trace=%file COMMAND` and read the paths. Calls that fail with `ENOENT` show the places it tried and did not find, in order. The first one that works is the file it used. [[m-strace]]" },
        { q: "After a deploy, how do you prove that a process still runs the old program?", a: "`ls -l /proc/PID/exe` ends with `(deleted)` when the file it started from was removed or replaced. The process still runs the old code from memory. Restart it to load the new version. [[n-procexe]]" }
      ],
      deep: [
        "**What does strace show for a process in an ordinary sleep, state S?** The call it waits in. So when strace shows nothing at all, it is not an ordinary sleep. [[m-strace m-ps]]",
        "**Why is strace slow?** It stops the process at each system call to read it, so a busy program runs much slower. Trace only the calls you need with `-e trace=`, and only for a short time. [[m-strace]]",
        "**What does `/proc/PID/status` tell you that `ps` does not?** The memory in swap (`VmSwap`) and the counts of voluntary and involuntary context switches. It also shows the masks of blocked, ignored and caught signals in one place; `ps` prints those only when you ask, with `ps s` or `-o pending,blocked,ignored,caught`. Many voluntary switches mean the process mostly waits. Many involuntary ones mean it is pushed off a busy CPU. [[n-pstatus m-ps]]"
      ],
      q: "A process on a server seems to hang. How do you find out what it is doing?",
      a: "I start with its state. ps, or the status file in /proc, tells me whether it is running, sleeping, or in D, the wait that can't be interrupted. If it is running and uses a full CPU, it is busy in its own code, and strace may show nothing. If it is sleeping, I attach strace with minus p and the PID. Usually I see one call that does not return. A read on a socket points to a slow server on the other side, a futex means it waits for a lock or for another thread of the program, and a connect points to the network. The file descriptor number in the call leads me to /proc/PID/fd, which shows which file or connection it is. If the state is D, strace can't help much, so I read wchan and stack in /proc to see where in the kernel it waits, often NFS or a slow disk. I keep strace short, because it slows the process down.",
      basis: "know", s: "m-strace n-pstatus n-wchan v-procfd" },
    { id: "kernel", group: "inside", imp: "more", title: "The kernel and user space: system calls and kernel threads",
      terms: ["kernel", "user-mode", "system-call", "context-switch", "kernel-thread"],
      why: "More important: an Amazon cloud support report (2019) and an undated question page for Cloud Support Engineer II both ask what the kernel is, and the second also asks how a user process differs from an operating system process. A search snippet about a Meta production engineer onsite (about 2026) names kernel internals too.",
      what: "The kernel is the core of the operating system. It runs in kernel mode, where it can reach the hardware and all of memory. Programs run in user mode, each in its own memory, and ask the kernel for anything outside it, such as reading a file or opening a socket. That request is a system call, an entry point into the kernel. Kernel threads are tasks that the kernel runs for its own work, such as kworker and ksoftirqd. [[n-intro2 n-procstat k-kthreads]]",
      short: "The kernel is the core of the operating system: it runs in kernel mode, reaches the hardware and all of memory, and shares them among the programs. A user process runs in user mode, inside its own memory, and asks the kernel through system calls for anything else. A kernel thread, such as `kworker`, is the kernel's own task; `ps` shows its name in square brackets, because it has no command line.",
      points: ["The kernel runs in kernel mode, where it reaches the hardware and all of memory, and shares them among the programs.", "A user process runs in user mode, inside its own memory, and can't touch a device directly.", "It asks the kernel with a system call, and gets back a result or an error number.", "A kernel thread is a task that the kernel runs for itself, and `ps` shows its name in square brackets, such as `kworker`.", "In `top`, `us` is time in user processes and `sy` is time in the kernel."],
      breaks: [
        "A process uses a lot of CPU, and most of it shows as `sy` in top, not `us`. `us` is time in user processes and `sy` is time in the kernel, so the kernel is doing work for it, often many small system calls. `strace -c -p PID` counts them. [[m-top m-strace]]",
        "A program fails with a short error such as `EACCES` or `ENOENT`. That name is the error number the kernel returned from a system call. strace shows which call it was and on which file. [[n-intro2 n-errno m-strace]]",
        "A kernel thread such as `ksoftirqd/0` or a `kworker` uses a lot of CPU. The cause is not a program. ksoftirqd runs softirq handlers when they are under heavy load, and kworker threads run queued kernel work requests, so look at what feeds them, such as the interrupt counts in `/proc/interrupts`. [[k-kthreads n-interrupts]]"
      ],
      cmds: [
        { c: "ps -eo pid,stat,cmd", m: "Each process with its state and command line. ps prints a name in square brackets when there is no command line to show, which is how kernel threads appear. State `I` is an idle kernel thread. [[m-ps]]" },
        { c: "pidstat -u -p PID 1", m: "Splits the CPU use of one process into `%usr` (user mode) and `%system` (kernel mode), once a second. [[n-pidstat]]" },
        { c: "pidstat -w -p PID 1", m: "Voluntary (`cswch/s`) and involuntary (`nvcswch/s`) context switches per second for one process. [[n-pidstat]]" }
      ],
      next: [
        { q: "What happens, step by step, when a program calls read()?", a: "The program calls the read function in the C library. That wrapper puts the system call number and the arguments in CPU registers and runs a special instruction. The CPU switches to kernel mode, and the kernel does the work, perhaps waiting for the disk or the network. On an error, the kernel returns a negative error number. The wrapper copies it into `errno` and returns -1, so the program sees, for example, EBADF. [[m-syscall2 n-intro2]]" },
        { q: "Is a system call a context switch?", a: "Strictly, no. A system call moves the same process from user mode into kernel mode and back, and no other task gets the CPU. A real context switch is when the kernel gives the CPU to another task. If the call must wait, as a read on an empty socket does, the process sleeps, and that is a voluntary switch. If its time slice runs out, the switch is involuntary. `pidstat -w` counts both. [[n-pidstat n-pstatus]]" },
        { q: "What are the processes in square brackets, like kworker and ksoftirqd?", a: "Kernel threads. The kernel runs them for its own work, and they have no command line, so ps prints their names in brackets. kworker threads run queued kernel work requests, and ksoftirqd runs softirq handlers when there is too much of that work to run right away. When one is busy, the fix is in what keeps it busy, such as a device, the network or the disk, not in the thread. [[m-ps k-kthreads]]" },
        { q: "How do you tell how much of a process's CPU time is spent in the kernel?", a: "top shows it for the whole machine: `us` is time in user processes, `sy` time in the kernel. For one process, `pidstat -u` splits `%usr` and `%system`. Fields 14 and 15 of `/proc/PID/stat`, utime and stime, hold the totals in clock ticks. A high kernel share means the program asks the kernel for a lot, and `strace -c` shows which calls. [[m-top n-pidstat n-procstat m-strace]]" },
        { q: "What does the kernel do for security?", a: "It gives each process its own memory, and at a system call it checks the rights, for example whether this user may read the file. It splits the power of root into pieces, called capabilities, so a web server can open port 80 without being root. A seccomp filter forbids system calls that a program never needs. SELinux or AppArmor adds rules of its own on top. [[n-capabilities k-seccomp k-lsm]]" }
      ],
      deep: [
        "**Why strace does not show clock_gettime.** The vDSO is a small library that the kernel maps into every process. A few calls that programs make very often, such as clock_gettime and gettimeofday, run there without entering the kernel, so they do not appear in strace output. [[n-vdso]]",
        "**Which instruction makes a system call?** On x86-64 it is `syscall`. The system call number goes in eax, and the result comes back in rax. [[m-syscall2]]",
        "**Why do some texts call a system call a context switch?** People use the words loosely: the vDSO man page calls the cost of entering the kernel context-switch overhead. [[n-vdso]]"
      ],
      q: "What is the kernel, and how is a kernel thread different from a user process?",
      a: "The kernel is the core of the operating system. It runs in kernel mode, where it can reach the hardware and all of memory, and it shares the CPU, memory, disks and network among the programs. A user process runs in user mode, inside its own memory, and can't touch a device directly. When it needs something outside its memory, such as a file or a socket, it makes a system call. The CPU switches into kernel mode, the kernel does the work, and it returns a result or an error number, which the program sees in errno. A kernel thread is a task that the kernel runs for itself. It has no command line, so ps shows its name in square brackets, such as kworker, which runs queued kernel work, or ksoftirqd. On a busy server I see the split in top: us is time in user processes, sy is time in the kernel. A high sy, with many calls in strace minus c, tells me the program asks the kernel for too much, for example many tiny reads.",
      basis: "know", s: "n-intro2 m-syscall2 m-ps k-kthreads m-top n-pidstat n-procstat n-vdso m-strace" }
  ]);
})();
