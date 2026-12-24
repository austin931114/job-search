// Linux interview guide, part 4 of the topics: questions that AWS support and cloud interviews ask and the guide didn't
// answer yet. Launching an instance, repeated reboots, environment variables, everyday commands, and paging. Written 2026-12-23.
// Which report asks what: research/56-more-questions-aws-support-2026-12-23.md. Every fact was read on the linked page that day.
(function () {
  var G = window.INTERVIEW.linux;
  // A subject page may load this file without linux-topics-3.js, which adds the group "inside".
  G.topicGroups = G.topicGroups || [];
  if (!G.topicGroups.some(function (g) { return g.id === "inside"; })) G.topicGroups.push({ id: "inside", title: "Inside Linux: what SRE screens ask" });
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "x4-r38109": { t: "PracHub: Datadog cloud engineer, story reported March 2026 (second-hand)", u: "https://prachub.com/interview-experiences/datadog-cloud-platform-engineer-interview-with-an-ec2-walkthrough-and-a-director-final-38109" },
    "x4-r27245": { t: "PracHub: Equifax site reliability engineer, story reported January 2025 (second-hand)", u: "https://prachub.com/interview-experiences/equifax-site-reliability-engineer-interview-with-an-ec2-networking-question-27245" },
    "x4-r37152": { t: "PracHub: Workday cloud engineer, story reported March 2026 (second-hand)", u: "https://prachub.com/interview-experiences/workday-cloud-and-platform-engineer-interview-on-incident-triage-and-linux-37152" },
    "x4-rgdcse": { t: "Glassdoor: Amazon Cloud Support Engineer questions, undated (seen in search results only)", u: "https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm" },
    "x4-soenv": { t: "Stack Overflow: environment variables on Elastic Beanstalk (112,000 views)", u: "https://stackoverflow.com/questions/11211007/how-do-you-pass-custom-environment-variable-on-amazon-elastic-beanstalk-aws-ebs" },
    "x4-params": { t: "EC2 guide: every setting of a launch", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-launch-parameters.html" },
    "x4-errors": { t: "EC2 developer guide: error codes", u: "https://docs.aws.amazon.com/ec2/latest/devguide/errors-overview.html" },
    "x4-launchtr": { t: "EC2 guide: Troubleshoot instance launch issues", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/troubleshooting-launch.html" },
    "x4-odquota": { t: "EC2 guide: On-Demand Instances and their quotas", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-on-demand-instances.html" },
    "x4-odcr": { t: "EC2 guide: On-Demand Capacity Reservations", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-capacity-reservations.html" },
    "x4-ami": { t: "EC2 guide: AMI characteristics", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ComponentsAMIs.html" },
    "x4-attachrole": { t: "EC2 guide: Attach an IAM role to an instance", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/attach-iam-role.html" },
    "x4-sgchange": { t: "EC2 guide: Change the security groups of an instance", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/changing-security-group.html" },
    "x4-resize": { t: "EC2 guide: Change the instance type", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/change-instance-type-of-ebs-backed-instance.html" },
    "x4-stop": { t: "EC2 guide: What a stop and start changes", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/how-ec2-instance-stop-start-works.html" },
    "x4-quota": { t: "EC2 instance types guide: instance quotas", u: "https://docs.aws.amazon.com/ec2/latest/instancetypes/ec2-instance-quotas.html" },
    "x4-events": { t: "EC2 guide: Scheduled events", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-instances-status-check_sched.html" },
    "x4-asgreplace": { t: "EC2 Auto Scaling guide: Replace unhealthy instances", u: "https://docs.aws.amazon.com/autoscaling/ec2/userguide/replace-unhealthy-instance.html" },
    "x4-sysctlk": { t: "Linux kernel docs: /proc/sys/kernel settings", u: "https://docs.kernel.org/admin-guide/sysctl/kernel.html" },
    "x4-winreboot": { t: "Microsoft Learn: Unexpected reboots in the system event log", u: "https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/troubleshoot-unexpected-reboots-system-event-logs" },
    "x4-ipmitool": { t: "man page: ipmitool(1)", u: "https://man.archlinux.org/man/ipmitool.1.en" },
    "x4-bashstart": { t: "Bash manual: startup files", u: "https://www.gnu.org/software/bash/manual/html_node/Bash-Startup-Files.html" },
    "x4-bashenv": { t: "Bash manual: environment", u: "https://www.gnu.org/software/bash/manual/html_node/Environment.html" },
    "x4-pamenv": { t: "man page: pam_env(8)", u: "https://man7.org/linux/man-pages/man8/pam_env.8.html" },
    "x4-procenv": { t: "man page: proc_pid_environ(5)", u: "https://man7.org/linux/man-pages/man5/proc_pid_environ.5.html" },
    "x4-ebenv": { t: "Elastic Beanstalk guide: environment properties", u: "https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/environments-cfg-softwaresettings.html" },
    "x4-rgdtam25": { t: "Glassdoor: AWS technical account manager questions, with a review of 2025 (seen in search results only)", u: "https://www.glassdoor.com/Interview/Amazon-Web-Services-Technical-Account-Manager-Interview-Questions-EI_IE7470741.0,19_KO20,45.htm" },
    "x4-r37850": { t: "PracHub: Amazon DevOps consultant, story reported July 2026 (second-hand)", u: "https://prachub.com/interview-experiences/amazon-devops-consultant-interview-on-linux-and-networking-37850" },
    "x4-r37213": { t: "PracHub: Akamai network engineer, story reported May 2026 (second-hand)", u: "https://prachub.com/interview-experiences/akamai-network-engineer-interview-on-dns-tls-and-troubleshooting-37213" },
    "x4-less": { t: "man page: less(1)", u: "https://man7.org/linux/man-pages/man1/less.1.html" },
    "x4-scp": { t: "OpenSSH manual: scp(1)", u: "https://man.openbsd.org/scp.1" },
    "x4-vim": { t: "Vim user manual: the first steps", u: "https://vimhelp.org/usr_02.txt.html" },
    "x4-man": { t: "man page: man(1)", u: "https://man7.org/linux/man-pages/man1/man.1.html" },
    "x4-ssmssh": { t: "Systems Manager guide: SSH and SCP through Session Manager", u: "https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-getting-started-enable-ssh-connections.html" },
    "x4-ostepseg": { t: "Operating Systems: Three Easy Pieces, chapter on segmentation (free textbook)", u: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-segmentation.pdf" },
    "x4-ostepswap": { t: "Operating Systems: Three Easy Pieces, chapter on swap space (free textbook)", u: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf" },
    "x4-fsgs": { t: "Linux kernel docs: segments on 64-bit x86", u: "https://docs.kernel.org/arch/x86/x86_64/fsgs.html" },
    "x4-rusage": { t: "man page: getrusage(2)", u: "https://man7.org/linux/man-pages/man2/getrusage.2.html" }
  });
  G.topics = (G.topics || []).concat([
    { id: "launch", group: "ec2", imp: "more", title: "Launch an EC2 instance, and why a launch fails",
      terms: ["ami", "security-group", "user-data", "service-quota", "instance-status-check", "public-subnet"],
      what: "A launch is a list of choices: the image, the size, the network, the firewall, the disks, a way in, and the role. The console fills in a default for all of them except the key pair, so many customers don't know what they chose. [[x4-params]]",
      why: "More important: a candidate at Datadog had to walk through launching an instance (March 2026), and one at Equifax had to open a port on one (January 2025). [[x4-r38109 x4-r27245]]",
      table: { head: ["Choice", "What it decides", "What goes wrong"],
        rows: [
          ["Image (AMI)", "The operating system and what's installed on it", "It belongs to one Region, and its processor type has to fit the instance type [[x4-ami]]"],
          ["Instance type", "CPU, memory and network speed", "The account's quota is used up, or AWS has no free machine of this type in this zone [[x4-errors]]"],
          ["Subnet and public IP", "The zone, and whether the internet can reach it", "Outside a default subnet, there's no public address unless you ask for one [[x4-params]]"],
          ["Security group", "Which traffic may come in", "The port of the app isn't open, or it's open to the wrong address"],
          ["Key pair and role", "How people get in, and what the server may do in AWS", "No key and no role for Session Manager: nobody gets in"],
          ["Disks and user data", "Storage, and a script for the first start", "The script failed, and the server still shows as running [[ec2-userdata]]"]
        ] },
      ex: { label: "The same launch as one command, and the two checks after it",
        code: "aws ec2 run-instances --image-id ami-EXAMPLE --instance-type t3.micro \\\n  --subnet-id subnet-EXAMPLE --associate-public-ip-address \\\n  --security-group-ids sg-EXAMPLE --key-name my-key \\\n  --iam-instance-profile Name=web-role --user-data file://setup.sh\n\naws ec2 describe-instance-status --instance-ids i-EXAMPLE\naws ec2 describe-instances --instance-ids i-EXAMPLE \\\n  --query \"Reservations[].Instances[].StateReason\"" },
      breaks: [
        "**`InsufficientInstanceCapacity`.** AWS has no free machine of this type in this zone right now. It has nothing to do with the customer's limits. [[x4-launchtr]]",
        "**`VcpuLimitExceeded`.** The account may not run more vCPUs of this family in this Region. That's a quota, and it can be raised. [[x4-errors x4-odquota]]",
        "**It goes from pending straight to terminated.** The reason is in `StateReason`: often a volume limit, or an encryption key that the launch isn't allowed to use. [[x4-launchtr]]",
        "**It runs, but nobody can reach it.** Check the public address, the route to the internet gateway, the security group, and then the service on the server. [[ec2-connecting]]"
      ],
      checks: [
        "It fails at once: read the error code.",
        "Pending, then terminated: read `StateReason`.",
        "Running, but not reachable: the public address, the route, the security group, then the service.",
        "Reachable, but no app: `/var/log/cloud-init-output.log` shows what the user data script did. [[ec2-userdata]]"
      ],
      q: "Walk me through launching an EC2 instance that a customer can reach from the internet.",
      a: "I'd go through the choices in order. First the image: which operating system, and does it exist in this Region? Then the instance type, so CPU and memory. Then the network. It needs a public subnet, which means a route to an internet gateway, and it needs a public IP address. Then the security group: I open only the port of the app, for example 443, to everyone. For logging in, I'd use Session Manager with a role, so that SSH doesn't have to be open at all. Then the disk size and, if they want, a user data script that installs the app at the first start. After the launch I wait for the status checks, and then I test from outside: does the port answer? If the launch itself fails, I read the error. InsufficientInstanceCapacity means that AWS has no free machine of that type in that zone, so I try another zone or type. VcpuLimitExceeded means that the account's quota is used up. If it runs but can't be reached, it's nearly always the address, the route or the security group.",
      basis: "know",
      short: "I choose an image and a size, then the network: a public subnet, a public IP, and a security group that opens only the port of the app. I log in through Session Manager with a role, so SSH stays closed. A user data script can install the app. Then I wait for the status checks and test the port from outside. If that fails, I check the address, the route and the security group.",
      points: [
        "Image, size, network, firewall, disk, a way in, and the role.",
        "To be reached from the internet, it needs a public address, a route and an open port.",
        "Open only the port of the app, and log in through Session Manager.",
        "No capacity is AWS's side. A vCPU limit is the account's quota.",
        "Wait for the status checks, then test from outside."
      ],
      next: [
        { q: "The launch fails with InsufficientInstanceCapacity. What do you tell the customer?",
          a: "It isn't their limit: AWS has no free machine of that type in that zone now. They can wait some minutes, ask for fewer at once, leave the zone open, or take a similar type. If they must have it on a certain day, a Capacity Reservation keeps it for them, and they pay for it from then on. [[x4-launchtr x4-odcr]]" },
        { q: "And VcpuLimitExceeded?",
          a: "Every account has a quota of vCPUs per Region for each family of types. They stop what they don't need, or ask for a higher quota. AWS also raises it by itself as the use grows. [[x4-errors x4-odquota x4-quota]]" },
        { q: "What can you change after the launch?",
          a: "The security groups, the role and the disk size, while it runs. The instance type after a stop. For another zone or another image, I launch a new instance, from an image of the old one if needed. [[x4-sgchange x4-attachrole ebs-modify x4-resize]]" },
        { q: "The public IP address changed. Why?",
          a: "The instance was stopped and started. A normal public address is given back at the stop. An Elastic IP address stays, and a reboot changes nothing. [[x4-stop ec2-reboot]]" }
      ] },
    { id: "reboots", group: "run", imp: "more", title: "A server that keeps rebooting",
      terms: ["kernel-panic", "journalctl", "ec2-system-log", "instance-status-check", "oom-killer", "asg"],
      what: "Every restart is one of two kinds. **Clean:** somebody or something gave an order, and the log shows how the services were stopped. **Not clean:** the log just ends, because of a crash, the power or the hardware. Which kind it is decides where you look. The case The server restarted at night, and nobody did it goes through one single restart step by step.",
      why: "More important: an undated Amazon cloud support report asks how you'd find out why a user's system keeps rebooting. [[x4-rgdcse]]",
      ex: { label: "Three commands that sort it",
        code: "last -x reboot shutdown | head     # a reboot with no shutdown before it: not clean\njournalctl --list-boots            # how many boots, and how long each one lasted\njournalctl -b -1 -e                # the last lines before the latest restart",
        note: "Ubuntu 26.04 and Debian 13 come without `last` until you install the package `wtmpdb`. The two `journalctl` commands work without it. [[u-wtmpdb u-debian13]]" },
      table: { head: ["What you see", "What it points to", "What to check next"],
        rows: [
          ["Services stop one after another", "An order: updates, a person, a script, a tool", "The update log and cron. On AWS, CloudTrail for `RebootInstances` [[u-unattended y-cloudtrail]]"],
          ["The log ends in the middle", "A kernel panic, the power, the hardware or the host", "The console output, and the hardware log on a real machine [[ec2-consoleout x4-ipmitool]]"],
          ["It never gets past the boot", "A bad change to the kernel, a driver or a disk", "Boot the older kernel, and undo the last change"],
          ["Always after the same number of minutes", "A timer, a watchdog, or a program that fills the memory", "Memory and load in the minutes before"],
          ["The instance ID is new each time", "Not a reboot: Auto Scaling replaces a server that fails its check", "The group's activity history gives the reason [[x4-asgreplace]]"]
        ] },
      breaks: [
        "**The system restarts itself after a crash.** The setting `kernel.panic` can tell the kernel to reboot some seconds after a panic, so the message is gone from the screen. `sysctl kernel.panic` shows it. [[x4-sysctlk]]",
        "**Low memory alone doesn't reboot Linux.** By default, the OOM killer stops one process, and the system goes on. Only the setting `vm.panic_on_oom` turns that into a panic. [[k-vmsysctl]]",
        "**There's no old log.** If the journal is kept only in memory, it's gone after each restart. Make it persistent first, or send it away, and wait for the next one. [[m-journaldconf]]"
      ],
      checks: [
        "Since when, how often, and always at the same time of day?",
        "What changed before the first time: an update, a new driver, new memory, a new app?",
        "Is it the whole server, or only the app? `uptime` tells how long the server has been running.",
        "On EC2: the same instance ID, the status checks, the scheduled events, and CloudTrail."
      ],
      q: "A customer says that their server keeps rebooting. How do you find out why?",
      a: "First I ask some questions. Since when, how often, and is there a pattern, like every night at three? What changed before it started? And is it the whole server, or only the app? Then I sort it into two kinds. I look at the last lines before a restart. If the services were stopped one after another, it was a clean restart, so something gave the order. It could be automatic updates, a scheduled job, a person, or a tool from outside. On AWS, CloudTrail shows such a call. If the log just stops in the middle, it wasn't clean. Then I think of a kernel panic, the power, or the hardware. On EC2, I read the console output and the status checks. A failed system check is AWS's side, and a stop and start moves the server to another host. On a real machine, I look at the hardware log and the temperature. If it can't stay up at all, I boot the previous kernel or undo the last change first, so that the customer can work. And I make sure that the logs survive, because otherwise the next restart teaches me nothing.",
      basis: "know",
      short: "I ask since when, how often and what changed. Then I read the last lines before a restart. If the services stopped in order, something gave the order: updates, a job, a person. If the log just ends, it was a crash, power or hardware, so I read the console output and the status checks. If it can't stay up, I undo the last change first. And I make sure that the logs survive.",
      points: [
        "Ask since when, how often, and what changed before it started.",
        "Read the last lines before the restart: clean, or cut off?",
        "Clean: updates, a job, a person or a call in CloudTrail.",
        "Cut off: a kernel panic, the power, the hardware or the host.",
        "Keep the logs over a restart, so that the next one tells you something."
      ],
      next: [
        { q: "How would you check this on Windows?",
          a: "In the System event log. Event 1074 names the program and the user that asked for the restart. Event 41 or 6008 means that Windows went down without a proper shutdown. Event 1001 means a blue screen, and it names the memory dump. [[x4-winreboot]]" },
        { q: "On EC2, could AWS itself be the reason?",
          a: "Yes. AWS can schedule a reboot or a retirement for maintenance. It sends an email first, and the event is shown in the EC2 console. A failed system status check also points to the host. [[x4-events ec2-status]]" },
        { q: "It restarts every few minutes, and you can't log in long enough. What do you do?",
          a: "On EC2, I read the console output without logging in. Then I stop the instance and attach its root disk to a helper instance in the same zone, so I can read the logs there. On a real machine, I boot from a rescue disk. [[ec2-consoleout]]" }
      ] },
    { id: "env", group: "run", imp: "more", title: "An environment variable works in the shell, but not in the service",
      terms: ["environment-variable", "shell", "systemd", "cron", "process"],
      what: "An environment variable is a name with a value that a process gets when it starts. A child gets a copy from its parent. So a variable that you export in your shell reaches only what you start from that shell. A service is started by systemd, and a cron job by cron, so neither of them has it. [[x4-bashenv m-systemdexec m-crontab5]]",
      why: "More important: a cloud engineer candidate at Workday had to say how to keep a variable after a logout (March 2026). For customers it's a daily problem: the same question for Elastic Beanstalk has 112,000 views on Stack Overflow. [[x4-r37152 x4-soenv]]",
      table: { head: ["Who needs the variable", "Where to set it"],
        rows: [
          ["You, in every new terminal", "`~/.bashrc`. A login shell reads `~/.bash_profile` or `~/.profile` instead, and that file often loads `.bashrc` [[x4-bashstart]]"],
          ["Every user who logs in", "`/etc/environment`, as plain `NAME=value` lines [[x4-pamenv]]"],
          ["A systemd service", "`Environment=` or `EnvironmentFile=` in the service's file [[m-systemdexec]]"],
          ["A cron job", "A line `NAME=value` at the top of the crontab [[m-crontab5]]"],
          ["A container", "`docker run -e NAME=value`, or the task definition on ECS [[d-runcli]]"],
          ["An app on Elastic Beanstalk", "The environment properties of the environment [[x4-ebenv]]"]
        ] },
      ex: { label: "Set it for a service, and prove that the process has it",
        code: "sudo systemctl edit shop            # opens an extra file for the service\n[Service]\nEnvironment=\"DB_HOST=db.example.internal\"\n\nsudo systemctl restart shop\npid=$(systemctl show -p MainPID --value shop)\nsudo cat /proc/$pid/environ | tr '\\0' '\\n' | grep DB_HOST",
        note: "`/proc/PID/environ` shows what the process got at its start. A process that already runs never sees a later change, so restart it. [[x4-procenv]]" },
      breaks: [
        "**You forgot `export`.** Without it, the variable stays in the shell, and programs that you start don't get it. [[x4-bashenv]]",
        "**You changed the file, but nothing happens.** The service still runs with the old values. Restart it.",
        "**It works for you, but not with `sudo`.** `sudo` starts with a cleaned environment by default. [[s-sudoers]]",
        "**A password in a variable leaks.** It shows up in crash reports, in debug pages and for everyone who may read the service's settings. Use a secrets store."
      ],
      cmds: [
        { c: "printenv DB_HOST", m: "Is it exported in this shell? `echo` also shows a variable that isn't." },
        { c: "systemctl show shop -p Environment", m: "What systemd will give to the service at its next start." },
        { c: "env -i /bin/sh -c /opt/shop/start.sh", m: "Starts the program with an empty environment, almost as cron or systemd does." }
      ],
      q: "An environment variable works in my terminal, but my service doesn't see it. Why, and how do you fix it?",
      a: "Because your service isn't started from your terminal. Every process gets its variables from whoever starts it. When you type export, it counts for your shell and for the programs that you start from there. When you log out, it's gone. Your service is started by systemd, which knows nothing about your shell and doesn't read your bashrc. So I'd set the variable where the service is defined. I'd run systemctl edit for that service, add an Environment line, and restart it. Then I'd check it instead of hoping: the file environ under proc, with the process ID, shows what the process really got. For a cron job it's the same idea, but the line goes to the top of the crontab. For a container, it goes into the docker run command or the task definition. If you only want it in every new terminal, bashrc is the right place. And if the value is a password, I'd rather not put it into a variable by hand at all. I'd let the app fetch it from a secrets store.",
      basis: "know",
      short: "A process gets its variables from whoever starts it. An export in your terminal counts only for what you start there. systemd starts your service, and it doesn't read your bashrc. So I set the variable in the service's own settings with `systemctl edit`, restart it, and look at `/proc/PID/environ` to prove it. For cron, the line goes into the crontab, and for a container into the run command or the task definition.",
      points: [
        "A process gets its variables from its parent, when it starts.",
        "`export` in a terminal counts only for programs started there.",
        "For a service, use `Environment=` in the unit, then restart it.",
        "`/proc/PID/environ` proves what the process really got.",
        "Keep passwords in a secrets store, not in a variable set by hand."
      ],
      next: [
        { q: "What's the difference between `.bashrc` and `.bash_profile`?",
          a: "Bash reads `.bash_profile` when you log in, and `.bashrc` when you open another interactive shell. Most systems load `.bashrc` from the profile, so that both give the same result. A script reads neither. [[x4-bashstart]]" },
        { q: "Two values for the same variable: which one wins?",
          a: "The last one that is set. For a service, values from `EnvironmentFile=` win over `Environment=`. For anything else, look at the running process, not at the files. [[m-systemdexec]]" },
        { q: "The variable is there in the server's shell, but the app on Elastic Beanstalk doesn't have it. Why?",
          a: "It was set by hand on one server. Beanstalk gives the app its environment properties, and a new server starts without your change. So set it in the environment's configuration. [[x4-ebenv]]" }
      ] },
    { id: "cmds", group: "run", imp: "more", title: "The commands they ask you to name",
      terms: ["shell", "grep", "shell-pipe", "process", "ssh-key"],
      what: "Some interviews have a few minutes of quick questions: which command finds, edits, copies or counts something? You don't need every option. It's enough to know one command for each job, and one sentence about when you'd use it.",
      why: "More important: six reports ask for commands by name. A review of an AWS technical account manager interview lists them (2025), a support engineer candidate at Amazon had to name one that edits a file and one that finds a word (2024), an Amazon DevOps candidate got half an hour of quick questions on Linux and networks (July 2026), and a candidate at Akamai had to write down every command they knew (May 2026). [[x4-rgdtam25 x4-r37850 x4-r37213 x4-r37152]]",
      table: { head: ["What you want to do", "Command", "Worth knowing"],
        rows: [
          ["Find a word in files", "`grep -rn \"timeout\" /var/log/shop`", "`-r` goes through folders, `-n` shows line numbers, `-i` ignores upper and lower case [[m-grep]]"],
          ["Find a file", "`find /var -name \"*.log\" -size +100M`", "By name, size or age [[m-find]]"],
          ["Follow a log", "`tail -F shop.log`", "After a log rotation, `-F` goes on with the new file, and `-f` stays with the old one [[m-tail]]"],
          ["Read a big file", "`less shop.log`", "It doesn't read the whole file first. `/word` searches, `q` leaves [[x4-less]]"],
          ["Edit a file", "`vi` or `nano`, and `sudoedit` for system files", "`sudoedit` opens a copy, and writes it back when you've saved [[s-sudo]]"],
          ["Copy to another server", "`scp shop.log user@HOST:/tmp/` or `rsync -av conf/ user@HOST:/srv/conf/`", "`rsync` sends only what changed, so it's better for folders and for a second try [[x4-scp x-rsync]]"],
          ["See what fills the disk", "`df -h`, then `du -xh --max-depth=1 /var`", "`df` asks the file system, `du` adds up the files it finds [[m-df m-du]]"],
          ["See or stop a process", "`ps aux`, `top`, `kill PID`", "`kill -9` only if a normal `kill` did nothing [[m-ps m-kill]]"],
          ["Give a job less priority", "`nice -n 10 ./backup.sh`", "19 is the lowest priority, -20 the highest. It counts within one session. For a service, set `CPUWeight=` [[n-nice m-sched]]"],
          ["Look at a service", "`systemctl status nginx`, `journalctl -u nginx -n 50`", "First the state, then the last lines of its log"],
          ["Look at the network", "`ss -tlnp`, `ip addr`, `dig`, `curl -v`", "What listens, which address, which name, which answer"]
        ] },
      ex: { label: "As much vi as you need",
        code: "vi /etc/nginx/nginx.conf\n/server_name      # search\ni                 # start to type\nEsc               # stop typing\n:wq               # save and leave\n:q!               # leave without saving",
        note: "Vi is on nearly every Linux server. So it's worth knowing these six keys, also if you like another editor better. [[x4-vim]]" },
      breaks: [
        "**You list commands without saying what for.** Group them by job: files, disk, processes, services, network. Then it sounds like work, and not like a list learned by heart.",
        "**You make up an option.** Say that you'd look it up with `man`, and go on. The interviewer wants to know which tool you'd take.",
        "**The slash at the end of an `rsync` source.** `conf/` copies what's in the folder. `conf` makes a folder `conf` in the target. [[x-rsync]]",
        "**`rsync --delete` removes files in the target.** Run it with `-n` first: it only shows what would happen. [[x-rsync]]"
      ],
      cmds: [
        { c: "grep -c \"ERROR\" shop.log", m: "How many lines have the word? It counts lines, not words. [[m-grep]]" },
        { c: "scp -i key.pem ec2-user@HOST:/var/log/messages .", m: "Fetches one file from a server over SSH, with the same key as a login. [[x4-scp]]" },
        { c: "man -k partition", m: "Finds a command when you know only the subject. [[x4-man]]" }
      ],
      q: "Which Linux commands do you use most, and what for?",
      a: "I think of them by job. When I log in to a server, I start with uptime and top, then free for the memory and df for the disks. If a disk is full, du tells me which folder it is. For a service, I use systemctl status, and then journalctl for its log. In log files, I use grep to find a line, less to read around it, and tail to watch what comes in. If I want to count something, I put grep, sort and uniq together. For processes it's ps and kill, and I always try the normal kill first. On the network side, ss shows which ports are open, dig checks a name, and curl shows what the server really answers. To change a file I use vi, or sudoedit for a system file. To get a file to another server, I use scp, and for a whole folder rsync, because it sends only what changed. I don't know every option by heart. Then I open the manual page. And on a customer's server, I look first and change things later.",
      basis: "know",
      short: "I group them by job. To look at a server: `top`, `free`, `df` and `du`. For services: `systemctl status` and `journalctl`. For logs: `grep`, `less` and `tail`. For the network: `ss`, `dig` and `curl`. I edit files with `vi`, and system files with `sudoedit`. For copying, I take `scp` for one file and `rsync` for a folder. If I don't know an option, I look it up with `man`.",
      points: [
        "Group the commands by job, and say what each one tells you.",
        "`grep` finds a word, `find` finds a file.",
        "Edit with `vi`, and system files with `sudoedit`.",
        "`scp` copies one file, `rsync` a folder, and only what changed.",
        "If you don't know an option, say that you'd look it up with `man`."
      ],
      next: [
        { q: "What's the difference between `grep`, `awk` and `sed`?",
          a: "`grep` finds lines, `awk` picks out columns and can add them up, and `sed` changes text. In a web log, `grep` finds the failed requests, and `awk` prints only the addresses. [[m-grep c-sed]]" },
        { q: "How do you copy a file to a server that has no open SSH port?",
          a: "Through Session Manager. `scp` can use it as a tunnel, so no port is open to the outside, but you still need an SSH key. Or put the file into S3, and fetch it from the server. [[x4-ssmssh]]" },
        { q: "How do you leave vi without saving?",
          a: "Press Escape, then type `:q!` and press Enter. With `:wq` you save first. [[x4-vim]]" },
        { q: "How do you see the last five logins on a server?", a: "`last -n 5` reads the history of logins and logouts and shows the newest five. On Ubuntu 26.04 it comes from the package `wtmpdb`, which the cloud image leaves out, so install it first. [[m-last u-wtmpdb]]" }
      ] },
    { id: "paging", group: "inside", imp: "more", title: "Paging, segmentation and swapping",
      terms: ["virtual-memory", "page-fault", "swap", "oom-killer", "process"],
      what: "Programs use virtual addresses, and the processor translates them to real memory. **Paging** cuts memory into small pieces of one fixed size, called pages. **Segmentation** cuts it into pieces of different sizes, such as code, heap and stack. **Swapping** is something else: it moves pages to the disk when memory is short. [[n-mmconcepts x4-ostepseg x4-ostepswap]]",
      why: "More important: two undated Amazon reports ask it, one for the cloud support engineer job and one for a support internship. The topic Memory, cache and swap is asked more often, so start there.",
      table: { head: ["", "Paging", "Segmentation"],
        rows: [
          ["Size of a piece", "Fixed, for example 4 KB", "Different for every piece [[x4-ostepseg]]"],
          ["How an address is found", "A page table maps each page to a place in memory [[n-mmconcepts]]", "A start address and a length for each segment [[x4-ostepseg]]"],
          ["What gets wasted", "Some space inside the last page", "Gaps between the pieces, too small to use: external fragmentation [[x4-ostepseg]]"],
          ["On Linux today", "This is how memory works", "Nearly unused on 64-bit x86, where most segments are flat [[x4-fsgs]]"]
        ] },
      breaks: [
        "**You say that paging and swapping are the same.** Every program uses paging all the time. Swapping happens only when pages go to the disk.",
        "**You take every page fault for an error.** A page fault often only means that a page is used for the first time. It's slow only if the page has to come from the disk. [[x4-rusage]]",
        "**You take a segmentation fault for a sign of segmentation.** The name is old. The program touched an address that it may not use. [[m-signal]]"
      ],
      cmds: [
        { c: "vmstat 1 5", m: "Look at `si` and `so`: memory that is swapped in and out per second. Steady numbers mean that memory is short. [[m-vmstat]]" },
        { c: "ps -o pid,min_flt,maj_flt,cmd -p PID", m: "Page faults of one process. `maj_flt` counts the ones that had to read from the disk." }
      ],
      q: "What is the difference between paging and segmentation? And what is swapping?",
      a: "All three are about how a program gets memory. A program never sees the real memory. It uses virtual addresses, and the processor translates them. With paging, memory is cut into small pieces of the same size, often 4 kilobytes. A page table says where each piece really is. That makes it easy to find a free place, because every free piece fits. With segmentation, memory is cut by meaning: one piece for the code, one for the heap, one for the stack. The pieces have different sizes, so after a while there are gaps that are too small to use. Linux uses paging. On today's 64-bit machines, segments are hardly used. Swapping is another thing. When memory gets short, the system moves pages that weren't used lately to the disk, and brings them back when they're needed. That's slow. So for support, swapping is the part that matters: if a customer's server is slow, I look with vmstat whether pages go to the disk and back all the time. Then it needs more memory, or one process has to use less.",
      basis: "know",
      short: "Programs use virtual addresses that the processor translates. Paging cuts memory into small pieces of one size, often 4 KB, and a page table says where each one is. Segmentation cuts it by meaning, into code, heap and stack, with different sizes, so gaps are left over. Linux uses paging. Swapping moves pages to the disk when memory is short. That's slow, so on a slow server I check it with `vmstat`.",
      points: [
        "Paging: pieces of one fixed size, and a page table that maps them.",
        "Segmentation: pieces of different sizes, which leave gaps between them.",
        "Linux uses paging. Segments are hardly used on 64-bit machines.",
        "Swapping moves pages to the disk when memory is short.",
        "On a slow server, look at `si` and `so` in `vmstat`."
      ],
      next: [
        { q: "What is a page fault?", a: "A program touches a page that isn't in its memory map yet. A minor fault is solved without the disk. A major fault has to read from the disk, so it's much slower. Many major faults can mean that memory is short, but the start of a program or a big file causes them too. [[x4-rusage n-sar]]" },
        { q: "What is demand paging?",
          a: "The system loads a page only when the program touches it for the first time. So a big program starts quickly and uses less memory than its size. [[n-mmconcepts]]" },
        { q: "What does it mean when a system is thrashing?",
          a: "It spends its time on moving pages in and out instead of working. You see steady `si` and `so` in `vmstat`, and everything is slow. Add memory, or stop the process that takes it. [[m-vmstat]]" }
      ] }
  ]);
})();
