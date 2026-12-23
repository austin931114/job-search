# Map: LINUX family (Linux and operating systems), 2026-12-23

Scope: the 46 rows of `bank-LINUX.tsv` whose first tag is not code-algo, code-script, design or scale. Depth notes read: `q-sre.md` (5.3, 5.5, 5.6), `q-chinese-sources.md` (Meta PE vmstat, `ls -al *.c`, fork and swap, signals), `q-tse-data-observability.md` (linux-cmd; MongoDB THP and swappiness), `q-tse-cloud-vendors.md` (permissions, process lifecycle), `q-tse-api-devtools.md` (GitLab, Atlassian, Cloudflare rows) and `depth-certs-and-postings.md` 3.1 (Linux+ XK0-006 and posting skills).

The before scores were written to this file before any site edit.

## 1. Summary

- Rows scored: 46.
- Before: 19 Covered, 24 Shallow, 3 Missing.
- After: 45 Covered, 1 Shallow (TSEA-34), 0 Missing.
- Chains added: 4 new interview topics, each with a model answer and 3 follow-ups. 8 existing topics got new follow-up rows (typels 3, zombie 3, lvm 3, distros 3, load 2, memory 2, perms 1, ports 1). In all, 30 new `next` rows and 20 new `deep` items. The 3 distros rows were added after the coordinator's follow-up, because distros was the last More important Linux topic without `next` rows.
- Topics added: 4 (`signals`, `fds`, `vmstat`, `strace`), in a new topic group "Inside Linux: what SRE screens ask", in the new file `site/data/interview/linux-topics-3.js`.
- Scenarios added: 2 (`sc-oldver`, `sc-gitlab`).
- Practice questions added: 4. Drill rows added: 3.
- Quiz items added: 17 (`lin-68` to `lin-81` in `q/linux.js`, `os-28` to `os-30` in `q/osbasics.js`).
- Terms added: 9 in `t/linux.js` (orphan-process, signal-mask, interrupt, page-cache, swappiness, transparent-huge-pages, vfs, open-file-description, listen-backlog).
- Guide sections: `sup-linux` got two table rows. `sup-osbasics` got a table row and a bullet on Windows and Linux processes.
- Sources added: 38 (29 in `linux-sources.js`, and 9 that only the new topics cite, inside `linux-topics-3.js`). Each page was opened and checked on 2026-12-23.
- Tags changed: 6 existing items (section 5). New items carry their own tags (section 4).

## 2. Topic table (sorted by row count)

