# Findings of the research run on Linux in support interviews, 2026-12-22

Written by the research run (107 agents). One collection of interview notes of mixed origin was taken out of the source lists. "Voted" means that three agents tried to refute the statement. Counts in this file are those of the run (8 reports). The later count in `reports.csv` has 33 reports.

**Summary.** AWS support interviews test Linux mostly as a spoken conversation in layers: a symptom or an "explain this" opening, then follow-ups that depend on the answer. I re-read eight independent first-hand AWS reports (2019 to 2024, seven of them junior, campus or intern level). Boot came up in all eight, virtual memory, paging or swap in five, CPU and memory commands such as top in four, and a full disk or a file that cannot be created in three. The usual depth is "explain how it works and what you check next", while Meta and other SRE-type rounds go deeper; live broken servers are official practice at GitLab, and one AWS Cloud Support applicant had a one-hour online Linux repair lab (2017, same test in 2019), so practise typing the commands too. The guide already covers most of the core; its main gaps are virtual memory, how a program starts (fork, exec, system calls, threads), reading logs with text tools plus a small shell loop, and setting up a new disk from start to finish.

## 1. (medium confidence)

FORM AT AWS: Linux is tested mainly in conversation and in layers. The opening is a symptom, an explanation or a command question, and the candidate's own answer decides the follow-ups. Prepare each topic in three steps: what it is, how it works, what to check when it breaks.

Evidence: Type: 4 independent first-hand reports. Voted: (a) AWS, posted May 2024, role not named, probably campus: layered questions with several follow-ups, mixed with definitions, commands and one short typed coding task. (b) AWS Cloud Support internship, about April 2023, reprinted April 2024: 45 to 50 minutes, 20 Linux and 3 networking topics, from easy to deeper, with feedback after each answer. (c) CSE II for databases, January 2021: operating systems came in one of four onsite interviews, shared with networking, which had the larger part. Not voted, checked by me in the saved text: (d) Cloud Support Engineer, Dublin, 2019: one hour, 38 questions on Linux structure, commands and the meaning of their output, boot, SSH and one disk case. That candidate could not explain everything well and was still invited onsite. In his 2017 onsite he played the AWS support engineer, and the interviewers liked that he kept confirming the details of the problem. Reports disagree on depth: one says 'in depth' (November 2019), another 'very basic' (March 2024).

Votes: 3-0 for each voted claim; the Dublin report was not voted

Sources: <https://www.geeksforgeeks.org/interview-experiences/amazon-web-services-interview-experience/>, <https://guide.1111.com.tw/article/job-hunting/interview_Job_327>, <https://www.pttweb.cc/bbs/Oversea_Job/M.1595172002.A.050>

## 2. (low confidence)

HANDS-ON AT AWS: a practical Linux test also exists in this job family, so commands must be typed, not only explained. One AWS Cloud Support applicant (Dublin, 2017) had a one-hour online lab with three tasks that imitated remote help for a customer, including repairs. He says the 2019 test was the same.

Evidence: Type: 2 independent first-hand reports. The Dublin applicant chose Linux networking from ten categories, connected to a remote practice machine and was allowed to look things up. A graduate hire for technical support at NWCD, which runs an AWS region in China, reports three small and fairly easy online Linux labs in the written stage (post of July 2024). No report describes a live broken server inside an AWS interview conversation, and the later AWS reports I read (2020 to 2024) mention no hands-on Linux task. Whether the lab still exists in 2026 is unknown.

Votes: not voted; I checked both reports in the copies saved during this run

Sources: <https://www.pttweb.cc/bbs/Oversea_Job/M.1595172002.A.050>, <https://docs.google.com/document/d/1CNz50muFp1jn8Y-p-p4IPf3Qy8UD07SFWasvOpv3v6E/mobilebasic>, <https://www.nowcoder.com/discuss/645352730214572032>

## 3. (medium confidence)

