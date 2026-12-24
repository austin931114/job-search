# 26. Linux in support interviews: what people report, and what was missing, 2026-12-22

Which Linux topics real interviews for AWS support and similar jobs ask about, how deep they go, in which form, and which gaps in the Linux guide were closed because of it.

## The short version

- **The core is small and stable.** 16 reports of interviews for AWS support jobs (2017 to 2026) name the same things again and again: the boot (10), everyday commands and what their output means (8), memory (7), SSH that does not answer (5), a slow server (5), a full disk (5).
- **It is a conversation in layers.** The interviewer starts with a symptom or with "explain this", and the answer decides the next question. So each topic in the guide now has follow-up questions.
- **Some interviewers ask many short questions.** Two reports name about 40 in 45 minutes and 38 in one hour. The guide had only long answers, so it now has a fast round.
- **Real repair tasks exist.** Two of the 16 AWS reports and 5 of 17 reports from similar jobs describe tasks on a real server. So the guide now has five simulations with real outputs.
- **AWS Support does not log in to the customer's server.** The [AWS Support FAQ](https://aws.amazon.com/premiumsupport/faqs/) says that support does not include system administration tasks or remote access to customer systems, and that screen sharing is only for looking. In an interview, say "please run this command and send me the output". The guide did not say this before.
- **How sure is this?** Not very. Most reports are from junior jobs, only one is from the area Web and Mobile, and none is from Deployment. Use the numbers for the order of study, not as a forecast.

## How this was researched

1. **A research run** with 107 agents: 5 search angles, 25 pages read, 119 statements pulled out. The 25 most important ones went to three agents each, who tried to refute them. 23 held and 2 were rejected. The findings are in [findings.md](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/linux-interview-coverage-2026-12-22/findings.md).
2. **A second pass by hand** through forums, blogs and search results in English, Chinese, Japanese and Korean, and through the older notes in this repository.
3. **A count.** [reports.csv](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/linux-interview-coverage-2026-12-22/reports.csv) has one line for each of the 33 reports: job, year, themes, form, result, address (or a few words about the page, where the address names a private person), and whether the page or only a search summary was read.

Reports were used for themes, depth and form only. No leaked question was looked for or copied. One collection of interview notes of mixed origin was left out of the count and is not linked. All questions in the guide are original and answered from official documentation. Glassdoor, Reddit, Medium and AWS re:Post refuse automated readers, so for Glassdoor only search summaries were used.

## What people report

| Theme | AWS support, 16 reports | Similar jobs, 17 reports | Depth |
|---|---|---|---|
| Boot: the steps, and a server that does not start | 10 | 3 | Say the steps, then what to do when one fails |
| Everyday commands and what their output means | 8 | 5 | One or two sentences each, quickly |
| Memory: virtual memory, paging, swap | 7 | 7 | Explain with an example, then follow-ups |
| SSH that does not answer | 5 | 1 | An order of checks |
| A slow server | 5 | 6 | The first minute, step by step |
| Full disk, inodes, a file that can't be created | 5 | 1 | At least three possible causes |
| Processes, states, fork | 4 | 10 | Explain, not program |
| Users and file permissions | 4 | 0 | Read a line of `ls -l`, find the missing right |
| New disk, file systems, RAID | 4 | 1 | Say every step and why |
| University theory: scheduling, deadlocks | 4, all graduates | 0 | Short definitions |
| Ports | 3 | 2 | Which program listens |
| A service that is down | 2 | 7 | An order of checks |
| Logs and text tools | 2 | 2 | Count and sort lines from a big log |
| Repair tasks on a real server | 2 | 5 | Type it yourself |
| System calls | 2 | 4 | One example. Deeper only in SRE jobs |
| Links (hard and symbolic) | 0 | 3 | Ten sentences |

The similar jobs are support at NWCD (it runs AWS in China), Red Hat, GitLab, Canonical, Atlassian, MongoDB, Rackspace and a large cloud provider, and systems jobs at Amazon, Google, Apple and Meta.

What an AWS engineer from a container and deployment team writes in a personal blog (questions and answers from 2022 and tips from 2023; personal opinion; no link, because the address names a private person): Linux and networks are basic requirements for every team. Their team looks for Linux features behind containers, container networks, and performance analysis (disk, process states, CPU, memory). Interviewers want to hear why this tool, why this check first, what the result means, and what comes next. Named mistakes: collecting data and guessing, testing a port with ping, and forgetting DNS.

## What was missing, and where it is now

