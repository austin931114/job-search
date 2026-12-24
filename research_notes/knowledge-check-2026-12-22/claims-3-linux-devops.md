# Part 3: Linux, containers, Kubernetes, Helm, pipelines, Terraform, monitoring

Date of the check: 2026-12-22. "holds" means that the words on the linked page, or the source code there, say the same.

## Claims that need a change (details in findings_3.jsonl)

| id | claim in short | result | source |
|---|---|---|---|
| linux#t-exits | Then `docker events` still shows the old code. | misleading, medium | https://docs.docker.com/reference/cli/docker/system/events/ |
| linux/pattern sometimes/s-restart | I find the old code in docker events, in the line with the word die. | misleading, medium | https://docs.docker.com/reference/cli/docker/system/events/ |
| devops#t-dfail | `failed to connect to the docker API` | misleading, medium | https://github.com/moby/moby/blob/docker-v29.9.2/client/errors.go |
| devops#t-cfn | The newest line comes first. So look near the end for the FAILED line with the earliest time. | misleading, low | https://docs.aws.amazon.com/cli/latest/reference/cloudformation/describe-stack-events.html |
| devops#t-cfn | The newest one is at the top, so I look near the end for the FAILED line with the earliest time. | misleading, low | https://docs.aws.amazon.com/cli/latest/reference/cloudformation/describe-stack-events.html |
| devops/symptom 13 | kubectl auth can-i list pods --as=system:serviceaccount:NS:NAME | misleading, low | https://kubernetes.io/docs/reference/kubectl/generated/kubectl_auth/kubectl_auth_can-i/ |
| linux/command  1 | `last reboot` lists the earlier restarts. | outdated, low | https://changelogs.ubuntu.com/changelogs/pool/main/u/util-linux/util-linux_2.41.3-3ubuntu2/changelog |
| linux/drill 4 | Often in `/var/crash`, but only if somebody set up kdump before. | outdated, low | https://documentation.ubuntu.com/server/how-to/software/kernel-crash-dump/ |
| linux#t-logs | With `Storage=auto`, journald writes to the disk only if the folder `/var/log/journal` exists. | outdated, low | https://man7.org/linux/man-pages/man5/journald.conf.5.html |
| devops#t-dfail | `requested access to the resource is denied` | outdated, low | https://github.com/moby/moby/blob/docker-v29.9.2/daemon/containerd/image_pull.go |

## Claims checked on a page