CORE TOPICS AT AWS: the same small core returns in the AWS reports, and the guide already covers most of it. In eight independent first-hand reports: boot 8; virtual memory, paging or swap 5; CPU and memory commands such as top 4; a full disk or a file that cannot be created 3; SSH 3; a slow system as an open problem 2; sar 2; fork and system calls 2.

Evidence: Type: first-hand reports. The eight are Cloud Support Associate March 2019, November 2019, October 2020 and July 2022; Cloud Support Engineer Dublin 2019; internship about April 2023; campus reports of March 2024 and May 2024. The November 2023 report is left out because most of its text repeats the one of October 2020. Follow-ups that are named: what to do when the boot fails (2 reports), at least three reasons why a file cannot be created (May 2024), and free space but still no new file, which leads to inodes (October 2020). The internship report uses old boot words (BIOS, MBR, run levels); a text search finds none of them in the guide. Four of the eight, all junior, also had one small string or array exercise in the same round.

Votes: 3-0 for the topics of the May 2024 report; the counts are mine and were not voted

Sources: <https://www.geeksforgeeks.org/interview-experiences/amazon-web-services-interview-experience/>, <https://guide.1111.com.tw/article/job-hunting/interview_Job_327>, <https://www.pttweb.cc/bbs/Oversea_Job/M.1595172002.A.050>, <https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-march-2019-off-campus-cloud-associate-1/>, <https://www.geeksforgeeks.org/interview-experiences/aws-cloud-support-associate-interview-experience/>, <https://www.geeksforgeeks.org/interview-experiences/amazon-aws-interview-experience-for-cloud-support-associate-2020/>, <https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-aws-cloud-support-associates-july-2022/>, <https://www.geeksforgeeks.org/interview-experiences/aws-interview-experience/>

## 4. (medium confidence)

GAP 1, VIRTUAL MEMORY: why it exists, paging and swapping, and how a program can run when it needs more memory than the server has. Interviewers want an explanation with an example, and then follow-ups. Classic theory (CPU scheduling, fragmentation, deadlocks, cache replacement) also appears, but each in only one of the eight reports, all junior.

Evidence: Type: 5 first-hand reports: November 2019 (virtual memory in depth plus a memory shortage case), October 2020 (paging), July 2022 (virtual memory with real-life examples, demand paging, swapping, deadlock prevention), about April 2023 (swap), May 2024 (scheduling, fragmentation, a program larger than the memory). A collection of notes of mixed origin names virtual memory five times, but they are a mixed and largely copied collection and add no weight. Page faults and resident memory are named in no AWS report; I would learn them as likely follow-ups. The guide explains cache, swap and the OOM killer, but the words 'virtual memory' and 'page fault' do not occur in it. Do not copy one source answer: the May 2024 author gives segmentation as the cure for fragmentation, but segmentation itself causes external fragmentation, and paging avoids it.

Votes: 3-0 for the notes file; 2-1 for the theory questions of May 2024, because the claim put the depth too low

Sources: <https://www.geeksforgeeks.org/interview-experiences/amazon-web-services-interview-experience/>, <https://www.geeksforgeeks.org/interview-experiences/aws-cloud-support-associate-interview-experience/>, <https://www.geeksforgeeks.org/interview-experiences/amazon-aws-interview-experience-for-cloud-support-associate-2020/>, <https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-aws-cloud-support-associates-july-2022/>

## 5. (medium confidence)

GAP 2, HOW A PROGRAM STARTS: fork, exec, system calls, process states, and process against thread. Fork and system calls are asked in two of eight AWS reports (October 2020, July 2022), as something to explain, not to program. For strace there is no readable first-hand AWS report.

Evidence: Type: 2 first-hand AWS reports, plus general question lists. The strace mention in a collection of notes of mixed origin is copied from the Techyield collection of June 2019, so it is not a second source. Search summary only: Glassdoor entries for AWS name strace (date unclear) and system calls (December 2023). Threads, context switches, and kernel or user space are named in none of the eight AWS reports. The deeper version belongs to SRE roles: an Apple SRE phone screen (2024, not voted) went from a long directory listing down to named system calls, inodes and virtual address space. The guide has strace in two places and explains system calls only in passing; fork and process against thread are missing.