| Topic | Rows | Role groups | Before (C/S/M) | After (C/S/M) | Site items | Tag before / after |
|---|---|---|---|---|---|---|
| Commands and hands-on rounds | ZH-15, TSED-41, TSEC-41, TSED-57, TSEC-57, SRE-87, TSED-43, DEV-04 (8) | SRE, TSE, DevOps | 7/1/0 | 8/0/0 | linux#commands, drill, simulations, linux#ways (new OCI deep), practice "last five logins", drill "Show the last five logins", sup-linux row | More / More (new last-login items Less) |
| Load, CPU and a slow server | DEV-11, DEV-82, SRE-16, TSEC-25, TSEC-58, DEV-26 (6) | DevOps, SRE, TSE | 3/3/0 | 6/0/0 | linux#load (+2 next), sc-cpu, linux#zombie, linux#ways (OCI deep) | More / More |
| OS internals, broad rounds | SRE-29, SRE-39, ZH-08, ZH-11, ZH-12, SRE-59 (6) | SRE | 0/6/0 | 6/0/0 | linux#signals, linux#fds, linux#vmstat, linux#strace (new), linux#memory (+2 next, +3 deep), sup-osbasics, quiz lin-68 to lin-81 | IPC practice Can skip / Less; new topics More |
| Signals | SRE-14, SRE-53, ZH-07 (3) | SRE | 0/2/1 | 3/0/0 | linux#signals (new), practice "Which signals can a program not catch?", drill row, lin-68, lin-69, lin-70, os-30, terms signal-mask and interrupt | practice Can skip / More; topic new More |
| Running a command: shell, fork, exec, system calls | SRE-56, SRE-58, SRE-61 (3) | SRE | 0/3/0 | 3/0/0 | linux#typels (+3 next), linux#strace (new), drill "What is a system call?", lin-71, lin-72, lin-73, lin-81, practice "ls -l hangs" | drill Less / More |
| Processes: zombies, states, sessions | SRE-17, SRE-22, SRE-18 (3) | SRE | 2/1/0 | 3/0/0 | linux#zombie (+3 next, +2 deep), linux#process (+1 deep on tmux), lin-77, term orphan-process, drill row | zombie topic Less / More |
| Full disk | SRE-21, SRE-27 (2) | SRE | 2/0/0 | 2/0/0 | linux#full, sc-full, sim-502 (unchanged) | More / More |
| File descriptors and inodes | SRE-57, SRE-15 (2) | SRE | 1/1/0 | 2/0/0 | linux#fds (new), linux#links, terms open-file-description and vfs | new More |
| LVM | DEV-41, TSEA-45 (2) | DevOps, TSE | 0/1/1 | 2/0/0 | linux#lvm (+3 next), lin-78, practice "XFS can't shrink" | lvm topic Less / More |
| Boot and UEFI | SRE-51, TSEA-48 (2) | SRE, TSE | 1/1/0 | 2/0/0 | linux#boot (+1 deep on BIOS, UEFI and Secure Boot), lin-79 | More / More |
| Cron, logs, crash at start | SRE-20, TSEA-51 (2) | SRE, TSE | 2/0/0 | 2/0/0 | linux#cron, sc-cron, sc-service, linux#exits (unchanged) | More / More |
| GitLab live round | TSEA-33, TSEA-34 (2) | TSE | 0/1/1 | 1/1/0 | sc-gitlab (new) | new Less |
| SSH with a console | SRE-60 (1) | SRE | 1/0/0 | 1/0/0 | sc-refused, sc-locked, sim-boot (unchanged) | More / More |
| Permissions in /tmp | SRE-52 (1) | SRE | 0/1/0 | 1/0/0 | linux#perms (+1 next) | More / More |
| Deployment version on a host | ZH-06 (1) | SRE | 0/1/0 | 1/0/0 | sc-oldver (new), linux#strace next 3, lin-76 | new Less |
| Windows and Linux processes | TSEC-29 (1) | TSE | 0/1/0 | 1/0/0 | sup-osbasics Windows part (row and bullet), os-28, os-29 | Less / Less |
| Linux networking performance | TSED-55 (1) | TSE | 0/1/0 | 1/0/0 | linux#ports (+1 next), term listen-backlog | More / More |

## 3. Row table