| id | claim in short | result | source |
|---|---|---|---|
| linux#t-logs | journald keeps 10,000 messages in 30 s per service, more with much free space | holds | https://man7.org/linux/man-pages/man5/journald.conf.5.html |
| linux#t-systemd | systemd gives up after 5 starts in 10 s by default | holds | https://man7.org/linux/man-pages/man5/systemd-system.conf.5.html |
| linux#t-systemd | without Restart= a crashed service is not started again | holds | https://man7.org/linux/man-pages/man5/systemd.service.5.html |
| linux#t-systemd | 203/EXEC: the program could not be run | holds | https://man7.org/linux/man-pages/man5/systemd.exec.5.html |
| linux/pattern here/h-service | 200/CHDIR: the working folder is wrong | holds | https://man7.org/linux/man-pages/man5/systemd.exec.5.html |
| linux/pattern here/h-service | a system service starts in the root folder with a short fixed PATH | holds | https://man7.org/linux/man-pages/man5/systemd.exec.5.html |
| linux/idea 10 | enable makes it start at boot, --now also starts it at once | holds | https://man7.org/linux/man-pages/man1/systemctl.1.html |
| linux#t-systemd | daemon-reload reads the unit files again | holds | https://man7.org/linux/man-pages/man1/systemctl.1.html |
| linux#t-systemd | Requires= does not set an order, After= does | holds | https://man7.org/linux/man-pages/man5/systemd.unit.5.html |
| linux#t-oom | systemd shows the result oom-kill | holds | https://man7.org/linux/man-pages/man5/systemd.service.5.html |
| linux#t-oom | OOMScoreAdjust= from -1000 (never) to 1000 | holds | https://man7.org/linux/man-pages/man5/systemd.exec.5.html |
| linux#t-oom | the score of each process is in /proc/PID/oom_score | holds | https://man7.org/linux/man-pages/man5/proc_pid_oom_score.5.html |
| linux#t-process | systemd waits 90 s before SIGKILL | holds | https://man7.org/linux/man-pages/man5/systemd-system.conf.5.html |
| linux#t-fstab | 90 s for a missing disk at boot | holds | https://man7.org/linux/man-pages/man5/systemd-system.conf.5.html |
| linux#t-process | ssh returns 255 for its own errors | holds | https://man7.org/linux/man-pages/man1/ssh.1.html |
| linux#t-process | ps states D, R, S, T, Z | holds | https://man7.org/linux/man-pages/man1/ps.1.html |
| linux#t-process | nohup ignores the hangup signal | holds | https://man7.org/linux/man-pages/man1/nohup.1.html |
| linux/symptom 8 | journalctl -k shows only the current boot | holds | https://man7.org/linux/man-pages/man1/journalctl.1.html |
| linux/command  3 | printed app errors have the level info by default | holds | https://man7.org/linux/man-pages/man5/systemd.exec.5.html |
| linux#t-boot | rescue mounts the file systems, emergency gives only a shell | holds | https://man7.org/linux/man-pages/man7/systemd.special.7.html |
| linux/drill 3 | runlevel 1, 3 and 5 are rescue, multi-user and graphical target | holds | https://man7.org/linux/man-pages/man7/systemd.special.7.html |
| linux#t-boot | Ubuntu lets you in the emergency shell although root is locked | holds | https://changelogs.ubuntu.com/changelogs/pool/main/u/util-linux/util-linux_2.39.3-9ubuntu6.2/changelog |
| linux#t-boot | message "Cannot open access to console, the root account is locked" (sulogin, option --force) | holds | https://man7.org/linux/man-pages/man8/sulogin.8.html |
| linux#t-boot | AWSSupport-ExecuteEC2Rescue does not work with an encrypted root volume | holds | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-executeec2rescue.html |
| linux#t-pubkey | AWSSupport-ResetAccess makes a new key and stops the instance | holds | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-resetaccess.html |
| linux#t-ways | AWSSupport-ResetLinuxUserPassword sets a password with a helper instance | holds | https://docs.aws.amazon.com/systems-manager-automation-runbooks/latest/userguide/automation-awssupport-resetlinuxuserpassword.html |
| linux#t-ebs | up to four changes per volume in 24 hours, the next one only after the last is completed | holds | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html |
| linux#t-ebs | a volume can not be made smaller | holds | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html |
| linux#t-ebs | at optimizing the new size is usable, the speed is in between | holds | https://docs.aws.amazon.com/ebs/latest/userguide/monitoring-volume-modifications.html |
| linux#t-ebs | growpart, then xfs_growfs -d or resize2fs; NOCHANGE when the partition fills the disk | holds | https://docs.aws.amazon.com/ebs/latest/userguide/recognize-expanded-volume-linux.html |
| linux/pattern partial/p-grow | growpart needs space in /tmp; mount a small tmpfs there | holds | https://repost.aws/knowledge-center/ebs-volume-size-increase |
| linux#t-ebs | MBR ends at 2 TiB, GPT can use more | holds | https://docs.aws.amazon.com/ebs/latest/userguide/volume_constraints.html |
| linux#t-ebs | AWS does not recommend RAID 1, 5 and 6 on EBS | holds | https://docs.aws.amazon.com/ebs/latest/userguide/raid-config.html |
| linux/pattern sometimes/s-afternoon | gp2 has burst credits, metric BurstBalance | holds | https://docs.aws.amazon.com/ebs/latest/userguide/general-purpose.html |
| linux#t-newdisk | lsblk SERIAL shows the volume ID on Nitro | holds | https://docs.aws.amazon.com/ebs/latest/userguide/identify-nvme-ebs-device.html |
| linux#t-newdisk | device names can change, use the UUID; nofail | holds | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-using-volumes.html |
| linux#t-newdisk | mkfs.xfs stops when it finds a file system, -f forces it | holds | https://man7.org/linux/man-pages/man8/mkfs.xfs.8.html |
| linux#t-newdisk | volume and instance must be in the same zone | holds | https://docs.aws.amazon.com/ebs/latest/userguide/ebs-attaching-volume.html |
| linux#t-checks | a check every minute; ARP or a small network request; memory, file system, kernel as reasons | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html |
| linux#t-checks | attached EBS check only on Nitro | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html |
| linux#t-checks | optional application status check over HTTP | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html |
| linux#t-checks | simplified automatic recovery is on by default, keeps ID and addresses | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-recover.html |
| linux/idea 14 | reboot keeps the host, stop and start can change host and public IPv4 and erases the instance store | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-lifecycle.html |
| linux#t-ways | serial console is off by default, needs a user with a password | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/configure-access-to-serial-console.html |
| linux#t-ways | EC2 Instance Connect: the key works for 60 seconds | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-connect-methods.html |
| linux#t-ways | TargetNotConnected, plugin needed, full disk can stop the agent | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-troubleshooting.html |
| linux#t-ways | name of the snap service of the SSM agent on Ubuntu | holds | https://docs.aws.amazon.com/systems-manager/latest/userguide/ami-preinstalled-agent.html |
| linux/symptom 9 | --latest only on Nitro types | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instance-console.html |
| linux#t-distros | Amazon Linux 2 support ended June 30, 2026 | holds | https://aws.amazon.com/amazon-linux-2/faqs/ |
| linux#t-distros | Amazon Linux 2027 is a preview, SELinux enforcing | holds | https://docs.aws.amazon.com/linux/al2027/ug/compare-with-al2023.html |
| linux#t-cron | Amazon Linux 2023 has no cron by default | holds | https://docs.aws.amazon.com/linux/al2023/ug/cron.html |
| linux#t-logs | Amazon Linux 2023 has no /var/log/messages by default | holds | https://docs.aws.amazon.com/linux/al2023/ug/journald.html |
| linux#t-selinux | Amazon Linux 2023: SELinux on, permissive | holds | https://docs.aws.amazon.com/linux/al2023/ug/selinux-modes.html |
| linux#t-imds | Amazon Linux 2023 image uses hop limit 2 | holds | https://docs.aws.amazon.com/linux/al2023/ug/imdsv2.html |
| linux#t-layout | /tmp in memory, up to 50 percent of the RAM | holds | https://docs.aws.amazon.com/linux/al2023/ug/filesystem-slash-tmp.html |
| linux#t-distros | dnf upgrade says "Nothing to do" because of the locked release | holds | https://docs.aws.amazon.com/linux/al2023/ug/deterministic-upgrades-usage.html |
| linux/command  4 | no htop in the standard Amazon Linux 2023 image (package table of the image) | holds | https://docs.aws.amazon.com/linux/al2023/ug/image-comparison.html |
| linux#t-dns | systemd-resolved manages DNS on Amazon Linux 2023 | holds | https://repost.aws/knowledge-center/ec2-static-dns-ubuntu-debian |
| linux/pattern sometimes/s-dns | Amazon Linux 2023: resolv.conf has the real servers (no local stub), names go to them directly; also read in the packages systemd-resolved 252.23 and glibc 2.34 of its repository | holds | https://github.com/amazonlinux/amazon-linux-2023/issues/746 |
| linux#t-distros | Ubuntu installs security updates every day by default | holds | https://documentation.ubuntu.com/server/how-to/software/automatic-updates/ |
| linux#t-distros | since 24.04 an automatic update can restart services | holds | https://documentation.ubuntu.com/release-notes/24.04/ |
| linux#t-firewall | ufw is off by default | holds | https://documentation.ubuntu.com/server/how-to/security/firewalls/ |
| linux#t-distros | Ubuntu service names are ssh and cron | holds | https://packages.ubuntu.com/noble/amd64/openssh-server/filelist |
| linux#t-dns | 1,024 packets per second per network interface, can not be raised | holds | https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html |
| linux/pattern sometimes/s-dns | counter linklocal_allowance_exceeded | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-network-performance-ena.html |
| linux/pattern sometimes/s-dns | 5 s wait before the next DNS server | holds | https://man7.org/linux/man-pages/man5/resolv.conf.5.html |
| linux#t-dns | on Ubuntu the local resolver also reads /etc/hosts | holds | https://man7.org/linux/man-pages/man8/systemd-resolved.service.8.html |
| linux#t-dns | the order is in /etc/nsswitch.conf | holds | https://man7.org/linux/man-pages/man5/nsswitch.conf.5.html |
| linux#t-dns | fixed DNS servers: resolved.conf.d on Amazon Linux 2023, netplan on Ubuntu | holds | https://repost.aws/knowledge-center/ec2-static-dns-ubuntu-debian |
| linux#t-ports | new kernels repeat the SYN every second (tcp_syn_linear_timeouts, since 6.5) | holds | https://docs.kernel.org/networking/ip-sysctl.html |
| linux/idea 9 | kernel line "Out of memory: Killed process", in a container "Memory cgroup out of memory" | holds | https://raw.githubusercontent.com/torvalds/linux/master/mm/oom_kill.c |
| linux/command  2 | vmstat columns r, b, si, so, st | holds | https://man7.org/linux/man-pages/man8/vmstat.8.html |
| linux/idea 8 | free: available is what new programs can get without swap | holds | https://man7.org/linux/man-pages/man1/free.1.html |
| linux/idea 7 | the load includes tasks that wait for the disk | holds | https://man7.org/linux/man-pages/man1/uptime.1.html |
| linux#t-cron | cron runs /bin/sh | holds | https://man7.org/linux/man-pages/man5/crontab.5.html |
| linux#t-cron | a percent sign means a new line | holds | https://man7.org/linux/man-pages/man5/crontab.5.html |
| linux#t-cron | both day fields set: either one starts the job | holds | https://man7.org/linux/man-pages/man5/crontab.5.html |
| linux#t-cron | flock -n does not wait | holds | https://man7.org/linux/man-pages/man1/flock.1.html |
| linux#t-cron | Persistent=true runs a missed job | holds | https://man7.org/linux/man-pages/man5/systemd.timer.5.html |
| linux#t-cron | anacron only for days, not hours | holds | https://man7.org/linux/man-pages/man8/anacron.8.html |
| linux#t-selinux | ausearch -ts recent means the last 10 minutes | holds | https://man7.org/linux/man-pages/man8/ausearch.8.html |
| linux#t-rotate | logrotate runs daily; -d changes nothing | holds | https://man7.org/linux/man-pages/man8/logrotate.8.html |
| linux#t-full | ext4 keeps 5 percent for root | holds | https://man7.org/linux/man-pages/man8/mke2fs.8.html |
| linux#t-users | before sudo 1.9.3 one mistake stopped sudo; secure_path; env_reset | holds | https://www.sudo.ws/docs/man/sudoers.man/ |
| linux#t-users | usermod -G without -a removes the other groups | holds | https://man7.org/linux/man-pages/man8/usermod.8.html |
| linux#t-pubkey | StrictModes checks the owner and the rights; the first value counts | holds | https://man7.org/linux/man-pages/man5/sshd_config.5.html |
| linux#t-userdata | user data runs only at the first boot by default | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/user-data.html |
| linux#t-userdata | a file with two parts lets it run at every start (scripts-user, always) | holds | https://repost.aws/knowledge-center/execute-user-data-ec2 |
| linux#t-userdata | cloud-init status --long shows the errors | holds | https://docs.cloud-init.io/en/latest/explanation/failure_states.html |
| linux#t-container | systemd-detect-virt prints docker, amazon, none | holds | https://man7.org/linux/man-pages/man1/systemd-detect-virt.1.html |
| linux#t-history | sar -s, -e, -f, -q, -r, -u, -d, -n | holds | https://man7.org/linux/man-pages/man1/sar.1.html |
| linux#t-history | sysstat collects every 10 minutes by default, AWS shows every minute | holds | https://repost.aws/knowledge-center/ec2-linux-configure-monitoring-tools |
| linux#t-load | high steal time on T types: check the credits first | holds | https://repost.aws/knowledge-center/ec2-troubleshoot-cpu-utilization |
| linux#t-load | T3 and newer start unlimited, T2 standard | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/burstable-performance-instances-unlimited-mode.html |
| linux#t-limits | limits.conf is only for login sessions, not for system services | holds | https://man7.org/linux/man-pages/man5/limits.conf.5.html |
| linux#t-limits | the real limit is in /proc/PID/limits | holds | https://man7.org/linux/man-pages/man5/proc_pid_limits.5.html |
| linux#t-firewall | firewalld: runtime rules are lost at a reload or restart | holds | https://firewalld.org/documentation/configuration/runtime-versus-permanent.html |
| linux#t-firewall | published Docker ports go around ufw | holds | https://docs.docker.com/engine/network/packet-filtering-firewalls/ |
| linux#t-ip | AWS keeps 5 addresses in each subnet | holds | https://docs.aws.amazon.com/vpc/latest/userguide/subnet-sizing.html |
| linux#t-ip | the most specific route wins | holds | https://docs.aws.amazon.com/vpc/latest/userguide/route-tables-priority.html |
| linux#t-imds | 401 without a valid token (IMDSv2) | holds | https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/instancedata-data-retrieval.html |
| linux#t-imds | hop limit from 1 to 64 with modify-instance-metadata-options | holds | https://docs.aws.amazon.com/cli/latest/reference/ec2/modify-instance-metadata-options.html |
| linux/pattern partial/p-update | a star in dnf history marks an aborted update | holds | https://dnf.readthedocs.io/en/latest/command_ref.html |
| linux/pattern partial/p-update | dnf check; dnf remove --duplicates | holds | https://dnf.readthedocs.io/en/latest/command_ref.html |
| linux/pattern partial/p-update | dpkg --audit and --configure -a | holds | https://man7.org/linux/man-pages/man1/dpkg.1.html |
| linux/pattern partial/p-update | apt-get install -f repairs dependencies | holds | https://manpages.ubuntu.com/manpages/noble/en/man8/apt-get.8.html |
| linux/pattern partial/p-config | nginx keeps the old settings when the new file is wrong | holds | https://nginx.org/en/docs/control.html |
| linux/pattern sometimes/s-load | Postgres: about 100 connections, listens on localhost by default | holds | https://www.postgresql.org/docs/current/runtime-config-connection.html |
| linux/pattern here/h-container | an error about pg_hba.conf means the network is fine | holds | https://www.postgresql.org/docs/current/client-authentication-problems.html |
| linux/pattern here/h-container | --add-host with host-gateway | holds | https://docs.docker.com/reference/cli/docker/container/run/ |
| linux/pattern sometimes/s-oneinfour | access logs of the load balancer are off by default | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-access-logs.html |
| linux/pattern here/h-group | standby: no traffic, no health checks, not replaced | holds | https://docs.aws.amazon.com/autoscaling/ec2/userguide/as-enter-exit-standby.html |
| linux#t-perms | sticky bit: only the owner of the file or folder may delete | holds | https://man7.org/linux/man-pages/man1/chmod.1.html |
| linux#t-perms | lsattr shows i, chattr -i unlocks | holds | https://man7.org/linux/man-pages/man1/chattr.1.html |
| linux#t-links | a hard link can not cross file systems (Invalid cross-device link) | holds | https://man7.org/linux/man-pages/man2/link.2.html |
| linux#t-links | mv -T replaces the link in one step (rename is atomic) | holds | https://man7.org/linux/man-pages/man2/rename.2.html |
| linux#t-links | find -xtype l finds broken links | holds | https://man7.org/linux/man-pages/man1/find.1.html |
| linux#t-fstab | findmnt --verify checks fstab | holds | https://man7.org/linux/man-pages/man8/findmnt.8.html |
| linux#t-fstab | nofail: no error when the disk is missing | holds | https://man7.org/linux/man-pages/man8/mount.8.html |
| linux#t-lvm | lvextend -r also grows the file system | holds | https://man7.org/linux/man-pages/man8/lvextend.8.html |
| linux#t-tcpdump | [S], [S.], [R.] and [.] are the flags | holds | https://www.tcpdump.org/manpages/tcpdump.1.html |
| linux#t-zombie | --init collects orphans, not the children that the app forgets | holds | https://github.com/krallin/tini |
| linux#t-container | PID 1 gets only signals it has a handler for; when it ends, all others end | holds | https://man7.org/linux/man-pages/man7/pid_namespaces.7.html |
| linux#t-typels | 127 not found, 126 not executable | holds | https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html |
| linux/drill 4 | kdump: dump in /var/crash | holds | https://documentation.ubuntu.com/server/how-to/software/kernel-crash-dump/ |
| devops#t-dexit | docker stop: SIGTERM, 10 s, then SIGKILL (Linux) | holds | https://docs.docker.com/reference/cli/docker/container/stop/ |
| devops#t-dexit | 125 Docker itself, 126 can not be run, 127 not found | holds | https://docs.docker.com/engine/containers/run/ |
| devops#t-dexit | exit code and OOMKilled are reset at every start | holds | https://raw.githubusercontent.com/moby/moby/docker-v29.9.2/daemon/container/state.go |
| linux/pattern sometimes/s-restart | Docker keeps only the last 256 events | holds | https://docs.docker.com/reference/cli/docker/system/events/ |
| devops#t-dfail | "port is already allocated" | holds | https://raw.githubusercontent.com/moby/moby/master/daemon/libnetwork/portallocator/portallocator.go |
| devops#t-dfail | toomanyrequests, denied: error codes of a registry | holds | https://raw.githubusercontent.com/opencontainers/distribution-spec/main/spec.md |
| devops#t-dfail | Docker Hub has a pull limit, log in | holds | https://docs.docker.com/docker-hub/usage/ |
| devops#t-image | the shell form of ENTRYPOINT ignores CMD and arguments | holds | https://docs.docker.com/reference/dockerfile/ |
| devops#t-image | COPY is checked by content, a new date changes nothing; RUN by the text of the command | holds | https://docs.docker.com/build/cache/invalidation/ |
| devops#t-image | --no-cache builds every step, --pull gets a fresh base image | holds | https://docs.docker.com/build/building/best-practices/ |
| devops#t-image | secret mount for a token; a build argument can stay in the image | holds | https://docs.docker.com/build/building/secrets/ |
| devops#t-image | a changed file is copied completely into the layer of the container | holds | https://docs.docker.com/engine/storage/drivers/ |
| devops#t-image | buildx with --platform for several CPU types | holds | https://docs.docker.com/build/building/multi-platform/ |
| devops#t-dexit | --init starts a small process 1 (tini) | holds | https://docs.docker.com/reference/cli/docker/container/run/ |
| devops#t-dexit | tini passes signals only to its direct child, unless -g | holds | https://github.com/krallin/tini |
| devops#t-dexit | the default log driver json-file does not rotate, set max-size and max-file | holds | https://docs.docker.com/engine/logging/configure/ |
| devops#t-dexit | no memory limit by default | holds | https://docs.docker.com/engine/containers/resource_constraints/ |
| devops#t-dnet | no names on the default bridge network | holds | https://docs.docker.com/engine/network/drivers/bridge/ |
| devops#t-dnet | own DNS server at 127.0.0.11 | holds | https://docs.docker.com/engine/network/ |
| devops#t-dnet | -p is ignored with --network host, with a warning | holds | https://docs.docker.com/engine/network/drivers/host/ |
| devops#t-dnet | a published port is open on all addresses of the host | holds | https://docs.docker.com/engine/network/port-publishing/ |
| devops#t-dnet | host.docker.internal is the laptop with Docker Desktop | holds | https://docs.docker.com/desktop/features/networking/networking-how-tos/ |
| devops#t-dvol | the Postgres image uses an anonymous volume when you give none | holds | https://raw.githubusercontent.com/docker-library/postgres/master/17/bookworm/Dockerfile |
| devops#t-dvol | docker volume ls -f dangling=true lists volumes without a container | holds | https://docs.docker.com/reference/cli/docker/volume/ls/ |
| devops#t-dvol | compose down -v also removes named volumes | holds | https://docs.docker.com/reference/cli/docker/compose/down/ |
| devops#t-supply | docker scout cves lists known problems of an image | holds | https://docs.docker.com/reference/cli/docker/scout/cves/ |
| devops#t-supply | minimal images have no shell and no package manager | holds | https://docs.docker.com/dhi/explore/security-concepts/distroless/ |
| devops#t-supply | ECR enhanced scanning keeps scanning | holds | https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html |
| devops#t-supply | cosign verify needs identity and issuer | holds | https://docs.sigstore.dev/cosign/verifying/verify/ |
| devops#t-supply | allowPrivilegeEscalation is true when you say nothing | holds | https://kubernetes.io/docs/tasks/configure-pod-container/security-context/ |
| devops#t-image | what changed in Docker Engine 29 (containerd image store, new view of docker image ls, API 1.44) touches no claim except two error texts | holds | https://docs.docker.com/engine/release-notes/29/ |
| devops#t-probes | 200 to 399 passes | holds | https://kubernetes.io/docs/concepts/workloads/pods/probes/ |
| devops#t-probes | defaults: every 10 s, 1 s time limit, 3 failures | holds | https://kubernetes.io/docs/concepts/workloads/pods/probes/ |
| devops#t-probes | a redirect on the same host is followed | holds | https://kubernetes.io/docs/concepts/workloads/pods/probes/ |
| devops#t-crash | back-off 10 s, 20 s, 40 s, up to 5 minutes; reset after 10 minutes | holds | https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/ |
| devops#t-crash | StartError with exit code 128 | holds | https://raw.githubusercontent.com/containerd/containerd/main/internal/cri/server/container_start.go |
| devops#t-crash | events are kept for one hour by default | holds | https://kubernetes.io/docs/reference/command-line-tools-reference/kube-apiserver/ |
| devops#t-crash | kubectl debug: --copy-to with --container, and --target | holds | https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/ |
| devops#t-crash | logs of an init container with -c | holds | https://kubernetes.io/docs/tasks/debug/debug-application/debug-init-containers/ |
| devops#t-pull | pull policy: Always for :latest or no tag, else IfNotPresent | holds | https://kubernetes.io/docs/concepts/containers/images/ |
| devops#t-pull | back-off up to 300 s | holds | https://kubernetes.io/docs/concepts/containers/images/ |
| devops#t-pull | since 1.35 the kubelet checks the login for a copy that is already there | holds | https://kubernetes.io/docs/concepts/containers/images/ |
| devops#t-oomk | cgroup v2: all processes of the container are killed together | holds | https://kubernetes.io/docs/reference/config-api/kubelet-config.v1beta1/ |
| devops#t-res | CPU limit works in slices of 100 ms | holds | https://kubernetes.io/docs/reference/config-api/kubelet-config.v1beta1/ |
| devops#t-config | mounted files update with the sync period of 1 minute plus the cache | holds | https://kubernetes.io/docs/reference/config-api/kubelet-config.v1beta1/ |
| devops#t-res | eviction: over the request first, then priority | holds | https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/ |
| devops#t-res | Guaranteed, Burstable, BestEffort, also once for the whole Pod | holds | https://kubernetes.io/docs/concepts/workloads/pods/pod-qos/ |
| devops#t-res | 400m memory is less than one byte; a limit alone is copied to the request | holds | https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/ |
| devops#t-res | counters for throttled CPU periods | holds | https://raw.githubusercontent.com/google/cadvisor/master/docs/storage/prometheus.md |
| devops#t-res | quota per namespace, LimitRange for default values | holds | https://kubernetes.io/docs/concepts/policy/limit-range/ |
| devops#t-rollout | 25 percent and 25 percent, maxSurge rounds up, maxUnavailable rounds down | holds | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ |
| devops#t-rollout | 600 s until the rollout counts as failed, nothing else happens | holds | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ |
| devops#t-rollout | 10 old versions are kept | holds | https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ |
| devops#t-rollout | SIGTERM, 30 s, SIGKILL, and the Pod leaves the Service at the same time | holds | https://kubernetes.io/docs/concepts/workloads/pods/pod-termination/ |
| devops#t-pods | a Job tries again 6 times by default | holds | https://kubernetes.io/docs/concepts/workloads/controllers/job/ |
| devops#t-pods | CronJob: Allow by default, Forbid skips | holds | https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/ |
| devops#t-pods | Pods tolerate an unreachable node for 300 s | holds | https://kubernetes.io/docs/concepts/scheduling-eviction/taint-and-toleration/ |
| devops#t-pods | StatefulSet on a dead node: Pod stays Terminating; out-of-service taint | holds | https://kubernetes.io/docs/concepts/cluster-administration/node-shutdown/ |
| devops#t-config | 1 MiB limit; subPath never updates; variables need a restart | holds | https://kubernetes.io/docs/concepts/configuration/configmap/ |
| devops#t-config | who can create a Pod can read the Secrets of the namespace | holds | https://kubernetes.io/docs/concepts/security/secrets-good-practices/ |
| devops#t-config | Secrets are not encrypted at rest in plain Kubernetes | holds | https://kubernetes.io/docs/concepts/configuration/secret/ |
| devops/idea 10 | EKS encrypts Secrets by default from 1.28 | holds | https://docs.aws.amazon.com/eks/latest/userguide/envelope-encryption.html |
| devops#t-svc | describe svc shows only ready Pods | holds | https://raw.githubusercontent.com/kubernetes/kubernetes/v1.38.0/staging/src/k8s.io/kubectl/pkg/describe/describe.go |
| devops#t-svc | get endpointslices prints all addresses | holds | https://raw.githubusercontent.com/kubernetes/kubernetes/v1.38.0/pkg/printers/internalversion/printers.go |
| devops#t-svc | ndots:5 and the search endings of the cluster | holds | https://kubernetes.io/docs/concepts/services-networking/dns-pod-service/ |
| devops#t-svc | a NetworkPolicy needs a network plug-in that supports it | holds | https://kubernetes.io/docs/concepts/services-networking/network-policies/ |
| devops#t-ingress | Ingress NGINX: no more fixes since March 2026 | holds | https://kubernetes.io/blog/2025/11/11/ingress-nginx-retirement/ |
| devops#t-ingress | Ingress is frozen, Gateway is recommended | holds | https://kubernetes.io/docs/concepts/services-networking/ingress/ |
| devops#t-ingress | ALB: 502 closed connection, 503 no targets, 504 no answer in time | holds | https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html |
| devops#t-scale | HPA formula, rounded up | holds | https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/ |
| devops#t-scale | no CPU request, no percentage for the HPA | holds | https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/ |
| devops#t-scale | VPA is a separate project; Off only recommends | holds | https://kubernetes.io/docs/concepts/workloads/autoscaling/vertical-pod-autoscale/ |
| devops#t-drain | drain needs --ignore-daemonsets, respects budgets | holds | https://kubernetes.io/docs/tasks/administer-cluster/safely-drain-node/ |
| devops#t-drain | maxUnavailable 0 blocks every drain | holds | https://kubernetes.io/docs/tasks/run-application/configure-pdb/ |
| devops#t-drain | kubectl debug node/NODE: files of the node under /host | holds | https://kubernetes.io/docs/tasks/debug/debug-cluster/kubectl-node-debug/ |
| devops#t-rbac | --as system:serviceaccount:NS:NAME | holds | https://kubernetes.io/docs/reference/access-authn-authz/authorization/ |
| devops#t-rbac | a Pod on EKS gets its own IAM role | holds | https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html |
| devops/pattern why/wy2 | about three releases a year (1.36, 1.37 and 1.38 in 2026) | holds | https://kubernetes.io/releases/ |
| devops#t-res | news of 1.35 to 1.38 touch no other claim | holds | https://kubernetes.io/blog/2026/12/16/kubernetes-v1-38-release/ |
| devops#t-pods | removed APIs up to 1.38 touch no claim | holds | https://kubernetes.io/docs/reference/using-api/deprecation-guide/ |
| devops#t-helm | --rollback-on-failure in Helm 4, --atomic in Helm 3 | holds | https://helm.sh/docs/helm/helm_upgrade/ |
| devops#t-helm | without --wait Helm 4 waits only for hooks | holds | https://helm.sh/docs/helm/helm_upgrade/ |
| devops/command  3 | 10 revisions are kept by default | holds | https://helm.sh/docs/helm/helm_upgrade/ |
| devops#t-helm | "another operation (install/upgrade/rollback) is in progress" | holds | https://raw.githubusercontent.com/helm/helm/main/pkg/action/upgrade.go |
| devops#t-helm | Helm 3 gets security fixes only until February 10, 2027 | holds | https://helm.sh/blog/helm-v3-end-of-life |
| devops/command  4 | helm get values --all shows every value | holds | https://helm.sh/docs/helm/helm_get_values/ |
| devops#t-helm | every revision is a Secret in the namespace of the release | holds | https://helm.sh/docs/topics/advanced/ |
| devops#t-helm | a hash of the ConfigMap in an annotation starts a rollout | holds | https://helm.sh/docs/howto/charts_tips_and_tricks/ |
| devops#t-gitops | Argo CD: prune and self-heal are off by default | holds | https://argo-cd.readthedocs.io/en/stable/user-guide/auto_sync/ |
| devops#t-cisecret | subject with IDs for repositories created, renamed or moved after July 15, 2026 | holds | https://docs.github.com/en/actions/reference/security/oidc |
| devops#t-cisecret | with an environment the subject names the environment, not the branch | holds | https://docs.github.com/en/actions/reference/security/oidc |
| devops#t-cisecret | pull_request_target is blocked by default in public repositories since December 2, 2026 | holds | https://blog.github.com/changelog/2026-11-02-pull_request_target-blocked-by-default-december-2/ |
| devops#t-cisecret | a secret that is not set is an empty text; none for forks and Dependabot | holds | https://docs.github.com/en/actions/how-tos/write-workflows/choose-what-workflows-do/use-secrets |
| devops#t-cisecret | environment wins over repository, repository over organization | holds | https://docs.github.com/en/actions/reference/security/secrets |
| devops#t-cisecret | required reviewers only in public repositories on Free, Pro and Team | holds | https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments |
| devops#t-cisecret | masking knows the value and some encodings | holds | https://raw.githubusercontent.com/actions/runner/main/src/Runner.Common/HostContext.cs |
| devops#t-gha | concurrency: one running, one waiting; queue: max | holds | https://docs.github.com/en/actions/how-tos/write-workflows/choose-when-workflows-run/control-workflow-concurrency |
| devops#t-gha | events of GITHUB_TOKEN start no new run, with exceptions | holds | https://docs.github.com/en/actions/concepts/security/github_token |
| devops#t-slow | cache of the default branch is readable; 10 GB per repository by default | holds | https://docs.github.com/en/actions/reference/workflows-and-actions/dependency-caching |
| devops#t-failed | shell: bash turns pipefail on | holds | https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax |
| devops/pattern review/rv4 | lockfile for workflows is stronger than one pinned action | holds | https://docs.github.com/en/actions/reference/security/secure-use |
| devops#t-slow | cache-to: type=gha,mode=max | holds | https://docs.docker.com/build/cache/backends/gha/ |
| devops#t-failed | gh run view --log-failed | holds | https://cli.github.com/manual/gh_run_view |
| devops#t-jenkins | agent goes offline when a threshold such as disk space is reached | holds | https://www.jenkins.io/doc/book/managing/nodes/ |
| devops#t-jenkins | 0 executors on the controller | holds | https://www.jenkins.io/doc/book/security/controller-isolation/ |
| devops#t-jenkins | single quotes keep a password out of the process list | holds | https://www.jenkins.io/doc/book/pipeline/jenkinsfile/ |
| devops#t-jenkins | Groovy runs on the controller | holds | https://www.jenkins.io/doc/book/pipeline/pipeline-best-practices/ |
| devops#t-jenkins | unstable is usually a failed test report | holds | https://www.jenkins.io/doc/book/glossary/ |
| devops#t-jenkins | withCredentials for a stored secret | holds | https://www.jenkins.io/doc/book/pipeline/jenkinsfile/ |
| devops#t-ansible | a task with check_mode: false runs also in check mode | holds | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html |
| devops#t-ansible | a failed host is left out of the rest | holds | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_intro.html |
| devops#t-pipe | five DORA numbers, rework rate included | holds | https://dora.dev/guides/dora-metrics/ |
| devops#t-state | S3 backend: lock file (.tflock), DynamoDB locking deprecated | holds | https://developer.hashicorp.com/terraform/language/backend/s3 |
| devops#t-state | "Error acquiring the state lock" and Lock Info | holds | https://raw.githubusercontent.com/hashicorp/terraform/main/internal/command/clistate/state.go |
| devops#t-state | errored.tfstate when the state can not be saved | holds | https://raw.githubusercontent.com/hashicorp/terraform/main/internal/backend/local/backend_apply.go |
| devops#t-state | ephemeral values and write-only arguments are not in the state | holds | https://developer.hashicorp.com/terraform/language/manage-sensitive-data/ephemeral |
| devops#t-state | workspaces share one backend, not for different access rights | holds | https://developer.hashicorp.com/terraform/language/state/workspaces |
| devops#t-state | force-unlock with the ID from the message | holds | https://developer.hashicorp.com/terraform/cli/commands/force-unlock |
| devops#t-state | .terraform.lock.hcl belongs in Git | holds | https://developer.hashicorp.com/terraform/language/files/dependency-lock |
| devops#t-apply | "Saved plan is stale" | holds | https://raw.githubusercontent.com/hashicorp/terraform/main/internal/backend/local/backend_local.go |
| devops#t-apply | an object can be saved as tainted after an error | holds | https://raw.githubusercontent.com/hashicorp/terraform/main/internal/terraform/node_resource_apply_instance.go |
| devops#t-apply | what depends on a failed step is not started, the rest goes on | holds | https://raw.githubusercontent.com/hashicorp/terraform/main/internal/dag/walk.go |
| devops#t-apply | 10 things at a time by default | holds | https://developer.hashicorp.com/terraform/cli/commands/apply |
| devops#t-apply | apply with a saved plan asks nothing | holds | https://developer.hashicorp.com/terraform/cli/commands/apply |
| devops/drill 3 | plan -refresh-only shows changes made by hand | holds | https://developer.hashicorp.com/terraform/cli/commands/plan |
| devops#t-drift | -detailed-exitcode: 0, 1, 2 | holds | https://developer.hashicorp.com/terraform/cli/commands/plan |
| devops#t-apply | -target is for rare cases | holds | https://developer.hashicorp.com/terraform/cli/commands/plan |
| devops#t-apply | create_before_destroy, prevent_destroy, ignore_changes | holds | https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle |
| devops#t-apply | taint is deprecated, use -replace | holds | https://developer.hashicorp.com/terraform/cli/commands/taint |
| devops#t-apply | moved block for a rename | holds | https://developer.hashicorp.com/terraform/language/block/moved |
| devops#t-drift | removed block with destroy = false | holds | https://developer.hashicorp.com/terraform/language/block/removed |
| devops#t-drift | rules inside the security group: extra rules are removed | holds | https://raw.githubusercontent.com/hashicorp/terraform-provider-aws/main/website/docs/r/security_group.html.markdown |
| devops#t-state | news of Terraform 1.14 to 1.17 touch no claim | holds | https://github.com/hashicorp/terraform/blob/v1.17/CHANGELOG.md |
| devops#t-cfn | express mode does not roll back by default | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/cloudformation-express-mode.html |
| devops#t-cfn | keep the finished part: not for updates that replace something | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/stack-failure-options.html |
| devops#t-cfn | newest events first; new resource first, old one deleted afterwards | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html |
| devops#t-cfn | ROLLBACK_COMPLETE after a failed create: only delete is possible | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/view-stack-events.html |
| devops#t-cfn | UPDATE_ROLLBACK_FAILED: fix the cause, continue the rollback | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-continueupdaterollback.html |
| devops#t-cfn | continue-update-rollback with --stack-name and --resources-to-skip | holds | https://docs.aws.amazon.com/cli/latest/reference/cloudformation/continue-update-rollback.html |
| devops#t-cfn | DeletionPolicy Snapshot deletes after the snapshot, Retain keeps | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/TemplateReference/aws-attribute-deletionpolicy.html |
| devops#t-cfn | a change set does not promise success | holds | https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html |
| devops#t-signals | latency, traffic, errors, saturation | holds | https://sre.google/sre-book/monitoring-distributed-systems/ |
| devops#t-alert | only a few times a day with urgency | holds | https://sre.google/sre-book/monitoring-distributed-systems/ |
| devops#t-slo | 100 percent is the wrong target | holds | https://sre.google/sre-book/embracing-risk/ |
| devops#t-slo | 99.99 percent: 13 minutes in a quarter; 99.999 percent: about 80 s | holds | https://sre.google/sre-book/being-on-call/ |
| devops#t-slo | table of allowed downtime | holds | https://sre.google/sre-book/availability-table/ |
| devops#t-alert | burn rates 14.4, 6 and 1 with 2, 5 and 10 percent; short window 1/12 | holds | https://sre.google/workbook/alerting-on-slos/ |
| devops#t-alert | burn rate 1, 10, 1,000: 30 days, 3 days, 43 minutes | holds | https://sre.google/workbook/alerting-on-slos/ |
| devops/idea 18 | ignore the urge to look for the cause first | holds | https://sre.google/sre-book/effective-troubleshooting/ |
| devops#t-post | when a postmortem is needed | holds | https://sre.google/sre-book/postmortem-culture/ |
| devops#t-incident | only the operations team changes the system | holds | https://sre.google/sre-book/managing-incidents/ |
| devops#t-incident | update of the managers about every 30 minutes | holds | https://docs.pagerduty.com/ops-guides/incident-response-guide/during-an-incident |
| devops#t-incident | when unsure, take the more serious level | holds | https://docs.pagerduty.com/ops-guides/incident-response-guide/severity-levels |
| devops#t-alert | missing data: notBreaching, breaching | holds | https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/alarms-and-missing-data.html |
| devops#t-alert | Alertmanager: grouping and inhibition | holds | https://prometheus.io/docs/alerting/latest/alertmanager/ |
| devops#t-alert | for: 5m makes the alert wait | holds | https://prometheus.io/docs/prometheus/latest/configuration/alerting_rules/ |
| devops#t-mlt | each combination of labels is a new time series | holds | https://prometheus.io/docs/practices/naming/ |
| devops#t-mlt | Prometheus pulls over HTTP, not for billing | holds | https://prometheus.io/docs/introduction/overview/ |
| devops#t-mlt | p99 values can not be averaged, histograms can be added | holds | https://prometheus.io/docs/practices/histograms/ |
| devops#t-mlt | rate for alerts, irate for graphs; rate before sum | holds | https://prometheus.io/docs/prometheus/latest/querying/functions/ |
| devops#t-mlt | sampling at the start or at the end of a trace | holds | https://opentelemetry.io/docs/concepts/sampling/ |
| devops#t-design | three zones: 50 percent more than needed | holds | https://builder.aws.com/content/3K9SiqiJ369TGkkGzqPM95BuYWI/static-stability-using-availability-zones |
| devops#t-git | revert of a merge needs -m; later merges bring only new commits | holds | https://git-scm.com/docs/git-revert |
| devops#t-git | --force-with-lease stops when the branch has moved | holds | https://git-scm.com/docs/git-push |
| devops#t-script | csv.DictReader: missing fields None, extra fields under the key None | holds | https://docs.python.org/3/library/csv.html |
| devops#t-rounds | GitLab infrastructure: one technical interview of 90 minutes, three talks about behavior | holds | https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/ |
| devops#t-ticket | GitLab support starts with a written take-home task | holds | https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/ |
| devops#t-ai | PostHog allows AI tools on the paid day | holds | https://posthog.com/handbook/people/hiring-process/support-hiring |
| devops#t-ai | Red Hat: no AI in business or panel interviews, some teams allow it in technical ones | holds | https://www.redhat.com/en/jobs/ai-usage-guidelines |
| devops#t-ai | Datadog: no AI in live interviews unless told in advance | holds | https://careers.datadoghq.com/candidate-experience/interviewing-at-datadog-ai-guidelines/ |
| devops#t-ai | GitLab: say when you used AI, use your own words | holds | https://about.gitlab.com/jobs/ai-interview-process/ |
| devops#t-ai | Amazon told CNBC: candidates confirm that they use no unauthorized tools | holds | https://www.cnbc.com/2025/03/09/google-ai-interview-coder-cheat.html |
| devops#t-coding | one interviewer allowed ChatGPT | holds | https://news.ycombinator.com/item?id=44985254 |
| devops#t-coding | one candidate: six months without a coding round | holds | https://news.ycombinator.com/item?id=47479684 |
| devops#t-rounds | a senior candidate was called overcomplicated and turned down | holds | https://news.ycombinator.com/item?id=42821103 |
| devops#t-rounds | Amazon support engineer for DevOps work, five rounds | holds | https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-support-engineerdevops-5-years-experienced/ |
| devops#t-pending | "Insufficient cpu", "Insufficient memory" (source code of 1.38) | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/scheduler/framework/plugins/helper/resource_fit.go |
| devops#t-pending | "untolerated taint" | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/scheduler/framework/plugins/tainttoleration/taint_toleration.go |
| devops#t-pending | "didn't match Pod's node affinity/selector" | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/scheduler/framework/plugins/nodeaffinity/node_affinity.go |
| devops#t-pending | the event FailedScheduling | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/scheduler/schedule_one.go |
| devops#t-pending | the message counts the nodes and gives each reason | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/scheduler/framework/types.go |
| devops#t-probes | "Readiness probe failed", "Liveness probe failed" | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/prober/prober.go |
| devops#t-config | "CreateContainerConfigError" | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/kuberuntime/kuberuntime_container.go |
| devops#t-pull | "ErrImagePull" | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/images/types.go |
| devops#t-pull | waiting time for an image: 10 s up to 300 s | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/kubelet.go |
| devops#t-crash | the shorter back-off is still switched off in 1.38 | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/features/kube_features.go |
| devops#t-res | requests and limits once for the whole Pod: final in 1.38 | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/features/kube_features.go |
| devops#t-crash | "Init:CrashLoopBackOff" | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/printers/internalversion/printers.go |
| devops#t-drain | the column ALLOWED DISRUPTIONS | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/printers/internalversion/printers.go |
| devops#t-drain | drain refuses while DaemonSet Pods are there | holds | https://github.com/kubernetes/kubectl/blob/v0.38.0/pkg/drain/filters.go |
| devops/command  4 | events live one hour (default in the source code) | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/controlplane/apiserver/options/options.go |
| devops#t-config | the kubelet looks for changes every minute | holds | https://github.com/kubernetes/kubernetes/blob/v1.38.0/pkg/kubelet/apis/config/v1beta1/defaults.go |
| devops#t-dfail | "failed to compute cache key" | holds | https://github.com/moby/buildkit/blob/v0.34.0/solver/edge.go |
| devops#t-dfail | "port is already allocated" in the current version | holds | https://github.com/moby/moby/blob/docker-v29.9.2/daemon/libnetwork/portallocator/portallocator.go |
| devops#t-dexit | each start sets the exit code and OOMKilled back | holds | https://github.com/moby/moby/blob/docker-v29.9.2/daemon/container/state.go |
| linux/pattern sometimes/s-restart | Docker keeps the last 256 events | holds | https://github.com/moby/moby/blob/docker-v29.9.2/daemon/events/events.go |
| devops#t-dfail | new installations of Docker 29 use the containerd image store | holds | https://docs.docker.com/engine/storage/containerd/ |
| devops#t-helm | status words deployed, failed, pending-upgrade | holds | https://github.com/helm/helm/blob/main/pkg/release/common/status.go |
| devops#t-helm | rollback without a number goes to the previous release | holds | https://github.com/helm/helm/blob/main/pkg/cmd/rollback.go |
| devops#t-helm | a rollback has no check that stops it while another action is pending | holds | https://github.com/helm/helm/blob/main/pkg/action/rollback.go |
| devops#t-apply | "Saved plan is stale" in 1.17.3 | holds | https://github.com/hashicorp/terraform/blob/v1.17.3/internal/backend/local/backend_local.go |
| devops#t-state | "Error acquiring the state lock" in 1.17.3 | holds | https://github.com/hashicorp/terraform/blob/v1.17.3/internal/command/clistate/state.go |
| devops#t-state | errored.tfstate in the current folder, then state push | holds | https://github.com/hashicorp/terraform/blob/v1.17.3/internal/backend/local/backend_apply.go |
| devops/symptom 22 | state list with no state file prints an error, not an empty list | holds | https://github.com/hashicorp/terraform/blob/v1.17.3/internal/command/state_list.go |
| devops#t-slow | "Cache restored", "Cache not found" | holds | https://github.com/actions/cache/blob/main/src/restoreImpl.ts |
| devops#t-cisecret | the block of pull_request_target began on December 2, 2026 | holds | https://github.blog/changelog/2026-12-02-github-actions-will-block-pull-request-target-by-default-in-affected-public-repo/ |
| devops#t-gha | a pull request made by the built-in bot runs workflows only after approval | holds | https://github.blog/changelog/2026-06-11-bot-created-pull-requests-can-run-workflows-if-approved/ |
| devops#t-slow | the cache of the main branch is read-only for untrusted events; reading still works | holds | https://github.blog/changelog/2026-06-26-read-only-actions-cache-for-untrusted-triggers/ |
| devops#t-ansible | --check --diff --limit HOST | holds | https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html |
| devops#t-gitops | argocd app get NAME | holds | https://argo-cd.readthedocs.io/en/stable/user-guide/commands/argocd_app_get/ |
| devops#t-rounds | the GitLab page changed in November 2026 | holds | https://handbook.gitlab.com/handbook/hiring/interviewing/infrastructure-interview/ |
| devops#t-rounds | Nvidia: five rounds, the no came after the talk about behavior | holds | https://reliabilitywhisperer.substack.com/p/06-2025nvidia-sre-interview-experience |
| devops#t-rounds | Apple 2024: 116 easy and medium puzzles, hundreds of flash cards, SadServers | holds | https://reliabilitywhisperer.substack.com/p/06-2024apple-sre-interview-experience |
| devops#t-rounds | Meta: four weeks alone, then practice interviews | holds | https://reliabilitywhisperer.substack.com/p/2025-meta-from-prep-to-offer-my-meta |
| devops#t-rounds | Google: Linux internals, and the application log was opened too late | holds | a candidate's personal blog, 2022 (no link: the address names a private person) |
| devops#t-coding | Google: line by line, the interviewer asked for a sliding window | holds | the same candidate's blog, 2022 (no link) |
| devops#t-coding | about 32 companies in 2025 | holds | https://reliabilitywhisperer.substack.com/p/the-state-of-sredevops-interviews |
| devops#t-coding | another task after 15 to 20 minutes without progress | holds | https://reliabilitywhisperer.substack.com/p/candidate-evaluation-pesre-coding |
| devops#t-design | Etsy: the platform for an app that already exists | holds | https://reliabilitywhisperer.substack.com/p/2025etsy-sre-2-interview-experience |