Votes: 3-0 for the two claims on the notes file; counts and the Apple report not voted

Sources: <https://www.geeksforgeeks.org/interview-experiences/amazon-aws-interview-experience-for-cloud-support-associate-2020/>, <https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-aws-cloud-support-associates-july-2022/>, <https://techyield.blogspot.com/2019/06/amazon-cloud-support-associate.html>, <https://reliabilitywhisperer.substack.com/p/06-2024apple-sre-interview-experience>

## 6. (medium confidence)

GAP 3, TEXT TOOLS AND A SMALL SCRIPT: in one Amazon DevOps/Support Engineer loop (Bangalore, December 2020, five years of experience, hired), two of five rounds were mostly Linux. The tasks were to pull error codes out of a log, process files with cat, grep, sed, awk, sort and uniq, and report the largest folders. A simple for loop was enough for both scripts.

Evidence: Type: 2 independent first-hand reports. The Amazon report is one person (a Glassdoor entry repeats it) and does not name AWS Support, but it is the closest report by an experienced Amazon support candidate that names its tasks. The second report (unnamed large cloud provider, September 2024, checked by me in the saved page) had the same kind of task on a live machine: count successful and failed requests in an nginx log and find the most requested addresses. That candidate had met such a task three times in six months. Do not copy the commands printed there: the last one shows the least requested addresses. None of the eight AWS reports names awk, sed, xargs or a shell script. The guide uses awk in two commands, never explains it, and has no sed.

Votes: 3-0 for both claims on the Amazon loop; the 2024 report was not voted

Sources: <https://www.geeksforgeeks.org/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/>, <https://beops.substack.com/p/mastering-console-and-troubleshooting>

## 7. (low confidence)

GAP 4, NEW DISK AND CRASHED SERVER: each has one AWS report, and both were asked as the candidate's own experience: setting up a disk on Linux, and finding the cause of a crashed system, where the author notes the crash dump folder.

Evidence: Type: 1 first-hand report (AWS Cloud Support internship, about April 2023) plus official pages. For the job itself the case is stronger: AWS has support runbooks for disk usage and for growing volumes on Linux (RAID and LVM are excluded there). Official steps for a new disk: lsblk, look for an existing file system, mkfs only if the disk is empty, make a folder, mount it, add an fstab line with UUID and nofail, and test it with mount -a. The guide has growing a volume and a mount that is missing after a reboot, but mkfs appears only as a warning. For crashes: a dump in /var/crash exists only if kdump was set up before (AWS page for Amazon Linux 2 and 2023). The guide reads the log of the previous boot but does not mention dumps.

Votes: 3-0 for the report and for the disk runbooks; the official procedures were checked by me, not voted

Sources: <https://guide.1111.com.tw/article/job-hunting/interview_Job_327>, <https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-ref-ec2.html>, <https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html>, <https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/diagnostic-interrupt.html>

## 8. (low confidence)

TOPICS NAMED ONLY FOR SIMILAR SUPPORT JOBS: hard against symbolic links (NWCD 2024, Red Hat OpenStack support 2020), RAID levels and when to use them (both technical rounds at Red Hat), proof that the load was high earlier (Red Hat), and kernel settings in /etc/sysctl and lines in GRUB (Red Hat).

Evidence: Type: 2 independent first-hand reports, one candidate each. NWCD went one step past the definition: what happens to the hard link when the original file changes. The same round asked for the steps when a service is down, the command for memory, and the load average. The Red Hat candidate was not selected and lists mostly definitions plus some scenarios. None of the eight AWS reports names links, RAID or sysctl. The question about earlier load fits sar, which two AWS reports do name (October 2020, July 2022). RAID for AWS appears only in the Techyield question collection of 2019.

Votes: not voted; I checked both reports in the copies saved during this run

Sources: <https://www.nowcoder.com/discuss/645352730214572032>, <https://jayeshc1990.wordpress.com/2020/05/12/openstack-and-linux-interview-questions-in-redhat/>, <https://techyield.blogspot.com/2019/06/amazon-cloud-support-associate.html>

