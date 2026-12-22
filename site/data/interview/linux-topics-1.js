// Linux interview guide, part 3a: topics on starting, running, files and disks.
// basis: 'work' ties the answer to real experience, 'bridge' says honestly that it is not done yet, 'know' is plain knowledge.
(function () {
  var G = window.INTERVIEW.linux;
  G.topicGroups = [
    { id: "run", title: "How Linux starts and runs" },
    { id: "disk", title: "Files and disks" },
    { id: "cpu", title: "CPU and memory" },
    { id: "net", title: "Networking on the server" },
    { id: "logs", title: "Logs and scheduled jobs" },
    { id: "ec2", title: "Linux on EC2" },
    { id: "box", title: "Containers" }
  ];
  G.topics = [
    // ------------------------------------------------------------ how Linux starts and runs
    { id: "boot", group: "run", imp: "more", title: "Boot: from power on to login", diagram: "linux-boot",
      what: "The boot is the chain of steps that takes a server from power on to a login. The firmware starts GRUB (the boot loader), GRUB loads the kernel (the core of Linux) and the initramfs (a small temporary system that finds the real root disk), and then systemd, the first process, starts the services. [[m-bootup]]",
      breaks: [
        "After a kernel update, the new kernel or its initramfs does not work. The boot log ends with a kernel panic (the kernel stops), often `VFS: Unable to mount root fs on unknown-block`. [[ec2-trouble-inst kc-panic]]",
        "A disk in `/etc/fstab` (the list of disks that Linux mounts at boot) is missing or wrong. The boot stops in emergency mode, a small repair shell without the normal services. [[kc-emergency m-systemdspecial]]",
        "The root disk is full, or its file system is damaged. [[kc-status ec2-status]]",
        "The instance was changed to a Nitro type (the newer EC2 platform), but the disk driver (NVMe) or the network driver (ENA) is missing. [[kc-nitroboot]]"
      ],
      cmds: [
        { c: "aws ec2 get-console-output --instance-id ID --latest --output text", m: "The boot messages. The last lines show how far the boot came. `--latest` works only on Nitro types. On older types, leave it out. [[v-cliconsole ec2-consoleout]]" },
        { c: "systemctl --failed", m: "The services that failed in this boot. [[m-systemctl]]" },
        { c: "journalctl -b -1 -p err", m: "The errors of the boot before this one, if the log is kept on disk. [[m-journalctl]]" },
        { c: "uname -r", m: "The kernel that runs now. Compare it with the one you expect. [[m-uname]]" }
      ],
      q: "An EC2 instance does not come back after a reboot. How do you find out where the boot stopped?",
      a: "I can't log in, so I start from the outside. First I look at the status checks. If the system check failed, the problem is on the AWS side, and a stop and start usually moves the instance to a new host. Before any stop I check for instance store disks, because a stop erases them, and the public IP can change. If the system check is fine, I open the system log in the EC2 console and read the last lines, even if the instance check is green. They tell me how far the boot came. A kernel panic about the root file system points to the kernel or its initramfs. A failed dependency for local file systems points to fstab. Then I repair it. If the serial console and a root password were prepared before, I use them. If not, I stop the instance and attach its root volume to a helper instance in the same Availability Zone. I have not had to rescue a dead instance at work yet. The closest thing I have done is to set up an EC2 GPU instance with its drivers. So I would take a snapshot first and then follow the AWS guide step by step.",
      basis: "bridge", s: "ec2-status ec2-stopstart ec2-trouble-inst ec2-serial-access kc-emergency kc-panic" },

    { id: "systemd", group: "run", imp: "more", title: "systemd: services and targets",
      what: "systemd is the first process that the kernel starts (PID 1), and it starts, stops and watches all services. A unit file describes one unit, mostly a service, but also a timer or a mount; a target is a named group of units, such as `multi-user.target`, the normal state of a server. [[m-bootup m-systemdunit m-systemdspecial]]",
      breaks: [
        "The service was started but never enabled, so it is gone after a reboot. [[m-systemctl]]",
        "The program path in the unit file is wrong, or the file is not executable. The status shows `203/EXEC`. [[m-systemdexec]]",
        "Somebody edited the unit file, but systemd still uses the old version. Run `sudo systemctl daemon-reload` and then restart the service, because the running one keeps the old settings. [[m-systemctl]]",
        "The service crashes again and again. After 5 starts in 10 seconds, systemd stops trying by default. [[y-sysconf]]",
        "The service starts before the thing it needs. `Requires=` does not set an order. `After=` does. [[m-systemdunit]]"
      ],
      cmds: [
        { c: "systemctl status NAME", m: "Running or failed, the exit code and the last log lines. [[m-systemctl]]" },
        { c: "journalctl -u NAME -b", m: "Everything this service logged since the last boot. [[m-journalctl]]" },
        { c: "systemctl is-enabled NAME", m: "`enabled` means that it starts at boot. [[m-systemctl]]" },
        { c: "systemctl cat NAME", m: "The unit file with all its overrides (small extra files that change single settings). [[m-systemctl]]" }
      ],
      q: "What is the difference between a running service and an enabled service?",
      a: "Running means the service is active now. Enabled means systemd will start it at the next boot. The two are independent. So a service can run today and be gone after a reboot, because somebody started it by hand and never enabled it. That is a common reason for \"it worked until the server restarted\". I check it with systemctl status and systemctl is-enabled, and I fix it with systemctl enable, with the option now, which does both. In my own work, most services ran in containers, on Kubernetes at Volvo Cars and on Render at Proptimal, so the platform kept them running. On a plain Linux server, systemd has that job. So after a reboot I would first run systemctl with the option failed, and then check that the important services are enabled, not only running.",
      basis: "work", s: "m-systemctl m-systemdunit" },

    { id: "process", group: "run", imp: "more", title: "Processes, PIDs and signals",
      what: "A process is a running program, and its PID is its number. A signal is a short message to a process: SIGTERM (15) asks it to stop, and SIGKILL (9) ends it at once and can't be refused. [[m-signal]]",
      breaks: [
        "The app needs too long to stop. systemd waits 90 seconds by default and Docker waits 10. Then they send SIGKILL, and unfinished work is lost. [[y-sysconf d-stop]]",
        "The process waits for a disk or for network storage. `ps` shows the state `D`, a sleep that can't be interrupted, so even `kill -9` has to wait. [[m-ps]]",
        "An exit code of 128 plus a signal number usually means that this signal ended the process: 143 is 128 + 15 (SIGTERM), and 137 is 128 + 9 (SIGKILL). Not every high code is a signal: `ssh` returns 255 for its own errors. [[m-bash m-ssh]]"
      ],
      cmds: [
        { c: "pgrep -a NAME", m: "The PID and the full command line. [[x-pgrep]]" },
        { c: "ps -o pid,ppid,user,stat,etime,cmd -p PID", m: "Parent, user, state and running time. `S` (sleeping) and `R` (running) are normal, `D` waits for the disk, `Z` is a zombie. [[m-ps]]" },
        { c: "kill PID", m: "Sends SIGTERM. Always try this first. [[m-kill]]" },
        { c: "kill -9 PID", m: "Sends SIGKILL. The last choice, because the program can't clean up. [[m-kill m-signal]]" }
      ],
      q: "What is the difference between kill and kill -9? Which one do you use first?",
      a: "Plain kill sends SIGTERM, signal 15. It asks the process to stop, so the program can finish its work and close its files. Kill minus 9 sends SIGKILL. The kernel ends the process at once, and the program can't catch it or clean up. So I always start with plain kill, wait some seconds, and check if the process is gone. I use minus 9 only when it does not react, and then I check for leftovers, such as half-written files. I know the same idea from Docker, which I use every day. Docker stop sends SIGTERM first, waits 10 seconds by default, and then sends SIGKILL. So if a container always needs exactly 10 seconds to stop, the app inside probably does not handle SIGTERM. And if even minus 9 does nothing, I look at the state in ps. The state D means that the process waits for a disk or network storage. Then the storage is the problem, not the process.",
      basis: "work", s: "m-signal m-kill d-stop m-ps" },

    { id: "zombie", group: "run", imp: "less", title: "Zombie processes",
      what: "A zombie is a process that has ended, but its parent (the process that started it) has not collected its exit status yet. It runs no code and holds only one entry in the process table. [[m-wait]]",
      breaks: [
        "A few zombies are harmless. Thousands can fill the process table, and then no new process can start. [[m-wait]]",
        "`kill -9` does nothing, because the process is already dead. Fix or restart the parent. When the parent ends, the first process cleans up. [[m-wait]]",
        "In a container, your app is often PID 1. Then it also gets the orphans (processes whose own parent has ended) and may not collect them. `docker run --init` adds a small first process that does. It does not help if the app forgets its own children. [[d-runcli m-wait]]"
      ],
      cmds: [
        { c: "ps -eo pid,ppid,stat,cmd | awk '$3 ~ /^Z/'", m: "All zombies. The second column is the parent, the one to fix. [[m-ps]]" },
        { c: "ps -o pid,etime,cmd -p PARENT_PID", m: "Which program the parent is, and how long it has run. [[m-ps]]" }
      ],
      q: "You find 300 zombie processes on a server. What do you do?",
      a: "A zombie is already dead, so I can't kill it, and it uses almost nothing. But the number matters, because each one takes a place in the process table. If the table is full, the server can't start new processes. So I look at the parent. I list the zombies with ps and read the parent PID. If all 300 have the same parent, that program has a bug: it starts children and never collects their exit status. The quick fix is to restart the parent, because then the first process cleans up. The real fix is in the code, so I would show the developer which program it is and how fast the number grows. I have not seen this on a production server yet. The place where I would expect it is containers, which I use every day. There the app often runs as PID 1 and also gets processes whose parent has ended. The init option of docker run adds a small first process that collects those. But if the app forgets its own children, only a fix in the code helps.",
      basis: "bridge", s: "m-wait d-runcli" },

    { id: "users", group: "run", imp: "more", title: "Users, groups and sudo",
      what: "Every process runs as a user, and a group gives several users the same access. `sudo` lets a normal user run a command as root (the user who may do everything), if the rules in `/etc/sudoers` allow it. [[s-sudo s-sudoers]]",
      breaks: [
        "A user was added to a group, but the new group counts only after a new login. [[d-postinstall]]",
        "`usermod -G` without `-a` replaces the whole list, and the user loses the other groups. Use `sudo usermod -aG GROUP USER`. [[x-usermod]]",
        "With `sudo`, a command is not found or a variable is empty. sudo can use its own PATH (`secure_path`) and starts with a small, clean environment. [[s-sudoers]]",
        "A mistake in `/etc/sudoers` can stop `sudo` for everybody. Edit it only with `visudo`, which checks the file first. [[x-visudo]]"
      ],
      cmds: [
        { c: "id USER", m: "All groups of this user in the system. [[m-id]]" },
        { c: "id", m: "The groups of this login session. If the new group is missing here, log in again. [[m-id]]" },
        { c: "sudo -l", m: "What you may run with sudo. [[s-sudo]]" },
        { c: "sudo -u app COMMAND", m: "Runs a test as the user `app`, the user of the service. [[s-sudo]]" }
      ],
      q: "You added a user to a group, but they still can't open the shared folder. Why?",
      a: "The most likely reason is that the user has not logged in again. The groups are read at login, so an open session keeps the old list. I compare two commands. id with the user name shows the groups in the system, and id alone, in the user's session, shows what the session really has. If they are different, a new login fixes it. If both show the group, I check the folder. Does the group own it, and does it have r and x there? And can this user enter every folder above it? That needs x, for the user, for one of their groups or for all others. I did this kind of support at Volvo Cars. We had a data platform with more than 1,000 users, and I helped people with sign-in and group access. Many of them were not comfortable with the terminal, so I know how important clear steps in plain words are.",
      basis: "work", own: "One real group access case: what the user saw, what was missing, and how you fixed it.", s: "d-postinstall m-id m-pathres" },

    { id: "perms", group: "run", imp: "more", title: "File permissions: rwx, 644 and 755", diagram: "linux-perms",
      what: "Every file has an owner, a group and three sets of rights: for the owner, for the group and for all others. Read counts 4, write 2 and execute 1, so 644 means that the owner reads and writes and all others only read, and 755 also lets everybody run the program or enter the folder. [[m-chmod]]",
      breaks: [
        "The file is fine, but one folder above it has no `x` for this user. [[m-pathres]]",
        "New files get the wrong rights because of the umask, a setting that takes rights away. With umask 022, a new file gets 644 instead of 666. [[m-umask]]",
        "Somebody ran `chmod -R 777` to fix an error. Now everybody can change everything, and SSH refuses the keys, because others can write to the home folder. [[m-sshdconfig ec2-connecting]]",
        "You can't delete another user's file in `/tmp`. That is the sticky bit, the `t` in `drwxrwxrwt`: only the owner of the file or of the folder, or root, may delete it. [[m-chmod]]"
      ],
      cmds: [
        { c: "ls -l FILE; ls -ld FOLDER", m: "Rights, owner and group of a file, and of a folder itself. [[t-ls]]" },
        { c: "namei -l /full/path/file", m: "The rights of every folder on the way. Look for the first missing `x`. [[m-namei]]" },
        { c: "stat -c \"%a %U:%G %n\" FILE", m: "The rights as a number, the owner and the group. [[m-stat]]" },
        { c: "sudo -u app cat /path/file", m: "A real test as the user of the app. [[s-sudo]]" }
      ],
      q: "What do 644 and 755 mean, and when do you use each one?",
      a: "The three digits are for the owner, the group and everybody else. Each digit is a sum: 4 for read, 2 for write and 1 for execute. So 644 means that the owner can read and write, and the others can only read. That is right for normal files, such as a config file or a web page. 755 adds execute. A program needs it to run, and a folder needs it so that people can enter it. That is why folders are often 755. If a file holds a secret, such as a private key, I use 600 or 400, so that only the owner can read it. SSH even refuses a private key that others can read. One warning: I don't use 777 to make an error go away. It hides the real reason, which is mostly the wrong owner or a missing x on a folder above the file.",
      basis: "know", s: "m-chmod m-pathres ec2-connecting" },

    { id: "selinux", group: "run", imp: "less", title: "SELinux and AppArmor (basics)",
      what: "SELinux is a second permission check after the normal one: every process and file has a label, and only listed combinations are allowed. Amazon Linux 2023 has it switched on in permissive mode, which only writes a log entry and does not block; Ubuntu uses a similar tool, AppArmor. [[x-selinux8 al-selinux u-apparmor]]",
      breaks: [
        "In enforcing mode (the mode that blocks), a service gets `Permission denied` although owner and rights are correct. [[x-selinux8]]",
        "A file has the wrong label for its place. `restorecon` sets the default label again. [[x-restorecon]]",
        "Amazon Linux 2027, which is only a preview now, blocks by default. A service that works on 2023 can fail there. [[al27-compare]]",
        "Somebody switches SELinux off to fix one error. That removes the protection for all services."
      ],
      cmds: [
        { c: "getenforce", m: "`Enforcing` blocks, `Permissive` only logs, `Disabled` is off. [[x-getenforce]]" },
        { c: "sudo ausearch -m avc -ts recent", m: "The denials of the last 10 minutes, so repeat the failing action first. No result makes SELinux unlikely, but it is not a proof. [[x-ausearch]]" },
        { c: "sudo restorecon -Rv /path", m: "Sets the default labels again and lists what it changed. [[x-restorecon]]" },
        { c: "sudo aa-status", m: "The AppArmor profiles on Ubuntu, and which ones block. [[u-apparmor]]" }
      ],
      q: "The file permissions look right, but a service still gets Permission denied. What else can it be?",
      a: "If the normal permissions are right on the whole path, I think of an extra security layer. On Amazon Linux and Red Hat systems that is SELinux. On Ubuntu it is AppArmor. SELinux gives every file and process a label and allows only known combinations. So a web server can be refused a file even when the rights look fine. I check three things. First, getenforce. If it says permissive, SELinux only writes a log entry and does not block. That is the default on Amazon Linux 2023. The next version, now in preview, blocks by default. Second, the audit log, with ausearch, for a denial at the same time as the error. Third, the label of the file. If it is wrong, restorecon sets the default one again. I would not switch SELinux off to make the error go away. To be honest, I know only the basics here. I have not written SELinux rules at work, so for more than a wrong label I would use the documentation or ask a colleague.",
      basis: "bridge", s: "al-selinux al27-compare x-ausearch x-restorecon u-apparmor" },

    // ------------------------------------------------------------ files and disks
    { id: "layout", group: "disk", imp: "less", title: "File system layout: what is where",
      what: "Linux has one tree of folders that starts at `/`, and every disk is attached to a folder in this tree. Settings live in `/etc`, logs and changing data in `/var`, temporary files in `/tmp`, and `/proc` shows live information from the kernel. [[m-hier]]",
      breaks: [
        "`/var` fills up, because logs, caches and databases grow there. [[al-fsvar m-hier]]",
        "On Amazon Linux 2023, `/tmp` is in memory and may use up to half of the RAM. A big temporary file fails there although the disk has space. Use `/var/tmp`. [[al-tmpfs]]",
        "Files in `/run` are gone after a reboot, because that folder is in memory too. [[al-fsrun]]"
      ],
      cmds: [
        { c: "findmnt -T /path", m: "Which file system holds this path. [[m-findmnt]]" },
        { c: "df -hT /tmp /var", m: "Type, size and use of each one. `tmpfs` means in memory. [[m-df]]" },
        { c: "sudo du -xh -d 1 /var | sort -h", m: "The size of each folder, the biggest last. [[m-du]]" }
      ],
      q: "You log in to a server you have never seen. Where do you look for settings, logs and data?",
      a: "I start with the service, not with the folders. Systemctl status shows me the service and its process. Systemctl cat shows the unit file, and there I find the program, its user and often the path of its settings. Then I look at the standard places. Settings are in /etc. Logs are in the journal or in /var/log. Data is usually below /var/lib. With df and lsblk I see which disks exist and what is mounted where. At the end I look at the recent changes: the last reboot and the last package updates. I like this order because it works on a server without any documentation. I use the command line every day, so finding my way on a new machine is not the hard part. The important thing is that I only read at first, and I change nothing before I understand it.",
      basis: "work", s: "m-hier m-systemctl" },

    { id: "fstab", group: "disk", imp: "more", title: "Mounts and /etc/fstab",
      what: "Mounting connects the file system of a disk to a folder. `/etc/fstab` is the list of mounts that Linux does at every boot. [[m-mount m-fstab]]",
      ex: { label: "A safe line for an extra disk", code: "UUID=YOUR-UUID  /data  xfs  defaults,nofail  0  2",
        note: "In order: the UUID of the file system (from `lsblk -f`, not the volume ID that starts with `vol-`), the folder, the file system type, the options, the backup flag (leave it 0) and the check order at boot (0 never, 1 root disk, 2 other disks). [[ebs-using m-fstab]]" },
      breaks: [
        "The line is wrong, or the disk is missing. By default systemd waits 90 seconds for the disk, then the boot stops in emergency mode. SSH never starts. The instance status check often fails, but it can still pass on systems that start the network early, such as Amazon Linux 2023. The system log shows the real reason. [[y-sysconf kc-emergency kc-status ec2-status al-net]]",
        "The line uses a name such as `/dev/nvme1n1`. These names can change at the next boot. Use the UUID. [[ebs-nvme kc-status]]",
        "Somebody mounted the disk by hand only. After a reboot, the folder is empty. [[ebs-using]]",
        "A disk is mounted over a folder that already has files. The files are hidden, not lost. [[m-mount]]"
      ],
      cmds: [
        { c: "lsblk -f", m: "Disks, types, UUIDs and where they are mounted. [[m-lsblk]]" },
        { c: "sudo findmnt --verify", m: "Checks `/etc/fstab` for mistakes, for example a UUID that does not exist. Do this first. [[m-findmnt m-mount]]" },
        { c: "sudo mount -a", m: "Mounts everything in the file that is not mounted yet. No message is not a proof: with `nofail`, a missing disk gives no message. So check with the next command. [[ebs-using m-mount]]" },
        { c: "findmnt /data", m: "What is really mounted on this folder. No output: nothing. [[m-findmnt]]" }
      ],
      q: "Why can one wrong line in /etc/fstab stop an EC2 instance from booting?",
      a: "At boot, systemd reads fstab and mounts every disk in it. Without the option nofail, a disk counts as required. If the disk is missing, or the line has a mistake, the boot does not go on. The system goes to emergency mode, and network services such as SSH never start. From the outside, SSH does not work, and the instance status check often fails. The proof is in the system log: \"Dependency failed for Local File Systems\". To repair it, I would use the EC2 serial console, if it and a password are set up. If not, I would stop the instance, attach the root volume to a helper instance, correct the line and attach the volume again. To prevent it, three things help. Use the UUID and not the device name. Add nofail for every disk that is not the root disk. And test the file before a reboot: findmnt with the option verify, then mount minus a, then findmnt with the folder, to see that the disk is really there. The last check matters, because with nofail a missing disk gives no error. I have not had this failure at work, but I know the checks that prevent it, and they take only a minute.",
      basis: "bridge", s: "kc-emergency kc-status ebs-using m-systemdmount m-mount" },

    { id: "full", group: "disk", imp: "more", title: "Disk full and inodes full",
      what: "A file system can run out of space, or out of inodes, the small records that every file needs. Both give the same message: `No space left on device`. [[m-df m-open m-inode]]",
      breaks: [
        "Logs or old container images grow until the space is gone. [[al-fsvar d-prune]]",
        "Millions of tiny files, such as sessions or cache files, use all inodes while `df -h` still shows free space. [[m-df]]",
        "A big log was deleted, but the program still has it open. The space comes back only when the program closes it. [[m-unlink]]",
        "On ext4, 5 percent of the space is kept for root by default. Normal users get the error first. [[y-mke2fs]]"
      ],
      cmds: [
        { c: "df -h", m: "`Use%` at 100: no space. [[m-df]]" },
        { c: "df -i", m: "`IUse%` at 100: no inodes, so no new files. [[m-df]]" },
        { c: "sudo du -xh -d 1 / | sort -h | tail", m: "The biggest folders on this file system. Repeat one level deeper. [[m-du]]" },
        { c: "sudo lsof +L1", m: "Deleted files that are still open, with their size and program. [[m-lsof]]" }
      ],
      q: "df says the disk is full, but du finds only half of that. How can both be right?",
      a: "Both are right, because they measure different things. df asks the file system how much space is used. du walks through the folders and adds up the files that it can see. The difference is usually a file that was deleted while a program still has it open. The name is gone, so du does not see it. But the space is free only when the last program closes the file. I find it with lsof plus L1, which lists open files without a name. Often it is a log file that somebody removed by hand. Then I restart that service, or make it open a new log, and the space comes back. There are two smaller reasons. Without sudo, du can't read every folder, so it counts too little. And files can be hidden under a mount. To prevent it, I would set up log rotation, which packs and later deletes old logs, and empty a large log instead of deleting it.",
      basis: "know", s: "m-unlink m-lsof m-df m-du m-mount" },

    { id: "ebs", group: "disk", imp: "more", title: "EBS volumes: make a disk bigger",
      what: "An EBS volume is a network disk for an EC2 instance. After you make it bigger, the layers inside must grow too: first the partition (a section of the disk), if there is one, and then the file system. [[ebs-extend]]",
      ex: { label: "The three steps, after you change the size in AWS", code: "lsblk                              # disk 100G, partition still 50G\nsudo growpart /dev/nvme0n1 1       # grow partition 1 (mind the space)\nsudo xfs_growfs -d /               # XFS: give the folder\nsudo resize2fs /dev/nvme0n1p1      # ext4: give the partition",
        note: "Use only one of the last two lines. `df -hT` shows the file system type. Does `lsblk` show no partition, as on many extra data disks? Then skip `growpart`, and give `resize2fs` the disk name. Take a snapshot first. [[ebs-extend]]" },
      breaks: [
        "The volume grew, but the partition or the file system did not. `df -h` still shows the old size. [[ebs-extend]]",
        "`growpart` says `NOCHANGE`: the partition already fills the disk. Check that the volume change really started. [[ebs-extend]]",
        "The root disk is 100 percent full, so `growpart` can't write its small temporary file in `/tmp`. Free some space, or mount a small memory file system on `/tmp` for a moment. On Amazon Linux 2023, `/tmp` is already in memory. [[kc-volsize al-tmpfs]]",
        "A volume can't be made smaller. Copy the data to a new, smaller volume. [[ebs-modify]]"
      ],
      cmds: [
        { c: "lsblk", m: "Is the disk bigger than the partition? Then the partition must grow. [[ebs-extend]]" },
        { c: "df -hT", m: "The type and the size that Linux can really use. [[m-df]]" },
        { c: "aws ec2 describe-volumes-modifications --volume-ids ID", m: "The state of the size change. At `optimizing` you can already use the new size. [[ebs-modmon]]" }
      ],
      q: "A customer grew an EBS volume from 50 to 100 GiB, but the server still shows 50. What is missing?",
      a: "The customer has done only the first step. The console changes only the volume. Inside the server, the partition and the file system must grow too. So I ask for the output of lsblk and df minus h T. If lsblk shows the disk with 100 and a partition with 50, the next step is growpart. If the disk has no partition, as on many extra data disks, I skip that step. Then the file system must grow. For XFS that is xfs_growfs with the folder, and for ext4 it is resize2fs with the partition, or with the disk itself if there is no partition. All this works while the server is running, but I would tell the customer to take a snapshot first. One more point: a volume can't shrink again. I used Terraform at Volvo Cars, so I would also ask if the volume is managed by code. If it is, the new size must go into the code too, or the code and the real volume no longer match.",
      basis: "work", s: "ebs-extend ebs-modify" },

    { id: "lvm", group: "disk", imp: "less", title: "Logical volumes (LVM), the basics",
      what: "LVM is a flexible layer between disks and file systems. Disks become physical volumes (PV), several PVs form a volume group (VG), and you cut logical volumes (LV) out of the group. [[m-lvm]]",
      breaks: [
        "The EBS volume is bigger, but LVM still sees the old size. Look at `sudo pvs`. If the physical volume is the whole disk, run `pvresize` on the disk. If it is a partition, run `growpart` first, and then `pvresize` on the partition. [[w-pvresize]]",
        "The group has no free space, so the logical volume can't grow. Add a disk to the group or grow one. [[m-lvm m-lvextend]]",
        "The logical volume grew, but the file system did not, because the option `-r` was missing. [[m-lvextend]]"
      ],
      cmds: [
        { c: "sudo pvs; sudo vgs; sudo lvs", m: "The disks, the groups and the logical volumes. `VFree` is the space you can still use. On Amazon Linux 2023, install the tools first: `sudo dnf install lvm2`. [[w-pvs m-lvm w-alami]]" },
        { c: "sudo pvresize /dev/nvme1n1", m: "Tells LVM that the disk is bigger. [[w-pvresize]]" },
        { c: "sudo lvextend -r -l +100%FREE /dev/GROUP/NAME", m: "Gives all free space to one logical volume and grows its file system. [[m-lvextend]]" }
      ],
      q: "How do you give more space to a file system on LVM?",
      a: "First I look at what is there, with pvs, vgs and lvs. They show the disks, the group and the logical volumes. The important number is the free space in the group. If there is free space, one command is enough: lvextend with the option minus r. It grows the logical volume and the file system together. If there is no free space, I have two ways. I grow the EBS volume, then the partition if there is one, and run pvresize, so that LVM sees the new size. Or I attach a second volume and add it to the group. Then I run lvextend. Before any change I take snapshots of all disks in the group. I have not run LVM in production. My experience is with containers and cloud platforms. But the idea is the same as with a partition: every layer must grow, from the outside to the inside.",
      basis: "bridge", s: "m-lvm w-pvresize m-lvextend" },

    // ------------------------------------------------------------ CPU and memory
    { id: "load", group: "cpu", imp: "more", title: "Load average, CPU use and steal time",
      what: "Load average is the number of tasks that run, wait for a CPU, or are stuck waiting for the disk, as an average over 1, 5 and 15 minutes. Steal time (`st`) is CPU time that your virtual server wanted but the host gave to somebody else. [[m-uptime m-top]]",
      breaks: [
        "The load stays above the number of CPUs: tasks have to wait. [[m-uptime]]",
        "The load is high, but the CPU is idle: tasks wait for the disk. `wa` is high. [[m-uptime m-top]]",
        "A T type instance (it saves CPU credits when it is quiet) has used up its credits. In standard mode it falls back to its low baseline speed. [[ec2-burst]]",
        "`st` stays high: the host does not give your server the CPU time it asks for. On a T type instance, check the CPU credits first, because an empty credit balance also shows as steal. If credits are not the reason, a stop and start usually moves the server to another host. A stop erases instance store disks. [[m-top kc-cpu ec2-stopstart]]"
      ],
      cmds: [
        { c: "uptime", m: "The load of the last 1, 5 and 15 minutes. Is it going up or down? [[m-uptime]]" },
        { c: "nproc", m: "The number of CPUs. Compare the load with it. [[w-nproc]]" },
        { c: "top", m: "`us` programs, `sy` kernel, `wa` waiting for the disk, `st` steal. Press `P` to sort by CPU, `M` to sort by memory. [[m-top]]" },
        { c: "vmstat 1", m: "`r` above the number of CPUs: a queue for the CPU. `b`: tasks blocked on the disk. [[m-vmstat]]" }
      ],
      q: "The load average is 8. Is that a problem?",
      a: "It depends on two things: the number of CPUs and the reason for the load. I run nproc. With 16 CPUs, a load of 8 is usually fine. With 2 CPUs, about six tasks are waiting all the time. Then I look at the three numbers, for 1, 5 and 15 minutes. They tell me if it is getting better or worse. Next I want to know why. If the CPU is busy in top, I find the process at the top of the list. If the CPU is mostly idle but the load is high, the tasks are waiting for the disk, because Linux counts those too. Then I use iostat to find the slow disk. On a virtual server I also look at the steal time. And on a T type instance I check the CPU credits in CloudWatch. So I never give an answer from the load number alone.",
      basis: "know", s: "m-uptime m-top ec2-burst m-iostat" },

    { id: "memory", group: "cpu", imp: "more", title: "Memory, cache and swap",
      what: "Linux uses spare memory to keep copies of files (the cache), because memory is much faster than a disk, and it gives this memory back when programs need it. Swap is disk space that is used when memory is short, and it is slow. [[m-free k-oom]]",
      breaks: [
        "People see a low `free` value and worry. The important value is `available`: the memory that new programs can still get without swap. [[m-free]]",
        "A real shortage: `available` is near zero. If the server has swap, `si` and `so` in `vmstat` are also above zero: it moves memory to disk and back and gets very slow. Without swap they stay at zero, and the next sign is the OOM killer (the kernel ends a process). [[m-vmstat k-oom]]",
        "A memory leak: one process grows all the time, until the OOM killer ends it. [[k-oom]]",
        "The standard EC2 metrics do not show the memory inside the server. The CloudWatch agent adds it, for example `mem_used_percent`. [[ec2-metrics cwagent]]"
      ],
      cmds: [
        { c: "free -h", m: "Read `available`. `buff/cache` is mostly copies of files, and Linux can give back most of it. [[m-free]]" },
        { c: "vmstat 1", m: "`si` and `so` above zero all the time: real memory pressure. Without swap they are always zero, so zero proves nothing. [[m-vmstat]]" },
        { c: "ps aux --sort=-%mem | head", m: "The biggest processes. `RSS` is the real memory. [[m-ps]]" },
        { c: "swapon --show", m: "Is there swap, and how much is used? No output: no swap. [[m-swapon]]" }
      ],
      q: "A customer says: my server has only 200 MB of free memory. Will it crash?",
      a: "I would calm the customer first, because this is often normal. Linux uses spare memory to keep copies of files, the cache, because memory is much faster than a disk. When a program needs the memory, Linux gives it back. So the free column is low on a healthy server. The important number is the column available. If there are 5 GB available, there is no problem. Then I check for real signs of pressure. If the server has swap, do the swap numbers in vmstat move all the time? Are there OOM killer messages in the kernel log? Does one process grow day after day? If all this is quiet, I explain it in plain words and suggest an alarm on memory, with the CloudWatch agent. At Volvo Cars I supported users who were not comfortable with the terminal, so I would keep it short: this is normal, this is the number to watch, and at this value please call us.",
      basis: "work", s: "m-free m-vmstat k-oom cwagent" },

    { id: "oom", group: "cpu", imp: "more", title: "The OOM killer",
      what: "OOM means out of memory. When the kernel can't get enough memory, its OOM killer chooses a process and ends it, to save the rest of the system. [[k-oom]]",
      breaks: [
        "The app is gone, and its own log shows no error. The kernel used SIGKILL, so the app had no time to write a last line. [[m-signal y-oomkill]]",
        "A container reaches its own memory limit. The kernel ends a process inside this container, even if the host has free memory. [[k-cgroup2]]",
        "The process that dies is not always the guilty one. The kernel mostly picks a process that uses a lot of memory. [[w-oomscore]]"
      ],
      cmds: [
        { c: "sudo journalctl -k | grep -i \"killed process\"", m: "The time, the name and the memory of the process that was ended. `-k` shows only the current boot. If the server restarted since then, add `-b -1`. [[y-oomkill m-journalctl]]" },
        { c: "sudo dmesg -T | grep -i oom", m: "The same from the live kernel log, with readable times. [[m-dmesg]]" },
        { c: "systemctl status NAME", m: "`Result: oom-kill` means that this service was the victim. [[m-systemdexec m-systemdservice]]" },
        { c: "docker inspect -f \"{{.State.OOMKilled}}\" NAME", m: "`true`: the container ran out of memory. When it starts again, the value goes back to `false`. Then look at the kernel log. [[w-swagger d-inspect]]" }
      ],
      q: "A process disappeared during the night, and its own log shows no error. How do you find out why?",
      a: "When a log just stops without an error, I think of something outside the program. My first suspect is the OOM killer. It ends a process with signal 9, so the program can't write a last line. The proof is in the kernel log. I run journalctl minus k for that night and search for \"killed process\". Minus k shows only the current boot, so if the server restarted since then, I add minus b minus 1. The entry shows the time, the name and the memory. If I find nothing there, I look for other reasons: a reboot, a package update, a scheduled job, or a person who stopped it. Then I ask why the memory ran out, because the process that was killed is not always the one that leaked. At Proptimal I debugged a production crash from the logs, so the first step is familiar to me: find the exact time, and then read every log around that time, not only the log of the app.",
      basis: "work", own: "One sentence on the Proptimal crash: what the logs showed and what you changed.", s: "k-oom y-oomkill m-journalctl w-oomscore" },

    { id: "limits", group: "cpu", imp: "less", title: "Limits: too many open files",
      what: "Linux limits how many files and connections one process may have open; each one uses a file descriptor (a number for something that is open). When the limit is reached, the app gets `Too many open files`. [[m-open]]",
      breaks: [
        "Every client connection needs a descriptor, so the app fails only when it is busy. [[m-open v-procfd]]",
        "You raise the limit in `/etc/security/limits.conf`, and the service does not change. That file is for login sessions. A systemd service needs `LimitNOFILE=` in its unit file. [[m-limits m-systemdexec]]",
        "The app opens files and never closes them. A higher limit only moves the crash to a later time."
      ],
      cmds: [
        { c: "cat /proc/PID/limits", m: "`Max open files` is the real limit of this process. [[v-proclimits]]" },
        { c: "sudo ls /proc/PID/fd | wc -l", m: "How many are open now. Run it twice. Does the number grow? [[v-procfd]]" },
        { c: "sudo lsof -p PID", m: "What they are: files, logs or connections. [[m-lsof]]" }
      ],
      q: "A service fails with \"Too many open files\", but only at busy times. What do you do?",
      a: "Every open file and every network connection uses one file descriptor, and each process has a limit. At busy times there are more connections, so the service hits the limit. First I read the real limit of the running process, in /proc, in the file limits. Then I count how many are open now. The important question is: is it a normal need or a leak? If the number goes up with the traffic and comes down again, the limit is too low. For a systemd service I raise it in the unit file, with LimitNOFILE, because the limits file in /etc/security is only for login sessions. If the number only grows and never comes down, the app forgets to close something. Then a higher limit gives me some hours, but the fix is in the code. I use Python every day, and there I would first look for files and connections that are opened without a clean close.",
      basis: "work", s: "v-proclimits v-procfd m-limits m-systemdexec" }
  ];
})();
