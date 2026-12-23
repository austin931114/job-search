# Linux, operating system, log and scripting prep: verification, 2026-12-23

Scope: the short Linux section (`site/data/guide/support.js`, section `sup-linux`), the sections `sup-osbasics`, `sup-scripts` and `sup-labs` in `site/data/guide/support-interviews.js`, the quiz files `site/data/q/linux.js`, `linuxnet.js`, `osbasics.js`, `scripts.js`, the matching term files in `site/data/t/`, the Linux interview guide (`site/data/interview/linux-*.js`, facts and tags only), the practice files in `labs/support/`, and `research/26-linux-interview-coverage-2026-12-22.md`.

**Counts**

| What | Count |
|---|---|
| Facts checked | 67: 38 against primary pages or the site's own data, 29 lab and certificate answers by running them |
| Facts fixed | 9, plus 1 source link replaced and 1 card completed (table below) |
| Topics added | 1 new (Help desk and IT jobs, in `sup-osbasics`), 1 made from existing text (Boot, step by step, in `sup-linux`) |
| Quiz questions added | 3 (`os-25`, `os-26`, `os-27`) |
| Terms added | 1 (`group-policy`) |
| Recall questions added | 3 (2 in `sup-linux`, 1 in `sup-osbasics`) |
| Tags added to items that had none | 28 (4 topic headings in `sup-linux`, 3 recall questions in `sup-linux`, 11 quiz questions and 4 terms for dc-tech, 6 terms for a second role) |
| Tags on new items | 8 |
| Tags changed | 2 (More to Less) |
| "Say it in 60 seconds" answers added | 9 (`sup-linux` 4, `sup-scripts` 1, `sup-labs` 3, `sup-osbasics` 1) |
| "Key terms" lines added | 16 (`sup-linux` 4, `sup-scripts` 4, `sup-osbasics` 5, `sup-labs` 3) |
| "In one minute" lists updated so they name every More important point | 4 sections |

After the edits, every More important topic in the four sections has a 60-second answer and a Key terms line (checked with a script and in the browser on a test server with a scratch answer log). `node check-data.js` reports no problem in these files. It reports 2 problems that come from another session's work on the DevOps guide (see the coordinator section).

## Which claims were wrong or outdated, and what was fixed?

### Takeaway

The material was in good shape. Nine statements were wrong or misleading, and the worst was in the most-read place: the "In one minute" box of the short Linux section mixed up the two causes of "No space left on device". Every other checked fact held, including the recent ones (systemd 259, kernel 6.5, EBS limits, Amazon Linux dates), and all lab answers match the output of the lab files.

### Cited Findings

**Fixes**