| ID | Question (short) | Topic | Site item before | Before | Site item after | After |
|---|---|---|---|---|---|---|
| ZH-15 | Phone screen: Linux commands | Commands | linux#commands, drill, linux-short | C | same | C |
| TSED-41 | Linux commands | Commands | linux#commands, drill | C | same | C |
| TSEC-41 | Basic Linux and support scenarios | Commands | linux#commands, scenarios | C | same | C |
| TSED-57 | Linux and networking concepts | Commands | linux#ip, linux#ports, linux#dns | C | + linux#ports next on the listen queue | C |
| TSEC-57 | OS, network, storage, cloud (topic level) | Commands | sup-linux, sup-osbasics, linux guide | C | + linux#ways deep on OCI | C |
| SRE-87 | Fix Linux problems live on a shared screen | Commands | simulations sim-502 to sim-boot | C | same | C |
| TSED-43 | SSH into a test server, use commands | Commands | linux#ways, scenarios, simulations | C | same | C |
| DEV-04 | Last five users who logged in | Commands | `last reboot` only, in a review row | S | practice "How do you see the last five logins on a server?", drill row, sup-linux row | C |
| DEV-11 | Check CPU use | Load | linux#load, sc-cpu | C | same | C |
| DEV-82 | Node CPU at 100 percent | Load | sc-cpu, linux#load | C | same | C |
| SRE-16 | What the load figure measures | Load | linux#load | C | + next "What exactly does the load number count, and how is it averaged?" | C |
| TSEC-25 | Stop high CPU slowing a server over time | Load | sc-cpu fix line | S | linux#load next "How do you keep one busy job from slowing the whole server?", practice on `nice` | C |
| TSEC-58 | OCI: app on a Linux VM stopped responding | Load | method, sc-cpu, sc-slow (AWS only) | S | + linux#ways deep "And on Oracle Cloud (OCI)?" (security lists, NSGs, console connection) | C |
| DEV-26 | High load first checks; find zombies | Load | linux#load, linux#zombie without follow-ups | S | linux#zombie with 3 next and 2 deep | C |
| SRE-29 | Memory, processes, file systems, security, networking | OS internals | linux#memory, linux#process, sup-osbasics | S | + linux#signals, linux#fds, linux#memory next on isolation and IPC | C |
| SRE-39 | Memory, process and thread management, VFS | OS internals | sup-osbasics, linux#process | S | + linux#fds next "What is the VFS?", linux#memory next | C |
| ZH-08 | Kernel internals | OS internals | linux#typels, sup-osbasics | S | + the four Inside Linux topics | C |
| ZH-11 | Online test: kernel, command line, networking | OS internals | quiz at support level | S | + 17 quiz items at SRE level | C |
| ZH-12 | Linux fundamentals and SRE practice | OS internals | linux guide, method | S | + Inside Linux topics, linux#strace | C |
| SRE-59 | IPC, virtual address space, isolation | OS internals | linux#memory next, practice (Can skip) | S | linux#memory next "How does the kernel keep one process out of another's memory?" and "If memory is private, how do two processes share data?" | C |
| SRE-14 | Interrupts, signal handlers, signal mask | Signals | none | M | linux#signals (next on interrupts and on blocking vs ignoring, deep on handlers and EINTR), term signal-mask | C |
| SRE-53 | Stop a hung program, kill -9, other signals, shield a process | Signals | linux#process | S | linux#signals next "How do you protect a program from a hangup or Ctrl+C without changing its code?", deep on `kill -9`, practice on `trap '' HUP` | C |
| ZH-07 | Linux signals | Signals | linux#process | S | linux#signals | C |
| SRE-56 | How `ls -l` works at a low level | Running a command | linux#typels | S | linux#typels next "What does `ls -l` ask the kernel, step by step?", practice on `ls -l` hanging | C |
| SRE-58 | fork, exec, opendir, stat | Running a command | linux#typels, sup-osbasics | S | linux#typels next on fork and exec and on `ls -l`, lin-71, lin-72 | C |
| SRE-61 | /proc, memory management, how the shell reads a command | Running a command | linux#typels, linux#memory | S | linux#strace (new), linux#typels next on `*.c` expansion, lin-73 | C |
| SRE-21 | df full, du disagrees | Full disk | linux#full, sc-full | C | same | C |
| SRE-27 | Website down, cause a full disk | Full disk | sim-502, sc-full | C | same | C |
| SRE-57 | File descriptors and inodes | FDs and inodes | linux#limits, linux#full next | S | linux#fds (new) | C |
| SRE-15 | Hard link vs soft link, inode | FDs and inodes | linux#links | C | + linux#fds next on fd vs inode | C |
| DEV-41 | What is LVM and why; load average | LVM | linux#lvm without follow-ups, linux#load | S | linux#lvm next "What is LVM for? Why not plain partitions?" | C |
| TSEA-45 | Free space in LVM with no new disk | LVM | none | M | linux#lvm next "The volume group is full, and you can't add a disk. Where do you find space?", lin-78 | C |
| SRE-17 | Find and clean up zombies | Zombies | linux#zombie without next or deep | S | linux#zombie with 3 next and 2 deep | C |
| SRE-22 | Process in D state | Zombies | linux#process deep, sc-hang, lin-64 | C | + linux#strace next | C |
| SRE-18 | tmux when SSH drops | Zombies | linux#process next, lin-66 | C | + linux#process deep on tmux and logind | C |
| SRE-51 | Power on to login prompt | Boot | linux#boot, sup-linux | C | same | C |
| TSEA-48 | UEFI vs BIOS boot security | Boot | term bios-uefi | S | linux#boot deep "What is the difference between BIOS and UEFI, and what does Secure Boot add?", lin-79 | C |
| SRE-60 | SSH broken, console works | SSH | sc-refused, sc-locked, sim-boot | C | same | C |
| SRE-52 | /tmp script Permission denied; permissions | Permissions | linux#perms | S | linux#perms next on umask, `noexec` and SELinux | C |
| SRE-20 | Cron job failed, no error | Cron and logs | linux#cron, sc-cron | C | same | C |
| TSEA-51 | App closes at startup | Cron and logs | sc-service, linux#exits | C | same | C |
| ZH-06 | Deployment version problem on a host | Deploy version | sc-nochange (settings only) | S | sc-oldver (new), linux#strace next, lin-76 | C |
| TSEA-33 | GitLab live break-fix over SSH | GitLab | paths live round names GitLab | S | sc-gitlab (new): gitlab-ctl status and tail, Puma, gitlab.rb and reconfigure, gitlab-rake check | C |
| TSEA-34 | GitLab live bug-fix | GitLab | none | M | sc-gitlab covers the server side only. What the bug-fix task contains is not public, so it stays Shallow | S |
| TSEC-29 | Windows vs Linux process management | Windows | sup-osbasics Windows table | S | sup-osbasics row (taskkill) and bullet (CreateProcess, ExitProcess), os-28, os-29 | C |
| TSED-55 | Linux networking performance | Networking | linux#ports, sc-netslow | S | linux#ports next on the listen queue, somaxconn, open files and local ports | C |

