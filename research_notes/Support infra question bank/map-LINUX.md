# Map: LINUX family (Linux and operating systems), 2026-12-23

Scope: the 46 rows of bank-LINUX.tsv whose first tag is not code-algo, code-script, design or scale.

Status: before scores written first (this version). The after scores and the edits follow below once done.

## Row table, before

| ID | Question (short) | Topic | Site item before | Before |
|---|---|---|---|---|
| ZH-15 | Apple SRE phone screen: Linux commands | Commands and hands-on rounds | linux#commands, linux drill, linux-short | C |
| TSED-41 | Splunk TSE: Linux commands | Commands and hands-on rounds | linux#commands, linux drill | C |
| TSEC-41 | Google Cloud: basic Linux and support scenarios | Commands and hands-on rounds | linux#commands, linux scenarios | C |
| TSED-57 | Couchbase TSE: Linux and networking concepts | Commands and hands-on rounds | linux#ip, linux#ports, linux#dns | C |
| TSEC-57 | Oracle cloud support: OS, network, storage, cloud (topic level) | Commands and hands-on rounds | sup-linux, sup-osbasics, linux guide | C |
| SRE-87 | Meraki: fix Linux problems live on a shared screen | Commands and hands-on rounds | linux simulations sim-502 to sim-boot | C |
| TSED-43 | PagerDuty: SSH into a test server, use commands | Commands and hands-on rounds | linux#ways, linux scenarios, simulations | C |
| DEV-04 | Last five users who logged in | Commands and hands-on rounds | linux-review `uptime -s` row names `last reboot` only | S |
| DEV-11 | Check CPU use | Load, CPU and a slow server | linux#load, sc-cpu | C |
| DEV-82 | Node CPU at 100 percent | Load, CPU and a slow server | sc-cpu, linux#load | C |
| SRE-16 | What the load figure measures | Load, CPU and a slow server | linux#load (what, breaks) | C |
| TSEC-25 | Stop high CPU slowing a server over time | Load, CPU and a slow server | sc-cpu fix line only | S |
| TSEC-58 | OCI: app on a Linux VM stopped responding | Load, CPU and a slow server | method, sc-cpu, sc-slow (AWS only) | S |
| DEV-26 | High load: first checks; find zombies | Load, CPU and a slow server | linux#load (C), linux#zombie (no follow-ups) | S |
| SRE-29 | Meta PE Linux round: memory, processes, file systems, security, networking | OS internals, broad rounds | linux#memory, linux#process, sup-osbasics | S |
| SRE-39 | Meta PE OS round: memory, process and thread management, VFS | OS internals, broad rounds | sup-osbasics, linux#process (no VFS) | S |
| ZH-08 | Meta PE onsite: kernel internals | OS internals, broad rounds | linux#typels, sup-osbasics | S |
| ZH-11 | Meta PE online test: kernel, command line, networking | OS internals, broad rounds | quiz linux, osbasics (support level) | S |
| ZH-12 | Meta PE: Linux fundamentals and SRE practice | OS internals, broad rounds | linux guide, method | S |
| SRE-59 | IPC, virtual address space, memory isolation | OS internals, broad rounds | linux#memory next "virtual memory", practice item (skip) on IPC | S |
| SRE-14 | Interrupts, signal handlers, signal mask | Signals | none (signal mask not on the site) | M |
| SRE-53 | Stop a hung program; kill -9; other signals; shield a process | Signals | linux#process (kill vs kill -9, SIGHUP) | S |
| ZH-07 | Meta PE onsite: Linux signals | Signals | linux#process | S |
| SRE-56 | How ls -l works at a low level | Running a command: shell, fork, exec, system calls | linux#typels (no ls -l system calls) | S |
| SRE-58 | fork, exec, opendir, stat | Running a command: shell, fork, exec, system calls | linux#typels, sup-osbasics level 3 | S |
| SRE-61 | /proc, memory management, how the shell reads a command | Running a command: shell, fork, exec, system calls | linux#typels, linux#memory, term proc | S |
| SRE-21 | df full, du disagrees | Full disk | linux#full, sc-full | C |
| SRE-27 | Website down, cause a full disk, details change | Full disk | sim-502 (502, then disk full), sc-full | C |
| SRE-57 | File descriptors and inodes | File descriptors and inodes | linux#limits, linux#full next "inode" | S |
| SRE-15 | Hard link vs soft link, what an inode holds | File descriptors and inodes | linux#links | C |
| DEV-41 | What is LVM and why; load average | LVM | linux#lvm (no follow-ups), linux#load | S |
| TSEA-45 | Free space in LVM with no new disk | LVM | none | M |
| SRE-17 | Find and clean up zombies | Processes: zombies, states, sessions | linux#zombie (no next or deep) | S |
| SRE-22 | Process in D state | Processes: zombies, states, sessions | linux#process deep, sc-hang, os-02, lin-64 | C |
| SRE-18 | tmux when SSH drops | Processes: zombies, states, sessions | linux#process next 3, lin-66 | C |
| SRE-51 | Power on to login prompt | Boot and UEFI | linux#boot, sup-linux | C |
| TSEA-48 | UEFI vs BIOS boot security | Boot and UEFI | term bios-uefi names Secure Boot only | S |
| SRE-60 | SSH broken, console works, choose each step | SSH | sc-refused, sc-locked, sim-boot | C |
| SRE-52 | Run a file in /tmp: Permission denied; how permissions work | Permissions | linux#perms (noexec named in one answer) | S |
| SRE-20 | Cron job failed, log shows no error | Cron, logs, crash at start | linux#cron, sc-cron, lin-28 | C |
| TSEA-51 | App closes at startup: causes | Cron, logs, crash at start | sc-service, linux#exits | C |
| ZH-06 | Debug a deployment version problem on a host | Deployment version on a host | sc-nochange (settings only) | S |
| TSEA-33 | GitLab live break-fix over SSH | GitLab live round | paths live round names GitLab; no GitLab commands | S |
| TSEA-34 | GitLab live bug-fix scenario | GitLab live round | none | M |
| TSEC-29 | Windows vs Linux process management | Windows vs Linux processes | sup-osbasics Windows table (services, no process model) | S |
| TSED-55 | Linux networking performance | Linux networking performance | linux#ports, sc-netslow (no backlog or queue) | S |

Before: 19 Covered, 24 Shallow, 3 Missing.