## 9. (high confidence)

LIVE SERVER AT GITLAB: the 90-minute technical interview for support engineers consists of break-fix tasks over SSH and customer scenarios. Candidates are told to review basic Linux and SSH commands, PostgreSQL and Git, and to look at common GitLab problems.

Evidence: Type: official company handbook, read on 22 December 2026. The text dates from 2022 and is still published. It names no deeper Linux topic, but that does not mean only basics are asked: the common problems it points to include kernel settings, memory shortage, SELinux, file rights, used ports and NFS, and the job description asks for excellent Linux administration. First-hand and not voted: a Canonical applicant (Cloud Field Engineer, posted March 2025) had to repair a faulty Ubuntu machine on AWS, write a report and treat the interviewers as customers.

Votes: 3-0 for both GitLab claims; the Canonical report was not voted

Sources: <https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/>, <https://www.pttweb.cc/bbs/Soft_Job/M.1741179576.A.5F4>

## 10. (medium confidence)

DEEPER ROLES: production engineer and SRE interviews go deeper than support interviews, so use them as the upper limit and not as the target. A Meta Production Engineer candidate (E4, March 2025) had a separate Linux round on memory management, processes, file systems, security basics and basic networking.

Evidence: Type: first-hand reports, 1 voted and 3 more. The Meta 2025 author gives no questions or depth because of a confidentiality agreement, and the newsletter may retell other people's interviews. The screening exercise there was a website outage whose cause was a full disk, while the interviewer kept changing the situation. Checked by me: a second Meta candidate (2024) met three forms in one round: troubleshoot a server, explain command output, explain internals. Extracted but not re-read: a Google SRE report of about 2025, with a spoken incident in which the interviewer supplied the command output, and an Amazon L5 Systems Development Engineer (June 2025) with zombies, the /proc folder and sudden network latency.

Votes: 3-0 for the Meta report of 2025; the others were not voted

Sources: <https://reliabilitywhisperer.substack.com/p/2025meta-e4-production-engineer-interview>, a candidate's personal blog about Meta, 2024 (no link: the address names a private person), <https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4>, <https://www.teamblind.com/post/amazon-system-vs-software-development-engineer-interview-process-pvzsxvwb>

## 11. (high confidence)

WHAT AWS SUPPORT SEES, PART 1, SERVERS THAT DO NOT COME UP: AWS documents a wrong /etc/fstab line, failed file system checks, kernel panics after an update, missing ENA or NVMe drivers after a change to a Nitro type, and modules missing from the initial RAM disk. The recurring repair is to stop the instance, detach the root volume, attach it to a working instance, repair it and move it back.

Evidence: Type: official pages, no interview evidence. The EC2 User Guide lists 19 log errors for a failed instance status check; a second instance is named for five of them and 'detach and repair' for five more. AWS's rescue tool has checks or repairs for fstab, the initial RAM disk, kernel panic and duplicate disk IDs. The guide already covers the main cases (boot topic, sc-check, sc-nitro, p-kernel), so no new chapter is needed. Corrections to the AWS page: its content is mostly from 2007 to 2012. It says EC2 has no interactive console, but the EC2 Serial Console exists since 2021 (Nitro types, must be prepared before). And nofail matters more than the fsck field, because a missing disk without nofail can stop the boot whatever that field says.

Votes: 3-0 for all four merged claims

Sources: <https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstances.html>, <https://github.com/awslabs/aws-ec2rescue-linux/tree/develop/mod.d>

## 12. (high confidence)

WHAT AWS SUPPORT SEES, PART 2, LOST ACCESS, FULL DISKS, OVERLOAD: AWS has support runbooks for SSH, EC2 Instance Connect, lost keys and password reset, and for disk usage and growing volumes on Linux. Its article on failed instance status checks gives seven causes: boot failure, volumes that do not mount, high CPU or memory, a full disk, kernel panic, network failure, and a root volume that hits its speed limit.