| File and item | Old claim | New claim | Primary source |
|---|---|---|---|
| `guide/support.js`, `sup-linux`, In one minute | "No space left" while `df -h` shows free space means no free inodes, **or a deleted file that a process still holds open** | Free space in `df -h` points to inodes (`df -i`). A deleted file that is still open is the other picture: `df` says full and `du` can't find the files (`lsof +L1`) | [unlink(2)](https://man7.org/linux/man-pages/man2/unlink.2.html): the file stays until the last open descriptor is closed, so its blocks stay used |
| same, In one minute | "Compare the load average with the CPU count" (CPU only) | The load counts processes that run or wait for a CPU **and** those in state D, usually waiting for a disk; then check `us`/`sy` against `wa` | [proc_loadavg(5)](https://man7.org/linux/man-pages/man5/proc_loadavg.5.html): the average counts jobs in the run queue (state R) and jobs waiting for disk I/O (state D) |
| same, SSH table and recall answer | `~/.ssh` **must be** 700 and `authorized_keys` 600 | `sshd` ignores these files when other users can write to them (or the home folder); 700 and 600 are the safe values | [sshd(8)](https://man7.org/linux/man-pages/man8/sshd.8.html), StrictModes |
| same, SSH table | "Connection refused": `sshd` not running or another port | Also a firewall on the server that rejects the connection; "timed out" also covers a firewall on the server that drops it | [iptables-extensions(8)](https://man7.org/linux/man-pages/man8/iptables-extensions.8.html): a REJECT rule answers by default with ICMP port unreachable, or with a TCP reset if set, so the client gets an answer at once (see Inferences) |
| same, quiz button | "Quiz me on Linux (33 questions)" | "Quiz me on Linux" (the file has 56) | `site/data/q/linux.js` |
| `guide/support-interviews.js`, `sup-labs`, lab 2 answer 5 | With `-X POST`, curl keeps the POST after every redirect, "and you get a 201" | curl sends the word POST again but not the body: `/new` answers 201 with `bytes_received: 0`. `--post301` (or a 308) keeps both | Lab run with curl 8.7.1 (`-X POST`: 0 bytes, `--post301`: 3 bytes); [everything curl](https://everything.curl.dev/http/redirects.html) |
| `interview/linux-review.js`, command `uptime -s` | "The older `last reboot` is missing on Ubuntu 26.04" | It works only after you install the package wtmpdb (which ships `/usr/bin/last`) | [wtmpdb file list, 26.04](https://packages.ubuntu.com/resolute/amd64/wtmpdb/filelist); the [util-linux changelog](https://changelogs.ubuntu.com/changelogs/pool/main/u/util-linux/util-linux_2.41.3-3ubuntu2/changelog) says the package stopped installing last(1) and suggests wtmpdb; [Debian trixie notes](https://www.debian.org/releases/trixie/release-notes/issues.en.html) |
| `interview/linux-review.js`, drill question on the kernel dump | Since 24.10 the installer sets up kdump "on bigger machines, but the cloud images don't have it" | The installer turns it on with at least 4 CPU threads and 6 GB of memory; a cloud image is not set up by the installer, so check for kdump-tools | [Ubuntu Server docs](https://ubuntu.com/server/docs/how-to/software/kernel-crash-dump/) (4 threads, 6 GB to 2 TB, space in /var, amd64, s390x or arm64 with UEFI). The page says nothing about cloud images, so the old claim had no source |
| `q/linux.js`, `lin-62` explanation | "New kernels repeat it every second" | From 6.5 on, the client's kernel repeats the first packet every second for the first four tries (`tcp_syn_linear_timeouts`) | The option is absent in the [6.4 docs](https://www.kernel.org/doc/html/v6.4/networking/ip-sysctl.html) and present in the [6.5 docs](https://www.kernel.org/doc/html/v6.5/networking/ip-sysctl.html); default 4 in the [current docs](https://docs.kernel.org/networking/ip-sysctl.html) |
| `interview/linux-sources.js`, `sd-259` (source link) | NEWS file on `main`, which now starts at version 264 | Release notes of v259 | [v259 release](https://github.com/systemd/systemd/releases/tag/v259): the journal's default storage mode became persistent |
| `t/linux.js`, `open-files-limit` (completed, not wrong) | Only `LimitNOFILE=` counts | Added: without it a service gets 1024, and may raise it itself up to 524288; `ulimit -n` shows your shell's limit | [systemd-system.conf(5)](https://man7.org/linux/man-pages/man5/systemd-system.conf.5.html): `DefaultLimitNOFILE=1024:524288` |

Old wording was searched for in `site/data`, `research/` and `private/`. Only one more copy was found, in a file outside this slice: `site/data/diagrams.js`, diagram `linux-perms` ("~/.ssh needs 700 and authorized_keys needs 600"). It is listed for the coordinator below. There is no `private/` folder on this computer, so no private version was checked.

**Checked and correct (the rest of the 67)**

- systemd 259 made the persistent journal the default ([v259](https://github.com/systemd/systemd/releases/tag/v259), 2025-12-17); Ubuntu 26.04 ships systemd 259 ([package](https://packages.ubuntu.com/resolute/systemd)), and its [journald.conf page](https://manpages.ubuntu.com/manpages/resolute/man5/journald.conf.5.html) gives persistent as the default. Amazon Linux 2023 has systemd 252 ([AWS](https://docs.aws.amazon.com/linux/al2027/ug/compare-with-al2023.html)), so `Storage=auto` there (quiz `lin-55`) is right.
- sudo recovers from a sudoers syntax error since 1.9.3; the [sudoers manual](https://www.sudo.ws/docs/man/sudoers.man/) says older versions did no error recovery.
- EBS: up to four changes in a rolling 24 hours, each after the previous one is `completed`; size can only grow; new size usable at `optimizing` ([AWS](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html)).
- Amazon Linux 2 support ended 2026-06-30 ([FAQ](https://aws.amazon.com/amazon-linux-2/faqs/)); AL2027 is a preview, SELinux enforcing, systemd 260, kernel 7.1; AL2023 default kernel 6.1 with 6.12 and 6.18 available ([AWS](https://docs.aws.amazon.com/linux/al2027/ug/compare-with-al2023.html)).
- systemd defaults: stop timeout 90 s, start limit 5 in 10 s ([systemd-system.conf](https://man7.org/linux/man-pages/man5/systemd-system.conf.5.html)).
- `iostat`: `%util` does not show the limit of devices that serve requests in parallel, such as SSD and RAID; `r_await` and `w_await` include queue time ([iostat(1)](https://man7.org/linux/man-pages/man1/iostat.1.html)).
- `docker stop` sends SIGTERM, then SIGKILL after 10 seconds for Linux containers ([Docker](https://docs.docker.com/reference/cli/docker/container/stop/)).
- Plain `sh` on Ubuntu rejects `set -o pipefail`: Ubuntu 26.04 has dash 0.5.12-12ubuntu3 ([package](https://packages.ubuntu.com/resolute/dash)); pipefail reached dash upstream in 2024 and is in 0.5.13 builds (search summary of the dash git log and a [Qiita report](https://qiita.com/kkdd/items/3c485ecdbf0ab7742982)).
- Windows: event 4740 is written for each lockout and names the caller computer ([Microsoft](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4740)); event 4625 is a failed sign-in ([Microsoft](https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4625)); `Unlock-ADAccount` ([Microsoft](https://learn.microsoft.com/en-us/powershell/module/activedirectory/unlock-adaccount)); `Test-ComputerSecureChannel -Repair` needs local admin and is Windows PowerShell 5.1 ([Microsoft](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-computersecurechannel?view=powershell-5.1)); `gpresult /r` shows the applied policies ([Microsoft](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpresult)); attackers call help desks to get passwords and MFA reset ([CISA AA23-320A](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a)); computers apply Group Policy at start, users at sign-in, and both refresh about every 90 minutes plus up to 30 ([Microsoft](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing)), as the new term says.
- An address in 169.254/16 is a link-local address that a host gives itself when it has no other usable address ([RFC 3927](https://www.rfc-editor.org/rfc/rfc3927)); on a Windows PC it means DHCP did not answer.
- Labs, by running copies of `make_log.py` and `web_lab.py` in a scratch folder (ports changed in the copy only): all ten log answers (status counts 12,009/352/237/109/43/14; `/checkout` 21; 504s 14:06 to 14:21 UTC; `198.51.100.77`; ID `0f5b745a` and its message; p50 67, p95 182, average 360 ms; 3 and 2 bad lines; root 122, admin 92, backup 46 and the accepted password; five hours; 51 minutes above 5%, 45 of them with one error). All nine web answers (app-3; 429 from the sixth call with `Retry-After`; 100 of 230; 401/403 and the cookie; 301 then 405, 308 then 201; 304; exit 28; the four webhook answers; the CORS headers), except the `-X POST` point fixed above. `sup-scripts` numbers: 1,491 checkout requests, so 14 slow ones are under 1%; p99 518 ms; the Python script prints 21/12/7 and "2 lines skipped", and "0 lines skipped" on an empty file; the `jq` line gives the same counts.
- Certificates on badssl.com with the Mac's curl 8.7.1: "certificate has expired", "self signed certificate in certificate chain", and "no alternative certificate subject name matches target host name" (two words on this curl; the site writes "hostname"). `incomplete-chain`: the Mac's curl and Apple's Python open it, Python 3.14 with OpenSSL 3.6 fails with "unable to get local issuer certificate", and `openssl s_client -showcerts` counts 1 certificate. All as the lab says.

### Inferences

- The two big fixes (`df` and the load average) are about the full disk and the slow server, each named in 5 of the 16 AWS reports (`research/26`), so the old wording could have cost an answer. They are now points two and three of the "In one minute" box, after the boot.
- On Linux, a client whose connection meets either REJECT answer reports "Connection refused" at once, while a DROP rule (and a security group or network ACL) leaves it waiting until "timed out". That is why the SSH table now names a firewall on the server under both messages.
- `wtmpdb` is in universe, and Ubuntu's default images are built from main, so expect `last` to be missing on a fresh 26.04 instance.
- Facts that depend on a version (Ubuntu 26.04, systemd 259, kernel 6.5, AL2027) were right on 2026-12-23 and should be checked again when Ubuntu 26.04 or AL2027 change.

### Gaps

- The AWS CLI page for `get-console-output` does not say that `--latest` works only on Nitro types (the Linux guide's boot topic says so, from its own sources `v-cliconsole ec2-consoleout`). Not changed, not confirmed in this pass.
- No page states whether `wtmpdb` is installed by default on 26.04; one [Ubuntu Discourse thread](https://discourse.ubuntu.com/t/last-command-is-not-found-on-plucky-25-04/51215) (seen as a search summary) says it was not on 25.04. The new wording avoids the question.
- firewalld on Red Hat systems rejects with a different ICMP type, which a client shows as "No route to host". This was not checked against firewalld's documentation; if it holds, it is worth one row in the SSH table.

## What do support, DevOps, SRE and IT interviews test, and what was missing?

### Takeaway

For cloud and software support, the Linux part is a symptom-to-command conversation: boot, the first commands, memory, SSH, a slow server, a full disk, then logs and small scripts. The site covered all of it. The one real gap was IT technician and help desk jobs, where the questions are about Windows accounts and PCs; a compact topic, three quiz questions and a term were added. SRE interviews go deeper into internals than the site does, which fits the owner's targets.

### Cited Findings

| Role type | What the interviews test | Sources (how many) | Site covers |
|---|---|---|---|
| Cloud support (AWS) | Boot 10, everyday commands 8, memory 7, SSH 5, slow server 5, full disk 5, processes 4, permissions 4, new disk 4, theory 4, ports 3, service down 2, logs and text tools 2, repair on a real server 2, system calls 2 (of 16 reports) | 16 reports in `research/26`; newer AWS Cloud Support reports, seen only as search summaries ([example](https://www.glassdoor.co.in/Interview/Amazon-Web-Services-Interview-E7470741-RVW103896863.htm)) that name boot order, partitions, Linux commands and heavy networking | Yes |
| Technical support at software companies | Linux or operating systems 10 of 15, a broken system 8 of 15; GitLab: SSH into a broken GitLab server, start and stop services, find the process that uses the resources | 15 accounts in `research/29`; 17 similar-job reports in `research/26`; GitLab candidate summaries ([example](https://www.glassdoor.com/Interview/GitLab-Interview-E1296544-RVW98011425.htm)). The GitLab handbook page could not be read (only its menus came through) | Yes (`sup-labs`, Linux guide simulations, `sup-scripts`) |
| Support postings | Linux or Windows administration 8 of 13 detailed postings; scripts and automation 7 of 13; logs named by 27 of 47 employers; Python by 28 of 47 | `research/28` | Yes |
| DevOps | Linux 8 of 12; a broken system 7 of 12; coding 12 of 12, a practical script 4 of 12 | `research/30` | Yes |
| SRE and production engineer | Google SRE: signals and interrupts, fork and exec, inodes, memory layout of a process, the whole path from power on to system calls; Meta PE: a short Linux and OS quiz, then signals, virtual memory, troubleshooting with named tools | Search summaries of candidate reports and 2 prep guides ([Prepfully, Google SRE](https://prepfully.com/interview-guides/google-site-reliability-engineer), [Blind](https://www.teamblind.com/post/google-sre-onsite-troubleshooting-or-os-internals-wgndkhyr), [Prepfully, Meta PE](https://prepfully.com/interview-guides/meta-production-engineer.md)) | Partial: the ideas are covered (osbasics, typels, process, memory), not at kernel depth. No change, because none of the owner's targets is a Google or Meta SRE job |
| IT technician and help desk | Password resets and locked accounts, Group Policy, PCs and printers, the local network, customer service; Microsoft directory support: Active Directory, Kerberos, Group Policy as cases | 1 county IT technician posting in Northern Virginia (in the tracker; a county IT analyst posting there turned out to be a business systems and SQL report job); 1 interview account ([Microsoft, 2012](https://techcommunity.microsoft.com/blog/askds/one-of-us-what-it-was-like-to-interview-for-a-support-role-at-microsoft/400097)); 1 county report (search summary, 2015); help desk question lists (search summaries) | Added: topic "Help desk and IT jobs: accounts, policies and PCs", `os-25` to `os-27`, term `group-policy` |
| Logs: awk, grep, sort, uniq, jq | Count and sort a log; follow one request | `research/28`, 2 Support Engineer reports in `sup-scripts` | Yes |
| Regular expressions | Used inside log commands | No report names regex on its own | Partial: now defined in the Key terms of "Count things in a log", and the term card exists |
| Python log parsing | Rare in support interviews; common in postings | `research/28` | Yes (Less important) |
| Bash: a script that fails safely | 2 reports for Support Engineer titles | `sup-scripts` evidence | Yes |
| Windows basics for a Linux person (services, Event Viewer, PowerShell, ports) | AWS postings ask for Linux or Windows administration | AWS postings in `sup-osbasics` | Yes (Less important) |

### Inferences

- For the AWS Support Engineer II loop (Deployment or Web and Mobile), the depth to expect is: the symptom, the command, what its output means, and the next step. Kernel internals beyond state D, fork and exec, and the OOM killer are unlikely.
- For the county IT technician job, the Linux material barely matters and the new help desk topic matters most, together with the customer and ticket rounds. That is why a separate study sheet is proposed below.
- Nothing in the reports supports adding eBPF, kernel tuning lists or port lists.

### Gaps

- Glassdoor, Blind and Prepfully pages were seen only as search summaries, so the SRE, GitLab and IT counts are rough.
- No full interview report for a county IT technician job was found. The IT evidence is one posting, one old account and question lists.
- Still nothing on Linux depth in the AWS Deployment profile (as `research/26` already says).

## Are the priority tags supported, and is every More important topic easy to study?

### Takeaway

Every topic heading, quiz question and term in this slice now has a tag for each of its roles. Two More important tags had no support and were lowered. All More important topics in the four sections now have a 60-second answer, a Key terms line with 4 to 6 explained terms, and a place in the "In one minute" box.

### Cited Findings

**Tags added (none before)**

| Where | Items | Tag | Reason |
|---|---|---|---|
| `sup-linux` topic headings | Boot, step by step; Which command answers which question; SSH failures; Shell facts | More important | Boot 10 of 16 AWS reports, commands 8 of 16, SSH 5 of 16; Shell facts covers processes and signals (4 of 16, and 10 of 17 similar-job reports) and permissions (4 of 16) (`research/26`) |
| `sup-linux` recall | `wa`, `kill -15` and `-9`, publickey | More important | Same topics |
| `q/linuxnet.js` (dc-tech) | `dct-cl-01`, `02`, `03`, `06`, `08`, `11` | More important | Link down, port LED, drive serials, kernel messages and the BMC event log are the diagnosis steps that `research/15` puts first |
| `q/linuxnet.js` (dc-tech) | `dct-cl-04`, `05`, `07`, `09`, `10` | Less important | Counters, optics, lspci, ipmitool syntax and FRU data: detail behind the first checks |
| `t/linuxnet.js` (dc-tech) | `ethtool`, `ip-link` More; `lspci`, `mdstat` Less | as above | as above |
| `t/linux.js` | `dmesg`, `lsblk` for dc-tech | More important | Matches `dct-cl-08` and `dct-cl-06` |
| `t/linux.js`, `t/scripts.js` | `exit-status`, `set-lookup`, `big-o` for solutions | Less important | `big-o` and `set-lookup` match `scr-27` (the slow double loop), which is Less for solutions. No solutions quiz item is about exit codes, so `exit-status` is background there |
| `t/scripts.js` | `edge-case` for solutions | More important | Matches `scr-14` and `scr-28`, both More for solutions |

**Tags changed**

| Item | Old | New | Reason and evidence |
|---|---|---|---|
| `sup-osbasics`, "What is asked" | More | Less | It is the evidence for the section, not something to say in the interview; nothing in it can be studied as an answer |
| Linux guide topic `links` (hard and symbolic links) | More | Less | 0 of 16 AWS reports and 3 of 17 similar-job reports: the only theme in the table of `research/26` that no AWS report names, and that note itself says ten sentences are enough |

**Ease of study**

- New 60-second answers: Walk me through the Linux boot; first minute on a misbehaving server; SSH fails, narrow it down; exit code 137; a log file and 15 minutes; the checkout failures in lab 1; random API failures in lab 2; the certificate that works in your browser in lab 3; a user locked out again and again (Less important topic, added for IT jobs). Each is 86 to 115 words, about one minute spoken.
- Key terms lines follow the format already used in other sections of `support.js` and `support-deploy.js`: `<p class="small"><b>Key terms:</b> <b>term</b> (plain definition), ...</p>`.
- "In one minute" boxes: `sup-linux` went from 3 to 5 points (boot, load, full disk, SSH, services and exit codes); `sup-scripts` gained the request ID and the safe script; `sup-osbasics` gained memory; `sup-labs` gained one point per lab.

### Inferences

**Top 5 topics to study first**

1. **Boot, and a server that won't start.** The topic named most (10 of 16 AWS reports); one 60-second story covers the whole chain.
2. **A slow server: load average, state D and the first-minute commands.** 8 and 5 of 16 AWS reports, 6 of 17 others, and 8 of 12 DevOps reports name Linux.
3. **Memory, swap, the OOM killer and exit code 137.** 7 of 16 AWS and 7 of 17 others, and the OOM killer is a common reason a container dies, which the Deployment profile cares about.
4. **SSH failures read by their error message.** 5 of 16 AWS reports, and the guide now maps each message (timed out, refused, publickey) to its causes.
5. **A full disk: `df -h` against `df -i`, and a deleted file that is still open.** 5 of 16 AWS reports, and the short section had these two causes mixed up until this check, so read it again.

Next after these: logs. Count with awk, sort and uniq, then follow one request ID in UTC. Only 2 of 16 AWS reports name them, but 27 of 47 employers name logs in their postings, two Support Engineer reports describe a log task, and lab 1 practices it with real output.

### Gaps

- Tags are judged from report counts that are small and mostly from junior jobs (see `research/26`). They set an order of study, not a forecast.
- The help desk topic carries one tag (Less important) because the section serves cloud and software support; for IT jobs the text itself says to treat it as More important. A separate IT sheet would make that visible (proposal below).

## Shared file changes for the coordinator

1. **`site/data/picks.js` is out of date.** Run `node tools/subject-picks.js` once the other sessions are done. Causes from this slice: longer texts in `sup-linux`, `sup-scripts`, `sup-osbasics`, `sup-labs`; new questions `os-25`, `os-26`, `os-27`; new term `group-policy`; new `imp` fields. `node tools/subject-picks.js os` already places the new questions in subject `os` through `all: 'osbasics'`, so `subjects.js` needs no change for them.
2. **`site/data/paths.js`, a study sheet for IT technician and help desk jobs.** Today the `support` family matches `help ?desk` and `\bIT (support|technician|analyst|specialist)`, so an IT technician gets the software support sheet, where Windows is Less important. Proposed: add this family to `jobs` just before `support` (patterns are tried from the top), add `'it-support'` to the group "Support and operations" after `'support'`, and in the `support` entry replace `help ?desk|\\bIT (support|technician|analyst|specialist)` with `\\bIT analyst` and drop `'IT Support'` from its `also`, because IT analyst postings vary (the county IT analyst posting in the tracker is a business systems and SQL report job, not help desk).

```js
    { id: 'it-support', name: 'IT technician or help desk', short: 'IT and help desk', role: 'support',
      match: 'help ?desk|service desk|desktop support|\\bIT (support|technician|specialist)',
      also: ['IT Technician', 'Help Desk Analyst', 'Desktop Support Technician'],
      about: 'You keep the computers, accounts and printers of one organization working, and you help its staff on the phone and in person.',
      sure: 'Weak: one county IT technician posting in Northern Virginia, one account of a Microsoft directory support interview (2012), and question lists for help desk jobs. No full interview report for these jobs was read. (Research note 26, second check)',
      rounds: [
        { id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why'] },
        { id: 'panel', name: 'Panel interview', time: '30 to 60 minutes', what: 'Usually a panel with set questions: how you fix a sign-in or printer problem for an upset user, how you rank tickets, and basic Windows and network questions.',
          more: [['os', 'Read the topic Help desk and IT jobs: accounts, policies and PCs first.'], 'net-short', 'dns', 'ip', 'explain', 'angry', 'roleplay'], less: ['signin', 'writing', 'process', 'tls'], review: ['network'] },
        { id: 'manager', kind: 'manager', more: ['why', 'project', 'stories'] }
      ] },
```

   All subject ids in it exist today (`os`, `net-short`, `dns`, `ip`, `explain`, `angry`, `roleplay`, `signin`, `writing`, `process`, `tls`, `recruiter`, `why`, `project`, `stories`). Please check that `role: 'support'` is the right profile; there is no IT role profile.
3. **`site/data/subjects.js`, subject `os`:** optional wording change of `can` to "Explain a process and a thread, virtual memory, what is different on Windows, and the common help desk tickets." Also consider `also: 'web#code-cs devops#windows'` once the DevOps session gives `devops#windows` a subject, so that the two Windows texts point at each other instead of repeating.
4. **`site/data/diagrams.js`, diagram `linux-perms`** (not in this slice, so not edited): "On the server, ~/.ssh needs 700 and authorized_keys needs 600." should read "On the server, sshd ignores ~/.ssh and authorized_keys when other users can write to them, so use 700 and 600." Source: [sshd(8)](https://man7.org/linux/man-pages/man8/sshd.8.html).
5. **Problems from other sessions:** the last `node check-data.js` run reports `subjects: devops#azure belongs to no subject` and `subjects: devops#windows belongs to no subject`, from the DevOps guide that another session is changing. Earlier runs in this pass also listed unused `az-*`, `ps-*` and `win-ssh` sources in the DevOps guide, which that session has since used. None come from this slice.
