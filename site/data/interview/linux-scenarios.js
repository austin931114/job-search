// Linux interview guide, part 5: troubleshooting scenarios with the order of checks. Original scenarios.
// sim: true makes a simulation. Its outputs (code) were recorded on practice servers with Amazon Linux 2023 and Ubuntu 24.04 and only shortened.
(function () {
  var G = window.INTERVIEW.linux;
  G.scenarioGroups = [
    { id: "access", title: "Getting in" },
    { id: "boot", title: "Boot and disks" },
    { id: "speed", title: "Slow or crashing servers" },
    { id: "service", title: "Services and jobs" },
    { id: "net", title: "Network, names and certificates" },
    { id: "box", title: "Containers and deployments" },
    { id: "sim", title: "Simulations: practice like in the interview" }
  ];
  G.scenarios = [
    // ------------------------------------------------------------ getting in
    { id: "sc-timeout", group: "access", imp: "more", title: "SSH says \"Connection timed out\"",
      says: "I can't connect to my instance. SSH waits for a long time and then gives up.",
      steps: [
        { do: "Is the instance running, and are the status checks fine?", tells: "If a check failed, start with that check, because the operating system may not be up. A CPU at 100 percent can also cause a timeout. [[ec2-status ec2-connecting]]" },
        { do: "Does it have a public IP address, and is it still the same one?", tells: "The address changes after a stop and start, unless it is an Elastic IP. [[ec2-connecting ec2-lifecycle]]" },
        { do: "Does the security group allow port 22 from your address of today?", tells: "Your home or VPN address can change. This is a very common reason. [[ec2-connecting]]" },
        { do: "Does the subnet have a route to an internet gateway?", tells: "Without the route `0.0.0.0/0` to the gateway, nobody outside can connect. [[ec2-connecting v-igw]]" },
        { do: "Does the network ACL allow both directions?", tells: "It needs port 22 in, and ports 1024 to 65535 out for the answers. [[ec2-connecting vpc-nacl]]" },
        { do: "Try from another network, for example a phone hotspot.", cmd: "nc -zv HOST 22", tells: "First allow the address of the hotspot in the security group. If it works there, your company firewall blocks port 22. [[ec2-connecting u-nc2]]" },
        { do: "Does a firewall on the server drop the packets?", tells: "Look through Session Manager. A `DROP` rule gives a timeout. [[kc-sshconn m-iptables]]" }
      ],
      cause: "Most often, the security group still allows an old address of yours, not the one you have today.",
      proof: "The rule for port 22 names another address than the one you have now. And SSH gets no answer at all, so something on the way drops the packets.",
      fix: "Mostly: allow your current address in the security group. Or use Session Manager, which needs no open port. [[ssm-sm]]",
      tell: "Your server runs fine. Its firewall only lets in the address you had before, and yours has changed. Please allow the new one in the security group, then try again." },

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
      cause: "The server answers, but SSH isn't running on it, often because of a mistake in its settings.",
      proof: "`systemctl status sshd` shows failed or stopped, `sudo sshd -t` names the wrong line, and `ss -tlnp` has no line for port 22.",
      fix: "Correct the settings, start the service, and test a second login before you close the first one.",
      tell: "Your server is up, and the network is fine. Only the login service didn't start, because of a mistake in its settings. We go in through Session Manager, correct that line and start it again." },

    { id: "sc-pubkey", group: "access", imp: "more", title: "SSH says \"Permission denied (publickey)\"",
      says: "I have the right IP address and the key file, but the server does not let me in.",
      steps: [
        { do: "Is it the right user name for this image?", tells: "`ec2-user` on Amazon Linux, `ubuntu` on Ubuntu, `admin` on Debian. [[ec2-connecting]]" },
        { do: "Which key does your computer offer?", cmd: "ssh -v -i key.pem USER@HOST", tells: "Shows each key and the answer of the server. [[m-ssh]]" },
        { do: "Is the key file private?", cmd: "chmod 400 key.pem", tells: "SSH does not use a key file that others can read. [[ec2-connecting]]" },
        { do: "Get in another way and check the rights on the server.", cmd: "sudo ls -ld /home/ec2-user /home/ec2-user/.ssh /home/ec2-user/.ssh/authorized_keys", tells: "700, 700 and 600 are safe. The login user must own all three, and nobody else may write to them. In Session Manager you are `ssm-user`, so write the full path, not `~`. [[ec2-connecting m-sshd ssm-prereq]]" },
        { do: "Do the two halves of the key belong together?", cmd: "ssh-keygen -y -f key.pem", tells: "The result must be in `authorized_keys` on the server. [[t-keygen]]" }
      ],
      cause: "The server doesn't accept this key for this user name. Most often the name is wrong, or the public key isn't on the server.",
      proof: "`ssh -v` shows which key your computer offers and that the server says no. The line from `ssh-keygen -y -f key.pem` must stand in `authorized_keys`.",
      fix: "Correct the user name or the rights. If the public key is missing, add it through Session Manager. [[ssm-sm]]",
      tell: "The connection works, but the server doesn't accept this key for this name. On Amazon Linux the name is `ec2-user`, on Ubuntu it's `ubuntu`. Please try that first. If it still says no, we add your key again through Session Manager." },

    { id: "sc-ssm", group: "access", imp: "more", title: "Session Manager does not show the instance",
      says: "The instance is running, but I can't choose it in Session Manager.",
      steps: [
        { do: "Does the instance have an IAM role for Systems Manager?", tells: "The policy `AmazonSSMManagedInstanceCore` gives the needed rights. [[ssm-prereq ssm-perm]]" },
        { do: "Can it reach the service on port 443?", tells: "It needs a way to the internet, or VPC endpoints for `ssm` and `ssmmessages`. Old agents also need `ec2messages`. If it worked before, start here. [[ssm-trouble ssm-vpce]]" },
        { do: "Is the agent running?", cmd: "sudo systemctl status amazon-ssm-agent", tells: "Use SSH or the serial console for this check. On Ubuntu the name is normally `snap.amazon-ssm-agent.amazon-ssm-agent.service`. [[ssm-trouble y-ssmagentpre]]" },
        { do: "What does the system log say?", tells: "Search for `SSM Agent unable to acquire credentials`. If the line ends with `send request failed`, the agent can't reach the service: check port 443 and the endpoints. If not, check the role and its policy. [[ssm-trouble kc-ssmnot]]" },
        { do: "Is the disk or the memory full?", cmd: "df -h; free -h", tells: "A full server can stop the agent from reporting. [[ssm-trouble]]" }
      ],
      cause: "The agent on the server can't report to Systems Manager. It has no role, or no way to the service on port 443.",
      proof: "The log of the agent says `unable to acquire credentials`. If the line ends with `send request failed`, it is the network. If not, it is the role.",
      fix: "Add the role or the network way, then restart the agent. AWS also has the runbook `AWSSupport-TroubleshootManagedInstance`. [[kc-ssmnot]]",
      tell: "Your server runs, but it can't talk to Systems Manager. Please attach a role with the policy `AmazonSSMManagedInstanceCore`, and check that the server can go out on port 443. Then restart the agent, and the server shows up." },

    { id: "sc-locked", group: "access", imp: "less", title: "Locked out after a firewall or SSH change",
      says: "I changed the firewall on the server. Now my session is frozen.",
      steps: [
        { do: "Keep every session that is still open.", tells: "An open session can be the fastest way to undo the change." },
        { do: "Try Session Manager.", cmd: "aws ssm start-session --target INSTANCE_ID", tells: "It does not need port 22. [[ssm-sm t-startsess]]" },
        { do: "Undo the change.", cmd: "sudo firewall-cmd --reload", tells: "In firewalld, this drops every change that was not made permanent. On Ubuntu: `sudo ufw disable`. [[x-fwrun u-ufw]]" },
        { do: "No way in at all? Use the serial console, or a helper instance.", tells: "The serial console works without the network, if it was prepared. [[ec2-serial ec2-serial-access]]" }
      ],
      cause: "The new firewall rule shuts out SSH, and your own session with it.",
      proof: "Session Manager still gets in, because it doesn't use port 22. And SSH works again as soon as the change is undone.",
      fix: "Go in through Session Manager or the serial console, and undo the change. Next time: test the settings first, keep a second session open, and make the rule permanent only after a new login works. [[m-sshd x-fwrun]]",
      tell: "Your server is fine, and your data is safe. The new rule also shut out SSH. We can still get in through Session Manager and take it back. Next time, keep a second session open until a new login works." },

    // ------------------------------------------------------------ boot and disks
    { id: "sc-check", group: "boot", imp: "more", title: "The instance fails its status check after a reboot",
      says: "I only rebooted the server. Now it shows a failed check, and I can't log in.",
      steps: [
        { do: "Which check failed?", tells: "System: the AWS side, so stop and start the instance. Instance: go on here. A stop erases the instance store and can change the public IP address. [[ec2-status ec2-stopstart]]" },
        { do: "Read the system log, the last lines.", cmd: "aws ec2 get-console-output --instance-id ID --latest --output text", tells: "It shows where the boot stopped. On older types such as T2, leave out `--latest`. [[ec2-trouble-inst v-cliconsole ec2-consoleout]]" },
        { do: "Match the message.", tells: "\"Dependency failed for Local File Systems\": a bad line in fstab. \"Unable to mount root fs\": the kernel or initramfs. \"Out of memory\": not enough memory. [[kc-status kc-emergency kc-panic ec2-trouble-inst]]" },
        { do: "Take a snapshot of the root volume before you repair.", tells: "Then you can always come back to this point. [[kc-status]]" },
        { do: "Repair through the serial console, if it is switched on. On Amazon Linux, root also needs a password. Or stop the instance and use a helper instance in the same Availability Zone.", cmd: "sudo mount -o nouuid /dev/nvme1n1p1 /mnt", tells: "`nouuid` is only for XFS disks. Then correct the file under `/mnt/etc`. [[kc-emergency kc-panic]]" }
      ],
      cause: "The server stopped in the middle of its start, most often because of a wrong line in `/etc/fstab`.",
      proof: "The last lines of the system log. `Dependency failed for Local File Systems` means fstab, and `Unable to mount root fs` means the kernel or its initramfs.",
      fix: "Correct the cause, attach the volume again with the same device name, and start. The runbook `AWSSupport-ExecuteEC2Rescue` does many of these steps for you, but not with an encrypted root volume. [[ec2-connecting x-ec2rescue]]",
      tell: "Your server stopped while it was starting, and the log shows where. Your data is still on the volume. Please take a snapshot first. Then we repair that line and start the server again." },

    { id: "sc-restarted", group: "boot", imp: "more", title: "The server restarted at night, and nobody did it",
      says: "Our server restarted at 3:12 last night. Nobody touched it. We need the reason.",
      first: "Is it still the same instance ID? In an Auto Scaling group it may be a new server. Did you plan updates or a backup for this time?",
      ex: { label: "What `last -x reboot shutdown` showed on a practice server. The newest line is at the top.", code: "after a clean stop:\nreboot    system boot\nshutdown  system down\nreboot    system boot\n\nafter a hard stop (no shutdown line):\nreboot    system boot\nreboot    system boot" },
      steps: [
        { do: "When exactly did it restart?", cmd: "journalctl --list-boots", tells: "One line for each boot, with the time of its first and last message. Only one boot? Then this is a new server, or the old journal is gone. [[m-journalctl m-journaldconf]]" },
        { do: "Clean stop or not? Read the last lines before the restart.", cmd: "journalctl -b -1 -n 50", tells: "Clean stop: you see how the services are stopped, one after another. Not clean: the log just ends in the middle of normal work. It can be a crash, a broken host, or a forced stop. The last 5 minutes can be missing. [[m-journalctl m-journaldconf]]" },
        { do: "Check it in a second place.", cmd: "last -x reboot shutdown | head", tells: "The newest line is at the top. Under each `reboot` there should be a `shutdown`. If it is missing, the server did not stop cleanly. Ubuntu 26.04 and Debian 13 come without `last`. The package `wtmpdb` brings it back, but it may not know older restarts, so rely on the journal there. [[f-rhreboot u-wtmpdb u-debian13]]" },
        { do: "In both cases, look at AWS first.", tells: "The AWS Health Dashboard shows planned maintenance and problems with the host. The metric `StatusCheckFailed_System` shows if the host failed at this time. AWS can move an instance from a broken host to a healthy one. For the server this looks like a sudden restart. [[f-kcreboot ec2-recover]]" },
        { do: "A clean stop: who gave the order?", tells: "Inside: a person, a script, or automatic updates. From outside: Systems Manager after a patch, or a call in CloudTrail. A forced stop is a call there, too. Search for `RebootInstances`, `StopInstances` and `CreateImage`, because making an image restarts the instance by default. [[f-kcreboot u-unattended f-patchreboot y-cloudtrail]]" },
        { do: "Not clean, and AWS was fine: was it the kernel?", tells: "Look for `Kernel panic` in the system log, and at memory and CPU in the minutes before. If kdump was set up, there is also a memory dump, often in `/var/crash`. [[ec2-trouble-inst n-ec2diag f-ubkdump]]" }
      ],
      cause: "The host under the server failed, and AWS moved the server to a healthy one.",
      proof: "`journalctl` ends in the middle of normal work, `last -x` has no `shutdown` line, and AWS reports a problem with the host for that minute.",
      fix: "Keep the journal on the disk or send it to CloudWatch Logs, so that the next restart leaves a trace. Check that every service is `enabled`, so that it comes back by itself. If one restart must not stop the business, use two servers. [[m-journaldconf m-systemctl]]",
      tell: "The log ends in the middle of normal work. At that minute, AWS reports a problem with the host and moved your server to a healthy one. CloudTrail shows no order to stop or restart it. Your EBS volumes are still attached. What was only in memory is lost, so please check your application. I recommend an alarm for this case, and a second server." },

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
      cause: "Something filled the disk: most often logs, old Docker data, or a deleted file that a program still has open.",
      proof: "`df -h` shows the full disk, and `du` shows the biggest folder. If `du` finds much less than `df`, `lsof +L1` shows the deleted file.",
      fix: "Make space first: delete old journal files, or restart the program that holds the deleted file. Set up log rotation, grow the volume if the need is real, and add an alarm on `disk_used_percent` with the CloudWatch agent. [[m-logrotate ebs-extend cwagent]]",
      tell: "The disk is full, so the app can't write anything. An old log took most of the space. We've made room, and the app works again. I suggest an alarm, so you hear about it earlier next time." },

    { id: "sc-inodes", group: "boot", imp: "more", title: "\"No space left on device\", but df shows free space",
      says: "df -h says 40 percent used. Why can't I create a file?",
      steps: [
        { do: "Are the inodes used up?", cmd: "df -i", tells: "`IUse%` at 100: too many files, not too much data. [[m-df]]" },
        { do: "Which folder has so many files?", cmd: "sudo du --inodes -x -d 1 /var | sort -n | tail", tells: "Often sessions, cache or mail. [[m-du]]" },
        { do: "Do you look at the right file system?", cmd: "findmnt -T /tmp", tells: "On Amazon Linux 2023, `/tmp` is in memory and is much smaller than the disk. [[al-tmpfs m-findmnt]]" }
      ],
      cause: "There are too many small files, so the file system has no inodes left. The space itself is fine.",
      proof: "`df -i` shows `IUse%` at 100, while `df -h` shows free space.",
      fix: "Delete the old small files, and correct the program that makes them. On ext4, a bigger file system also gets more inodes: grow the volume, the partition and the file system. [[y-mke2fs ebs-extend]]",
      tell: "Your disk has space, but it can only hold a certain number of files, and that number is reached. One folder has a huge number of small ones. We delete the old files, and then we correct the program that makes them." },

    { id: "sc-volume", group: "boot", imp: "less", title: "A new EBS volume is attached, but its folder is empty after a reboot",
      says: "Yesterday the data was there. After the reboot the folder is empty.",
      steps: [
        { do: "Does the server see the disk?", cmd: "lsblk -f", tells: "The disk is there, but the column for the mount is empty: it is not mounted. [[m-lsblk]]" },
        { do: "Is it in the list of mounts?", cmd: "cat /etc/fstab", tells: "No line: somebody mounted it by hand only. [[ebs-using]]" },
        { do: "Did an app write into the empty folder?", tells: "Then there are new files on the root disk, and a mount will hide them. Move them first. [[m-mount]]" },
        { do: "Add a line with UUID and `nofail`, then mount the disk with this line.", cmd: "sudo mount -a; findmnt /data", tells: "The disk is shown: the line also works at the next reboot. [[ebs-using m-findmnt]]" }
      ],
      cause: "The disk isn't mounted after the reboot, because it has no line in `/etc/fstab`. The data is still on it.",
      proof: "`lsblk -f` shows the disk without a mount point, and `/etc/fstab` has no line for it.",
      fix: "Add a line with the UUID and `nofail`, then run `sudo mount -a`. The data is not lost. Never run `mkfs` on a disk that may hold data, because it makes a new, empty file system. [[ebs-using]]",
      tell: "Your data isn't lost. The disk is still there, but after the reboot nobody connected it to the folder. We add one line to the settings, and from then on it comes back by itself." },

    { id: "sc-readonly", group: "boot", imp: "less", title: "\"Read-only file system\"",
      says: "Suddenly nothing can be saved, but the disk is not full.",
      steps: [
        { do: "Is it really read-only?", cmd: "findmnt -T /path", tells: "Look for `ro` in the options. [[m-findmnt]]" },
        { do: "Why did the kernel do this?", cmd: "sudo dmesg -T | tail -n 50", tells: "Disk errors: ext4 can switch to read-only to protect the data. [[m-dmesg w-ext4]]" },
        { do: "Is the EBS volume healthy?", tells: "Look at the status of the volume and the attached EBS check. [[y-ebsstatus ec2-status]]" },
        { do: "Take a snapshot before any repair.", tells: "A repair can change the data." },
        { do: "Check the file system while it is not mounted.", tells: "For the root disk, use a helper instance. Use `fsck` for ext4 and `xfs_repair` for XFS, the root disk of Amazon Linux 2023. On XFS, `fsck` does nothing and still reports success. [[x-fsck x-fsckxfs al-gp3]]" }
      ],
      cause: "The kernel found errors on the disk and switched it to read-only, to protect the data.",
      proof: "`findmnt` shows `ro`, and `dmesg` has the disk errors from just before.",
      fix: "Repair the file system or restore the last good snapshot. Only then switch it back to writing.",
      tell: "The server found errors on the disk and stopped all writing, so that nothing gets damaged. Please take a snapshot first. Then we repair the disk, or we go back to the last good snapshot." },

    { id: "sc-nitro", group: "boot", imp: "less", title: "No boot after a change of the instance type",
      says: "I changed from an old type to a new one, and now it does not start.",
      steps: [
        { do: "Change back to the old type. Does it start?", tells: "Then the disk is fine, and something does not fit the new type. [[kc-nitroboot]]" },
        { do: "Is the setting `enaSupport` switched on for the instance?", tells: "Nitro types need this setting and the network driver. [[kc-nitroboot]]" },
        { do: "Are the network driver (ENA) and the disk driver (NVMe) installed?", tells: "Nitro types need both. [[kc-nitroboot w-resize]]" },
        { do: "Does fstab use device names?", cmd: "cat /etc/fstab", tells: "The names change on Nitro. Use the UUID. [[kc-nitroboot ebs-nvme]]" }
      ],
      cause: "The new type needs drivers for the network and the disk that this system doesn't have, or fstab uses device names that have changed.",
      proof: "On the old type it starts again. There you see that `enaSupport` is off, that a driver is missing, or that `/etc/fstab` has names such as `/dev/xvdf` instead of UUIDs.",
      fix: "Install the drivers on the old type, correct fstab, then change again. The runbook `AWSSupport-MigrateXenToNitroLinux` helps. [[kc-nitroboot]]",
      tell: "Your server and its data are fine. The new type has newer hardware, and your system doesn't have the drivers for it yet. Please change back to the old type. We install them there, and then you can change again." },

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
      cause: "One process uses all the CPU: a job that runs wild, a bad release, or simply more visitors.",
      proof: "`top` names the process. In CloudWatch, the rise starts together with a deployment, a scheduled job or the traffic.",
      fix: "Stop a wild job, go back to the last version, or add servers if the traffic is real.",
      tell: "One program uses all the CPU, so the website has to wait. It started together with your last release. I'd go back to the version before, and then look for the reason. The logs are saved." },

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
      cause: "The server waits for something, and most often that's the disk. Meanwhile the CPU has nothing to do.",
      proof: "`vmstat 1` shows high numbers under `b` and `wa`, and `iostat -xz 1` shows slow requests. On a T type, look at `CPUCreditBalance` as well.",
      fix: "Move heavy jobs to another time, fix the memory, or give the volume more speed.",
      tell: "The CPU is free, but the disk can't keep up, so every command waits for it. We can move the heavy job to another time, or give the volume more speed." },

    { id: "sc-unknown", group: "speed", imp: "more", title: "An unknown program writes to the disk",
      says: "The disk is busy all day. We don't know which program does it, and nobody wants to touch it.",
      steps: [
        { do: "Which process writes?", cmd: "sudo pidstat -d 1 5", tells: "`kB_wr/s` shows how much each process writes per second. The tool is in the package sysstat. [[n-pidstat]]" },
        { do: "Which service does it belong to?", cmd: "systemctl status PID", tells: "It shows the service of this process, and the last log lines. [[m-systemctl]]" },
        { do: "Which program is it, and where does it work?", cmd: "sudo ls -l /proc/PID/exe /proc/PID/cwd", tells: "`exe` is the program file. `cwd` is the folder in which it works. [[n-procexe n-proccwd]]" },
        { do: "Which files does it have open?", cmd: "sudo lsof -p PID", tells: "In the column `FD`, `w` means open for writing, and `u` for reading and writing. [[m-lsof]]" },
        { do: "Who started it, and when?", cmd: "ps -o pid,ppid,user,lstart,cmd -p PID", tells: "`PPID` is the parent process. A timer or cron often stands behind it. [[m-ps]]" },
        { do: "Does it talk to the network?", cmd: "sudo ss -tunp | grep pid=PID", tells: "It shows with which addresses it is connected. [[m-ss]]" },
        { do: "Does nobody know this program?", tells: "Then it can be an attack. Do not just delete it. Tell the customer and the security team first. If they agree, take a snapshot, and isolate the instance with its own security group. Connections that are already open can go on, so tell them that, too. [[n-guardduty f-forensic]]" }
      ],
      cause: "One process writes all day. Often a timer or cron starts it, and nobody remembers who set it up.",
      proof: "`pidstat -d` names the process, `systemctl status PID` its service, and `ps` shows who started it and when.",
      fix: "A known program: move its work to a quiet hour, lower its log level, or give it its own disk. Agree this with the owner of the program.",
      tell: "I've found the program that writes to the disk, and the service it belongs to. I won't stop it before we know who needs it. Can you ask your team about this name? If nobody knows it, we tell your security team before we touch it." },

    { id: "sc-vanish", group: "speed", imp: "more", title: "A service stops at night without an error",
      says: "In the morning the app is down. Its log just ends at 03:12.",
      steps: [
        { do: "Find the exact time and the reason that systemd saw.", cmd: "journalctl -u NAME --since yesterday", tells: "Look for `oom-kill`, a signal or an exit code. [[m-journalctl m-systemdexec]]" },
        { do: "Did the whole server restart?", cmd: "uptime -s", tells: "Then the service was maybe never enabled. And the next command needs `-b -1`, because it shows only the time since the last start. [[m-uptime m-systemctl m-journalctl]]" },
        { do: "Was it the OOM killer?", cmd: "sudo journalctl -k | grep -i \"killed process\"", tells: "The line names the process and its memory. [[y-oomkill k-oom]]" },
        { do: "What else ran at that time?", cmd: "systemctl list-timers", tells: "Backups, log rotation and updates run at night. [[m-systemctl m-logrotate u-unattended]]" }
      ],
      cause: "Most often, the server ran out of memory during a night job, and Linux stopped the app to save itself.",
      proof: "`journalctl -k` has a line `Killed process` with the name of the app at 03:12, and a backup or another timer ran at the same time.",
      fix: "Fix the leak or add memory, set limits for the night job, and use `Restart=on-failure` as a safety net. [[m-systemdservice]]",
      tell: "Your app didn't crash by itself. At 03:12 the server had no memory left, and Linux stopped the biggest program. The backup ran at that moment. We limit the memory of the backup, and we let the app start again by itself." },

    { id: "sc-hang", group: "speed", imp: "less", title: "Commands such as ls or df hang",
      says: "df never comes back. I can't even stop it.",
      steps: [
        { do: "Which processes are stuck?", cmd: "ps -eo pid,stat,cmd | awk '$2 ~ /^D/'", tells: "State `D`: they wait for a disk or network storage, and normally even `kill -9` has to wait. [[m-ps]]" },
        { do: "Is there a network file system?", cmd: "findmnt -t nfs4,nfs", tells: "Amazon EFS is used through NFS, a network file system. [[m-findmnt t-efsnet]]" },
        { do: "Can the server reach it?", cmd: "nc -zv EFS-HOST 2049", tells: "A timeout: the security group does not allow port 2049. [[t-efs t-efsnet]]" },
        { do: "What does the kernel say?", cmd: "sudo dmesg -T | tail", tells: "Messages about a server that does not answer, or a disk with errors. [[m-dmesg]]" }
      ],
      cause: "The commands wait for network storage that doesn't answer, most often because port 2049 to EFS is closed.",
      proof: "`ps` shows the state `D`, `findmnt -t nfs4,nfs` shows the storage, and `nc -zv EFS-HOST 2049` ends in a timeout.",
      fix: "Bring the storage back. By default an NFS client tries again without end, so the commands go on when the server answers. [[w-nfs]]",
      tell: "Your server is waiting for the shared storage, and the storage doesn't answer. Please allow port 2049 from this server in the security group of the storage. The commands go on by themselves when it's back." },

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
      cause: "Most often the unit file has a wrong path, user or folder, or the app doesn't like its own settings.",
      proof: "`systemctl status` shows the code: `203/EXEC` is the path or a missing x, `217/USER` is the user, and `1` is the app itself. The first error in `journalctl -u NAME` has the rest.",
      fix: "Correct the cause and start it again. If systemd says that it was started too often, wait 10 seconds, or run `sudo systemctl reset-failed NAME` first. [[m-systemctl m-systemdunit]]",
      tell: "The service starts and stops again at once. Its log names the reason: a wrong path in the settings. We correct that line and start it. Then I check that it also comes back after a reboot." },

    { id: "sc-cron", group: "service", imp: "more", title: "A cron job does not run",
      says: "The backup should run at two at night. There is no new file.",
      steps: [
        { do: "Is cron installed and running?", cmd: "systemctl status crond", tells: "Amazon Linux 2023 does not have it by default. On Ubuntu the name is `cron`. [[al-crontimers v-cronfiles]]" },
        { do: "Is the job in the list of the right user?", cmd: "sudo crontab -l -u USER", tells: "Also look into `/etc/crontab` and `/etc/cron.d`. [[m-crontab1 m-cron]]" },
        { do: "Did cron start it?", cmd: "journalctl -u crond --since yesterday", tells: "A line at 02:00: cron did its part, and the script failed. No line: look at the time settings. [[m-journalctl]]" },
        { do: "Which clock does the server use?", cmd: "timedatectl", tells: "Many servers use UTC, so \"two at night\" is another time than yours. [[m-timedatectl]]" },
        { do: "Run it like cron does.", cmd: "env -i HOME=\"$HOME\" LOGNAME=\"$USER\" PATH=/usr/bin:/bin /bin/sh -c '/opt/jobs/backup.sh'", tells: "Do this as the user of the job. `command not found`: use full paths. [[t-env m-crontab5]]" }
      ],
      cause: "Most often the script fails under cron, because cron doesn't know the paths that your own shell knows.",
      proof: "`journalctl -u crond` has a line at 02:00, so cron did start it. Run with `env -i`, the script says `command not found`.",
      fix: "Use full paths, write the output to a log with `>> FILE 2>&1`, and add an alarm for a missing result.",
      tell: "Cron started your backup on time, but the script stopped, because it couldn't find one of its commands. With full paths it runs. I'd also like an alarm for a morning without a new file." },

    { id: "sc-denied", group: "service", imp: "more", title: "\"Permission denied\" on a file",
      says: "The file is there, but the app can't read it.",
      steps: [
        { do: "Which user does the app run as?", cmd: "ps -o user,cmd -p PID", tells: "It is often another user than you think. [[m-ps]]" },
        { do: "Check the whole path.", cmd: "namei -l /path/to/file", tells: "The first folder without `x` for this user blocks everything below it. [[m-namei m-pathres]]" },
        { do: "Test as this user.", cmd: "sudo -u app cat /path/to/file", tells: "A clear yes or no. [[s-sudo]]" },
        { do: "The rights are fine? Look at the extra security layer.", cmd: "getenforce; sudo ausearch -m avc -ts recent", tells: "On Amazon Linux: `Enforcing` and a denial at the same time mean that SELinux is the reason. `Permissive`, the default on 2023, only logs. On Ubuntu, `sudo dmesg | grep DENIED` shows AppArmor. [[x-getenforce x-ausearch al-selinux u-apparmor]]" },
        { do: "It is a program that can't start?", cmd: "findmnt -T /path/to/file", tells: "The option `noexec` forbids programs on this disk. [[m-execve m-findmnt]]" }
      ],
      cause: "The user of the app may not enter one of the folders on the way to the file.",
      proof: "`namei -l` shows the first folder without `x` for this user, and `sudo -u app cat FILE` fails in the same way.",
      fix: "Give the right owner or group, or the one missing `x`. Never 777. [[m-chmod m-chown]]",
      tell: "The file is fine. The app runs as its own user, and that user isn't allowed into one of the folders above the file. We open this one folder for it, and nothing else." },

    { id: "sc-nocreate", group: "service", imp: "more", title: "A program can't create a file",
      says: "My app can't write its export file. The folder is there, and it worked last week.",
      steps: [
        { do: "Read the exact error text.", cmd: "journalctl -u NAME -n 50", tells: "Each reason has its own text. The next checks follow the text." },
        { do: "`Permission denied`", cmd: "namei -l /srv/app/export", tells: "The user of the service needs `w` and `x` on this folder, and `x` on every folder above it. [[m-open m-pathres]]" },
        { do: "`No space left on device`", cmd: "df -h /srv/app; df -i /srv/app", tells: "The space or the inodes are used up. [[m-open m-df]]" },
        { do: "`Read-only file system`", cmd: "findmnt -T /srv/app; systemctl cat NAME", tells: "`ro` in the options: somebody mounted it like this, or the kernel did it after a disk error. If it shows `rw`, the unit file can forbid it: look for `ReadOnlyPaths=` or `ProtectSystem=`. [[m-open m-mount m-systemdexec]]" },
        { do: "`No such file or directory`", cmd: "namei -l /srv/app/export", tells: "It shows which part of the path is missing, or which symbolic link leads nowhere. [[m-open m-pathres]]" },
        { do: "`Operation not permitted`, even as root", cmd: "lsattr -d /srv/app/export", tells: "The letter `i` means that the folder is locked. `sudo chattr -i` unlocks it. [[n-chattr n-lsattr]]" },
        { do: "`Too many open files`", cmd: "cat /proc/PID/limits", tells: "The process has reached its own limit. The disk is fine. [[m-open]]" },
        { do: "`Disk quota exceeded`", tells: "This user has a limit for space or for the number of files. On EFS (the shared file system of AWS), it is a limit of the service, for example for open files. [[m-open f-efserr]]" }
      ],
      cause: "The error text names the cause. Most often it is a missing right on the folder, or a full disk.",
      proof: "With `Permission denied`, `namei -l` shows the folder without `w` and `x` for the user of the service. With `No space left on device`, `df -h` and `df -i` show what is full.",
      fix: "Repair the one thing that the text names. Then test as the user of the service: `sudo -u app touch /srv/app/export/test`. [[s-sudo]]",
      tell: "The log says exactly what's missing: the app may not write to this folder any more. We give that right back to the user of the app, and we test it with a small file." },

    { id: "sc-port", group: "service", imp: "less", title: "\"Address already in use\"",
      says: "My app does not start, because the port is taken.",
      steps: [
        { do: "Who has the port?", cmd: "sudo ss -tlnp | grep :8080", tells: "The name and PID of the program. [[m-ss]]" },
        { do: "Which service does this process belong to?", cmd: "systemctl status PID", tells: "systemd also takes a PID and shows its unit. [[m-systemctl]]" },
        { do: "Is it an old copy of the same app, or a container?", cmd: "docker ps", tells: "The column `PORTS` shows published ports. [[d-ps]]" },
        { do: "Stop it in the clean way.", cmd: "sudo systemctl stop NAME", tells: "If you only kill it, systemd may start it again. [[m-systemdservice]]" }
      ],
      cause: "Another program already uses this port, often an old copy of the same app.",
      proof: "`sudo ss -tlnp` shows the name and the PID of the program next to the port.",
      fix: "Decide which of the two may use the port, and disable the other one.",
      tell: "Your app is fine, but another program has its port. It is an old copy that was never stopped. We stop it, and then your app starts." },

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
      cause: "The script stopped at an error, or it never ran: the first line `#!/bin/bash` was missing, or it wasn't the first boot.",
      proof: "`/var/log/cloud-init-output.log` shows the first error. If your script isn't in there at all, it didn't run.",
      fix: "Correct the script and launch a new instance, so that you test the whole way.",
      tell: "The setup script runs only once, at the very first start, and it stopped at an error in the middle. The log shows the line. Please correct it and launch a new instance, so that we test the whole way." },

    { id: "sc-nochange", group: "service", imp: "less", title: "\"I changed the setting, but nothing happens\"",
      says: "The new value is in the file. The app still uses the old one.",
      steps: [
        { do: "Is it the file that the service reads?", cmd: "systemctl cat NAME", tells: "The start command often names the config file. [[m-systemctl]]" },
        { do: "Did the service read it again?", cmd: "systemctl status NAME", tells: "The line `Active` shows since when it runs. Started before your change: restart or reload it. [[m-systemctl]]" },
        { do: "Was it the unit file?", cmd: "sudo systemctl daemon-reload", tells: "Then systemd must read it again too. [[m-systemctl]]" },
        { do: "Does another place win?", tells: "An environment variable or an override file can be stronger. `systemctl cat` shows overrides. [[m-systemctl]]" },
        { do: "Is the app in a container?", tells: "If the file was copied into the image, build a new image and replace the container. If it comes from the host (`docker inspect NAME`, part `Mounts`), restart the container. [[d-image d-bind]]" }
      ],
      cause: "The service still works with the old settings, because nobody restarted it after the change.",
      proof: "The line `Active` in `systemctl status` shows a start before your change.",
      fix: "Change the right file, reload the service, and check the result as the user sees it.",
      tell: "Your change is right, but the program reads its settings only when it starts, and it has been running since before your change. One restart, and it uses the new value." },

    { id: "sc-dnf", group: "service", imp: "less", title: "dnf says \"Nothing to do\", but there are updates",
      says: "The security team says that my Amazon Linux 2023 server is old. dnf finds nothing.",
      steps: [
        { do: "Which release is it?", cmd: "cat /etc/os-release", tells: "Amazon Linux 2023 stays on one release until you choose another one. [[al-determ al-osrel]]" },
        { do: "Is there a newer release?", cmd: "sudo dnf check-release-update", tells: "Lists the newer versions. [[al-determ-usage]]" },
        { do: "Move to it.", cmd: "sudo dnf upgrade --releasever=VERSION", tells: "Try it on one test server first. [[al-determ-usage]]" },
        { do: "Reboot at a planned time.", cmd: "uname -r", tells: "A new kernel is used only after a reboot. [[m-uname al-kernelupd]]" }
      ],
      cause: "Nothing is broken: Amazon Linux 2023 stays on one release until you choose a newer one.",
      proof: "`sudo dnf check-release-update` lists newer versions, while a normal update finds nothing.",
      fix: "Move to the new release with `sudo dnf upgrade --releasever=VERSION`, first on a test server, and plan the reboot. Explain to the customer that this lock is on purpose: all servers get the same, tested versions. [[al-determ]]",
      tell: "Your server isn't broken. Amazon Linux 2023 stays on one tested release until you move it to the next one, so that all your servers stay the same. Please try the new release on a test server. Then update this one, and plan a reboot." },

    { id: "sc-gitlab", group: "service", imp: "less", title: "A self-managed GitLab shows 502",
      says: "Our own GitLab server shows a 502 page since this morning. Pushing over SSH fails too.",
      steps: [
        { do: "Which parts run?", cmd: "sudo gitlab-ctl status", tells: "Each part shows `run:`, its PID and how long it has run. A part with a very short time keeps restarting. [[gl-maint]]" },
        { do: "Read the web server's error log.", cmd: "sudo gitlab-ctl tail nginx/gitlab_error.log", tells: "A 502 means that nginx got no good answer from Puma, the server of the Rails app behind it. Git over SSH needs the same app: GitLab Shell asks the GitLab API whether each user may push or pull, so it fails too. [[gl-logs gl-puma gl-arch]]" },
        { do: "Read Puma's logs.", cmd: "sudo gitlab-ctl tail puma", tells: "Errors at start, or workers that restart again and again. GitLab restarts a Puma worker whose memory passes its limit, 1500 MB by default. Errors go to `/var/log/gitlab/puma/puma_stderr.log`. [[gl-puma gl-adminlogs]]" },
        { do: "Check the server itself.", cmd: "df -h; free -h; sudo journalctl -k | grep -i 'killed process'", tells: "A full disk or a lack of memory breaks GitLab in many ways. GitLab asks for 8 vCPU and 16 GB of memory for one server. [[gl-req m-free y-oomkill]]" },
        { do: "Was a setting changed?", cmd: "sudo gitlab-ctl reconfigure", tells: "Settings live in `/etc/gitlab/gitlab.rb` and take effect only after `reconfigure`. Ask what changed before you run it. [[gl-config]]" },
        { do: "Run GitLab's own checks.", cmd: "sudo gitlab-rake gitlab:check SANITIZE=true", tells: "It checks the setup and says what is wrong. `SANITIZE=true` leaves out project names, so the output can go into a ticket. [[gl-rake]]" }
      ],
      cause: "Puma, the app behind nginx, doesn't answer. Most often the server has no memory or no disk space left, or a setting was changed.",
      proof: "`gitlab-ctl status` shows puma with a very short time, and `free -h`, `df -h` or its log shows why. Git over SSH fails too, because it asks the same app.",
      fix: "Fix the cause (space, memory or a setting), restart the broken part, for example `sudo gitlab-ctl restart puma`, and check that the web page and a push work. GitLab's support interview has a live break-fix round on a Linux server over SSH, so practice these commands on a test install. [[gl-maint gl-job]]",
      tell: "The web server is up, but the GitLab app behind it isn't. That's why the page and the push fail at the same time. The server has run out of memory. We restart the app now, and then we talk about the size of the server." },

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
      cause: "After a deployment, most often the security group of the database doesn't allow the new app servers, or the new settings have a wrong name or password.",
      proof: "The exact error tells you: a timeout is the security group, an unknown name is DNS or a typing mistake, and `password authentication failed` means that the network is fine.",
      fix: "Correct the layer that failed. If the error is \"too many clients\", look at the connection pool. [[pg-conn]]",
      tell: "The database is fine, but the new app servers aren't on its list, so nobody answers them. Please allow their security group on port 5432, then try again." },

    { id: "sc-dns", group: "net", imp: "more", title: "Names do not work, IP addresses do",
      says: "curl says: Could not resolve host.",
      steps: [
        { do: "One name or all names?", cmd: "getent hosts aws.amazon.com", tells: "Only one: its DNS record. All: the settings of this server. [[x-getent]]" },
        { do: "Which DNS server is used?", cmd: "resolvectl status", tells: "In a VPC it is normally the Amazon DNS server. [[m-resolvectl vpc-dns]]" },
        { do: "Ask the Amazon DNS server directly.", cmd: "dig @169.254.169.253 NAME", tells: "It answers: your server asks another DNS server that is wrong or down. Look at its settings and at the DHCP options of the VPC. [[vpc-dns kc-dns]]" },
        { do: "Is there an old line in the hosts file?", cmd: "cat /etc/hosts", tells: "This file is read before DNS. [[u-netcfg]]" },
        { do: "Is DNS switched on for the VPC?", tells: "The setting is called `enableDnsSupport`. [[vpc-dns]]" }
      ],
      cause: "The server asks a DNS server that is wrong or doesn't answer.",
      proof: "`getent hosts` fails for every name, while `dig @169.254.169.253 NAME`, the Amazon DNS server, gives an answer.",
      fix: "Put the DNS server into the settings of systemd-resolved, not into `/etc/resolv.conf`. [[kc-dns]]",
      tell: "The network works, only the names don't: your server asks a DNS server that doesn't answer. Please set the Amazon DNS server again, or correct the DHCP options of the VPC." },

    { id: "sc-netslow", group: "net", imp: "more", title: "The network suddenly became slow",
      says: "Since ten o'clock, every call to our partner takes seconds. Nobody changed anything.",
      ex: { label: "Two measurements from a test server, in seconds", code: "lookup 5.01  connect 5.03  first byte 5.12   the first DNS server is dead\nlookup 0.00  connect 1.10  first byte 1.18   the first packet got lost" },
      steps: [
        { do: "Which step takes the time?", cmd: "curl -s -o /dev/null -w \"%{time_namelookup} %{time_connect} %{time_starttransfer}\\n\" URL", tells: "The numbers count from the start. Look for the place where they jump. [[m-curl]]" },
        { do: "The lookup is slow, often by 5 seconds.", cmd: "cat /etc/resolv.conf; dig @SERVER NAME", tells: "Perhaps the first DNS server does not answer. By default, the system waits 5 seconds and then asks the next one. If you see only `127.0.0.53` (Ubuntu), `resolvectl status` shows the real servers. [[m-resolvconf u-netcfg m-resolvectl]]" },
        { do: "The connection needs a bit more than 1, 2 or 3 seconds.", cmd: "ping -c 20 HOST", tells: "The first packet got no answer. TCP sends it again after 1 second, and then several more times. Packets get lost on the way, or the other program accepts connections too slowly. Many servers do not answer to ping, so a missing answer proves nothing. [[k-ipsysctl x-tcp7 x-listen]]" },
        { do: "Only the first byte is slow.", tells: "With https, this time includes the TLS handshake. `%{time_appconnect}` shows when it is finished. If that is fast, too, the other side needs the time to work. [[m-curl]]" },
        { do: "Do open connections lose packets?", cmd: "ss -ti dst ADDRESS", tells: "`rtt` is the time there and back in milliseconds. In `retrans:0/3`, the second number counts all packets that were sent again. [[m-ss f-sssrc]]" },
        { do: "Is it one target, or all of them?", cmd: "sudo mtr -rwc 50 HOST", tells: "It shows loss and time for each router on the way. Loss at one router alone means little, loss from there to the end is real. Compare with another target and another server. On Amazon Linux, install it first: `sudo dnf install mtr`. [[n-mtr]]" },
        { do: "Has the instance reached a network limit?", cmd: "ip -br link; ethtool -S ens5 | grep exceeded", tells: "The first command shows the name of the interface. If a number grows, the instance has reached a limit. A bigger type helps for bandwidth and packets, but not for `linklocal_allowance_exceeded`. This limit for DNS and metadata is the same for every type. [[ec2-ena vpc-dns]]" }
      ],
      cause: "The first DNS server doesn't answer, so every call waits 5 seconds until the next one is asked.",
      proof: "`curl` shows 5.01 seconds for the lookup, and the connection after it needs only 0.02.",
      fix: "Repair the step that takes the time: the DNS server, the way, the limit, or the app on the other side. The topics on networking have the AWS side: limits, routes and the monitors in CloudWatch.",
      tell: "Your measurement shows each step of the call. The connection is fast, but five seconds go into the lookup of the name. So the next thing to check is the DNS servers." },

    { id: "sc-502", group: "net", imp: "more", title: "The website shows \"502 Bad Gateway\"",
      says: "The page worked this morning. Now users see 502.",
      steps: [
        { do: "Who sends the 502?", tells: "The web server or load balancer is alive, but the app behind it gave no good answer. [[elb-trouble]]" },
        { do: "Read the error log of the web server.", cmd: "sudo tail -n 50 /var/log/nginx/error.log", tells: "`Connection refused` to the app: the app is down. [[t-ngxbeg]]" },
        { do: "Is the app running, and since when?", cmd: "systemctl status NAME", tells: "For a container: `docker ps -a`. [[m-systemctl d-ps]]" },
        { do: "Does it listen where the web server looks for it?", cmd: "sudo ss -tlnp", tells: "Compare the port with the settings of the web server. [[m-ss]]" },
        { do: "Is it 504 instead?", tells: "504 means no answer in time. The app is too slow, or the load balancer can't connect to it: check the security group and the network ACL. [[elb-trouble]]" }
      ],
      cause: "The app behind the web server is down, or it listens on another port.",
      proof: "The error log of nginx says `Connection refused` for the address of the app, and `ss -tlnp` has no line for its port.",
      fix: "Bring the app back first. Then read its log to find out why it stopped.",
      tell: "The web server is fine, but the program behind it has stopped. We start it again now, so that the page is back first. Then I read its log to find out why it stopped." },

    { id: "sc-target", group: "net", imp: "more", title: "The load balancer says the server is unhealthy, but the app works",
      says: "On the server, curl shows the page. The target group shows: unhealthy.",
      steps: [
        { do: "Read the reason in the target group.", tells: "\"Health checks failed with these codes\" or \"Request timed out\" lead to different places. [[elb-health]]" },
        { do: "Ask for the page as the load balancer does.", cmd: "curl -i http://PRIVATE-IP:8080/health", tells: "Use the private IP address, not `localhost`. The answer must be code 200 by default. A redirect (301 or 302) counts as a failure. [[elb-health elb-trouble]]" },
        { do: "Does the security group of the server allow the load balancer?", tells: "On the port of the health check. If not: a timeout. [[elb-trouble]]" },
        { do: "Does the app listen for other machines?", cmd: "sudo ss -tlnp", tells: "`127.0.0.1` is not enough. [[m-ip7 m-ss]]" }
      ],
      cause: "The load balancer asks for something else than you do: another path, the private address, or a port that the security group doesn't allow.",
      proof: "`curl -i http://PRIVATE-IP:8080/health` doesn't give a 200, or the target group gives `Request timed out` as the reason.",
      fix: "Correct the path, the port, the code or the security group. If the page is slow, use a simpler page or a longer timeout. If Auto Scaling replaces servers that are still starting, make its health check grace period longer. [[elb-health elb-trouble w-asgsusp]]",
      tell: "Your app works, but the load balancer checks another page than the one you looked at, and that page doesn't answer with 200. Please point the check at a page that does. Then the server counts as healthy." },

    { id: "sc-private", group: "net", imp: "less", title: "A private server can't download updates",
      says: "dnf update hangs and then gives a timeout.",
      steps: [
        { do: "Name or connection?", cmd: "curl -m 5 -v https://aws.amazon.com/", tells: "Shows if it stops at the name or at the connection. [[m-curl]]" },
        { do: "Does the subnet have a way out?", tells: "A private subnet needs a route to a NAT gateway. [[vpc-nat]]" },
        { do: "Does the security group allow outgoing traffic on port 443?", tells: "Check the network ACL too, in both directions. [[w-yum vpc-nacl]]" },
        { do: "Is it only for Amazon Linux packages?", tells: "They are stored in S3. A gateway endpoint for S3 is enough, without internet. [[w-yum]]" }
      ],
      cause: "The subnet has no way out: there is no route to a NAT gateway.",
      proof: "`curl -v` finds the address, then hangs at the connection. The route table has no line for `0.0.0.0/0` to a NAT gateway.",
      fix: "Add the route to a NAT gateway, or the S3 endpoint.",
      tell: "Your server is in a private subnet without a way out, so downloads hang. Please add a route to a NAT gateway. If it only needs Amazon Linux packages, an S3 endpoint is enough, without internet." },

    { id: "sc-clock", group: "net", imp: "less", title: "The clock is wrong",
      says: "AWS commands say \"Signature expired\", and HTTPS says that a certificate is not valid yet.",
      steps: [
        { do: "Which time does the server have?", cmd: "date -u", tells: "Compare it with your own clock, in UTC. AWS refuses requests with an old time. [[w-sigv4]]" },
        { do: "Is the clock synchronized?", cmd: "timedatectl", tells: "`System clock synchronized: no` is the reason. [[m-timedatectl]]" },
        { do: "Which time servers are used?", cmd: "chronyc sources -v", tells: "On EC2, the Amazon time service is `169.254.169.123`. `*` marks the one in use. Ubuntu 26.04 uses chrony on new installs, with NTS (Network Time Security, which checks that the time comes from the real server) turned on, so `chronyc` works there too. On Ubuntu 24.04, which uses systemd-timesyncd, use `timedatectl timesync-status`. [[y-ec2ntp s-chrony m-timedatectl u-rel2604]]" }
      ],
      cause: "The clock of the server is wrong, because the time service isn't running.",
      proof: "`timedatectl` says `System clock synchronized: no`, and `date -u` differs from the real time.",
      fix: "Start the time service and check it again. Then find out who stopped it. [[y-ec2ntp]]",
      tell: "The clock of your server is wrong. AWS and certificates both check the time, so both say no. We start the time service, and then both errors are gone." },

    { id: "sc-cert", group: "net", imp: "less", title: "The browser warns about the certificate",
      says: "Since today the browser says that the website is not safe.",
      steps: [
        { do: "Read the message.", tells: "Expired, wrong name and unknown issuer are three different problems. In curl, all give exit code 60. [[m-curl]]" },
        { do: "Which certificate does the server really send?", cmd: "openssl s_client -connect HOST:443 -servername HOST </dev/null | openssl x509 -noout -subject -dates -ext subjectAltName", tells: "All names that the certificate is valid for, and the first and last valid day. [[y-openssl t-x509]]" },
        { do: "Was it renewed, but the server still sends the old one?", tells: "The web server reads the file at start. Reload it. [[t-ngxctl]]" },
        { do: "Where does HTTPS end?", tells: "With a load balancer, the certificate is on the load balancer, not on the server." },
        { do: "Only one computer has the problem?", cmd: "date", tells: "Its clock can be wrong." }
      ],
      cause: "The certificate has expired, or it was renewed and the web server still sends the old one.",
      proof: "`openssl s_client` shows the last valid day of the certificate that the server really sends.",
      fix: "Install the right certificate, reload, and add an alarm some weeks before the last day.",
      tell: "Your website is fine, but its certificate has run out. We install the new one and reload the web server. I suggest an alarm some weeks before the next date." },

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
      cause: "The program in the container stops right after its start, most often because a setting is missing or it can't reach its database.",
      proof: "`docker logs --tail 50 NAME` ends with the error, and `docker ps -a` shows the exit code.",
      fix: "Correct the setting or the image. The restart policy only repeats the start; it does not repair anything. [[d-restart]]",
      tell: "The container starts, finds that a setting is missing, and stops. Then Docker starts it again, and again. We add the setting, and it stays up." },

    { id: "sc-arch", group: "box", imp: "less", title: "The image works on the laptop but not on the server",
      says: "On my laptop the container is fine. On EC2 it says: exec format error.",
      steps: [
        { do: "Which CPU type does each side have?", cmd: "uname -m", tells: "`x86_64` and `aarch64` (Arm) are different. [[m-uname]]" },
        { do: "For which CPU type is the image?", cmd: "docker image inspect -f \"{{.Architecture}}\" IMAGE", tells: "`amd64` fits `x86_64`, and `arm64` fits `aarch64`. [[w-swagger d-multiplat]]" },
        { do: "The types are the same? Look at the start script.", cmd: "head -n 1 start.sh", tells: "A missing first line such as `#!/bin/sh` gives the same error. [[m-execve]]" }
      ],
      cause: "The image was built for another type of CPU than the one of the server.",
      proof: "`uname -m` on the server says `x86_64`, and `docker image inspect` says `arm64`.",
      fix: "Build for the right type: `docker buildx build --platform linux/amd64 -t NAME .` for a normal server, and `linux/arm64` for Graviton. [[d-multiplat]]",
      tell: "Your laptop and your server have different types of CPU, and the image only fits the laptop. Please build it once more for the server. It's one option in the build command." },

    { id: "sc-oldver", group: "box", imp: "less", title: "After a deploy, one server still runs the old version",
      says: "We deployed version 2.4 an hour ago. One of our servers still answers with 2.3.",
      steps: [
        { do: "Which server is old?", cmd: "curl -s http://SERVER_IP:8080/version", tells: "Ask each server directly, not through the load balancer, so you know which one answers with the old version. [[m-curl]]" },
        { do: "Is the new release on its disk?", cmd: "readlink -f /opt/app/current", tells: "Many deploys switch a symbolic link to a new release folder. Check that it points to the new one. [[n-readlink]]" },
        { do: "When did the running process start?", cmd: "ps -o pid,lstart,cmd -p PID", tells: "Started before the deploy: it was never restarted and still runs the old code. [[m-ps]]" },
        { do: "Does it run a file that was replaced?", cmd: "sudo ls -l /proc/PID/exe /proc/PID/cwd", tells: "`(deleted)` after the program's path: the file was removed or replaced, and the old code is still in memory. For an app in a script language, `cwd` shows the release folder it started in. [[n-procexe n-proccwd]]" },
        { do: "Did the deploy restart the service?", cmd: "systemctl status NAME", tells: "The line `Active` shows since when it runs. A deploy that only copies files does not restart anything. [[m-systemctl]]" },
        { do: "In a container, which image runs?", cmd: "docker inspect -f '{{.Config.Image}} {{.Image}}' NAME", tells: "The tag and the image ID. A tag such as `latest` can point to an old image on this host. [[d-inspect]]" }
      ],
      cause: "The new files are on the server, but the program was never restarted, so the old version still runs in memory.",
      proof: "`ps -o lstart` shows a start before the deploy, and `/proc/PID/exe` says `(deleted)`.",
      fix: "Restart the service on the old server and check its version. Then make the deploy restart each server and check its version, so the next old server is caught at once.",
      tell: "Your release is on every server, but on one of them the program has been running since before it. We restart it now. I'd also let the deploy check the version of every server at the end." },

    { id: "sim-502", group: "sim", imp: "more", sim: true, title: "Simulation 1: the shop shows 502 Bad Gateway",
      says: "Our shop shows 502 Bad Gateway since this morning. Nobody deployed anything.",
      first: "Is every page affected? Since when exactly? Is there a second server that can take the traffic?",
      steps: [
        { do: "Repeat the error on the server itself.", cmd: "curl -sI -H \"Host: shop.example.com\" http://127.0.0.1/",
          code: "HTTP/1.1 502 Bad Gateway\nServer: nginx/1.30.8",
          tells: "The error also comes without the network in between. nginx runs, but the program behind it gives no good answer. `Host:` says which site you want, if the server has more than one. [[m-curl]]" },
        { do: "Ask nginx for the reason.", cmd: "sudo tail -n 1 /var/log/nginx/error.log",
          code: "connect() failed (111: Connection refused) while connecting\nto upstream, upstream: \"http://127.0.0.1:8000/\"",
          tells: "Refused: nothing listens on port 8000. The app is down. [[m-connect]]" },
        { do: "Look at the service of the app.", cmd: "systemctl status shop",
          code: "Active: failed (Result: exit-code)\nshop.service: Scheduled restart job, restart counter is at 5.\nshop.service: Start request repeated too quickly.",
          tells: "The app crashed at every start. After 5 starts in 10 seconds, systemd gave up. This is a result, not the reason. [[y-sysconf]]" },
        { do: "Read the log of the app.", cmd: "journalctl -u shop -n 40 -o cat",
          code: "OSError: [Errno 28] No space left on device",
          tells: "The app can't write its file. So the next stop is the disk. [[m-open]]" },
        { do: "Is it the space, or the inodes?", cmd: "df -h /srv/shop; df -i /srv/shop",
          code: "Filesystem            Size  Used Avail Use%\n/dev/mapper/shopdata  7.8G  7.8G     0 100%\n\nFilesystem            Inodes IUsed  IFree IUse%\n/dev/mapper/shopdata  524288    28 524260    1%",
          tells: "The space is used up. The inodes are fine. [[m-df]]" },
        { do: "Which folder is big?", cmd: "sudo du -xh -d 1 /srv/shop | sort -h",
          code: "411M  /srv/shop/uploads\n1.2G  /srv/shop/data\n1.6G  /srv/shop",
          tells: "All files together have 1.6 GB, but 7.8 GB are in use. About 6 GB are missing. Often these are deleted files that are still open. [[m-du m-unlink]]" },
        { do: "Find deleted files that are still open.", cmd: "sudo lsof +L1",
          code: "COMMAND   PID USER  FD    SIZE/OFF NAME\npython3 13528  app  3w  6645252096 /srv/shop/log/debug.log (deleted)",
          tells: "Somebody deleted the log, but process 13528 still has it open. Linux gives the space back only when the last program closes the file. [[m-lsof m-unlink]]" },
        { do: "What is this process, and why does it write so much?", cmd: "systemctl status 13528; systemctl cat shop-worker; cat /etc/shop/worker.env",
          code: "shop-worker.service - Shop background worker\nEnvironmentFile=/etc/shop/worker.env\nDEBUG=1",
          tells: "The first command gives the name of the service, the second one its settings, and there is the reason. Somebody switched the debug log on and forgot it. [[m-systemctl]]" },
        { do: "Repair the cause: switch debug off, and restart the worker.", cmd: "sudo systemctl restart shop-worker; df -h /srv/shop",
          code: "/dev/mapper/shopdata  7.8G  1.6G  6.2G  21%",
          tells: "The process has closed the file, and the space is back. [[m-unlink]]" },
        { do: "Start the shop, and test it like the customer.", cmd: "sudo systemctl reset-failed shop; sudo systemctl start shop; curl -sI -H \"Host: shop.example.com\" http://127.0.0.1/",
          code: "HTTP/1.1 200 OK",
          tells: "systemd had given up after 5 starts within 10 seconds. `reset-failed` clears the counter, so you can start it again at once. The shop is back. [[m-systemctl m-systemdunit]]" }
      ],
      cause: "A forgotten debug log had filled the disk, so the shop couldn't start.",
      proof: "`lsof +L1` showed a deleted log of 6.6 GB that a worker still had open, and the settings of the worker said `DEBUG=1`.",
      fix: "Switch debug off and restart the worker, then start the shop. Prevent it: an alarm on the disk space, log rotation, and no debug log in production without an end date. [[cwagent m-logrotate]]",
      tell: "The disk of the server was full, so the shop could not start. A forgotten debug log had filled it. It is switched off now, and the shop works again. I suggest an alarm at 80 percent, so that you see it earlier next time." },

    { id: "sim-slow", group: "sim", imp: "more", sim: true, title: "Simulation 2: the shop is slow, but the CPU is idle",
      says: "Our shop became slow a few minutes ago. The CPU does almost nothing, so it can't be the server.",
      first: "How slow is it, and for which pages? Was it like this before, perhaps at the same time of the day?",
      steps: [
        { do: "Measure on the server itself.", cmd: "curl -s -o /dev/null -w \"%{http_code} after %{time_total} s\\n\" http://127.0.0.1:8000/",
          code: "200 after 1.586251 s",
          tells: "Normally it needs 0.005 seconds. It is slow even without the network. So the reason is on this server, or in something that the app waits for, such as a database." },
        { do: "Is work waiting?", cmd: "uptime; nproc",
          code: "load average: 45.87, 16.36, 6.45\n18",
          tells: "The three numbers are the averages of 1, 5 and 15 minutes. The load is much higher than the number of CPUs, and it is rising. [[m-uptime]]" },
        { do: "What does the work wait for?", cmd: "vmstat 1 3",
          code: " r  b  swpd  si  so  bi    bo  us sy id wa st\n 0 64     0   0   0   0  2447   0  0  4 96  0\n 0 64     0   0   0   0  2454   0  0 10 89  0",
          tells: "Ignore the first report: it is the average since the boot. `b`: 64 processes wait for the disk. `r`: none waits for a CPU. `si` and `so` are 0, so nothing goes to swap. Without swap they are always 0, so also check `available` in `free -h`. `wa` is time in which a CPU has nothing to do but wait for the disk. [[m-vmstat m-free]]" },
        { do: "Look at the disk.", cmd: "iostat -xz 1 2",
          code: "Device     w/s  w_await  aqu-sz   %util\ndm-0    103.96   646.23   67.18  100.10",
          tells: "Ignore the first report here, too. Only about 100 writes per second, but each one takes more than half a second (`w_await`, in milliseconds), and 67 requests wait (`aqu-sz`). So the disk is at its limit. `%util` alone does not prove this on fast disks. [[m-iostat]]" },
        { do: "Who writes?", cmd: "sudo pidstat -d 1 1",
          code: " UID    PID  kB_rd/s  kB_wr/s  Command\n1001  14101     0.00    32.00  python3\n1001  14096     0.00    32.00  python3\n1001  14130     0.00    16.00  python3",
          tells: "Many Python processes of the user with the number 1001. [[n-pidstat]]" },
        { do: "Which service is that?", cmd: "systemctl status 14130",
          code: "report.service - Nightly sales report\nActive: active (running) since Tue 2026-12-22 22:40:26 UTC",
          tells: "The report and the shop share one disk. And the name says nightly, but the server uses UTC: 22:40 UTC is 5:40 in the afternoon in Virginia. [[m-systemctl]]" },
        { do: "Ask the owner, then stop the report and measure again.", cmd: "sudo systemctl stop report",
          code: "200 after 0.003052 s\nload average: 43.53, 16.86, 6.72",
          tells: "The shop is fast at once. This is the proof. The load falls slowly, because it is an average." }
      ],
      cause: "The sales report wrote so much that the disk was at its limit, and the shop had to wait for it.",
      proof: "`iostat` showed more than half a second for each write, `pidstat -d` named the processes, and without the report the shop was fast at once.",
      fix: "Move the report to a quiet hour, give it its own volume, or limit its writes with `IOWriteIOPSMax=` in its unit. If the shop itself needs more, raise the IOPS of the volume. [[n-resourcectl ebs-modify]]",
      tell: "You are right, the CPU is fine. But the disk is at its limit. The sales report writes so much that the shop has to wait. If we move the report, the shop stays fast." },

    { id: "sim-nginx", group: "sim", imp: "more", sim: true, title: "Simulation 3: nginx does not start after a change",
      says: "I changed one line in the nginx settings. Now nginx does not start, and the website is down.",
      first: "Which file did you change? Do you have the old version? If yes, put it back first, and look for the mistake afterwards.",
      steps: [
        { do: "Let nginx check its own settings.", cmd: "sudo nginx -t",
          code: "nginx: [emerg] invalid number of arguments in \"root\" directive\nin /etc/nginx/sites/docs.conf:5",
          tells: "nginx names the file and the line. `systemctl status nginx` shows the same text. [[w-nginx]]" },
        { do: "Read this place in the file.", cmd: "cat -n /etc/nginx/sites/docs.conf",
          code: "4      root /srv/docs\n5      index index.html;",
          tells: "Line 4 has no semicolon at the end. nginx reads on and finds the mistake only in line 5. Always look one line above, too. [[t-ngxbeg]]" },
        { do: "Try to save the repaired file.", cmd: "sudo touch /etc/nginx/sites/docs.conf",
          code: "touch: setting times of '/etc/nginx/sites/docs.conf':\nOperation not permitted",
          tells: "You are root, and root does not need the `w` right. So something else protects the file. [[m-pathres]]" },
        { do: "Look for a lock.", cmd: "lsattr /etc/nginx/sites/docs.conf",
          code: "----i---------e------- /etc/nginx/sites/docs.conf",
          tells: "The letter `i` means immutable: nobody can change, rename or delete the file, not even root. [[n-chattr n-lsattr]]" },
        { do: "Ask who locked it, and why. Then unlock it, repair line 4, and test.", cmd: "sudo chattr -i /etc/nginx/sites/docs.conf; sudo vi /etc/nginx/sites/docs.conf; sudo nginx -t",
          code: "nginx: the configuration file /etc/nginx/nginx.conf syntax is ok\nnginx: configuration file /etc/nginx/nginx.conf test is successful",
          tells: "Now start nginx. [[n-chattr w-nginx]]" },
        { do: "Test the page, not only the service.", cmd: "curl -sI http://127.0.0.1/",
          code: "HTTP/1.1 403 Forbidden",
          tells: "nginx runs, but the page is not back. The first problem has hidden a second one." },
        { do: "Read the error log.", cmd: "sudo tail -n 1 /var/log/nginx/error.log",
          code: "\"/srv/docs/index.html\" is forbidden (13: Permission denied)",
          tells: "nginx may not read the file." },
        { do: "Check the rights of the whole path.", cmd: "namei -l /srv/docs/index.html",
          code: "drwxr-xr-x root root /\ndrwxr-xr-x root root srv\ndrwx------ root root docs\n-rw-r--r-- root root index.html",
          tells: "Everybody may read the file, but only root may enter the folder `docs`. The worker processes of nginx run as the user `nginx`. [[m-pathres]]" },
        { do: "Open the folder, and test again.", cmd: "sudo chmod 755 /srv/docs; curl -sI http://127.0.0.1/",
          code: "HTTP/1.1 200 OK",
          tells: "The page is back. [[m-chmod]]" }
      ],
      cause: "Three things at once: a missing semicolon, a lock on the file, and a folder that nginx couldn't enter.",
      proof: "`nginx -t` named the file and the line, `lsattr` showed the `i`, and `namei -l` showed `drwx------` for the folder.",
      fix: "Unlock the file, add the semicolon, and open the folder with `chmod 755`. If the lock was there on purpose, set it again with `sudo chattr +i`. Keep the settings in Git, and run `nginx -t` before every reload. [[n-chattr w-nginx]]",
      tell: "The website is back. There were three things: a missing semicolon, a lock on the file, and a folder that nginx could not enter. I suggest a test before every change goes live." },

    { id: "sim-dns", group: "sim", imp: "more", sim: true, title: "Simulation 4: every call takes five seconds longer",
      says: "Since the network change last night, every call from our server to a partner takes more than five seconds. But ping is fast.",
      first: "Every call, or only some? Only this partner, or all names? What exactly was changed last night?",
      steps: [
        { do: "Find the step that takes the time.", cmd: "curl -s -o /dev/null -w \"lookup %{time_namelookup}  connect %{time_connect}  first byte %{time_starttransfer}\\n\" https://example.com/",
          code: "lookup 5.009710  connect 5.028780  first byte 5.119400",
          tells: "The numbers count from the start. 5.0 of 5.1 seconds go into the lookup of the name. The connection itself needs 0.02 seconds. [[m-curl]]" },
        { do: "Is it curl, or the whole system?", cmd: "time getent hosts example.com",
          code: "real    0m5.011s",
          tells: "The system needs 5 seconds, too. So the app is not the reason. [[x-getent]]" },
        { do: "Which DNS servers does the system ask?", cmd: "cat /etc/resolv.conf",
          code: "nameserver 192.0.2.53\nnameserver 192.168.65.7",
          tells: "It asks the first one. Only after a timeout it asks the second one. The default timeout is 5 seconds, and this fits the number. On Ubuntu you often see only `127.0.0.53` here: then use `resolvectl status`. [[m-resolvconf u-netcfg m-resolvectl]]" },
        { do: "Ask the first server directly.", cmd: "dig +time=2 +tries=1 @192.0.2.53 example.com",
          code: ";; communications error to 192.0.2.53#53: timed out\n;; no servers could be reached",
          tells: "It is down, or something blocks the way to it. [[u-dig2]]" },
        { do: "Ask the second server directly.", cmd: "dig @192.168.65.7 example.com",
          code: "status: NOERROR\nQuery time: 1 msec",
          tells: "This one works. So every lookup first waits 5 seconds for a server that does not answer. [[u-dig2]]" },
        { do: "Take the dead server out, where the setting comes from. Then measure again.",
          code: "lookup 0.001646  connect 0.033134  first byte 0.088106",
          tells: "On EC2, the addresses usually come from the DHCP options of the VPC. A change there reaches every instance in the VPC, so plan it with the customer. If you change only the file, the old value can come back. [[kc-dns vpc-dns f-dhcp]]" }
      ],
      cause: "The first DNS server in the list is dead, so every lookup waits 5 seconds before the second one answers.",
      proof: "`curl` showed 5.0 of 5.1 seconds in the lookup, and `dig` to the first server ended in a timeout.",
      fix: "Take the dead server out where the setting comes from, usually the DHCP options of the VPC. Explain the ping: the times that it prints are only for the packets, not for the lookup before them. After a network change, test every DNS server, not only the first answer.",
      tell: "Your network is fast. The server first asks a DNS server that does not answer any more, and it waits five seconds each time. Please take this server out of the settings. Then the calls are fast again." },

    { id: "sim-boot", group: "sim", imp: "more", sim: true, title: "Simulation 5: no login after a reboot",
      says: "We rebooted the server after the updates. The instance is running, but SSH does not answer.",
      first: "Does a second server take the traffic? May I stop the instance? A stop deletes the data on an instance store, and it changes the public address, if it is not an Elastic IP. Is the server in an Auto Scaling group? The group replaces a server that is stopped. [[ec2-stopstart f-ipaddr f-asgec2]]",
      steps: [
        { do: "Which status check failed?", tells: "The system check passed, and the instance check failed. So the hardware of AWS is fine, and the reason is inside the server. On Amazon Linux 2023, both checks can even pass in such a case. So read the log anyway. [[ec2-status al-net]]" },
        { do: "Read the system log. You need no login for it.", cmd: "aws ec2 get-console-output --instance-id ID --latest --output text",
          code: "Timed out waiting for device /dev/disk/by-uuid/6a1f0c52-...\nDependency failed for data.mount - /data.\nDependency failed for local-fs.target - Local File Systems.\nYou are in emergency mode.",
          tells: "Linux waited 90 seconds for a disk that stands in `/etc/fstab`. The disk did not come, so the boot stopped, and SSH never started. [[y-sysconf kc-emergency v-cliconsole]]" },
        { do: "Is the data disk attached to the instance?", cmd: "aws ec2 describe-instances --instance-ids ID --query \"Reservations[].Instances[].BlockDeviceMappings\"", tells: "If it is missing, attach it and reboot. Then you need no repair at all. If it is there, compare the UUID in the file with the disk: a disk that was made new has another UUID. [[ebs-using v-clidescribe]]" },
        { do: "Can you repair it on the serial console?",
          code: "Cannot open access to console, the root account is locked.",
          tells: "Not on this Amazon Linux server. The repair shell asks for the password of root, and root has none. A normal user with a password does not help here. On Ubuntu, press Enter, and you are root. [[n-sulogin ec2-serial-access f-utilch]]" },
        { do: "Stop the instance and take a snapshot of its root volume. Then attach the volume to a rescue instance in the same Availability Zone.", cmd: "sudo mount -o nouuid /dev/nvme1n1p1 /mnt; cat /mnt/etc/fstab",
          code: "UUID=6a1f0c52-8a39-4c1e-9d6a-2f5c1f0e7b11  /data  xfs  defaults  0 2",
          tells: "The line asks for a data disk, and it has no `nofail`. If `lsblk -f` shows ext4 and not XFS, leave out `-o nouuid`. [[kc-emergency]]" },
        { do: "Correct the line and run `sudo umount /mnt`. Attach the root volume again with the same device name, and the right data disk, too. Then start the instance.",
          code: "UUID=6a1f0c52-8a39-4c1e-9d6a-2f5c1f0e7b11  /data  xfs  defaults,nofail  0 2",
          tells: "With `nofail`, the server boots even when this disk is missing. [[kc-emergency m-systemdmount]]" }
      ],
      cause: "A line in `/etc/fstab` waited for a data disk that wasn't there, so the start stopped before SSH was up.",
      proof: "The system log says `Timed out waiting for device`, and at the end `You are in emergency mode`.",
      fix: "Add `nofail` to that line on a rescue instance, and attach the right data disk. Check with `findmnt /data` that the disk is there, because `nofail` hides a missing disk. After every change in `/etc/fstab`, test it without a reboot: `sudo umount /data`, `sudo findmnt --verify`, `sudo mount -a`, `findmnt /data`. The runbook `AWSSupport-ExecuteEC2Rescue` can do much of the repair. It stops the instance, too, and it does not work with an encrypted root volume. [[m-mount m-findmnt x-ec2rescue]]",
      tell: "The server waits for a data disk that is not there, so it stops in the middle of the start. Your root disk is fine. Please take a snapshot first. Then correct one line in the settings, and it starts again. I send you the exact steps." }
  ];
})();