Evidence: Type: official pages, no interview evidence. The SSH check is the longest module of AWS's rescue tool and shows a good order: test the configuration with sshd -t, look for a second AuthorizedKeysFile line, then check owner and mode of the home folder, .ssh, authorized_keys, /etc/ssh and the host keys. New for the guide: only the first AuthorizedKeysFile line counts, and sshd normally does not start without host keys. The check looks only at the SSH setup on the server, not at security groups, the firewall, SELinux or a full disk. The guide already cites 14 AWS support articles, including the one on failed status checks. An earlier claim that AWS documents mainly boot failures and not overload was rejected 0-3 because of these articles.

Votes: 3-0 for the runbooks and the SSH check; the status check article was read in an archived copy of 2026 and not voted

Sources: <https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-ref-ec2.html>, <https://github.com/awslabs/aws-ec2rescue-linux/tree/develop/mod.d>, <https://repost.aws/knowledge-center/ec2-linux-status-check-failure>, <https://repost.aws/knowledge-center/ec2-linux-resource-over-utilization>

## 13. (high confidence)

DATA IN SUPPORT CASES: a support engineer can receive the output of AWS's collection tool, and it can contain several gap topics: strace, sar history, sysctl values, tcpdump, a memory dump of a running process, software RAID status, package lists and nginx logs.

Evidence: Type: official tool, no interview evidence. EC2Rescue for Linux has 209 module files, and the result can be uploaded to a link that AWS Support gives. strace, gcore, perf and tcpdump run only if the user accepts a possible slowdown, which is worth saying aloud in an interview. The tool finds faults by fixed log messages (extracted, not voted): 'invoked oom-killer', 'blocked for more than' (a task waits for the disk), 'soft lockup' and 'kernel panic'. The guide covers the OOM killer and kernel panic, but not the other two. Limits: the 14 fault checks were written in 2017 and 2018, the list shows what can be collected and not what is frequent, and the serial console overload check is out of date.

Votes: 3-0

Sources: <https://github.com/awslabs/aws-ec2rescue-linux/tree/develop/mod.d>

## 14. (low confidence)

WHAT INTERVIEWERS LOOK FOR: reasoning. Name possible causes, test them in a sensible order, explain why, and say when you have reached your limit. Mistakes they name are trying changes at random and not knowing how to see which program listens on a port.

Evidence: Type: 3 interviewers' statements. Two are interviewers on Hacker News (May 2016 and October 2022); the second ran a hands-on exam built from real faults, with manual pages and web search allowed. The third is an article by Google SRE staff (USENIX, June 2015): trivia is discouraged, and the interviewer tries to find the limit of the candidate's knowledge and watches the reasoning there. The candidate side agrees: at least three causes expected for one symptom (AWS, May 2024), and praise for confirming the problem details (AWS Dublin, 2017). This run found no statement by an AWS interviewer about Linux.

Votes: not voted; I checked the texts in saved copies

Sources: <https://news.ycombinator.com/item?id=11624356>, <https://news.ycombinator.com/item?id=33344142>, <https://www.usenix.org/publications/login/june15/hiring-site-reliability-engineers>

## 15. (low confidence)

PRACTICE THAT CANDIDATES CREDIT: repairing broken practice servers (SadServers), Brendan Gregg's 60-second checklist for a slow server, and selected chapters of a few books. The RHCSA objectives are a useful check for basic administration, but not for internals.

Evidence: Type: first-hand reports and official pages. Each item is credited by one or two people, all for SRE-type roles: SadServers by an Apple SRE candidate with an offer (2024), the checklist by a Meta candidate (2024, not hired). The checklist is uptime, dmesg, vmstat, mpstat, pidstat, iostat, free, sar (twice) and top. Books named: UNIX and Linux System Administration Handbook, Systems Performance, The Linux Programming Interface. The RHCSA objectives (EX200) name links, the full disk chain, NFS mounts, packages, file transfer and small scripts. They do not name virtual memory, fork, strace, sar, RAID, sysctl or SUID. LFCS, LPIC-1 and Linux+ were not checked.

Votes: not voted

