// Linux interview guide, part 5: troubleshooting scenarios with the order of checks. Original scenarios.
(function () {
  var G = window.INTERVIEW.linux;
  G.scenarioGroups = [
    { id: "access", title: "Getting in" },
    { id: "boot", title: "Boot and disks" },
    { id: "speed", title: "Slow or crashing servers" },
    { id: "service", title: "Services and jobs" },
    { id: "net", title: "Network, names and certificates" },
    { id: "box", title: "Containers and deployments" }
  ];
  G.scenarios = [
    // ------------------------------------------------------------ getting in
    { id: "sc-timeout", group: "access", imp: "more", title: "SSH says \"Connection timed out\"",
      says: "I can't connect to my instance. SSH waits for a long time and then gives up.",
      steps: [
        { do: "Is the instance running, and are the status checks fine?", tells: "If a check failed, go to the scenario about status checks. A CPU at 100 percent can also cause a timeout. [[ec2-status ec2-connecting]]" },
        { do: "Does it have a public IP address, and is it still the same one?", tells: "The address changes after a stop and start, unless it is an Elastic IP. [[ec2-connecting ec2-lifecycle]]" },
        { do: "Does the security group allow port 22 from your address of today?", tells: "Your home or VPN address can change. This is a very common reason. [[ec2-connecting]]" },
        { do: "Does the subnet have a route to an internet gateway?", tells: "Without the route `0.0.0.0/0` to the gateway, nobody outside can connect. [[ec2-connecting v-igw]]" },
        { do: "Does the network ACL allow both directions?", tells: "It needs port 22 in, and ports 1024 to 65535 out for the answers. [[ec2-connecting vpc-nacl]]" },
        { do: "Try from another network, for example a phone hotspot.", cmd: "nc -zv HOST 22", tells: "First allow the address of the hotspot in the security group. If it works there, your company firewall blocks port 22. [[ec2-connecting u-nc2]]" },
        { do: "Does a firewall on the server drop the packets?", tells: "Look through Session Manager. A `DROP` rule gives a timeout. [[kc-sshconn m-iptables]]" }
      ],
      fix: "Mostly: allow your current address in the security group. Or use Session Manager, which needs no open port. [[ssm-sm]]" },

    { id: "sc-refused", group: "access", imp: "more", title: "SSH says \"Connection refused\"",
      says: "It worked yesterday. Today SSH answers at once with: Connection refused.",
      steps: [
        { do: "Is the instance still starting?", tells: "After a boot, it can take a few minutes until SSH answers. Then try again. [[ec2-connecting]]" },
        { do: "Log in another way: Session Manager or the serial console.", tells: "Refused means that you reached the server, so the network is fine. [[kc-sshconn ssm-sm]]" },
        { do: "Is the SSH service running?", cmd: "sudo systemctl status sshd", tells: "Failed or stopped: the log lines show why. On Ubuntu the name is `ssh`, and there `ssh.socket` can hold the port, so check it too. [[m-systemctl v-sshunit u-rel2404]]" },
        { do: "Is there a mistake in its settings?", cmd: "sudo sshd -t", tells: "No output is good. With a mistake, it shows the line. [[m-sshd]]" },
        { do: "On which port does it listen?", cmd: "sudo ss -tlnp | grep -E \":22|ssh\"", tells: "No line: nothing listens on port 22. Another port than 22: somebody changed the settings. [[m-ss]]" },
        { do: "Does a local firewall refuse the connection?", cmd: "sudo iptables -L -n -v", tells: "Look for a rule that rejects port 22. With other tools: `sudo firewall-cmd --list-all`, or `sudo ufw status` on Ubuntu. [[m-iptables x-fwcmd u-ufw]]" }
      ],
      fix: "Correct the settings, start the service, and test a second login before you close the first one." },

    { id: "sc-pubkey", group: "access", imp: "more", title: "SSH says \"Permission denied (publickey)\"",
      says: "I have the right IP address and the key file, but the server does not let me in.",
      steps: [
        { do: "Is it the right user name for this image?", tells: "`ec2-user` on Amazon Linux, `ubuntu` on Ubuntu, `admin` on Debian. [[ec2-connecting]]" },
        { do: "Which key does your computer offer?", cmd: "ssh -v -i key.pem USER@HOST", tells: "Shows each key and the answer of the server. [[m-ssh]]" },
        { do: "Is the key file private?", cmd: "chmod 400 key.pem", tells: "SSH does not use a key file that others can read. [[ec2-connecting]]" },
        { do: "Get in another way and check the rights on the server.", cmd: "sudo ls -ld /home/ec2-user /home/ec2-user/.ssh /home/ec2-user/.ssh/authorized_keys", tells: "700, 700 and 600 are safe. The login user must own all three, and nobody else may write to them. In Session Manager you are `ssm-user`, so write the full path, not `~`. [[ec2-connecting m-sshd ssm-prereq]]" },
        { do: "Do the two halves of the key belong together?", cmd: "ssh-keygen -y -f key.pem", tells: "The result must be in `authorized_keys` on the server. [[t-keygen]]" }
      ],
      fix: "Correct the user name or the rights. If the public key is missing, add it through Session Manager. [[ssm-sm]]" },

    { id: "sc-ssm", group: "access", imp: "more", title: "Session Manager does not show the instance",
      says: "The instance is running, but I can't choose it in Session Manager.",
      steps: [
        { do: "Does the instance have an IAM role for Systems Manager?", tells: "The policy `AmazonSSMManagedInstanceCore` gives the needed rights. [[ssm-prereq ssm-perm]]" },
        { do: "Can it reach the service on port 443?", tells: "It needs a way to the internet, or VPC endpoints for `ssm` and `ssmmessages`. Old agents also need `ec2messages`. If it worked before, start here. [[ssm-trouble ssm-vpce]]" },
        { do: "Is the agent running?", cmd: "sudo systemctl status amazon-ssm-agent", tells: "Use SSH or the serial console for this check. On Ubuntu the name is normally `snap.amazon-ssm-agent.amazon-ssm-agent.service`. [[ssm-trouble y-ssmagentpre]]" },
        { do: "What does the system log say?", tells: "Search for `SSM Agent unable to acquire credentials`. If the line ends with `send request failed`, the agent can't reach the service: check port 443 and the endpoints. If not, check the role and its policy. [[ssm-trouble kc-ssmnot]]" },
        { do: "Is the disk or the memory full?", cmd: "df -h; free -h", tells: "A full server can stop the agent from reporting. [[ssm-trouble]]" }
      ],
      fix: "Add the role or the network way, then restart the agent. AWS also has the runbook `AWSSupport-TroubleshootManagedInstance`. [[kc-ssmnot]]" },

    { id: "sc-locked", group: "access", imp: "less", title: "Locked out after a firewall or SSH change",
      says: "I changed the firewall on the server. Now my session is frozen.",
      steps: [
        { do: "Keep every session that is still open.", tells: "An open session can be the fastest way to undo the change." },
        { do: "Try Session Manager.", cmd: "aws ssm start-session --target INSTANCE_ID", tells: "It does not need port 22. [[ssm-sm t-startsess]]" },
        { do: "Undo the change.", cmd: "sudo firewall-cmd --reload", tells: "In firewalld, this drops every change that was not made permanent. On Ubuntu: `sudo ufw disable`. [[x-fwrun u-ufw]]" },
        { do: "No way in at all? Use the serial console, or a helper instance.", tells: "The serial console works without the network, if it was prepared. [[ec2-serial ec2-serial-access]]" }
      ],
      fix: "Next time: test the settings first, keep a second session open, and make the rule permanent only after a new login works. [[m-sshd x-fwrun]]" },

    // ------------------------------------------------------------ boot and disks
    { id: "sc-check", group: "boot", imp: "more", title: "The instance fails its status check after a reboot",
      says: "I only rebooted the server. Now it shows a failed check, and I can't log in.",
      steps: [
        { do: "Which check failed?", tells: "System: the AWS side, so stop and start the instance. Instance: go on here. A stop erases the instance store and can change the public IP address. [[ec2-status ec2-stopstart]]" },
        { do: "Read the system log, the last lines.", cmd: "aws ec2 get-console-output --instance-id ID --latest --output text", tells: "It shows where the boot stopped. On older types such as T2, leave out `--latest`. [[ec2-trouble-inst v-cliconsole ec2-consoleout]]" },
        { do: "Match the message.", tells: "\"Dependency failed for Local File Systems\": a bad line in fstab. \"Unable to mount root fs\": the kernel or initramfs. \"Out of memory\": not enough memory. [[kc-status kc-emergency kc-panic ec2-trouble-inst]]" },
        { do: "Take a snapshot of the root volume before you repair.", tells: "Then you can always come back to this point. [[kc-status]]" },
        { do: "Repair through the serial console, without a stop. Or stop the instance and use a helper instance in the same Availability Zone.", cmd: "sudo mount -o nouuid /dev/nvme1n1p1 /mnt", tells: "`nouuid` is only for XFS disks. Then correct the file under `/mnt/etc`. [[kc-emergency kc-panic]]" }
      ],
      fix: "Correct the cause, attach the volume again with the same device name, and start. The runbook `AWSSupport-ExecuteEC2Rescue` does many of these steps for you, but not with an encrypted root volume. [[ec2-connecting x-ec2rescue]]" },

    { id: "sc-full", group: "boot", imp: "more", title: "The disk is full",
      says: "The app writes errors: No space left on device.",
      steps: [
        { do: "Which file system is full?", cmd: "df -h", tells: "Look for 100 percent. It can be another disk than you think. [[m-df]]" },
        { do: "What uses the space?", cmd: "sudo du -xh -d 1 / | sort -h | tail", tells: "Start at the folder that `df` shows under `Mounted on`, here `/`. Go into the biggest folder and repeat. [[m-df m-du]]" },
        { do: "Is it the log of systemd, or Docker?", cmd: "journalctl --disk-usage; docker system df", tells: "Two places that grow quietly. [[m-journalctl d-df]]" },
        { do: "Does `du` find much less than `df`?", cmd: "sudo lsof +L1", tells: "A deleted file is still open. Restart the program that holds it. [[m-lsof m-unlink]]" },
        { do: "Does it still work as root?", tells: "ext4 keeps 5 percent for root by default. `df` already shows 100 percent when only this rest is left. [[y-mke2fs]]" },
        { do: "Make space now.", cmd: "sudo journalctl --vacuum-size=200M", tells: "This deletes old journal files, so first save the lines you still need. Then empty a big log with `truncate -s 0 FILE`; its content is gone for good. Do not delete a log that is in use. [[m-journalctl t-truncate m-unlink]]" }
      ],
      fix: "Set up log rotation, grow the volume if the need is real, and add an alarm on `disk_used_percent` with the CloudWatch agent. [[m-logrotate ebs-extend cwagent]]" },

    { id: "sc-inodes", group: "boot", imp: "more", title: "\"No space left on device\", but df shows free space",
      says: "df -h says 40 percent used. Why can't I create a file?",
      steps: [
        { do: "Are the inodes used up?", cmd: "df -i", tells: "`IUse%` at 100: too many files, not too much data. [[m-df]]" },
        { do: "Which folder has so many files?", cmd: "sudo du --inodes -x -d 1 /var | sort -n | tail", tells: "Often sessions, cache or mail. [[m-du]]" },
        { do: "Do you look at the right file system?", cmd: "findmnt -T /tmp", tells: "On Amazon Linux 2023, `/tmp` is in memory and is much smaller than the disk. [[al-tmpfs m-findmnt]]" }
      ],
      fix: "Delete the old small files, and correct the program that makes them. On ext4, a bigger file system also gets more inodes: grow the volume, the partition and the file system. [[y-mke2fs ebs-extend]]" },

    { id: "sc-volume", group: "boot", imp: "less", title: "A new EBS volume is attached, but its folder is empty after a reboot",
      says: "Yesterday the data was there. After the reboot the folder is empty.",
      steps: [
        { do: "Does the server see the disk?", cmd: "lsblk -f", tells: "The disk is there, but the column for the mount is empty: it is not mounted. [[m-lsblk]]" },
        { do: "Is it in the list of mounts?", cmd: "cat /etc/fstab", tells: "No line: somebody mounted it by hand only. [[ebs-using]]" },
        { do: "Did an app write into the empty folder?", tells: "Then there are new files on the root disk, and a mount will hide them. Move them first. [[m-mount]]" },
        { do: "Add a line with UUID and `nofail`, then mount the disk with this line.", cmd: "sudo mount -a; findmnt /data", tells: "The disk is shown: the line also works at the next reboot. [[ebs-using m-findmnt]]" }
      ],
      fix: "The data is not lost. Never run `mkfs` on a disk that may hold data, because it makes a new, empty file system. [[ebs-using]]" },

    { id: "sc-readonly", group: "boot", imp: "less", title: "\"Read-only file system\"",
      says: "Suddenly nothing can be saved, but the disk is not full.",
      steps: [
        { do: "Is it really read-only?", cmd: "findmnt -T /path", tells: "Look for `ro` in the options. [[m-findmnt]]" },
        { do: "Why did the kernel do this?", cmd: "sudo dmesg -T | tail -n 50", tells: "Disk errors: ext4 can switch to read-only to protect the data. [[m-dmesg w-ext4]]" },
        { do: "Is the EBS volume healthy?", tells: "Look at the status of the volume and the attached EBS check. [[y-ebsstatus ec2-status]]" },
        { do: "Take a snapshot before any repair.", tells: "A repair can change the data." },
        { do: "Check the file system while it is not mounted.", tells: "For the root disk, use a helper instance. Use `fsck` for ext4 and `xfs_repair` for XFS, the root disk of Amazon Linux 2023. On XFS, `fsck` does nothing and still reports success. [[x-fsck x-fsckxfs al-gp3]]" }
      ],
      fix: "Repair the file system or restore the last good snapshot. Only then switch it back to writing." },

    { id: "sc-nitro", group: "boot", imp: "less", title: "No boot after a change of the instance type",
      says: "I changed from an old type to a new one, and now it does not start.",
      steps: [
        { do: "Change back to the old type. Does it start?", tells: "Then the disk is fine, and something does not fit the new type. [[kc-nitroboot]]" },
        { do: "Is the setting `enaSupport` switched on for the instance?", tells: "Nitro types need this setting and the network driver. [[kc-nitroboot]]" },
        { do: "Are the network driver (ENA) and the disk driver (NVMe) installed?", tells: "Nitro types need both. [[kc-nitroboot w-resize]]" },
        { do: "Does fstab use device names?", cmd: "cat /etc/fstab", tells: "The names change on Nitro. Use the UUID. [[kc-nitroboot ebs-nvme]]" }
      ],
      fix: "Install the drivers on the old type, correct fstab, then change again. The runbook `AWSSupport-MigrateXenToNitroLinux` helps. [[kc-nitroboot]]" },

    // ------------------------------------------------------------ slow or crashing
    { id: "sc-cpu", group: "speed", imp: "more", title: "The CPU is at 100 percent",
      says: "The website is very slow, and CloudWatch shows 100 percent CPU.",
      steps: [
        { do: "Which process uses the CPU?", cmd: "top", tells: "Press `P`. Look at the user and the command too. [[m-top]]" },
        { do: "What kind of work is it?", tells: "`us` is program work, `sy` is kernel work, `st` is time that the host did not give you. [[m-top]]" },
        { do: "Since when?", tells: "Compare the start in CloudWatch with deployments, traffic and scheduled jobs. [[ec2-metrics]]" },
        { do: "What is it doing?", cmd: "top -H -p PID", tells: "One busy thread: maybe a loop. Many busy threads: maybe just a lot of traffic. [[m-top]]" },
        { do: "Save the log lines and the numbers before you restart it.", tells: "After a restart the evidence is gone." }
      ],
      fix: "Stop a wild job, go back to the last version, or add servers if the traffic is real." },

    { id: "sc-slow", group: "speed", imp: "more", title: "The server is slow, but the CPU is low",
      says: "Everything takes long, even a simple ls. The CPU is at 5 percent.",
      steps: [
        { do: "Is the load high?", cmd: "uptime; nproc", tells: "High load with an idle CPU: tasks wait for something, mostly the disk. [[m-uptime]]" },
        { do: "Is it a T type instance without CPU credits?", cmd: "CloudWatch metric CPUCreditBalance", tells: "In standard mode, an instance without credits gets only its base speed, for example 5 percent on a t3.nano. In unlimited mode it stays fast, but can cost extra. [[ec2-burst w-unlim]]" },
        { do: "Disk or memory?", cmd: "vmstat 1", tells: "`b` and `wa` high: the disk. `si` and `so` high: memory is short, and Linux uses swap. [[m-vmstat]]" },
        { do: "Which disk is slow?", cmd: "iostat -xz 1", tells: "`r_await` and `w_await` show the time per request. [[m-iostat]]" },
        { do: "Did the volume reach a limit?", tells: "gp3 gives 3,000 operations per second as a base. For gp2, look at `BurstBalance`. [[ebs-gp]]" },
        { do: "Is the volume new, from a snapshot?", tells: "The first read of each block is slow. [[ebs-init]]" },
        { do: "Is it really this server?", cmd: "curl -s -o /dev/null -w \"%{time_namelookup} %{time_connect} %{time_starttransfer}\\n\" URL", tells: "Shows if the time goes into DNS, the connection or the answer. [[m-curl]]" }
      ],
      fix: "Move heavy jobs to another time, fix the memory, or give the volume more speed." },

    { id: "sc-vanish", group: "speed", imp: "more", title: "A service stops at night without an error",
      says: "In the morning the app is down. Its log just ends at 03:12.",
      steps: [
        { do: "Find the exact time and the reason that systemd saw.", cmd: "journalctl -u NAME --since yesterday", tells: "Look for `oom-kill`, a signal or an exit code. [[m-journalctl m-systemdexec]]" },
        { do: "Did the whole server restart?", cmd: "uptime -s", tells: "Then the service was maybe never enabled. And the next command needs `-b -1`, because it shows only the time since the last start. [[m-uptime m-systemctl m-journalctl]]" },
        { do: "Was it the OOM killer?", cmd: "sudo journalctl -k | grep -i \"killed process\"", tells: "The line names the process and its memory. [[y-oomkill k-oom]]" },
        { do: "What else ran at that time?", cmd: "systemctl list-timers", tells: "Backups, log rotation and updates run at night. [[m-systemctl m-logrotate u-unattended]]" }
      ],
      fix: "Fix the leak or add memory, set limits for the night job, and use `Restart=on-failure` as a safety net. [[m-systemdservice]]" },

    { id: "sc-hang", group: "speed", imp: "less", title: "Commands such as ls or df hang",
      says: "df never comes back. I can't even stop it.",
      steps: [
        { do: "Which processes are stuck?", cmd: "ps -eo pid,stat,cmd | awk '$2 ~ /^D/'", tells: "State `D`: they wait for a disk or network storage, and normally even `kill -9` has to wait. [[m-ps]]" },
        { do: "Is there a network file system?", cmd: "findmnt -t nfs4,nfs", tells: "Amazon EFS is used through NFS, a network file system. [[m-findmnt t-efsnet]]" },
        { do: "Can the server reach it?", cmd: "nc -zv EFS-HOST 2049", tells: "A timeout: the security group does not allow port 2049. [[t-efs t-efsnet]]" },
        { do: "What does the kernel say?", cmd: "sudo dmesg -T | tail", tells: "Messages about a server that does not answer, or a disk with errors. [[m-dmesg]]" }
      ],
      fix: "Bring the storage back. By default an NFS client tries again without end, so the commands go on when the server answers. [[w-nfs]]" },

    // ------------------------------------------------------------ services and jobs
    { id: "sc-service", group: "service", imp: "more", title: "A service will not start",
      says: "I run systemctl start, and it fails at once.",
      steps: [
        { do: "Read the status and the code.", cmd: "systemctl status NAME", tells: "`203/EXEC`: wrong path or no x. `200/CHDIR`: wrong folder. `217/USER`: the user does not exist. `1`: an error of the app itself. [[m-systemdexec]]" },
        { do: "Read its last log lines.", cmd: "journalctl -u NAME -n 50", tells: "The first error is the important one. [[m-journalctl]]" },
        { do: "Is the port free?", cmd: "sudo ss -tlnp", tells: "Another program on the same port stops it. [[m-ss x-bind]]" },
        { do: "Run the start command by hand, as the user of the service.", cmd: "sudo -u app /full/path/app", tells: "You see the error directly. [[s-sudo]]" },
        { do: "Did somebody change the unit file?", cmd: "sudo systemctl daemon-reload", tells: "Needed after every change of a unit file. [[m-systemctl]]" }
      ],
      fix: "Correct the cause and start it again. After too many failed starts, run `sudo systemctl reset-failed NAME` first. [[m-systemctl]]" },

    { id: "sc-cron", group: "service", imp: "more", title: "A cron job does not run",
      says: "The backup should run at two at night. There is no new file.",
      steps: [
        { do: "Is cron installed and running?", cmd: "systemctl status crond", tells: "Amazon Linux 2023 does not have it by default. On Ubuntu the name is `cron`. [[al-crontimers v-cronfiles]]" },
        { do: "Is the job in the list of the right user?", cmd: "sudo crontab -l -u USER", tells: "Also look into `/etc/crontab` and `/etc/cron.d`. [[m-crontab1 m-cron]]" },
        { do: "Did cron start it?", cmd: "journalctl -u crond --since yesterday", tells: "A line at 02:00: cron did its part, and the script failed. No line: look at the time settings. [[m-journalctl]]" },
        { do: "Which clock does the server use?", cmd: "timedatectl", tells: "Many servers use UTC, so \"two at night\" is another time than yours. [[m-timedatectl]]" },
        { do: "Run it like cron does.", cmd: "env -i HOME=\"$HOME\" LOGNAME=\"$USER\" PATH=/usr/bin:/bin /bin/sh -c '/opt/jobs/backup.sh'", tells: "Do this as the user of the job. `command not found`: use full paths. [[t-env m-crontab5]]" }
      ],
      fix: "Use full paths, write the output to a log with `>> FILE 2>&1`, and add an alarm for a missing result." },

    { id: "sc-denied", group: "service", imp: "more", title: "\"Permission denied\" on a file",
      says: "The file is there, but the app can't read it.",
      steps: [
        { do: "Which user does the app run as?", cmd: "ps -o user,cmd -p PID", tells: "It is often another user than you think. [[m-ps]]" },
        { do: "Check the whole path.", cmd: "namei -l /path/to/file", tells: "The first folder without `x` for this user blocks everything below it. [[m-namei m-pathres]]" },
        { do: "Test as this user.", cmd: "sudo -u app cat /path/to/file", tells: "A clear yes or no. [[s-sudo]]" },
        { do: "The rights are fine? Look at the extra security layer.", cmd: "getenforce; sudo ausearch -m avc -ts recent", tells: "On Amazon Linux: `Enforcing` and a denial at the same time mean that SELinux is the reason. `Permissive`, the default on 2023, only logs. On Ubuntu, `sudo dmesg | grep DENIED` shows AppArmor. [[x-getenforce x-ausearch al-selinux u-apparmor]]" },
        { do: "It is a program that can't start?", cmd: "findmnt -T /path/to/file", tells: "The option `noexec` forbids programs on this disk. [[m-execve m-findmnt]]" }
      ],
      fix: "Give the right owner or group, or the one missing `x`. Never 777. [[m-chmod m-chown]]" },

    { id: "sc-port", group: "service", imp: "less", title: "\"Address already in use\"",
      says: "My app does not start, because the port is taken.",
      steps: [
        { do: "Who has the port?", cmd: "sudo ss -tlnp | grep :8080", tells: "The name and PID of the program. [[m-ss]]" },
        { do: "Which service does this process belong to?", cmd: "systemctl status PID", tells: "systemd also takes a PID and shows its unit. [[m-systemctl]]" },
        { do: "Is it an old copy of the same app, or a container?", cmd: "docker ps", tells: "The column `PORTS` shows published ports. [[d-ps]]" },
        { do: "Stop it in the clean way.", cmd: "sudo systemctl stop NAME", tells: "If you only kill it, systemd may start it again. [[m-systemdservice]]" }
      ],
      fix: "Decide which of the two may use the port, and disable the other one." },

    { id: "sc-userdata", group: "service", imp: "more", title: "The user data script did not work",
      says: "My new instance is running, but nothing is installed.",
      steps: [
        { do: "Did cloud-init finish?", cmd: "cloud-init status --long", tells: "`running`: wait. `error`: read the details. `done` does not prove that every command worked. [[s-cloudinit s-cloudfail]]" },
        { do: "Read the output of the script.", cmd: "sudo tail -n 100 /var/log/cloud-init-output.log", tells: "Find the first error. [[ec2-userdata]]" },
        { do: "Does the script start with `#!/bin/bash`?", tells: "Without this line it does not run. [[ec2-userdata]]" },
        { do: "Did you only change it and start the instance again?", tells: "It runs at the first boot only. [[ec2-userdata kc-userdata]]" },
        { do: "Does a command wait for an answer?", tells: "Nobody can type yes. Use an option such as `-y`. [[ec2-userdata]]" },
        { do: "Did the server have what it needed?", tells: "A way out for downloads, and a role for AWS commands. [[ec2-userdata]]" }
      ],
      fix: "Correct the script and launch a new instance, so that you test the whole way." },

    { id: "sc-nochange", group: "service", imp: "less", title: "\"I changed the setting, but nothing happens\"",
      says: "The new value is in the file. The app still uses the old one.",
      steps: [
        { do: "Is it the file that the service reads?", cmd: "systemctl cat NAME", tells: "The start command often names the config file. [[m-systemctl]]" },
        { do: "Did the service read it again?", cmd: "systemctl status NAME", tells: "The line `Active` shows since when it runs. Started before your change: restart or reload it. [[m-systemctl]]" },
        { do: "Was it the unit file?", cmd: "sudo systemctl daemon-reload", tells: "Then systemd must read it again too. [[m-systemctl]]" },
        { do: "Does another place win?", tells: "An environment variable or an override file can be stronger. `systemctl cat` shows overrides. [[m-systemctl]]" },
        { do: "Is the app in a container?", tells: "If the file was copied into the image, build a new image and replace the container. If it comes from the host (`docker inspect NAME`, part `Mounts`), restart the container. [[d-image d-bind]]" }
      ],
      fix: "Change the right file, reload the service, and check the result as the user sees it." },

    { id: "sc-dnf", group: "service", imp: "less", title: "dnf says \"Nothing to do\", but there are updates",
      says: "The security team says that my Amazon Linux 2023 server is old. dnf finds nothing.",
      steps: [
        { do: "Which release is it?", cmd: "cat /etc/os-release", tells: "Amazon Linux 2023 stays on one release until you choose another one. [[al-determ al-osrel]]" },
        { do: "Is there a newer release?", cmd: "sudo dnf check-release-update", tells: "Lists the newer versions. [[al-determ-usage]]" },
        { do: "Move to it.", cmd: "sudo dnf upgrade --releasever=VERSION", tells: "Try it on one test server first. [[al-determ-usage]]" },
        { do: "Reboot at a planned time.", cmd: "uname -r", tells: "A new kernel is used only after a reboot. [[m-uname al-kernelupd]]" }
      ],
      fix: "Explain to the customer that this lock is on purpose: all servers get the same, tested versions. [[al-determ]]" },

    // ------------------------------------------------------------ network
    { id: "sc-db", group: "net", imp: "more", title: "The app can't reach the database",
      says: "After the deployment the app shows: could not connect to server.",
      steps: [
        { do: "Read the exact error.", tells: "Name not found, timeout, refused and wrong password are four different problems." },
        { do: "Does the name work on the app server?", cmd: "getent hosts DBHOST", tells: "No address: DNS, or a typing mistake in the settings. [[x-getent]]" },
        { do: "Is the port open from here?", cmd: "nc -zv DBHOST 5432", tells: "Test from the app server, not from your laptop. [[u-nc2]]" },
        { do: "Timeout?", tells: "Mostly the security group of the database. It must allow the app servers. [[rds-connect]]" },
        { do: "Refused?", tells: "The database does not run, or it listens only on its own local address. [[pg-start]]" },
        { do: "\"Password authentication failed\" or \"no pg_hba.conf entry\"?", tells: "The network is fine. The user, the password or the access rule is wrong. [[pg-errors]]" }
      ],
      fix: "Correct the layer that failed. If the error is \"too many clients\", look at the connection pool. [[pg-conn]]" },

    { id: "sc-dns", group: "net", imp: "more", title: "Names do not work, IP addresses do",
      says: "curl says: Could not resolve host.",
      steps: [
        { do: "One name or all names?", cmd: "getent hosts aws.amazon.com", tells: "Only one: its DNS record. All: the settings of this server. [[x-getent]]" },
        { do: "Which DNS server is used?", cmd: "resolvectl status", tells: "In a VPC it is normally the Amazon DNS server. [[m-resolvectl vpc-dns]]" },
        { do: "Ask the Amazon DNS server directly.", cmd: "dig @169.254.169.253 NAME", tells: "It answers: your server asks another DNS server that is wrong or down. Look at its settings and at the DHCP options of the VPC. [[vpc-dns kc-dns]]" },
        { do: "Is there an old line in the hosts file?", cmd: "cat /etc/hosts", tells: "This file is read before DNS. [[u-netcfg]]" },
        { do: "Is DNS switched on for the VPC?", tells: "The setting is called `enableDnsSupport`. [[vpc-dns]]" }
      ],
      fix: "Put the DNS server into the settings of systemd-resolved, not into `/etc/resolv.conf`. [[kc-dns]]" },

    { id: "sc-502", group: "net", imp: "more", title: "The website shows \"502 Bad Gateway\"",
      says: "The page worked this morning. Now users see 502.",
      steps: [
        { do: "Who sends the 502?", tells: "The web server or load balancer is alive, but the app behind it gave no good answer. [[elb-trouble]]" },
        { do: "Read the error log of the web server.", cmd: "sudo tail -n 50 /var/log/nginx/error.log", tells: "`Connection refused` to the app: the app is down. [[t-ngxbeg]]" },
        { do: "Is the app running, and since when?", cmd: "systemctl status NAME", tells: "For a container: `docker ps -a`. [[m-systemctl d-ps]]" },
        { do: "Does it listen where the web server looks for it?", cmd: "sudo ss -tlnp", tells: "Compare the port with the settings of the web server. [[m-ss]]" },
        { do: "Is it 504 instead?", tells: "504 means no answer in time. The app is too slow, or the load balancer can't connect to it: check the security group and the network ACL. [[elb-trouble]]" }
      ],
      fix: "Bring the app back first. Then read its log to find out why it stopped." },

    { id: "sc-target", group: "net", imp: "more", title: "The load balancer says the server is unhealthy, but the app works",
      says: "On the server, curl shows the page. The target group shows: unhealthy.",
      steps: [
        { do: "Read the reason in the target group.", tells: "\"Health checks failed with these codes\" or \"Request timed out\" lead to different places. [[elb-health]]" },
        { do: "Ask for the page as the load balancer does.", cmd: "curl -i http://PRIVATE-IP:8080/health", tells: "Use the private IP address, not `localhost`. The answer must be code 200 by default. A redirect (301 or 302) counts as a failure. [[elb-health elb-trouble]]" },
        { do: "Does the security group of the server allow the load balancer?", tells: "On the port of the health check. If not: a timeout. [[elb-trouble]]" },
        { do: "Does the app listen for other machines?", cmd: "sudo ss -tlnp", tells: "`127.0.0.1` is not enough. [[m-ip7 m-ss]]" }
      ],
      fix: "Correct the path, the port, the code or the security group. If the page is slow, use a simpler page or a longer timeout. If Auto Scaling replaces servers that are still starting, make its health check grace period longer. [[elb-health elb-trouble w-asgsusp]]" },

    { id: "sc-private", group: "net", imp: "less", title: "A private server can't download updates",
      says: "dnf update hangs and then gives a timeout.",
      steps: [
        { do: "Name or connection?", cmd: "curl -m 5 -v https://aws.amazon.com/", tells: "Shows if it stops at the name or at the connection. [[m-curl]]" },
        { do: "Does the subnet have a way out?", tells: "A private subnet needs a route to a NAT gateway. [[vpc-nat]]" },
        { do: "Does the security group allow outgoing traffic on port 443?", tells: "Check the network ACL too, in both directions. [[w-yum vpc-nacl]]" },
        { do: "Is it only for Amazon Linux packages?", tells: "They are stored in S3. A gateway endpoint for S3 is enough, without internet. [[w-yum]]" }
      ],
      fix: "Add the route to a NAT gateway, or the S3 endpoint." },

    { id: "sc-clock", group: "net", imp: "less", title: "The clock is wrong",
      says: "AWS commands say \"Signature expired\", and HTTPS says that a certificate is not valid yet.",
      steps: [
        { do: "Which time does the server have?", cmd: "date -u", tells: "Compare it with your own clock, in UTC. AWS refuses requests with an old time. [[w-sigv4]]" },
        { do: "Is the clock synchronized?", cmd: "timedatectl", tells: "`System clock synchronized: no` is the reason. [[m-timedatectl]]" },
        { do: "Which time servers are used?", cmd: "chronyc sources -v", tells: "On EC2, the Amazon time service is `169.254.169.123`. `*` marks the one in use. No `chronyc` on Ubuntu? Use `timedatectl timesync-status`. [[y-ec2ntp s-chrony m-timedatectl]]" }
      ],
      fix: "Start the time service and check it again. Then find out who stopped it. [[y-ec2ntp]]" },

    { id: "sc-cert", group: "net", imp: "less", title: "The browser warns about the certificate",
      says: "Since today the browser says that the website is not safe.",
      steps: [
        { do: "Read the message.", tells: "Expired, wrong name and unknown issuer are three different problems. In curl, all give exit code 60. [[m-curl]]" },
        { do: "Which certificate does the server really send?", cmd: "openssl s_client -connect HOST:443 -servername HOST </dev/null | openssl x509 -noout -subject -dates -ext subjectAltName", tells: "All names that the certificate is valid for, and the first and last valid day. [[y-openssl t-x509]]" },
        { do: "Was it renewed, but the server still sends the old one?", tells: "The web server reads the file at start. Reload it. [[t-ngxctl]]" },
        { do: "Where does HTTPS end?", tells: "With a load balancer, the certificate is on the load balancer, not on the server." },
        { do: "Only one computer has the problem?", cmd: "date", tells: "Its clock can be wrong." }
      ],
      fix: "Install the right certificate, reload, and add an alarm some weeks before the last day." },

    // ------------------------------------------------------------ containers
    { id: "sc-loop", group: "box", imp: "more", title: "A container keeps restarting",
      says: "docker ps always shows: Up 5 seconds.",
      steps: [
        { do: "Which exit code?", cmd: "docker ps -a", tells: "The status `Restarting (1)` shows the code in brackets. [[d-ps]]" },
        { do: "What did it say last?", cmd: "docker logs --tail 50 NAME", tells: "Mostly a missing setting, or a database that it can't reach. [[d-logs]]" },
        { do: "Was it killed for memory?", cmd: "docker inspect -f \"{{.State.OOMKilled}} {{.RestartCount}}\" NAME", tells: "`true`: more memory, or find the leak. Read it while the status is `Restarting`, because a new start sets it back to `false`. [[w-swagger d-restart]]" },
        { do: "No useful log? Start the image with a shell.", cmd: "docker run --rm -it --entrypoint sh IMAGE", tells: "Run the start command by hand and read the error. [[d-runcli]]" },
        { do: "What changed?", tells: "A new image, a new variable, or a new version of a base image. Go back to the last good tag." }
      ],
      fix: "Correct the setting or the image. The restart policy only repeats the start; it does not repair anything. [[d-restart]]" },

    { id: "sc-arch", group: "box", imp: "less", title: "The image works on the laptop but not on the server",
      says: "On my laptop the container is fine. On EC2 it says: exec format error.",
      steps: [
        { do: "Which CPU type does each side have?", cmd: "uname -m", tells: "`x86_64` and `aarch64` (Arm) are different. [[m-uname]]" },
        { do: "For which CPU type is the image?", cmd: "docker image inspect -f \"{{.Architecture}}\" IMAGE", tells: "`amd64` fits `x86_64`, and `arm64` fits `aarch64`. [[w-swagger d-multiplat]]" },
        { do: "The types are the same? Look at the start script.", cmd: "head -n 1 start.sh", tells: "A missing first line such as `#!/bin/sh` gives the same error. [[m-execve]]" }
      ],
      fix: "Build for the right type: `docker buildx build --platform linux/amd64 -t NAME .` for a normal server, and `linux/arm64` for Graviton. [[d-multiplat]]" }
  ];
})();