## 4. Every edit

Source keys are in `site/data/interview/linux-sources.js` unless the row says topics-3.

| File | Item id | What was added or changed | Source keys |
|---|---|---|---|
| interview/linux-sources.js | sources | 29 new sources, under a comment line: m-getdents, m-readdir, m-stat2, m-getpwnam, k-loadavgc, k-loadavgh, k-vmsysctl, k-thp, n-logind, ec2-uefi, ec2-bootmode, ms-secureboot, ms-esp, m-lvreduce, m-resize2fs, m-xfsgrowfs, m-pvmove, gl-logs, gl-maint, gl-config, gl-adminlogs, gl-rake, gl-puma, gl-req, gl-job, mdb-prod, mdb-tcmalloc, oci-rules, oci-console | (each its own page) |
| interview/linux-topics-3.js (new) | sources | 9 sources added with Object.assign: m-dup, k-vfs, n-wchan, n-pstack, n-pstatus, n-interrupts, n-sigsafety, n-setsid, m-systemdkill. They are kept here so the guide has no unused source while the file is not yet in files.js | (each its own page) |
| interview/linux-topics-3.js | topic group `inside` | "Inside Linux: what SRE screens ask" | |
| interview/linux-topics-3.js | linux#signals | New topic, More: what, 4 breaks, 5 cmds, 3 next (interrupt vs signal; blocking vs ignoring; protecting a program without changing its code), 4 deep (`kill -9` step by step; handlers and async-signal-safe functions; EINTR and SA_RESTART; `docker stop` and PID 1), model answer, basis know | m-signal, m-kill, m-systemdkill, n-pstatus, n-sigsafety, n-interrupts, n-nohup, n-setsid, m-execve, m-bash, m-wait, m-ps, x-pidns, d-stop, d-runcli |
| interview/linux-topics-3.js | linux#fds | New topic, More: 3 breaks, 4 cmds, 3 next (fd vs inode; `2>&1` as dup2; the VFS), 3 deep (shared position after fork; deleted open files; lowest free number), model answer, basis know | m-open, k-vfs, m-lsof, m-unlink, v-procfd, m-execve, m-stat, m-inode, m-dup, m-bash, n-fork |
| interview/linux-topics-3.js | linux#vmstat | New topic, More: column table, 3 breaks, 4 cmds, 3 next (a disk-bound line; si and so; high cs and sy), 3 deep (first line; buff vs cache; steal), model answer, basis know | m-vmstat, m-iostat, n-pidstat, n-mpstat, m-procloadavg, m-free, m-strace |
| interview/linux-topics-3.js | linux#strace | New topic, More: 3 breaks, 6 cmds, 3 next (strace shows nothing; which config file is read; old program after a deploy), 2 deep (why strace is slow; what /proc/PID/status adds), model answer, basis know | m-strace, n-errno, n-pstatus, n-wchan, n-pstack, n-procexe, n-proccwd, m-ps, v-procfd |
| interview/linux-topics-1.js | linux#boot | Term bios-uefi; deep "What is the difference between BIOS and UEFI, and what does Secure Boot add?" | ms-esp, ms-secureboot, ec2-uefi, ec2-bootmode |
| interview/linux-topics-1.js | linux#process | Deep "Why does a job in tmux survive a broken SSH connection?", with logind `KillUserProcesses`, and a pointer by title to the topic "Signals: handlers, masks and protecting a process" | w-tmux, n-logind |
| interview/linux-topics-1.js | linux#typels | 3 next: `ls *.c` expansion and `Argument list too long`; what `ls -l` asks the kernel (getdents64, lstat or statx, the user and group lookup, `ls -n`); what fork copies and exec keeps | m-bash, m-execve, m-find, m-getdents, m-readdir, m-stat2, m-getpwnam, t-ls, n-fork, m-signal |
| interview/linux-topics-1.js | linux#zombie | imp less to more; terms zombie-process, orphan-process, pid; 3 next (zombie vs orphan; avoiding zombies with wait or SIGCHLD ignored; clearing them without a code change); 2 deep (why a zombie can't be killed; fork failing with EAGAIN) | m-wait, m-signal, m-kill, n-fork |
| interview/linux-topics-1.js | linux#perms | Next on a `/tmp` script that gives Permission denied (umask, `noexec` with `findmnt -T`, SELinux) | m-umask, m-chmod, m-mount, m-findmnt, x-selinux8 |
| interview/linux-topics-1.js | linux#lvm | imp less to more; terms lvm, xfs-ext4; 3 next (why LVM; space with no new disk, `lvreduce -r`, XFS only grows; removing a disk with pvmove) | m-lvm, m-pvmove, m-lvreduce, m-resize2fs, m-xfsgrowfs, w-pvs |
| interview/linux-topics-1.js | linux#load | 2 next: what the load counts and how it fades (with the /proc/loadavg fields); keeping a busy job from slowing the server (nice, CPUQuota, MemoryMax, systemd-run) | k-loadavgc, k-loadavgh, m-procloadavg, n-nice, al-reslimit, m-systemdexec |
| interview/linux-topics-1.js | linux#memory | Terms page-cache, swappiness, transparent-huge-pages; 2 next (process isolation with page tables and SIGSEGV; IPC); 3 deep (swappiness; THP with the MongoDB 7.0 vs 8.0 advice; dirty pages) | k-oom, m-signal, n-ipcs, n-unix7, n-svipc, k-vmsysctl, mdb-prod, k-thp, mdb-tcmalloc |
| interview/linux-topics-2.js | linux#ports | Term listen-backlog; next on a busy server that drops new connections (listen queue, somaxconn 4096 since 5.4, open files, ip_local_port_range 32768 to 60999) | x-listen, k-ipsysctl, v-proclimits |
| interview/linux-topics-2.js | linux#ways | Deep "And on Oracle Cloud (OCI)?": security lists vs NSGs (the union of their rules), no default ping rule, the instance console connection | oci-rules, oci-console |
| interview/linux-topics-2.js | linux#distros | 3 next (follow-up from the coordinator): `crontab` missing after a move from Amazon Linux 2 to 2023 (cronie and crond, or a systemd timer); a script that works on Amazon Linux but fails on Ubuntu because `/bin/sh` is dash there; finding the package for a missing command (`dnf provides`, `dpkg -S`, `rpm -qf`) | al-crontimers, m-crontab5, z-ubsh, w-alimage, s-dnf, u-dpkg, m-rpm |
| interview/linux-scenarios.js | sc-oldver | New scenario, group box, Less: one server still runs the old version (curl each server, readlink the release link, ps lstart, /proc/PID/exe `(deleted)`, systemctl Active, docker image) | m-curl, n-readlink, m-ps, n-procexe, n-proccwd, m-systemctl, d-inspect |
| interview/linux-scenarios.js | sc-gitlab | New scenario, group service, Less: a self-managed GitLab shows 502 (gitlab-ctl status, nginx and Puma logs, the Puma memory limit, disk and memory, gitlab.rb and reconfigure, `gitlab-rake gitlab:check SANITIZE=true`, restarting one part) | gl-maint, gl-logs, gl-puma, gl-adminlogs, gl-req, m-free, y-oomkill, gl-config, gl-rake, gl-job |
| interview/linux-practice.js | "What does `nice` do?" | imp skip to less | n-nice |
| interview/linux-practice.js | "Which signals can a program not catch?" | imp skip to more; the answer adds "can't be blocked or ignored" | m-signal |
| interview/linux-practice.js | "How can two programs on one server exchange data?" | imp skip to less | n-ipcs, n-unix7, n-svipc, m-signal |
| interview/linux-practice.js | new, hard, More | "`ls -l` hangs, but plain `ls` is fast" | m-getpwnam, t-ls, m-stat2 |
| interview/linux-practice.js | new, hard, More | "Why does `trap '' HUP` before `exec PROGRAM` work?" | m-bash, m-execve |
| interview/linux-practice.js | new, hard, Less | "The file system you want to shrink is XFS. What now?" | m-xfsgrowfs, m-lvreduce |
| interview/linux-practice.js | new, medium, Less | "How do you see the last five logins on a server?" | m-last, u-last, u-wtmpdb |
| interview/linux-review.js | drill "What is a system call?" | imp less to more | n-syscalls |
| interview/linux-review.js | drill, new rows | "Zombie vs orphan" (More), "Which signals can't be caught, blocked or ignored?" (More), "Show the last five logins" with `last -n 5` (Less) | m-wait, m-signal, m-last, u-wtmpdb |
| q/linux.js | lin-68 to lin-81 | 14 quiz items: uncatchable signals (More), blocked vs pending (Less/More), nohup and exec (More), shared position after fork (Less/More), what exec keeps (Less/More), an unmatched glob (More), a vmstat line with high cs and sy (Less/More), the first vmstat line (More), /proc/PID/exe deleted (More), SIGCHLD ignored and zombies (Less/More), XFS shrink (Less), Secure Boot (Less), swappiness (Less), `ls -l` slow while `ls -n` is fast (More). Imp is support/devops | s: signal(7), nohup(1), fork(2), execve(2), bash(1), vmstat(8), proc_pid_exe(5), wait(2), xfs_growfs(8), AWS UEFI Secure Boot, kernel vm sysctl, getpwnam(3) |
| q/osbasics.js | os-28, os-29, os-30 | fork and exec vs CreateProcess (Less), taskkill /t /f (Less), interrupts vs signals (Less/More) | s: Microsoft CreateProcessW, Microsoft taskkill, signal(7) |
| t/linux.js | 9 terms | orphan-process, signal-mask, interrupt, page-cache, swappiness, transparent-huge-pages, vfs, open-file-description, listen-backlog | from: linux-bank-2026-12-23:ID |
| guide/support.js | sup-linux | Table "Which command answers which question": the strace row adds the state from `/proc/PID/status`; new row "Who logged in recently?" with `last -n 5` and the man page link | last(1) |
| guide/support-interviews.js | sup-osbasics | Windows part: table row with `kill` vs `taskkill /pid`, `/f`, `/t`; bullet "How does Windows manage processes differently from Linux?" (fork and exec vs CreateProcess, ExitProcess); `sources` 26 to 28 | Microsoft taskkill, Microsoft CreateProcessW |