Sources: <https://sadservers.com/>, <https://www.brendangregg.com/Articles/Netflix_Linux_Perf_Analysis_60s.pdf>, <https://reliabilitywhisperer.substack.com/p/06-2024apple-sre-interview-experience>, a candidate's personal blog about Meta, 2024 (no link: the address names a private person), <https://www.redhat.com/en/services/training/ex200-red-hat-certified-system-administrator-rhcsa-exam>

## 16. (medium confidence)

RANKED LIST 1, ADD FIRST: (1) virtual memory; (2) how a program starts, with process against thread; (3) two joined answers, 'a file cannot be created' and 'the server is slow: the first minute', with sar for the past; (4) reading logs with grep, awk, sort and uniq plus a small shell loop; (5) a new disk from start to finish; (6) hard and symbolic links; (7) a small table of old boot words.

Evidence: Evidence, place in the guide, depth. (1) 5 of 8 AWS reports. Group 'CPU and memory'. Explain in one minute with an example: own address space, pages, page fault, swap, resident against virtual size, buffer against cache, why it gets slow and can end at the OOM killer. Commands: free, vmstat 1, ps with rss and vsz. (2) 2 of 8, plus SRE roles. Group 'How Linux starts and runs'. One story: what happens when you type ls, from the shell through fork, exec and system calls to the exit code. One sentence each for thread, context switch, and kernel and user space; one use of strace. (3) File 2 of 8 (3 with 'disk full'), slow server 2 of 8, sar 2 of 8. The parts exist as separate scenarios, the joined answer does not. Know five causes: space, inodes, rights on the folder, read-only disk, SELinux or the immutable flag. (4) Amazon December 2020 (voted) and a cloud provider 2024. Group 'Logs and scheduled jobs'. Type from memory: count status codes, top addresses, errors with the lines before them, a loop over folders. (5) 1 of 8 plus the official AWS procedure. Group 'Files and disks'. Type every command and say why UUID, nofail and mount -a. (6) 0 of 8; NWCD 2024 and Red Hat 2020. About ten lines: explain with inodes, and what happens when the original is changed, deleted or on another disk. (7) Internship about 2023 and Red Hat 2020: BIOS or UEFI, MBR or GPT, run levels and systemd targets.

Votes: my ranking, not voted; it uses the evidence as marked in the findings above

Sources: <https://www.geeksforgeeks.org/interview-experiences/amazon-aws-interview-experience-for-cloud-support-associate-2020/>, <https://www.geeksforgeeks.org/interview-experiences/amazon-web-services-interview-experience/>, <https://www.geeksforgeeks.org/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/>, <https://guide.1111.com.tw/article/job-hunting/interview_Job_327>, <https://www.nowcoder.com/discuss/645352730214572032>, <https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html>

## 17. (low confidence)

RANKED LIST 2, SHORT NOTES OF A FEW LINES: a crashed server and crash dumps; RAID levels; sysctl; kernel log messages; two SSH details; operating system theory in one line each; /proc and sudden network latency.

Evidence: Crash, 1 of 8: log of the previous boot, console output, and /var/crash only if kdump was set up. RAID, Red Hat 2020 in both rounds, for AWS only in an old collection: know 0, 1, 5 and 10, and that AWS suggests RAID 0 on EBS for speed and advises against 1, 5 and 6; EBS already keeps copies inside the zone. sysctl, Red Hat 2020 and AWS's tool: read a value, set it now, keep it after a reboot. Kernel messages: a small table with the fixed messages from AWS's tool. SSH: the first AuthorizedKeysFile line, and host keys. Theory (scheduling, fragmentation, deadlock, cache replacement): 1 of 8 each, only junior. /proc and latency: one Amazon systems engineer report of June 2025, not re-read. Also one line on files with the immutable flag, which one commenter met in broken-server interviews (Hacker News, October 2022).

Votes: my ranking, not voted

Sources: <https://guide.1111.com.tw/article/job-hunting/interview_Job_327>, <https://jayeshc1990.wordpress.com/2020/05/12/openstack-and-linux-interview-questions-in-redhat/>, <https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html>, <https://github.com/awslabs/aws-ec2rescue-linux/tree/develop/mod.d>, <https://www.teamblind.com/post/amazon-system-vs-software-development-engineer-interview-process-pvzsxvwb>

