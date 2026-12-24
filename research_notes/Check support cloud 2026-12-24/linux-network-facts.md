# Linux, troubleshooting, networking: facts checked in the texts older than 2026-12-23 23:35

Checked on 2026-12-24. Containers: Amazon Linux 2023 (fc-al), Ubuntu 26.04 (fc-ub). One line under Checked is one fact.

## Errors

### E1 low network#iperf
File: site/data/interview/network-topics-3.js
Field: next[1].a
Now: "ENA Express between supported instances in the same zone allows up to 25."
Correct: "ENA Express between supported instances in the same Region allows up to 25."
Why: ENA Express now also works between zones of the same Region (not in a few Regions). The text also contradicts the site's own question nd-60 (data/q/netdeep.js), which says "inside one Region".
Source: https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html | "Increases the maximum bandwidth a single flow can use from 5 Gbps up to 25 Gbps within the same Region, up to the aggregate instance limit."
Also in: nowhere else (network#tcprate names ENA Express without a place, nd-60 is right)
Sure: quite sure. The page that the site cites (ec2-instance-network-bandwidth.html) still says "within the same Availability Zone", so AWS's own pages disagree; the page on ENA Express itself is the newer and more exact one, and it lists the Regions without support between zones.

### E2 low proxy-integration (word explanation)
File: site/data/t/serverless.js
Field: more, ex
Now: "The response needs a statusCode, optional headers, and a body that is a string. Anything else gives 502."
Correct: "On a REST API, the response needs a statusCode, optional headers, and a body that is a string. Anything else gives 502. An HTTP API with format 2.0 is less strict: valid JSON without a statusCode counts as a 200."
Why: The rule holds for REST APIs only. An HTTP API is the cheaper default for new APIs, and there a function may return plain JSON. The topics in data/interview/web-topics-2.js and the quiz say "REST API", only this word explanation leaves it out.
Source: https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html | "API Gateway makes the following assumptions if your Lambda function returns valid JSON and doesn't return a statusCode : ... statusCode is 200 ."
Also in: nowhere else (support-deploy.js line 1285, web-topics-2.js and q/serverless.js name the REST API)
Sure: sure. Low, because the word explanation is right for the most common case in an interview.


### E3 low linux#pubkey (and the word explanation SSH)
File: site/data/interview/linux-topics-2.js (line 361) and site/data/t/linux.js (line 14)
Field: breaks[4] of linux#pubkey; more of the word SSH
Now: "OpenSSH 10.0 (April 2025) dropped DSA keys and uses a post-quantum key exchange by default" and "OpenSSH 10.0 (April 2025) uses a post-quantum key exchange by default, one meant to resist future quantum computers, and dropped DSA keys."
Correct: "OpenSSH 10.0 (April 2025) dropped DSA keys. A post-quantum key exchange has been the default since 9.0 (April 2022); 10.0 only changed the method to mlkem768x25519-sha256."
Why: The sentence lists it as a change of 10.0. The default is three years older. It matters for the next sentence, too: a server warned about by a 10.1 client needs OpenSSH 9.0 or newer, not 10.
Source: https://www.openssh.com/pq.html | "OpenSSH has offered post-quantum key agreement (KexAlgorithms) by default since release 9.0 (April 2022), initially via the sntrup761x25519-sha512 algorithm."
Also in: nowhere else (grep for "quantum" in site/data; the TLS texts are about something else and are right)
Sure: sure. Low, because 10.0 does use one by default, so the words alone are not false, only the picture they give.

### E4 low linux#sim-502 (and linux#sc-service)
File: site/data/interview/linux-scenarios.js (line 578, and line 272)
Field: steps[9].tells of linux#sim-502; fix of linux#sc-service
Now: "systemd had given up after 5 starts, so it needs `reset-failed` first." and "After too many failed starts, run `sudo systemctl reset-failed NAME` first."
Correct: "systemd had given up after 5 starts in 10 seconds. After these 10 seconds you can start it by hand again. `reset-failed` clears the counter, so you don't have to wait."
Why: The limit counts the starts inside the interval only. When the interval is over, a normal `systemctl start` works. The extra command does no harm, but "needs" is wrong, and an interviewer may ask why.
Source: https://man7.org/linux/man-pages/man5/systemd.unit.5.html | "however, they may still be restarted manually or from a timer or socket at a later point, after the interval has passed."
Also in: site/data/interview/linux-practice.js line 89 ("Fix the cause, run `systemctl reset-failed NAME`, and start it."), harmless as advice
Sure: sure. Tested on Ubuntu 26.04 with a user instance of systemd: a start right after the limit fails, a start 11 seconds later works without reset-failed.

### E5 low linux#load
File: site/data/interview/linux-topics-1.js (line 501)
Field: next[3].a ("How do you keep one busy job from slowing the whole server?")
Now: "Start it with a lower priority, `nice -n 19 COMMAND`, so other work gets the CPU first."
Correct: "`nice -n 19 COMMAND` puts it behind the other programs of the same session. Against a separate service, such as the web app, `nice` may change nothing. Then give the job a low weight, for example `sudo systemd-run -p CPUWeight=5 COMMAND`, or a cap with `CPUQuota=20%`."
Why: Linux shares the CPU between groups first (one per session or per systemd service), and `nice` counts only inside a group. So a report started over SSH with `nice` still takes its full share from a web server that runs as a service. The site says this itself in quiz os-18 and in the word Process scheduler ("Between two separate services, `nice` may change nothing").
Source: https://man7.org/linux/man-pages/man7/sched.7.html | "the CPU cycles that it receives will be a product of the autogroup's nice value (compared to other autogroups) and the process's nice value (compared to other processes in the same autogroup."
Also in: site/data/interview/linux-topics-4.js line 203 names `nice` in a table without the limit (newer text)
Sure: sure. Tested in the Ubuntu container on one CPU: in two CPU groups, normal 2.34 million loops against 2.23 million with nice 19 (no effect); in one group 4.93 million against 0.07 million; with cpu.weight 5 instead of nice 4.67 million against 0.23 million. Low, because `nice` is the usual first answer and the next sentences name the systemd ways.

## Small remarks

These are not wrong, so they are not counted. Half a sentence more would help.

- **oom-killer** (word, site/data/t/linux.js): "The victim logs nothing; only the kernel log records it." For a service, `systemctl status NAME` also shows `Result: oom-kill`. The site's own topic linux#oom says this correctly.
- **linux#sc-restarted** (site/data/interview/linux-scenarios.js): uses `last -x reboot shutdown`. On Ubuntu 26.04 `last` is missing until the package wtmpdb is installed (checked in the container). linux-review.js line 143, linux-practice.js line 129 and linux-topics-4.js line 239 already say so; this case doesn't.
- **cf.fetch() in CloudFront Functions** (site/data/guide/changes.js lines 742 to 792, web-topics-3.js line 1076): "can call other services" sounds wider than it is. AWS allows one call in each run, only to an origin that is already set up on the same distribution, with a time limit of 1 second, and not on the free plan (https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/helper-functions-network-calls.html).
- **ginf-windows** (site/data/guide/gaps-infra.js line 3283): "Windows PowerShell 5.1 ships with Windows and is supported with it" is right. New and useful as a follow-up: Microsoft lists 5.1 as deprecated beginning with Windows Server 2028, which is in preview (https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server).

## Checked (412 facts)

lin-23, lin-27 | a process ended by SIGKILL gives exit code 137, by SIGTERM 143 | right | fc-al and fc-ub: bash -c 'kill -9 $$'; echo $?
lin-86 | 126 = found but can't be started, 127 = not found | right | both containers
lin-72, linux#typels | exec keeps the PID | right | both: bash -c 'echo $$; exec bash -c "echo \$\$"'
lin-36, linux#zombie | kill -9 on a zombie changes nothing, it stays in state Z | right | both: python fork test
lin-77 | with SIGCHLD set to ignore, no zombie is left | right | both: python fork test
linux#signals | SIGTERM (15) is bit 0x4000 in the signal masks | right | hex(1<<14)
lin-80, linux#memory | vm.swappiness is 60 by default | right | both: /proc/sys/vm/swappiness
network#ports, ephemeral-port | Linux ip_local_port_range is 32768 to 60999 | right | both: /proc/sys/net/ipv4/ip_local_port_range
network#numbers, tcp-keepalive, network#numbers next[1] | the first TCP keepalive comes after 7200 seconds (2 hours) | right | both: tcp_keepalive_time
nd-86, listen-backlog | Linux ignores new connections when the queue is full (tcp_abort_on_overflow is 0) | right | both containers
os-24 | a pipe has a fixed size (64 KiB) | right | fcntl F_GETPIPE_SZ = 65536
linux#full, sc-full | ext4 keeps 5 percent of the blocks for root | right | fc-ub: mkfs.ext4 and tune2fs -l: 2560 of 51200
lin-17, df, rm, lsof, linux#full | a deleted file that is still open keeps its space, lsof +L1 lists it, and the space comes back when it is closed | right | fc-ub: test on a 200 MB ext4 image
lin-03, inode, no-space-left | no free inode gives "No space left on device" while df -h shows free space and df -i 100% | right | fc-ub: ext4 image with 64 inodes
lin-60 | root can't delete a file with chattr +i, rm -f and chmod fail too, chattr -i lifts it | right | fc-ub: "Operation not permitted"
linux#perms | noexec on the mount gives "Permission denied" for a script with x | right | fc-ub: mount -o remount,noexec
lin-60, no-space-left | a write on a read-only mount gives "Read-only file system" | right | fc-ub
lin-46 | mkfs.xfs refuses when it finds an old XFS, -f overrides it | right | fc-ub: "Use the -f option to force overwrite"
lin-78 | xfs_growfs needs the file system mounted | right | fc-ub: "is not a mounted XFS filesystem"
lin-78 | XFS shrinking exists only in a very limited form | right | fc-ub: xfs_growfs -D: "[EXPERIMENTAL] try to shrink unused space"
lin-55, linux#logs | journald on Amazon Linux 2023 (systemd 252) has Storage=auto as default | right | fc-al: /etc/systemd/journald.conf
lin-55, journald, linux#logs, linux#distros | Ubuntu 26.04 has systemd 259 with Storage=persistent as default | right | fc-ub: /etc/systemd/journald.conf, systemctl --version
linux#logs | the journal takes 10,000 messages in 30 seconds from one service | right | both: RateLimitIntervalSec=30s, RateLimitBurst=10000
linux#process | systemd waits 90 seconds for a service to stop | right | both: DefaultTimeoutStopSec=90s
linux#fstab, lin-65, sim-boot | systemd waits 90 seconds for a missing disk | right | both: DefaultDeviceTimeoutSec=90s
linux#systemd, scr-31, sim-502 | 5 starts in 10 seconds is the default start limit | right | both: DefaultStartLimitBurst=5, DefaultStartLimitIntervalSec=10s
open-files-limit | systemd gives a service 1024 open files, soft, and 524288, hard | right | both: DefaultLimitNOFILE=1024:524288
linux#selinux, linux#distros, sc-denied | Amazon Linux 2023 has SELinux in permissive mode | right | fc-al: /etc/selinux/config, selinux-policy package
linux#history, sar, lin-49 | sysstat saves numbers every 10 minutes | right | both: sysstat-collect.timer, OnCalendar=*:00/10
linux#distros | /bin/sh is bash on Amazon Linux 2023 and dash on Ubuntu | right | both: ls -l /bin/sh
lin-47 | mount -a skips a file system that is mounted, so a bad option shows up only after umount | right | fc-ub: rc 0 with a wrong option while mounted, rc 32 after umount
lin-71 | after fork, parent and child share one file position; two separate opens overwrite each other | right | fc-ub: python test
lin-70 | nohup starts the program with SIGHUP ignored | right | fc-ub: SigIgn bit 1 in /proc/PID/status
lin-76, linux#strace | /proc/PID/exe ends with (deleted) when the program file is gone | right | fc-ub
sup-s07 | find -mtime +14 takes files of 15 days or more, +13 takes everything over 14 days | right | fc-ub: test with touch -d
scr-21 | -delete before the test deletes everything under the path | right | fc-ub: find DIR -delete -name '*.log' removed all
scr-30 | flock -n fails at once with exit code 1 | right | fc-ub
lin-43 | nc -zvu says "succeeded" for a UDP port although no answer came | right | fc-ub: nc -zvu 192.0.2.1 514; fc-al: ncat also exits 0
net-07 | a closed TCP port on a reachable host gives "Connection refused" at once | right | both containers: nc -zv 127.0.0.1 81
os-14 | binding a used port gives "Address already in use", ss -ltnp names the process | right | fc-ub
lin-83 | open() on a file without the right to read returns -1 EACCES (Permission denied) in strace | right | fc-ub: strace -e trace=openat cat
os-13 | a normal user can't bind a port below 1024 (with ip_unprivileged_port_start=1024) | right | fc-ub: PermissionError 13
lin-57 | a folder with 750 blocks a user outside the group although the file has 644 | right | fc-ub
lin-75 | the first vmstat report is an average since boot, later ones cover the interval; iostat -y leaves the first out | right | fc-ub: vmstat 1 2, iostat -y -x 1 1
lin-29 | iostat -x shows r_await, w_await and aqu-sz for each device | right | fc-ub, fc-al
lin-34 | free shows free, buff/cache and available as separate columns | right | both containers
lin-74 | pidstat -w shows context switches for each process | right | fc-al: columns cswch/s and nvcswch/s
lin-82 | ps shows names in brackets when there is no command line | right | fc-ub: a zombie shows as [name] <defunct>
linux#checks | status checks run every minute | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html
linux#checks, core-09 | a failed system check is a problem on the AWS side; a stop and start usually moves an EBS-backed instance to a new host | right | same page
linux#checks | the instance check sends an ARP request to the network interface | right | same page
linux#checks | reasons for a failed instance check: network or startup settings, memory used up, damaged file system, incompatible kernel | right | same page
linux#checks | the attached EBS check runs on every instance, its metric exists only on Nitro types | right | same page
linux#checks | an optional application status check tests the app over HTTP, you create it yourself | right | same page
linux#checks | the instance check can fail for a short time during a reboot | right | same page
linux#fstab, sim-boot | on systems that start the network early (systemd-networkd, such as Amazon Linux 2023) the instance check can pass although the boot hangs | right | same page: "can report a healthy status before other tasks complete"
linux#boot, bios-uefi | Graviton types boot with UEFI by default, Intel and AMD types with legacy BIOS | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ami-boot.html
linux#boot, lin-79 | Secure Boot on EC2 needs an instance that boots with UEFI | right | same page
linux#userdata, chb-16 | user data is limited to 16 KB and its scripts run as root | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html
linux#distros | Amazon Linux 2023 is supported until June 2029 | right | https://docs.aws.amazon.com/linux/al2023/ug/release-cadence.html
linux#distros | Amazon Linux 2 reached its end of support on June 30, 2026 | right | https://aws.amazon.com/amazon-linux-2/faqs/
sc-dnf, linux#distros, package-manager | AL2023 locks to one repository version; dnf check-release-update lists newer ones; dnf upgrade --releasever=VERSION installs one | right | https://docs.aws.amazon.com/linux/al2023/ug/deterministic-upgrades.html
linux#imds, imds, linux#distros | AL2023 images require IMDSv2 and use a hop limit of 2 | right | https://docs.aws.amazon.com/linux/al2023/ug/imdsv2.html
linux#cron, linux#distros, sc-cron, systemd-timer | cronie is not installed by default on AL2023, AWS suggests systemd timers | right | https://docs.aws.amazon.com/linux/al2023/ug/deprecated-al2023.html
linux#logs, linux#distros, journald | AL2023 has no rsyslog and no /var/log/messages by default | right | https://docs.aws.amazon.com/linux/al2023/ug/journald.html
linux#layout, sc-inodes, linux#ebs | /tmp on AL2023 is in memory (tmpfs), up to 50 percent of the RAM | right | https://docs.aws.amazon.com/linux/al2023/ug/filesystem-slash-tmp.html
cgroup | AL2023 uses cgroup v2 | right | https://docs.aws.amazon.com/linux/al2023/ug/compare-with-al2.html (Unified Control Group hierarchy) and systemd build flag default-hierarchy=unified
sup-ch-ec2 | the console output is buffered and posted shortly after a start, stop, reboot or terminate; nothing is recorded while a serial console session is connected | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-unreachable-instance.html
sup-ch-ec2 | the console screenshot is a JPG, and it is not available on bare metal or Graviton instances | right | same page
sup-ch-ec2, chb-15, ec2-serial-console | the serial console needs a Nitro instance (most bare metal types work too) that is running, and it is off by default for the account | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-serial-console-prerequisites.html and configure-access-to-serial-console.html
sup-ch-ec2 | Linux needs a user with a password for the serial console | right | configure-access-to-serial-console.html
sup-ch-ec2, lin-65, linux#boot | AWSSupport-ExecuteEC2Rescue does not support encrypted root volumes, stops the instance, makes an AMI first, and changes the public IP without an Elastic IP | right | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-executeec2rescue.html
sup-ch-ec2 | the runbook makes a new VPC by default; a chosen subnet must be in the same Availability Zone | right | same page
sup-ch-ec2 | Fleet Manager Remote Desktop ends after 60 minutes, or after 10 idle minutes | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/fleet-manager-remote-desktop-connections.html
sup-ch-ec2 | Fleet Manager login works with a Windows user, the key pair or IAM Identity Center | right | same page
sup-ch-ec2, chb-17 | the Windows password is made by EC2Launch (2016 and later) or EC2Config, usually only at the first launch; an empty answer means not ready; wait up to 15 minutes | right | https://docs.aws.amazon.com/cli/latest/reference/ec2/get-password-data.html
sup-ch-ec2 | EC2Config: a rebundled image makes no password unless Ec2SetPassword was on | right | same page
sup-ch-ec2 | AWS recommends turning off Windows Firewall and using security group rules | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-connect-windows-instance.html
sup-ch-ec2 | AWSSupport-TroubleshootRDP only reads the settings by default | right | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-troubleshootrdp.html
sup-ch-ec2, linux#checks | simplified automatic recovery is on by default for supported types; the instance keeps its ID, its public, private and Elastic IP addresses and its volumes; the memory is lost | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html
linux#checks | automatic recovery does nothing when only the instance check fails | right | same page
sup-ch-ec2 | the Health events are AWS_EC2_SIMPLIFIED_AUTO_RECOVERY_SUCCESS and _FAILURE | right | same page
chg-disk, linux#ebs | a volume can be changed again as soon as the last change completes, up to four times in 24 hours, since January 2026 | right | https://docs.aws.amazon.com/ebs/latest/userguide/doc-history.html ("January 15, 2026") and ebs-modify-volume.html
chg-disk | gp3 reaches 64 TiB, 80,000 IOPS and 2,000 MiB/s, since September 2025 | right | https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html and doc-history.html ("September 26, 2025")
chg-disk | gp2 stops at 16 TiB and 16,000 IOPS | right | general-purpose.html
chg-disk | Recycle Bin holds EBS volumes since November 2025 | right | doc-history.html ("November 20, 2025")
chg-disk | EBS volume copies since October 2025 | right | doc-history.html ("October 14, 2025")
chg-disk | Adaptive Volumes gp3a and io2a since November 2026, billed for the storage in use | right | doc-history.html ("November 30, 2026")
linux#ebs | MBR ends at 2 TiB, GPT can use more | right | https://docs.aws.amazon.com/ebs/latest/userguide/modify-volume-requirements.html
linux#newdisk, sup-ch-ec2 | a volume attaches only to an instance in the same Availability Zone (Multi-AZ volumes, which keep a second copy, are described in the term ebs) | right | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-volumes.html and ebs-multi-az-volumes.html
linux#ways, linux#boot | emergency mode on Ubuntu: press Enter and you are root | right | container fc-ub: sulogin prints "Press Enter for system maintenance" and gives a root shell without a password
linux#ways, linux#boot, linux#boot next[3] | emergency mode on Amazon Linux wants the password of root and says "Cannot open access to console, the root account is locked" when root has none | right | container fc-al: sulogin with the default locked root account
linux#ways, linux#pubkey, sup-ch-ec2, core-11 | EC2 Instance Connect puts the public key in the instance metadata for 60 seconds | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/connect-linux-inst-eic.html
linux#ways | AWSSupport-ResetLinuxUserPassword stops the instance, moves its root volume to a temporary instance, sets the password and puts the volume back | right | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-resetlinuxuserpassword.html
linux#pubkey | AWSSupport-ResetAccess makes and adds a new SSH key pair on Linux and stops the instance | right | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-resetaccess.html
linux#ways | Oracle Cloud: the default security list has no rule for ping; it applies per subnet, network security groups per network card | right | https://docs.oracle.com/en-us/iaas/Content/Network/Concepts/securitylists.htm
linux#pubkey, ssh | OpenSSH 10.0 (April 2025) dropped DSA keys and uses a post-quantum key exchange by default | partly (DSA right; post-quantum has been the default since 9.0, April 2022, see E3) | https://www.openssh.com/pq.html and https://www.openssh.org/releasenotes.html ("OpenSSH 10.0 was released on 2025-04-09")
linux#pubkey | since OpenSSH 10.1 (October 2025) the client warns about a key exchange that is not post-quantum | right | https://www.openssh.org/releasenotes.html ("OpenSSH 10.1 was released on 2025-10-06")
linux#imds, chb-18 | IMDSv2: PUT request for a token, valid up to 6 hours (21,600 s); without a token the answer is 401 | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configuring-instance-metadata-service.html
linux#imds, imds | the default hop limit of the token answer is 1, a container needs 2 | right | same page and configuring-instance-metadata-options.html
linux#ebs | while the state is optimizing, the new size is usable and the speed is between old and new | right | https://docs.aws.amazon.com/ebs/latest/userguide/monitoring-volume-modifications.html
chg-disk | the next change waits for the state completed, which can take hours | right | same page ("this point, the volume is ready to be further modified")
linux#ebs | growpart needs free space for its temporary folder in /tmp; NOCHANGE means that the partition already fills the disk | right | https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html
linux#ebs | xfs_growfs -d takes the mount point, resize2fs takes the partition | right | same page
linux#ebs, lin-63 | AWS does not recommend RAID 1, 5 or 6 on EBS | right | https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html
linux#distros, linux#ways | Ubuntu 26.04 brings OpenSSH 10.2 | right | https://documentation.ubuntu.com/release-notes/26.04/summary-for-lts-users/ ("OpenSSH 1:10.2p1")
linux#distros, linux#users | Ubuntu 26.04 uses sudo-rs by default, the original is sudo.ws | right | same page
linux#distros | Ubuntu 26.04 uses Rust coreutils, but cp, mv and rm are GNU, and gnuls runs the GNU ls | right | same page
linux#distros, linux#sc-clock | Ubuntu 26.04 uses chrony with NTS on new installs, 24.04 systemd-timesyncd | right | same page
linux#distros, initramfs | Ubuntu 26.04 builds the initramfs with dracut, 24.04 with initramfs-tools | right | same page
cgroup | Ubuntu 26.04 has no cgroup v1 | right | same page ("Support for cgroup version 1 (legacy and hybrid hierarchies) has been removed")
cgroup | systemd 258 (September 2025) removed cgroup v1 | right | https://raw.githubusercontent.com/systemd/systemd/main/NEWS
linux#logs, journald, linux#distros | since systemd 259 (December 2025) the journal is persistent by default | right | same file ("The default storage mode for the journal is now 'persistent'", 2025/12/17)
linux#distros | the Ubuntu 26.04 cloud image brings cron, rsyslog, chrony, sysstat, tcpdump, strace, lsof, lvm2 | right | https://cloud-images.ubuntu.com/releases/resolute/release/ubuntu-26.04-server-cloudimg-amd64.manifest
linux#lvm | lvm2 is not on the Amazon Linux 2023 image by default | right | https://docs.aws.amazon.com/linux/al2023/ug/image-comparison.html
linux#sc-netslow | mtr is not on the Amazon Linux 2023 image by default | right | same page
linux#sc-hang, lin-84 | NFS: hard is the default and retries forever; over TCP timeo is 600 (60 seconds), retrans is 2 | right | https://man7.org/linux/man-pages/man5/nfs.5.html
linux#sc-hang | nconnect opens up to 16 connections | right | same page
linux#lvm | lvcreate(8): 20 percent of the origin is often enough for a snapshot | right | https://man7.org/linux/man-pages/man8/lvcreate.8.html
linux#selinux | ausearch -ts recent covers the last 10 minutes | right | https://man7.org/linux/man-pages/man8/ausearch.8.html
linux#checks, linux#boot | get-console-output --latest works only on Nitro instances | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshoot-unreachable-instance.html
linux#checks | a CloudWatch alarm can reboot the instance when the instance check fails; the recover action is for the system check | right | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/UsingAlarmActions.html
linux#sc-restarted, chb-23 | the CloudTrail event history keeps 90 days of management events | right | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/view-cloudtrail-events.html
linux#sc-restarted | CloudTrail events arrive after about 5 minutes | right | https://docs.aws.amazon.com/awscloudtrail/latest/userguide/how-cloudtrail-works.html
linux#sc-restarted | making an image restarts the instance by default | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/creating-an-ami-ebs.html
linux#sc-ssm | the agent needs ssm and ssmmessages, older agents (before 3.3.40.0) also ec2messages | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/systems-manager-setting-up-messageAPIs.html
sc-full, linux#full | EFS answers "Disk quota exceeded" when a limit such as open files or locks is reached | right | https://docs.aws.amazon.com/efs/latest/ug/troubleshooting-efs-fileop-errors.html
linux#rotate | Docker's json-file logs have no size limit by default | right | https://docs.docker.com/engine/logging/drivers/json-file/ ("Defaults to -1 (unlimited)")
linux#load, load-average | the kernel counts running tasks and tasks in state D about every 5 seconds | right | https://raw.githubusercontent.com/torvalds/linux/master/include/linux/sched/loadavg.h and kernel/sched/loadavg.c
linux#sc-slow | t3.nano has a base speed of 5 percent | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-credits-baseline-concepts.html
linux#load, lin-42, cpu-credits | T3 and newer start in unlimited mode, T2 in standard mode | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-how-to.html
linux#ports, listen-backlog, network#handshake, network#handshake next[1] | net.core.somaxconn is 4096 since kernel 5.4 and was 128 before | right | https://www.kernel.org/doc/html/latest/networking/ip-sysctl.html
linux#ports, lin-62 | tcp_syn_linear_timeouts 4: the first retries come one second apart, then the wait doubles | right | same page
kernel-live-patching | Ubuntu Livepatch is part of Ubuntu Pro, free for up to 5 machines | right | https://ubuntu.com/pricing/pro ("For up to 5 machines")
linux#memory, transparent-huge-pages | MongoDB 7.0 and older: THP off; 8.0 and later: on, except on PPC64LE and s390x | right | https://www.mongodb.com/docs/manual/administration/tcmalloc-performance/
linux#sc-gitlab | GitLab restarts a Puma worker above 1500 MB by default | right | https://docs.gitlab.com/administration/operations/puma/
linux#sc-gitlab | GitLab asks for 8 vCPU and 16 GB for a single server | right | https://docs.gitlab.com/install/requirements/
linux#users | since sudo 1.9.3 a syntax error only drops the rest of that line; before, there was no recovery | right | https://www.sudo.ws/docs/man/sudoers.man/
open-files-limit, linux#limits | limits.conf (pam_limits) counts for logins, cron and sudo, not for systemd services | right | containers: pam_limits stands in the session stacks of sshd, login, su and crond; fc-ub also cron
ginf-patch, ginf-patch-04 | needs-restarting -r exits with 1 when a restart is needed, 0 when not | right | https://dnf-plugins-core.readthedocs.io/en/latest/needs_restarting.html
swappiness, linux#memory | MongoDB asks for vm.swappiness 0 or 1, and 1 when other software runs there | right | https://www.mongodb.com/docs/manual/administration/production-notes/
clock-skew, ginf-distsql-02 | YugabyteDB assumes at most 500 ms clock skew by default | right | https://docs.yugabyte.com/stable/reference/configuration/yb-tserver/
cgroup | since Kubernetes 1.35 the kubelet does not start on a cgroup v1 node by default | right | https://kubernetes.io/docs/concepts/architecture/cgroups/
linux#firewall, network#sgnacl checks[1] | the standard Amazon Linux 2023 image has no firewalld, iptables or nftables | right | https://docs.aws.amazon.com/linux/al2023/ug/image-comparison.html
linux#boot, linux#systemd | rescue mode mounts the file systems and starts the most basic services, emergency mode only a shell | right | https://man7.org/linux/man-pages/man7/systemd.special.7.html
linux#systemd, sc-service | 203/EXEC means that systemd could not start the program | right | https://man7.org/linux/man-pages/man5/systemd.exec.5.html
linux#userdata, chb-16 | user data runs only at the first boot; [scripts-user, always] makes it run at every start | right | https://repost.aws/knowledge-center/execute-user-data-ec2
ginf-windows | PowerShell 7.6 is the supported long-term release; 7.4 and 7.5 ended on November 10, 2026 | right | https://learn.microsoft.com/en-us/powershell/scripting/install/powershell-support-lifecycle?view=powershell-7.6
windows-autopatch, ginf-patch | since April 2025 Autopatch also comes with Business Premium and A3 or higher; up to 15 rings | right | https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/overview/windows-autopatch-overview and .../deploy/windows-autopatch-groups-overview
wsus, ginf-patch-06 | WSUS is no longer actively developed, still supported, and Windows Server 2028 (preview) removes the role | right | https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server
smb, sup-osbasics | Windows 11 24H2 Pro, Enterprise and Education require SMB signing in both directions, Windows Server 2025 for outgoing connections | right | https://learn.microsoft.com/en-us/windows-server/storage/file-server/smb-signing
incident#adv-who | Unified Operations: an Incident Management Engineer answers a critical case within 5 minutes | right | https://docs.aws.amazon.com/awssupport/latest/user/case-management.html ("5 minutes from an Incident Management Engineer")
incident#adv-who | the team has seven roles, the four in the table and three more | right | https://docs.aws.amazon.com/awssupport/latest/user/unified-operations-team.html
incident#adv-who, security-incident-response | Enterprise Support includes a Technical Account Manager, strategic business reviews and access to AWS Security Incident Response | right | https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html
incident#adv-who | without connected alarms the team starts with service health data and the customer's own words | right | https://aws.amazon.com/premiumsupport/plans/ (note 3)
network#review | all Trusted Advisor checks need Business Support+ or a higher plan | right | https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html ("More than 500 checks with AWS Trusted Advisor")
incident#res-dr | backup and restore: hours and up to 24 hours; pilot light: minutes and tens of minutes; warm standby: seconds and minutes; active-active: near zero | right | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_disaster_recovery.html
incident#res-dr, pilot-light, warm-standby | a pilot light needs servers started before it can answer, a warm standby answers at once with less capacity | right | same page
incident#res-nines | 99% 3 days 15 hours, 99.9% 8 hours 45 minutes, 99.95% 4 hours 22 minutes, 99.99% 52 minutes, 99.999% 5 minutes a year | right | https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/availability.html
incident#res-nines | a service that needs two others at 99.99% each can reach 99.98% at best, before its own failures | right | same page (AWS counts the service itself too and gets 99.97%) and 0.9999 x 0.9999 = 0.99980001
network#iperf | ENA Express up to 25 Gbps for one connection, only in the same zone | wrong | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html (see E1)
nd-60 | ENA Express raises the limit of one connection to 25 Gbps inside one Region | right | same page
network#iperf, nd-60 | one connection gets up to 5 Gbps, 10 Gbps inside a cluster placement group | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html
network#iperf | "up to" instances can burst above their baseline for 5 to 60 minutes | right | same page
network#p-partial qs[8] | drift detection shows a resource that was skipped in a rollback as not checked | right | https://docs.aws.amazon.com/AWSCloudFormation/latest/APIReference/API_ContinueUpdateRollback.html ("Drift detection reports skipped resources as NOT_CHECKED")
network#p-partial qs[8] | "Continue update rollback" after UPDATE_ROLLBACK_FAILED; a skipped resource no longer matches the template | right | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html
network#p-partial qs[11] | ACM does not renew an expired certificate, you request a new one | right | https://docs.aws.amazon.com/acm/latest/userguide/check-certificate-renewal-status.html
network#p-partial qs[2] | deleting and adding network ACL rules at once can go over the quota; then the old ones are gone and the new ones are not added | right | https://docs.aws.amazon.com/vpc/latest/userguide/nacl-rules.html
network#p-partial qs[9] | peering in one Region carries 9001 bytes, a transit gateway 8500, and AWS warns about dropped packets during the move | right | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html and https://docs.aws.amazon.com/vpc/latest/tgw/transit-gateway-quotas.html
network#p-partial qs[7], network#gwe | a new gateway endpoint cuts open TCP connections; aws:SourceIp does not work through an endpoint | right | https://docs.aws.amazon.com/vpc/latest/privatelink/vpc-endpoints-s3.html
network#p-partial qs[5] | resolvers can keep the old name servers for up to two days | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/migrate-dns-domain-in-use.html
sup-dep-patterns | Kubernetes marks a stuck rollout after 600 s by default and does nothing else | right | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ ("Kubernetes takes no action on a stalled Deployment other than to report a status condition")
sup-dep-patterns | CodeDeploy rolls back with a new deployment of an earlier revision | right | https://docs.aws.amazon.com/codedeploy/latest/userguide/deployments-rollback-and-redeploy.html
sup-dep-patterns | instance refresh: auto rollback must be set up; a manual rollback only works while the refresh is running | right | https://docs.aws.amazon.com/autoscaling/ec2/userguide/instance-refresh-rollback.html
sup-dep-patterns | cfn-signal goes to us-east-1 when no Region is given | right | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/cfn-signal.html ("Default : us-east-1")
sup-dep-patterns | ECS fixes the image digest at the start of a deployment | right | https://docs.aws.amazon.com/AmazonECS/latest/developerguide/deployment-type-ecs.html
sup-dep-patterns | StackSet: failed and never reached accounts are both OUTDATED, detailed status FAILED or CANCELLED; an operation inside the failure tolerance says SUCCEEDED | right | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stacksets-concepts.html and .../APIReference/API_StackInstanceComprehensiveStatus.html
sup-dep-patterns | "preserve successfully provisioned resources": finished ones keep their new state, the failed one goes back to its last stable state, stack is UPDATE_FAILED | right | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html
sup-dep-patterns | Helm 4 option --rollback-on-failure; pending-install, pending-upgrade, pending-rollback | right | https://helm.sh/docs/helm/helm_upgrade/ and https://helm.sh/docs/helm/helm_status/
sup-dep-patterns | EKS node group update fails with PodEvictionFailure when a budget blocks the move; force ignores it | right | https://docs.aws.amazon.com/eks/latest/userguide/managed-node-update-behavior.html
sup-dep-patterns | Parameter Store limits calls (ThrottlingException), higher throughput can be turned on | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/parameter-store-throughput.html
network#p-here qs[2] | Reachability Analyzer has its own code for a zone that is missing in the transit gateway attachment | right | https://docs.aws.amazon.com/vpc/latest/reachability/explanation-codes.html (TGW_ROUTE_AZ_RESTRICTION)
network#p-here qs[14] | a private zone answers NXDOMAIN and does not ask public DNS; public DNS fallback is a setting of the zone | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html
network#p-sometimes qs[3], chb-11, network#mtu next[0], answer | Site-to-Site VPN: MTU 1446, MSS 1406, less with some algorithms | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html
network (VPN) | standard tunnel up to 1.25 Gbps, large tunnel up to 5 Gbps | right | same page
sup-web-cases | Cloudflare 522: connection timed out; blocked Cloudflare addresses are the most common cause | right | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-522/
sup-web-cases | Partitioned cookies work in Safari since 26.2 (again) | right | https://webkit.org/blog/17640/webkit-features-for-safari-26-2/
sup-web-cases | without SameSite, some browsers send the cookie with a cross-site POST only if it was set at most two minutes before | right | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie
sup-web-cases, network items on Java | the JVM can keep an address until it restarts; AWS recommends 5 seconds | right | https://docs.aws.amazon.com/sdk-for-java/latest/developer-guide/jvm-ttl-dns.html
sup-web-cases | Claude API: 429 without retry-after and code enforced_spend_limit_reached, access again on the 1st at 00:00 UTC, own lower limit gives 400, SDK does not retry an error in a stream | right | https://platform.claude.com/docs/en/api/rate-limits and https://platform.claude.com/docs/en/api/errors
sup-web-cases | nginx accepts bodies up to 1 MB by default | right | https://nginx.org/en/docs/http/ngx_http_core_module.html (client_max_body_size 1m)
sup-web-cases | GitHub: 60 calls an hour without login, tied to the IP address; User-Agent is required | right | https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api and .../getting-started-with-the-rest-api
sup-web-cases | Google: refresh token of an external app in Testing ends after 7 days, except for name, e-mail and profile only | right | https://developers.google.com/identity/protocols/oauth2
network#p-sometimes qs[0] | a NAT gateway address carries 55,000 connections at the same time to one destination; up to 8 addresses | right | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-basics.html
network#p-here qs[12] | a NAT gateway never answers ping | right | same page ("NAT gateway doesn't respond to a ping command")
network#review next[0] | regional NAT gateway: no public subnet, up to 60 minutes to reach a new zone | right | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateways-regional.html
incident#p-delete, supq-22 | deleted DynamoDB table with point-in-time recovery: AWS keeps one copy from the moment of the delete for 35 days; a restore makes a new table | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/PointInTimeRecovery_Howitworks.html
incident#res-dr checks[1] | ContinuousBackupsStatus is always ENABLED, the other line shows point-in-time recovery | right | https://docs.aws.amazon.com/cli/latest/reference/dynamodb/describe-continuous-backups.html
network#p-partial qs[10] | Route 53: one batch of changes is all or nothing | right | https://docs.aws.amazon.com/Route53/latest/APIReference/API_ChangeResourceRecordSets.html
network#p-partial qs[10] | Lambda tries a failed asynchronous call two more times | right | https://docs.aws.amazon.com/lambda/latest/dg/invocation-async-error-handling.html
network#p-partial qs[12] | an SQS batch can return 200 although some messages failed | right | https://docs.aws.amazon.com/AWSSimpleQueueService/latest/APIReference/API_SendMessageBatch.html
network#p-partial qs[12] | an S3 copy can return 200 with an error in the body | right | https://docs.aws.amazon.com/AmazonS3/latest/API/API_CopyObject.html
devops#rv-alert | burn rate 14.4 for a 99.9 % target is 1.44 % errors, one hour and five minutes together | right | https://sre.google/workbook/alerting-on-slos/
sp-26 | Google: the handoff of the incident commander is explicit and is confirmed | right | https://sre.google/sre-book/managing-incidents/
multi-az-db-cluster | one writer, two readable standbys, three zones, one confirmation is enough for a commit | right | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/multi-az-db-clusters-concepts.html
incident#res-area next[0] | zonal shift must be turned on before it can be used | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/zonal-shift.html
service-quota, incident#res-quota | 1,000 concurrent Lambda runs per Region by default | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
sup-dep-patterns, fix-02 | Lambda timeout: 3 s by default, now up to 30 minutes; no old text in my areas still says 15 | right | https://docs.aws.amazon.com/lambda/latest/dg/configuration-timeout.html
incident#res-dr next[1] | a DynamoDB table deleted in one Region stays in the other Regions of the global table | right | https://docs.aws.amazon.com/prescriptive-guidance/latest/dynamodb-global-tables/faq.html
network#p-sometimes qs[14] | quiet WebSocket: API Gateway closes after 10 minutes and always after 2 hours | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-execution-service-websocket-limits-table.html
network#p-sometimes qs[14] | quiet WebSocket: CloudFront closes after 10 minutes | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/cloudfront-limits.html
support#t-proof deep[0] | Chrome leaves cookies and authorization headers out of a HAR file since version 130 | right | https://developer.chrome.com/blog/new-in-devtools-130
network#p-sometimes qs[9] | 1,024 packets per second for each network interface to the VPC DNS server | right | https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html
network#p-sometimes qs[4] | reply ports: Linux 32768 and up, load balancers, NAT gateways and Lambda 1024 to 65535 | right | https://docs.aws.amazon.com/vpc/latest/userguide/custom-network-acl.html
network#p-sometimes qs[9], qs[11] | counters conntrack_, bw_out_ and linklocal_allowance_exceeded in ethtool -S | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-network-performance-ena.html
network#review next[1] | an Application Load Balancer needs at least eight free addresses in each subnet | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/application-load-balancers.html
network#p-sometimes qs[6], qs[14], qs[10] | ALB idle timeout 60 s by default | right | same page
sup-dep-patterns | load balancer waits 300 s for open requests when a target is removed | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html
network#p-sometimes qs[1] | an ALB sends requests to the targets in turn by default | right | same page (round robin)
network#p-sometimes qs[5] | NLB: 350 s idle by default, later data gets a reset | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html
network#p-sometimes qs[10] | an instance that calls itself through its own NLB times out when client IP preservation is on; the same with two pods on one node | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-troubleshooting.html
health checks of an ALB (network items, nd questions) | every 30 s, 5 s timeout, 5 good or 2 bad checks, code 200 | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/target-group-health-checks.html
nd-88, network#nsc-52 steps[3] | split tunnel: only routes of the endpoint's table go through the tunnel; each change of that table resets all connections | right | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/split-tunnel-vpn.html
nd-53, availability-zone | zone letters differ between accounts from before November 2025 in the oldest Regions; the zone ID is the same everywhere | right | https://docs.aws.amazon.com/global-infrastructure/latest/regions/az-ids.html
nd-13, network#bgp | virtual private gateway takes 100 dynamic routes, above that the BGP session goes to Idle; transit gateway 1,000 | right | https://repost.aws/knowledge-center/troubleshoot-bgp-vpn and https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html
nd-15 | Site-to-Site VPN does not support path MTU discovery | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/VPC_VPN.html
nd-03 | one pair of security associations for each tunnel | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/CGRequirements.html
nd-21, network#p-sometimes qs[5] | NAT gateway idle time is 350 s and there is no setting for it | right | https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html
chb-05, network#mtu breaks[2] | a NAT gateway does not carry fragments of TCP or ICMP, "ping -s 10000" fails behind it | right | same page
chb-08 | the root user can still read, replace and delete a bucket policy that locks everybody out, unless an endpoint policy or an organization policy blocks it | right | https://docs.aws.amazon.com/AmazonS3/latest/API/API_PutBucketPolicy.html
chw-10, network#numbers | REST API 50 ms to 29 s, can be raised for Regional and private APIs, not for edge-optimized; HTTP API 30 s fixed | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html and .../http-api-quotas.html
core-12 | ALB 504: no answer in the idle timeout, no connection in 10 s, or a network ACL blocks the ephemeral ports | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html
core-36 | ALB 502 when the app's keep-alive is shorter than the load balancer's idle timeout | right | same page
Direct Connect items | 100 routes over a private interface by default, more routes put the BGP session to idle/down | right | https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
lin-84 | nfsiostat: avg RTT is network plus server, avg exe the whole time with RTT, avg queue the wait before sending | right | https://man7.org/linux/man-pages/man8/nfsiostat.8.html
lin-85 | a merge of a snapshot into a root volume waits until the next activation; then the snapshot is removed | right | https://man7.org/linux/man-pages/man8/lvconvert.8.html
webaws-45 | managed policy AllViewerExceptHostHeader; Lambda Web Functions exist | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/using-managed-origin-request-policies.html and https://docs.aws.amazon.com/lambda/latest/dg/web-functions.html
dops-18 | slow start: off by default, needs one healthy target that is not in slow start, not with least outstanding requests or weighted random | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/edit-target-group-attributes.html
nd-12, network#bgp next[1], network#overlap next[1] | a VPN route inside the VPC range does not beat the local route, even if it is more specific | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
chg-tls | Let's Encrypt: expiry e-mails ended June 4, 2025; OCSP ended in August 2025 | right | https://letsencrypt.org/2025/06/26/expiration-notification-service-has-ended and https://letsencrypt.org/2025/08/06/ocsp-service-has-reached-end-of-life
chg-tls | Let's Encrypt: 64 days from February 10, 2027, 45 days from February 16, 2028 | right | https://letsencrypt.org/2025/12/02/from-90-to-45
chg-tls | Let's Encrypt: no client authentication by default since February 2026, none at all since July 2026 | right | https://letsencrypt.org/2025/05/14/ending-tls-client-authentication (update of March 16, 2026)
chg-tls | Let's Encrypt: 6-day certificates and certificates for IP addresses since January 2026 | right | https://letsencrypt.org/2026/01/15/6day-and-ip-general-availability
chg-tls | Chrome allows only server-only certificates issued from March 15, 2027 | right | https://googlechrome.github.io/chromerootprogram/crp/policy/
chg-tls | 200 days since March 2026, 47 days from March 2029 | right | https://cabforum.org/2025/04/11/ballot-sc081v3-introduce-schedule-of-reducing-validity-and-data-reuse-periods/
chg-tls | ACM public certificates last 198 days and renew 45 days before the end | right | https://docs.aws.amazon.com/acm/latest/userguide/dns-renewal-validation.html
chg-tls | ACM: no new e-mail validated certificates from March 31, 2027, no renewals from September 30, 2027 | right | https://aws.amazon.com/about-aws/whats-new/2026/08/AWS-Certificate-Manager-Email-DNS-Switch/
chg-tls | ACM has ACME endpoints; the ACME client renews those certificates | right | https://docs.aws.amazon.com/acm/latest/userguide/managed-renewal.html
chg-tls | metric DaysToExpiry | right | https://docs.aws.amazon.com/acm/latest/userguide/cloudwatch-metrics.html
chg-tls | default policy of an HTTPS listener: console ELBSecurityPolicy-TLS13-1-2-Res-PQ-2025-09, other ways ELBSecurityPolicy-2016-08; PQ only with TLS 1.3 | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/describe-ssl-policies.html
chg-tls | 73 % of human HTTPS connections to Cloudflare use X25519MLKEM768 (December 2026) | right | https://blog.cloudflare.com/radar-2026-year-in-review/
network#ike next[1] | dead peer detection: 40 s by default, action Clear, can be Restart or None | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/tunnel-configure.html
network#ike next[0] | startup action: Add by default, Start needs a customer gateway with an IP address | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/initiate-vpn-tunnels.html
network#s2s | the two tunnels end in two different zones | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html
network#route next[2] | a new route table for a subnet drops open connections unless it has the same route to the same target | right | https://docs.aws.amazon.com/vpc/latest/userguide/WorkWithRouteTables.html
network#route deep[3] | static route beats a propagated route of the same range | right | https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html
ginf-vuln-06 | Security Hub CSPM control EC2.53, part of CIS 5.0.0 | right | https://docs.aws.amazon.com/securityhub/latest/userguide/ec2-controls.html
network#nsc-42 | RDS never answers ping; Network Manager Infrastructure Performance shows the delay between Regions | right | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_Troubleshooting.html and https://docs.aws.amazon.com/network-manager/latest/infrastructure-performance/what-is-nmip.html
api-09 | GitLab leaves out x-total and x-total-pages above 10,000 records | right | https://docs.gitlab.com/api/rest/
http2 (word) | Cloudflare 2025: 50 % HTTP/2, 29 % HTTP/1.x, 21 % HTTP/3 | right | https://blog.cloudflare.com/radar-2025-year-in-review/
proxy-integration | anything but statusCode plus string body gives 502 | partly (REST APIs only) | https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html (see E2)
network#r53pol | nine routing policies with AZ affinity; multivalue gives up to 8 healthy answers | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy.html
network#r53pol breaks[0] | geolocation without a default record: "no answer" for unknown places | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/routing-policy-geo.html
network#r53hc | checks every 10 or 30 s; healthy when more than 18 % of the checkers agree; code 2xx or 3xx within 2 s after connecting; HTTPS checks do not validate the certificate | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/dns-failover-determining-health-of-endpoints.html
network#r53hc more[0] | private health checks run from your VPC and also reach servers over VPN or Direct Connect | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-types.html
network#phz deep[0] | public DNS fallback: off by default, only ADVANCED tier, not for the zone apex and wildcard names, an old NXDOMAIN can stay 15 minutes | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-public-dns-fallback.html
network#ttl deep[3] | "no such name" is kept for the smaller of the SOA record's TTL (900 s) and its minimum field | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/SOA-NSrecords.html
network#phz next[2], network#res breaks[3] | a Resolver rule beats a private zone with the same name | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/hosted-zone-private-considerations.html
network#vpcdns | 169.254.169.253, fd00:ec2::253 and the VPC range plus two; only recursive questions; security groups and network ACLs cannot filter it; enableDnsHostnames is off by default in your own VPC; both attributes are needed for private zones and endpoint names; the packet limit cannot be raised | right | https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html
network#natgw checks[1] | metrics ErrorPortAllocation, PacketsDropCount, IdleTimeoutCount | right | https://docs.aws.amazon.com/vpc/latest/userguide/metrics-dimensions-nat-gateway.html
network#eip | quota 5 for each Region, stays in its Region, charged used or idle, the old public address is gone for good | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/elastic-ip-addresses-eip.html
network#igw | one-to-one NAT for IPv4, no charge for the gateway, no availability or bandwidth limit | right | https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html
network#ipv6 next[1] | egress-only internet gateway is stateful and has no security group | right | https://docs.aws.amazon.com/vpc/latest/userguide/egress-only-internet-gateway.html
network#eni next[2], network#cidr | AWS keeps five addresses in each subnet | right | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html
network#elb breaks[2] | an NLB made without a security group can never get one | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/network/load-balancer-security-groups.html
network#elb table | cross-zone is off by default for NLB and GWLB | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/gateway-load-balancers.html
network#elb next[4], next[5] | nginx: one failure takes a server out for 10 s by default; ip_hash uses the first three parts of an IPv4 address | right | https://nginx.org/en/docs/http/ngx_http_upstream_module.html
network#tg | reason codes Target.Timeout, Target.ResponseCodeMismatch, Target.FailedHealthChecks; one passed check is enough for a new target; all unhealthy means fail open | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/check-target-health.html and .../target-group-health-checks.html
network#tg checks[2] | health check logs of the ALB: off by default, with the reason of a failure | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-health-check-logs.html
network#5xx checks[1] | access log is off by default, goes to S3 or CloudWatch Logs; target_processing_time -1 means no answer from the target | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html
network#ife checks[1] | an interface endpoint does not answer ping | right | https://docs.aws.amazon.com/vpc/latest/privatelink/create-interface-endpoint.html
network#ife next[0] | private DNS needs DNS hostnames and DNS resolution | right | same page
network#peer | a request ends after 7 days; a rule can name a group of the other VPC only in the same Region | right | https://docs.aws.amazon.com/vpc/latest/peering/vpc-peering-basics.html
network#tgw answer | AWS suggests peering for fewer than ten VPCs | right | https://docs.aws.amazon.com/whitepapers/latest/building-scalable-secure-multi-vpc-network-infrastructure/vpc-peering.html
network#tgw breaks[1], next[1], next[2] | a zone without an attachment subnet cannot reach the transit gateway; appliance mode keeps both directions in one zone | right | https://docs.aws.amazon.com/vpc/latest/tgw/how-transit-gateways-work.html
network#cvpn more[0] | linked to a transit gateway, the server sees the user's own VPN address | right | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-tgw.html
network#cvpn breaks[4] | an expired revocation list stops all connections | right | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/client-cannot-connect.html
fix-03, network#p-sometimes qs[7] | Client VPN: a missing route for one linked subnet makes it work only sometimes | right | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/intermittent-access.html
network#dx breaks[2] | 100 routes for IPv4 and 100 for IPv6, can be raised to 1,000 each | right | https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html
network#cvpn next[2] | ping with more than 1,400 bytes; `mssfix 1328` in the .ovpn file | right | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/no-internet-access.html
network#bgp next[0] | shorter AS path first, then the lower MED; one main tunnel on a virtual private gateway, ECMP on a transit gateway; asymmetric routing recommended | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
network#dx answer | a virtual private gateway prefers Direct Connect routes over VPN routes for the same range | right | same page
network#up breaks | TunnelDataIn/Out also count status checks, ARP and BGP | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/monitoring-cloudwatch-vpn.html
network#up what | with BGP, TunnelState 1 means ESTABLISHED | right | same page
network#flow checks[1] | newer fields name an instance tag (version 11) or an EKS pod (version 12) | right | https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html
network#flow answer | packets that arrive after the connection closed show as REJECT | right | same page
network#flow breaks[1] | Block Public Access shows as REJECT (reject-reason BPA) | right | same page
network#flow next[1], next[2] | a flow log cannot be changed after creation; no Amazon DNS, metadata, time sync, DHCP, ARP | right | https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-limitations.html
network#flow next[0] | accepted, rejected or all traffic; first records after several minutes | right | https://docs.aws.amazon.com/vpc/latest/userguide/flow-logs-basics.html
network#ra deep[0-3], next[0] | sends no packets, shows the shortest path, list of sources and destinations, IP address only as destination | right | https://docs.aws.amazon.com/vpc/latest/reachability/how-reachability-analyzer-works.html
network#ra breaks[1], next[2] | IPv4 only, one Region, does not look at target health | right | same page
network#ra breaks[2] | each run costs money ($0.10 per analysis) | right | https://aws.amazon.com/vpc/pricing/
network#nsc-40 steps[3] | 100 propagated routes is the limit of one route table | right | https://docs.aws.amazon.com/vpc/latest/userguide/amazon-vpc-limits.html
network#sgnacl deep[0] | 20 rules in each direction, 40 at most | right | same page
network#natgw next[1] | a public NAT gateway starts with a quota of 2 Elastic IPs, 8 at most | right | same page
network#sgnacl breaks[2] | connections allowed by an open rule in both directions are not tracked and stop at once when the rule goes | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html
network#depnet breaks[2] | two CodeDeploy endpoints; `:enable_auth_policy:` true and extra permissions | right | https://docs.aws.amazon.com/codedeploy/latest/userguide/vpc-endpoints.html
network#depnet next[2] | `:proxy_uri:` from agent version 1.0.1.824 on | right | https://docs.aws.amazon.com/codedeploy/latest/userguide/reference-agent-configuration.html
network#flow table, network#handshake checks[2] | tcp-flags 2 is a SYN, 18 is a SYN-ACK | right | https://docs.aws.amazon.com/vpc/latest/userguide/flow-log-records.html
network#handshake checks[0], network#curl | newer curl prints "Established connection to" | right | https://raw.githubusercontent.com/curl/curl/master/lib/connect.c
network#dhcp next[1] | the server knows a device by the client identifier, or by the hardware address | right | https://www.rfc-editor.org/rfc/rfc2131.txt
network#close checks[2] | Network Flow Monitor uses an agent and shows TCP statistics | right | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch-NetworkFlowMonitor.html
network#http next[4] | DynamoDB reports throttling as a 400 that may be retried | right | https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Programming.Errors.html
network#http breaks[3] | S3: a missing file comes back as 403 when the caller may not list the bucket | right | https://docs.aws.amazon.com/AmazonS3/latest/API/API_GetObject.html
network#trace next[1] | tracert sends ICMP echo requests, 30 hops by default, a star means no answer in time | right | https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert
network#nc checks[0] | nc on Amazon Linux (ncat) prints "Connected to" | right | fc-al has nmap-ncat; https://raw.githubusercontent.com/nmap/nmap/master/ncat/ncat_connect.c
network#nsc-48 steps[0] | the core rule set of AWS WAF blocks bodies over 8 KB | right | https://docs.aws.amazon.com/waf/latest/developerguide/aws-managed-rule-groups-baseline.html
network#nsc-48 steps[1] | Lambda behind an ALB takes 1 MB; Cloudflare 100 MB on Free and Pro | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/lambda-functions.html and https://developers.cloudflare.com/workers/platform/limits/
support#s-keepalive | Google load balancer keeps unused backend connections 600 s; recommended server timeout 620 s; statusDetails backend_connection_closed_before_data_sent_to_client | right | https://docs.cloud.google.com/load-balancing/docs/https/troubleshooting-ext-https-lbs
support#s-spam fix | Google asks all senders for SPF or DKIM, large senders for both and DMARC | right | https://support.google.com/a/answer/81126
support#s-522 fix | 524: connected, but no answer in time | right | https://developers.cloudflare.com/support/troubleshooting/http-status-codes/cloudflare-5xx-errors/error-524/
web#cf-403 breaks[3] | CloudFront caches a 403 of the origin only with Cache-Control max-age or s-maxage; 10 seconds is the default error caching minimum | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/HTTPStatusCodes.html
web#web-cache more[0], more[1] | lifetime between minimum and maximum TTL; CloudFront uses s-maxage, browsers max-age | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html
web#cf-5xx breaks[2], breaks[3], next[2] | response timeout 30 s by default; tries again for GET and HEAD, never for POST, PUT, PATCH | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/DownloadDistValuesOrigin.html
web#web-headers table, web#cf-basics breaks[2] | CloudFront removes Authorization from GET and HEAD by default | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/RequestAndResponseBehaviorCustomOrigin.html
chg-cdn | flat-rate plans November 2025; viewer mutual TLS November 2025; TLSv1.3_2025 August 2025 | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/WhatsNew.html
chg-cdn | HTTP/2 to origins November 2026; IPv6 to custom origins September 2025; TLSv1.2_2025; response completion timeout; multi-tenant distributions | right | same page
chg-cdn | CloudFront Functions can make network calls with cf.fetch() since November 2026 | right | https://aws.amazon.com/about-aws/whats-new/2026/11/cloudfront-functions-network-calls/
network#ga next[1] | Global Accelerator answers pings at the edge and does not pass them on | right | https://docs.aws.amazon.com/global-accelerator/latest/dg/introduction-how-it-works.html
network#ga deep | two static IPv4 addresses (anycast); ends the TCP connection at the edge; existing connections stay until the idle timeout | right | same page
network#tcpudp next[1] | AWS: answers over 512 bytes make many resolvers retry over TCP | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
time-wait | the TCP standard: 2 x 2 minutes; Linux: 60 seconds | right | https://www.rfc-editor.org/rfc/rfc9293.txt and TCP_TIMEWAIT_LEN in https://raw.githubusercontent.com/torvalds/linux/master/include/net/tcp.h
envelope-encryption | KMS encrypts at most 4,096 bytes in one call | right | https://docs.aws.amazon.com/kms/latest/APIReference/API_Encrypt.html
chw-20 | S3 supports at least 3,500 writes a second per partitioned prefix, scales step by step and may answer 503 | right | https://docs.aws.amazon.com/AmazonS3/latest/userguide/optimizing-performance.html
http-413, network#nsc-48 | REST API in API Gateway: bodies up to 10 MB | right | https://docs.aws.amazon.com/apigateway/latest/developerguide/api-gateway-execution-service-limits-table.html
network#ttl next[0] | AWS names 60 or 120 seconds for failover records, one hour to one day for NS and MX | right | https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/best-practices-dns.html
linux#distros breaks[2] | since Ubuntu 24.04 an automatic update can restart services | right | https://documentation.ubuntu.com/release-notes/24.04/ ("systematically restart services if affected by a library upgrade, including in non-interactive scenarios")
linux#sc-service fix, linux#sim-502 steps[9] | after the start limit, a service needs reset-failed before it can start | wrong (E4) | https://man7.org/linux/man-pages/man5/systemd.unit.5.html; fc-ub: systemd --user, a start right after the limit fails, a start 11 seconds later works without reset-failed
linux#typels | on x86-64 the system call number goes in eax/rax, the result comes back in rax | right | https://man7.org/linux/man-pages/man2/syscall.2.html
network#dhcp more | a lease is renewed when half of its time has passed | right | https://docs.aws.amazon.com/vpc/latest/userguide/DHCPOptionSetConcepts.html
sup-dep-incident | the runbooks AWSSupport-TroubleshootCodeDeploy, -TroubleshootECSTaskFailedToStart, -TroubleshootALB5XXErrors and -TroubleshootELBHealthChecks exist | right | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/toc-contents.json
sup-dep-incident | AWS Ops Agent was called DevOps Agent until December 2026 | right | https://aws.amazon.com/about-aws/whats-new/2026/12/ops-agent-code-change-analysis/ ("AWS Ops Agent (formerly DevOps Agent)", December 2, 2026)
incident#inc-lead deep[2] | PagerDuty tells its managers about every 30 minutes how things stand | right | https://docs.pagerduty.com/ops-guides/incident-response-guide/during-an-incident ("roughly every 30mins")
support#t-proof deep[1] | in 2023 someone read files in Okta's support system, some were HAR files with session tokens, and sessions were taken over | right | https://sec.okta.com/articles/2023/11/unauthorized-access-oktas-support-case-management-system-root-cause
devops#rv-flow | since July 20, 2026 actions/checkout refuses the code of a stranger's pull request under pull_request_target, also under the tag v4, and there is a switch to allow it | right | https://blog.github.com/changelog/2026-06-18-safer-pull_request_target-defaults-for-github-actions-checkout/ ("moved from July 16, 2026 to Monday, July 20, 2026")
devops#rv-flow | GitHub blocks pull_request_target by default in public repositories from December 2, 2026 | right | https://blog.github.com/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/
incident#adv-trade next[0] | AWS example: 10,000 dollars an hour of sales, 1,000 dollars a month against a four-hour outage | right | https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-understanding-tradeoffs.html
incident#adv-leaders next[2] | GitLab's handbook: not a renewal conversation, follow-up within one business day | right | https://handbook.gitlab.com/handbook/customer-experience/csm/ebr/
journald, linux#logs | the systemd package of Amazon Linux 2023 creates /var/log/journal when it is installed, so the journal normally survives a reboot | right | fc-al: rpm -q --scripts systemd ("mkdir -p /var/log/journal")
logrotate | Amazon Linux 2023 names rotated logs with the date, Ubuntu with a number | right | fc-al: /etc/logrotate.conf has dateext; fc-ub: package logrotate has #dateext
execution-policy | Windows PowerShell 5.1: Restricted on clients, RemoteSigned on servers; PowerShell 7: RemoteSigned on both; not a security boundary | right | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies
dmsa | a gMSA can't be migrated to a dMSA; finish a migration after at least 14 days; the secret is found only on the domain controller | right | https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/delegated-managed-service-accounts/delegated-managed-service-accounts-overview
stop-code | 70 percent of stop errors come from drivers of other companies, 10 percent from hardware | right | https://learn.microsoft.com/en-us/troubleshoot/windows-client/performance/stop-code-error-troubleshooting
maintenance-window | Azure Update Manager: at most 3 hours 55 minutes; no restart when less than 10 minutes are left | right | https://learn.microsoft.com/en-us/azure/update-manager/scheduled-patching
devops#rv-tf | encryption can't be switched on for an existing RDS database | right | https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Overview.Encryption.html ("You can't modify an existing Amazon RDS DB instance to turn on encryption")
network#curl, nd-*, web#* | curl exit codes: 6 the name was not found, 7 no connection, 28 timeout, 60 the certificate is not trusted | right | https://curl.se/docs/manpage.html
network#proxy | the variable http_proxy works only in small letters in curl | right | https://curl.se/docs/manpage.html ("only available in lower case")
network#trace | traceroute on Linux sends UDP from port 33434 up, -I uses ICMP echo, -T uses TCP SYN | right | https://man7.org/linux/man-pages/man8/traceroute.8.html
origin-request-policy (word) | Authorization can be added on its own to an origin request policy, or to the cache key | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/add-origin-custom-headers.html ("Add the Authorization header individually in an origin request policy")
network#overlap, network#nsc-41 | 1:1 NAT in the transit gateway lets two networks with the same range talk in both directions | right | https://docs.aws.amazon.com/vpc/latest/tgw/tgw-nat.html
network#nsc-40 steps[1] | `aws directconnect list-virtual-interface-routes` shows received and advertised routes | right | https://docs.aws.amazon.com/cli/latest/reference/directconnect/list-virtual-interface-routes.html
network#nsc-39 steps[3] | the lowest IPv4 segment size in AWS's VPN table is 1366 | right | https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html
idempotency-key (word) | 422 for a reused key with another body, 409 while the first request still runs; still an Internet-Draft (November 2026) | right | https://datatracker.ietf.org/doc/draft-ietf-httpapi-idempotency-key-header/
api-deprecation (word) | the Deprecation header does not change how the resource works; example @1688169599 | right | https://www.rfc-editor.org/rfc/rfc9745.txt
api-deprecation (word) | the Sunset date is a hint, not a guarantee | right | https://www.rfc-editor.org/rfc/rfc8594.txt
bearer-token (word) | invalid_token 401, insufficient_scope 403, invalid_request 400, no tokens in URLs | right | https://www.rfc-editor.org/rfc/rfc6750.txt
content-type (word) | a 415 reply can name the accepted types in Accept-Post | right | https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/415
charles-proxy (word) | current version 5.2.4 of December 19, 2026 | right | https://www.charlesproxy.com/documentation/version-history/
ginf-proxy-s1 | Spreedly's legacy iFrame deprecated on October 31, 2026, end of life December 31, 2028 | right | https://developer.spreedly.com/docs/iframe-payment-form
network#nsc-48 steps[1] | Lambda takes 6 MB for a request and a response | right | https://docs.aws.amazon.com/lambda/latest/dg/gettingstarted-limits.html
network#nsc-43, client-vpn (word) | Client VPN denies everything without an authorization rule | right | https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-working-rules.html
gateway-load-balancer (word) | GENEVE on port 6081 | right | https://docs.aws.amazon.com/elasticloadbalancing/latest/gateway/introduction.html
network#iperf next[0] | the allowance counters count packets that were queued or dropped | right | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-network-performance-ena.html
network#iperf, iperf3 (word) | port 5201 by default, -R turns the direction around | right | https://software.es.net/iperf/invoking.html
network#nsc-23 | NonS3OriginDnsError means a DNS problem on the way to the origin; an expired or self-signed certificate gives 502 | right | https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/http-502-bad-gateway.html
ginf-patch blocks[19] | BOD 26-04 of June 10, 2026 revoked BOD 22-01, uses four questions, and its shortest deadline is three days with forensic triage | right | https://www.cisa.gov/news-events/directives/bod-26-04-prioritizing-security-updates-based-risk
it-pc | Secure Boot certificates from 2011 expired in June 2026 (two) and on October 19, 2026 (boot loader) | right | https://support.microsoft.com/en-us/topic/windows-secure-boot-certificate-expiration-and-ca-updates-7ff40d33-95dc-4c3c-8725-a9b95457578e
it-pc | Sysprep up to 1001 times on one image; updating Store apps before /generalize makes it fail | right | https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/sysprep--generalize--a-windows-installation
it-apps check[1] | Virginia: five working days for a records request, then seven more | right | https://law.lis.virginia.gov/vacode/title2.2/chapter37/section2.2-3704/
it-m365 check[2] | Exchange Online keeps deleted mail 14 days, at most 30 | right | https://learn.microsoft.com/en-us/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder
it-m365 | a reset in the Entra admin center is written back, one in the Microsoft 365 admin center is not | right | https://learn.microsoft.com/en-us/entra/identity/authentication/concept-sspr-writeback
it-m365 | access tokens last one hour by default; reset the Active Directory password twice after a break-in; revoke the sessions | right | https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
it-tickets | Quick Assist opens with Ctrl + Windows + Q; Microsoft suggests Remote Help inside one organization | right | https://learn.microsoft.com/en-us/windows/client-management/client-tools/quick-assist
ginf-windows blocks[17] | failover clusters can't use a gMSA, but services that run on them can | right | https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/group-managed-service-accounts-overview
ginf-windows blocks[15] | resource-based delegation needs no Domain Admin, works across domains, and does not cover a second hop over WinRM | right | https://learn.microsoft.com/en-us/powershell/scripting/security/remoting/ps-remoting-second-hop
ginf-windows blocks[18] | Windows Firewall: an explicit block beats a conflicting allow, and there is no rule order | right | https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/rules
ginf-windows blocks[11] | a native program raises no PowerShell error by default | right | https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_preference_variables ($PSNativeCommandUseErrorActionPreference is $false)
ginf-patch blocks[16] | AWS's default Red Hat and Windows baselines approve after 7 days; RebootIfNeeded is the default | right | https://docs.aws.amazon.com/systems-manager/latest/userguide/patch-manager-predefined-and-custom-patch-baselines.html and patch-manager-aws-runpatchbaseline.html
linux#selinux breaks[2], linux#distros breaks[3], linux#selinux, linux#distros | Amazon Linux 2027 has been a public preview since September 3, 2026, with SELinux enforcing by default | right | https://aws.amazon.com/about-aws/whats-new/2026/09/announcing-amazon-linux-2027/
windows-autopatch, ginf-patch blocks[10] | Autopatch's recommended quality update values: Test 0, 0, 0; Ring 1 1, 0, 1; Last 2, 1, 2 | right | https://learn.microsoft.com/en-us/windows/deployment/windows-autopatch/deploy/windows-autopatch-groups-overview
clock-skew | YugabyteDB shuts a server down when it finds more clock skew than the limit (500 ms by default) | right | https://docs.yugabyte.com/stable/deploy/manual-deployment/system-config/
kernel-live-patching | Red Hat: live patches only for selected Important and Critical flaws, for a year at most, 6 months without an extended subscription | right | https://access.redhat.com/solutions/2206511
ginf-patch blocks[18] | at the deadline macOS force quits all open apps, even with unsaved documents, and uses a bootstrap token if there is one | right | https://support.apple.com/guide/deployment/install-and-enforce-software-updates-depd30715cbb/web
kernel-live-patching, ginf-patch blocks[7] | Canonical: live patches cover only high and critical kernel flaws and are not sufficient; updates of glibc and others can still need a restart | right | https://ubuntu.com/security/livepatch/docs/client/explanation/troubleshooting/do-i-need-to-reboot/
chg-it-desk | Opsgenie: off sale since June 4, 2025, shut down on December 15, 2027, data that was not moved is deleted | right | https://www.atlassian.com/software/opsgenie/migration
chg-it-desk check[1] | Rovo: usage beyond the allowance is billed since December 3, 2026 | right | https://www.atlassian.com/licensing/rovo
chg-it-desk check[2] | Zendesk charges its AI agents only for verified resolutions and is widening this in 2026 | right | https://www.zendesk.com/newsroom/articles/relate-2026/
chg-it-desk blocks[2] | Microsoft 365 Copilot Business costs 21 dollars per user and month | right | https://www.microsoft.com/en-us/copilot/blog/2025/12/02/microsoft-365-copilot-business-the-future-of-work-for-small-businesses/
linux#load next[3] | nice -n 19 lets other work get the CPU first | partly (only inside one session or service, see E5) | https://man7.org/linux/man-pages/man7/sched.7.html; fc-ub: two CPU groups on one CPU, 2.34 against 2.23 million loops
os-18, process-scheduler | between two separate services nice may change nothing, CPUWeight= decides | right | fc-ub: cpu.weight 5 gives 4.67 against 0.23 million loops
linux#perms breaks[1], deep[0], umask | with umask 022 a new file gets 644, a new folder 755, and a new script has no x | right | fc-ub: umask 022; touch f; mkdir d; stat -c '%a %n' f d
linux#perms breaks[3], sticky-bit | in /tmp (drwxrwxrwt) another user can't delete a file of root | right | fc-ub: rm as another user gives "Operation not permitted"
linux#perms deep[1], suid | passwd is SUID root (-rwsr-xr-x), and /etc/shadow is closed for other users | right | fc-ub: ls -l /usr/bin/passwd /etc/shadow
linux#users breaks[1], linux-group | usermod -G without -a takes the user out of the other groups, -aG adds | right | fc-ub: usermod -aG fcg1,fcg2; usermod -G fcg3; id -nG
linux-group | a session that is already open keeps its old groups after usermod | right | fc-ub: id -nG in an open session before and after
linux#links, hard-link | a hard link can't point to a folder, and across file systems it fails with "Invalid cross-device link" | right | fc-ub: ln d e; ln a /dev/shm/x
linux#links next[2] | after the file is replaced, the old name leads to the new text and the hard link still shows the old text | right | fc-ub: ln a b; mv n a; cat a b
linux#fstab cmds[2], next[0] | with nofail, mount -a says nothing about a missing disk; without it, there is an error | right | fc-ub: mount -a -T with a made-up UUID: exit 0 and no text, against exit 32
linux#sc-full steps[4] | df shows 100 percent when only the root reserve of ext4 is left, and root can still write | right | fc-ub: 200 MB ext4 image filled by a normal user
linux#cron answer | a percent sign in a crontab line means a new line | right | https://man7.org/linux/man-pages/man5/crontab.5.html
core-33 | small gp2 volumes burst to 3,000 IOPS with credits, gp3 gives 3,000 IOPS at any size | right | https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html
ginf-patch | the old MDM software update commands and profile settings no longer work in macOS 27 | right | https://support.apple.com/en-us/148830 "Legacy software update management no longer functions in all 27.0 operating systems. This includes: software update commands, software update queries, recommended cadence settings, and software update restrictions"

## Could not confirm

Nothing is open any more.

- chg-it-desk: the Microsoft 365 prices E3 39 dollars, E5 60 dollars and Business Standard 14 dollars. I could not read the amounts, because Microsoft's page loads them with a script. The main check confirmed them. They are not in this count.
- Correction: an earlier version of these notes said that Apple's page on macOS 27 does not mention the end of the old MDM update commands. That was my mistake, I had missed the sentence. The page confirms the site (ginf-patch blocks[18]), and the fact now stands under Checked.

## Items read in full

All lists name old lines only. Lines marked [N] and questions marked [new] or [changed] were skipped.

**Linux, first pass:** all lines of the claims list and all old quiz questions, then every 8th item in full: linux#sc-check, linux#sc-dnf, lin-37, lin-82, chb-14, systemd, ec2-system-log, kernel-thread, linux#typels, lin-25, lin-50, lin-71, os-08, file-permissions, etc-passwd, sudo, process-scheduler, linux#lvm, lin-04, lin-78, fstab, mkfs, linux#limits, lin-42, load-average, cpu-credits, transparent-huge-pages, lin-66, cgroup, linux#firewall, socket, linux#sc-clock, linux#imds, lin-18, rescue-instance, linux#cachefiles, dct-cl-09, os-24, sup-r05, mutex, execution-policy, powershell-remoting, ginf-patch-01, hotpatch, it-tickets, its-04, its-12, its-23, its-31, conditional-access, itil, cached-exchange-mode, phishing, otbi.

**Linux, second pass (nobody had read these with a hostile eye before):** every topic with old text: boot, systemd, checks, userdata, process, perms, users, typels, zombie, selinux, full, fstab, newdisk, ebs, links, layout, lvm, load, memory, oom, limits, history, kernel, signals, fds, vmstat, strace, ip, ports, dns, firewall, tcpdump, logs, cron, rotate, ways, pubkey, imds, distros. Every case linux#sc-*. All 186 word explanations of the area. The sections sup-osbasics, sup-ch-ec2, chg-disk and dct-cli. The exercises sup-j18, sup-m11 to sup-m14, sup-r05, sup-s07. network#usernet, network#nsc-3, network#nsc-51. This pass found E3 and E4.

**Linux, help desk part:** all lines of the sections it-pc, it-accounts, it-m365, it-tickets, it-apps, ginf-windows, ginf-patch, psk-virt and chg-it-desk, the topic devops#windows, and the exercises ginf-windows-s1 and ginf-patch-s1. In linux#reboots, linux#env, linux#paging, devops#iis and network#fwoffice almost every line is newer; I read only the few old ones.

**Troubleshooting and incidents:** all old lines of all 110 items, in full: the patterns (network#p-partial, p-sometimes, p-here, devops#p-review), the sections sup-dep-patterns, sup-web-cases and sup-dep-incident, all topics incident#*, support#r-method, support#t-proof, web#no-tool, devops#post, network#review, the live cases support#s-live-*, linux#sim-*, devops#round-5, devops#rv-*, all quiz questions, exercises and word explanations.

**Networking:** all lines of the claims list with a number, all old quiz questions, then all old lines of every item, in full: the topics network#* and web#*, the cases network#nsc-1 to nsc-52, web#s-*, support#s-* and linux#sc-* of this area, all word explanations, exercises, and the sections of the area. This pass found E1 and E2.

**Linux, third look (stopped before the end):** every old statement with an absolute word (always, never, only, all, must) from the start of the list to the case linux#sc-db, and the detailed lines of the topics up to linux#kernel. Tests in the Ubuntu container found E5. The rest of the list had been read twice before.

**Not read, because it is newer (see main-checks.md):**
- linux: 896 lines marked [N] in 66 of 458 items. Almost completely newer: the topics linux#env, linux#paging and linux#cachefiles. Quiz, new: xlin-01 to xlin-08, xship-04, xaws-21, xaws-22. Quiz, changed: scr-30.
- trouble: 178 lines marked [N] in 25 of 110 items. No topic is completely newer. Quiz, new: xnet-14. Quiz, changed: supq-03, supq-04, design-22.
- net: 1,195 lines marked [N] in 176 of 581 items. Almost completely newer: the topics web#web-servers and network#ospf. Quiz, new: xnet-01 to xnet-13, xaws-07, xaws-14, xaws-23, xaws-25, xcode-13, xlin-10. Quiz, changed: net-38, nd-40, lin-41, lin-54, lin-61, api-04, api-08, dops-15.
Some items belong to more than one area, so the numbers can't be added up.

**Read is not the same as checked:** only the facts in the list above were compared with a source or a command. All other old lines were judged by reading. Code blocks and exhibits were read, but only the ones named in the list were run.

**Coverage in numbers:** the 412 compared facts come from about 274 of the 1,149 different items in the three areas (linux 139 of 458, trouble 33 of 110, net 102 of 581). All 412 old quiz questions (the same number by chance) were read and judged on both points, but only 73 of them have a fact in the list above.