Facts checked against primary pages on 2026-12-23, beyond what the site already had: the load average is an exponentially decaying average of running plus uninterruptible tasks, sampled every 5 seconds (kernel `loadavg.c` and `loadavg.h`); swappiness runs from 0 to 200, default 60 (kernel vm docs); the THP modes, and 2 MB pages on x86 (kernel THP and mm concepts docs); MongoDB asks for swappiness 0 or 1, turns THP on from 8.0 and off in 7.0 and older (MongoDB production notes and TCMalloc page); somaxconn is 4096 since 5.4 and was 128 before, and the local port range is 32768 to 60999 (kernel ip-sysctl); `/proc/PID/exe` gets " (deleted)" (proc_pid_exe(5)); bash leaves an unmatched glob unchanged, `trap ''` ignores a signal for the shell and the commands it starts, and an interactive shell resends SIGHUP to all jobs (bash(1)); ignored signals stay ignored across execve (execve(2)); XFS grows only while mounted, and shrinking is only partly implemented (xfs_growfs(8)); ext4 shrinks only when not mounted (resize2fs(8)); OCI applies the union of security lists and NSGs, and the default list has no ping rule (OCI security rules); the GitLab commands, log paths, Puma defaults and the 8 vCPU and 16 GB baseline (GitLab docs); Secure Boot and the EC2 boot modes (AWS and Microsoft docs). Left out because I could not confirm them: the default of logind `KillUserProcesses`, what `ss` shows in Recv-Q for a listening socket, and anything about kernel module signing.