## 18. (medium confidence)

RANKED LIST 3, SKIP OR ONLY LINK: SUID and SGID, NFS, scp and rsync, xargs, load balancing with nginx, package problems, tcpdump, more on kernel rescue, eBPF tools and serial console overload.

Evidence: No interview report I checked names SUID, NFS, scp, rsync, xargs or nginx load balancing as a Linux topic. For SUID, one line beside the sticky bit is enough. Package repair, rsync and a hanging network file system are already in the guide (p-update, sc-dnf, p-deploy, sc-hang). Software installation is only a study topic in the reports of 2019 and 2020, not a fault to solve. tcpdump is already in the network guide, so link to it; for AWS it appears only in the 2019 collection. Kernel rescue through a second machine is already covered. Load balancing fits the web guide better. Limit: a topic that is missing from these reports may still be asked.

Votes: my ranking, not voted

Sources: <https://www.geeksforgeeks.org/interview-experiences/amazon-aws-interview-experience-for-cloud-support-associate-2020/>, <https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/TroubleshootingInstances.html>, <https://github.com/awslabs/aws-ec2rescue-linux/tree/develop/mod.d>

## Limits

1. Level: seven of the eight AWS reports are junior, campus or intern level. The only Cloud Support Engineer report with Linux details is from Dublin, 2017 and 2019. Nothing was found for Support Engineer II in Deployment or Web and Mobile.
2. Meaning of 'voted': only 25 of 119 extracted claims went through the 3-vote check, and 23 passed. 'Not voted' means one check by me in the saved page copies or, where I write 'not re-read', only the extraction. The topic counts and the ranking are mine.
3. The topic lists are written from memory. A topic that is missing from a report may still have been asked.
4. Copies are not counted twice: the report of November 2023 repeats October 2020, the Linux part of a collection of notes is copied from the Techyield collection of 2019, and the Amazon loop of December 2020 also appears on Glassdoor.
5. Do not copy answers from these sources. Some are wrong, for example segmentation as the cure for fragmentation, /usr/opt for add-on software, and the log commands in the 2024 post.
6. AWS pages, runbooks and tools show what AWS documents and automates, not how often a problem happens or what interviewers ask. Some are old: the boot error page has hardly changed since about 2012, and the rescue tool's fault checks date from 2017 and 2018. GitLab's interview text dates from 2022.
7. Two claims were rejected 0-3 and are not used as written: that AWS documents mainly boot failures, and that the internship interview stayed at a basic level. Its author says the questions went from easy to deep. The same checks confirmed the topics from that interview, so I use them.
8. Not readable: Glassdoor, Medium, Reddit and similar sites. AWS re:Post refused automated reading, so two of its articles were read in archived copies of 2026. The search budget ran out, so the search for contradicting reports is incomplete. No claims come from Japanese, Korean, Spanish, Portuguese or German pages; one Japanese report on AWS support was found but not read.
9. The task's list of gaps is partly out of date. A text search of the guide files on 22 December 2026 (site/data/interview/linux-*.js) shows that rsync, strace, package repair, one sysctl setting, a hanging network file system and kernel rescue are already there. tcpdump is in the network guide.

## Open questions

- Does AWS still use an online hands-on Linux lab for Support Engineer II in 2026, and can the candidate choose the category? The recruiter can answer this.
- How deep do AWS interviewers go in Linux for the Deployment or Web and Mobile areas, and is Linux its own interview there or shared with networking, as in the CSE II report of 2021? No report covers these areas.
- Is strace really asked at AWS? Search summaries of Glassdoor point to it, but no readable first-hand report confirms it.
- What do Azure Linux support, SUSE, DigitalOcean, Akamai, Oracle Cloud, Cloudflare, Datadog, Elastic, MongoDB and Google's Technical Solutions Engineer role ask about Linux? This run has no evidence for them.