## Claims tested offline or calculated

| id | claim in short | result | how |
|---|---|---|---|
| linux#t-exits | exit codes 126, 127, 137, 139 and 143 | holds | bash: not executable, not found, kill -9, -11, -15 |
| linux#t-typels | a pipe returns the code of the last program, with pipefail the error | holds | bash: false \| tee gives 0, with pipefail 1 |
| linux/drill 4 | count the top 10 addresses with awk, sort, uniq -c, sort -rn, head | holds | bash with a small log |
| linux#t-textlogs | uniq -c without sort counts wrong | holds | bash |
| linux/drill 5 | curl prints 000 when no answer comes | holds | curl to a closed port |
| linux/command  3 | bash and /dev/tcp as a port test | holds | bash: a closed port gives "refused" |
| devops#t-script | csv.DictReader: None for a missing field, a list under the key None for extra ones | holds | Python 3 |
| devops#t-script | an open quote gives 0 rows; a big file stops with "field larger than field limit" | holds | Python 3 |
| devops#t-script | three million rows take 1 to 2 seconds and about 15 MB | holds | Python 3: under 2 s, about 17 MB |
| devops#t-git | revert of a merge needs -m 1; a second merge brings only the new commits | holds | git in a scratch folder |
| devops#t-slo | allowed downtime for 99, 99.5, 99.9 and 99.95 percent in 30 days and a year | holds | own arithmetic |
| devops#t-design | a million requests a day are 12 a second; 100 a second are 8.6 million a day | holds | own arithmetic |
| devops#t-scale | 4 Pods at 90 percent with a target of 60 give 6 | holds | own arithmetic with the formula of the documentation |
| devops#t-rollout | with 10 copies at least 8 stay and at most 13 run | holds | own arithmetic with the documented rounding |
| devops/command  1 | every option of the kubectl, docker, gh, git, helm and terraform commands exists | holds | help text of kubectl 1.36, docker 29.9.2, gh and git; saved reference pages for helm and terraform |
| linux/command  1 | every option of the shell commands exists (ss, lsof, journalctl, find, sar, tcpdump, nc and the others) | holds | options of all commands compared with the man pages on man7.org, firewalld.org and debian.org |
| linux#t-dns | Amazon Linux 2023 asks the servers in resolv.conf itself, without a local service in between | holds | package files of release 2023.12.20261219: nsswitch.conf has "files dns myhostname", systemd-resolved ships DNSStubListener=no |
| linux#t-logs | Amazon Linux 2023: journald setting is still auto | holds | package file journald.conf of the same release |
| linux#t-rotate | Amazon Linux 2023: logrotate weekly, 4 old files, date in the name | holds | package file logrotate.conf of the same release |
| linux#t-history | Amazon Linux 2023: sysstat collects every 10 minutes into /var/log/sa | holds | package files of the same release |
| linux#t-userdata | cloud-init status --long prints status, time and detail | holds | package file of cloud-init 22.2.2 of the same release |

## Read, but not possible to check

- Rows about Glassdoor, Blind, Taro and PracHub in devops#t-rounds: these sites refuse automated reading, so nobody opened them.
- Four of the 12 long interview accounts are partly behind a paywall. The counts in devops#t-rounds and devops#t-coding agree with the free part.
- Amazon's page about its assessments (devops#t-ai): the text loads only in a browser.
- The Ubuntu page for dpkg did not answer. The same options were checked in the man page on man7.org.
- What only a real system shows: the output of a real cluster, of Helm and of Terraform (not installed here), and an EC2 instance in emergency mode. These claims were checked in the documentation or in the source code.
- Personal parts of the answers (the owner's own work) are not facts that a page can prove, so they were left alone.

## Parts not reached

- None. The whole input file was read, both halves, with every topic tagged (more) and (less). Commands were compared with the man page or the command reference.