## 5. Tag changes, with evidence

| Item | Before | After | Evidence |
|---|---|---|---|
| linux#zombie (topic) | Less | More | SRE-17 (Google SRE) and DEV-26 (DevOps): two sources. `depth-certs-and-postings.md` 3.1 lists "zombie vs orphan" under linux-proc in postings, and `q-chinese-sources.md` has fork questions at Meta PE. Core in a depth file, so More. |
| linux#lvm (topic) | Less | More | DEV-41 (DevOps) and TSEA-45 (Atlassian support): two sources and two role groups. `depth-certs-and-postings.md` 3.1 lists "extending LVM" under linux-disk, and LVM is in the Linux+ XK0-006 floor. |
| practice "Which signals can a program not catch?" | Can skip | More | SRE-14 (Google), SRE-53 (Meta), ZH-07 (Meta): 3 rows across 2 source files. |
| practice "How can two programs on one server exchange data?" | Can skip | Less | SRE-59 (Apple) and SRE-29 (Meta): 2 rows. |
| practice "What does `nice` do?" | Can skip | Less | TSEC-25 (Microsoft); `depth-certs-and-postings.md` 3.1 lists nice under linux-proc. |
| drill "What is a system call?" | Less | More | SRE-56, SRE-58, SRE-61 (Apple) and ZH-08 (Meta): 4 rows across 2 source files. `depth-certs-and-postings.md` 3.1 lists "system call" under linux-internals. |