| Gap | Where it is now (`site/interview.html?guide=linux`) |
|---|---|
| Many short questions | Fast round: 28 facts and 50 commands to say from memory (`#drill`) |
| Repair on a real server | Five simulations with real outputs (`#sim-502`, `#sim-slow`, `#sim-nginx`, `#sim-dns`, `#sim-boot`) |
| Follow-up questions | 30 of the 39 topics now have them |
| How a program starts: shell, fork, exec, system calls, exit code | Topic `#t-typels` |
| Hard and symbolic links | Topic `#t-links` |
| A new disk from start to finish | Topic `#t-newdisk` |
| Text tools for big logs | Topic `#t-textlogs` |
| A small safe script | Topic `#t-script` |
| Numbers from yesterday (sar), packets (tcpdump) | Topics `#t-history` and `#t-tcpdump` |
| "A program can't create a file", "an unknown program writes to the disk", "the network suddenly became slow", "the server restarted at night" | Cases `#sc-nocreate`, `#sc-unknown`, `#sc-netslow`, `#sc-restarted` |
| Virtual memory, page faults, resident memory, threads and more | 36 new term cards, and all 107 Linux cards now have an importance tag |
| Practice | 23 new quiz questions, and all 56 Linux questions now have a tag |

Left out on purpose, because no report names them for support jobs: writing kernel code, eBPF, NFS servers, and tuning lists. University theory is in the study guide, not here.

## How the texts were checked

- Every fact has a source next to it, mostly man pages, AWS, Red Hat, Ubuntu, Docker and kernel documentation. Each page was opened on 2026-12-22.
- **Five agents** read all new texts and tried to refute them. They found about 95 points, and all of them were corrected. Three examples: Ubuntu opens a repair shell without a password when the boot stops, and Amazon Linux does not. New kernels send a lost first packet again every second, not after 1 and 3 seconds. `dig` on Ubuntu also sees `/etc/hosts`, because it asks a local resolver.
- **The commands were run** on two practice systems, Amazon Linux 2023 and Ubuntu 24.04, both as containers. The outputs in simulations 1 to 4 were recorded there and only shortened. Not tested on a real EC2 instance: the boot simulation, growing a volume, and the AWS console steps.

## Still open

- No report covers Linux in a Deployment interview. Ask the recruiter whether there is a hands-on part.
- Nothing readable was found for Azure Linux support, SUSE, DigitalOcean, Akamai, Oracle Cloud, Datadog or Elastic.
- One page is about AWS support in Japan (practical task on a Linux system, 2025 to 2026). Only its summary was read.

## Second check, 2026-12-23

A second pass checked the facts again against primary pages, ran the practice labs, and looked at SRE and IT jobs. The full notes, with every source, are in [linux-os-scripts.md](../research_notes/Support%20infra%20prep%20verification/linux-os-scripts.md).

- **Corrected.** The short Linux section said that a deleted file that is still open gives "No space left" while `df -h` shows free space. It doesn't: then `df` shows the disk full and `du` can't find the files. It also said that `~/.ssh` "must be" 700 and `authorized_keys` 600. `sshd` refuses these files only when other users can write to them, so 700 and 600 are the safe values, not the only ones ([sshd](https://man7.org/linux/man-pages/man8/sshd.8.html)). In the web lab, `curl -X POST -L` after a 301 sends the word POST again but drops the body, so the 201 is for an empty order; `--post301` keeps both. On Ubuntu 26.04, `last` comes with the package wtmpdb, which is not installed by default ([file list](https://packages.ubuntu.com/resolute/amd64/wtmpdb/filelist)).
- **Confirmed.** systemd 259 made the persistent journal the default, and Ubuntu 26.04 has 259 ([release notes](https://github.com/systemd/systemd/releases/tag/v259)). The kernel option that resends a lost first packet every second arrived in 6.5: it is missing in the [6.4 documentation](https://www.kernel.org/doc/html/v6.4/networking/ip-sysctl.html) and present in [6.5](https://www.kernel.org/doc/html/v6.5/networking/ip-sysctl.html). AWS allows four changes to an EBS volume in 24 hours. Amazon Linux 2 support ended on 2026-06-30. Amazon Linux 2027 is a preview with SELinux enforcing (a preview since September 3, 2026, with no release date as of December 2026; [AWS](https://aws.amazon.com/about-aws/whats-new/2026/09/announcing-amazon-linux-2027/)). The original sudo recovers from a sudoers mistake since 1.9.3. Corrected 2026-12-23: Ubuntu 26.04 uses sudo-rs by default, a rewrite in Rust, and how sudo-rs handles a broken sudoers file was not checked ([Ubuntu 26.04 notes](https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/)).
- **The labs were run.** All answers of the log lab and the web lab match the output. The certificate messages match curl 8.7.1 on a Mac, except that it writes "target host name" as two words.
- **SRE and production engineer jobs** (search summaries only, so treat them as a hint): Google SRE reports name signals, fork and exec, inodes, the memory layout of a process, and the whole path from power on to system calls. Meta production engineer reports name a short Linux quiz, then signals, virtual memory and troubleshooting with named tools. The guide covers these topics, but not at kernel depth.
- **IT technician and help desk jobs** ask about Windows accounts and PCs, not Linux. A county IT technician posting in Northern Virginia lists password resets, laptops, printers and the local network. A topic on locked accounts, Group Policy, the domain trust, DHCP and printers was added to the section on operating system basics, with three quiz questions and one term.