New items: the four Inside Linux topics are More (signals: 3 rows across 2 files; fds: SRE-57, SRE-39, SRE-61, and linux-internals in the depth file; vmstat: the Meta PE vmstat question in `q-chinese-sources.md` and linux-perf in the depth file; strace: SRE-61, SRE-22, and "strace and lsof" in the depth file). sc-oldver is Less (ZH-06 only). sc-gitlab is Less (two rows, one employer).

## 6. Top 5 topics to study first

1. Signals: handlers, masks and protecting a process (linux#signals). Three rows at Google and Meta, and it was Missing before.
2. What happens when you type a command, with the new follow-ups on `ls -l`, globbing, and fork and exec (linux#typels). The classic SRE opener.
3. Zombie processes, now with orphans and SIGCHLD (linux#zombie).
4. vmstat and iostat, column by column (linux#vmstat), then strace and /proc: what is this process doing? (linux#strace). Reading real output is what production engineer screens test.
5. Load average, CPU use and steal time (linux#load), with its new follow-ups. Six rows across all three role groups.

## Shared file changes for the coordinator

1. `site/data/files.js`: add the new file right after the line `"data/interview/linux-topics-2.js",`:

```
    "data/interview/linux-topics-3.js",
```

2. `site/data/subjects.js`, group Linux: add a new subject between the subject `load` and the subject `linux-net` (tested in a scratch copy):

```
    { id: 'linux-inside', name: 'Inside Linux: signals, open files and tracing', can: 'Explain signals and file descriptors, read vmstat and iostat line by line, and use strace and /proc to see what a process does.',
      read: 'linux#signals linux#fds linux#vmstat linux#strace', topics: 'linux osbasics', find: 'signal mask|SIGCHLD|SIGHUP|file descriptor|\\bvmstat\\b|\\biostat\\b|\\bstrace\\b|/proc/' },
```

   If you would rather not add a subject: put `linux#signals linux#strace` at the end of `read` in `process`, `linux#fds` at the end of `read` in `disk`, and `linux#vmstat` at the end of `read` in `load`. Only the new-subject version was tested.

3. `site/data/subjects.js`, subject `boot`: in `cases`, after `linux#sc-nochange`, add ` linux#sc-oldver linux#sc-gitlab`, so that it reads `cases: 'linux#sc-check linux#sc-restarted linux#sc-service linux#sc-nochange linux#sc-oldver linux#sc-gitlab linux#sc-userdata linux#sc-nitro linux#sc-dnf'`.

4. `site/data/paths.js`, only if you add the subject in 2 (otherwise check-data notes it as on no sheet):
   - DevOps family, sheet `live` ("Linux, networks and a broken system"): in `more`, after `'process'`, add `['linux-inside', 'SRE and production engineer screens ask these internals.']`.
   - AWS support family, sheet `linux` ("Technical interview: Linux and logs"): in `less`, after `'os'`, add `['linux-inside', 'If they go deeper: signals, open files, vmstat and strace.']`.

5. Then run `node tools/subject-picks.js` and `node check-data.js`.

Test: in a scratch copy of the repository with changes 1 to 4 applied and picks.js rebuilt, check-data.js reported no problem in any Linux item, including the subject checks for questions and terms. The 19 problems left all belonged to other guides (devops-topics-5.js not listed, and network, devops, support and db items with no subject). The Linux guide then had 43 topics, 79 model answers, 42 scenarios, 60 practice questions and 445 sources, and the study map had 195 subjects, with linux-inside on a sheet.

## 8. check-data.js output and open items

`node check-data.js` in the repository after my edits, problems in my files only:

```
  data/interview/linux-topics-3.js: not listed in data/files.js, so no page loads it
  subjects: linux#sc-gitlab belongs to no subject
  subjects: linux#sc-oldver belongs to no subject
```

All three are the items proposed above. The other problems in that run belonged to other sessions (devops-topics-5.js, and network, devops, support and db items with no subject). Note line: `interview guide linux: 39 topics, 75 model answers, 42 scenarios, 60 practice questions, 436 sources`. The four new topics count once files.js lists their file.

Later run, after the coordinator applied the shared changes and I added the distros rows: no problem in any Linux item. The 2 problems left were `data/interview/aieng-sources.js: not listed in data/files.js` and `interview db: source pg_versions is not used`, both from other sessions. Note line: `interview guide linux: 43 topics, 79 model answers, 42 scenarios, 60 practice questions, 445 sources`. `node tools/subject-picks.js --check` still says picks.js is out of date.

`node tools/subject-picks.js --check`: `site/data/picks.js is out of date. Run: node tools/subject-picks.js`. That is expected after new quiz items, terms and scenarios, and step 5 fixes it.

Open items:
- TSEA-34 (GitLab live bug-fix) stays Shallow. What the bug-fix task contains is not public. sc-gitlab covers the server side only.
- Docker was not running, so the commands in the new topics were not run live. Each fact comes from the man page or vendor page named next to it.
- check-data runs the "question or term belongs to no subject" checks only when it has no other problems, so they ran only in the scratch copy, where they passed.
