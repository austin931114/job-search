// Linux interview guide, part 3b: topics on networking, logs, EC2 and containers.
(function () {
  var G = window.INTERVIEW.linux;
  G.topics = G.topics.concat([
    // ------------------------------------------------------------ networking on the server
    { id: "ip", group: "net", imp: "more", title: "IP addresses, interfaces and routes",
      what: "An interface is a network card, real or virtual, and it has one or more IP addresses. The route table of the server decides which interface and which gateway (the next step) each packet uses. [[m-ipaddress m-iproute]]",
      breaks: [
        "There is no default route, so the server reaches only its own subnet (its part of the network). [[m-iproute]]",
        "You look for the public IP address on the server and do not find it. That is normal on EC2: the instance knows only its private address, and the internet gateway translates. [[v-igw]]",
        "A Docker network uses the same address range as the company network or the VPC (your private network in AWS). Packets for that range never leave the server. [[d-network]]"
      ],
      cmds: [
        { c: "ip addr", m: "The interfaces and their addresses. `state UP` is good. [[m-ipaddress]]" },
        { c: "ip route", m: "The route table. `default via` is the way out. [[m-iproute]]" },
        { c: "ip route get 10.20.0.5", m: "The interface and gateway for this one address. [[m-iproute]]" },
        { c: "ip -s link", m: "Counters for errors and dropped packets. [[m-ip]]" }
      ],
      q: "A server can reach the internet, but not one private address, for example an office system behind a VPN. How do you check it?",
      a: "I ask the server which way it would send the packet. The command is ip route get, with the address. It shows the interface and the gateway. If the packet goes to a Docker network, I have found a typical mistake: Docker chooses private ranges for its own networks, and one of them can be the same as the office range. If the packet goes to the normal gateway, the server is fine, and on AWS I look at the route table of the subnet. If the route is right, I test the port with nc or curl. A timeout points to a security group, a network ACL or a firewall on the office side. And I always think about the way back, because the other side needs a route to my server too. I helped users with VPN and network problems at Volvo Cars. A good first question there is: what can you reach, and what can't you reach?",
      basis: "work", s: "m-iproute d-network t-routes" },

    { id: "dns", group: "net", imp: "more", title: "DNS: names and /etc/resolv.conf",
      what: "DNS turns a name such as `db.example.com` into an IP address. The file `/etc/resolv.conf` tells programs which DNS server to ask; on Amazon Linux 2023 and Ubuntu, a local service called systemd-resolved manages it. [[m-resolvconf kc-dns]]",
      breaks: [
        "The DNS server in the settings is wrong or not reachable. All names fail, but IP addresses work. [[m-resolvconf]]",
        "Somebody edited `/etc/resolv.conf` by hand, and the change is gone after a restart. On Amazon Linux 2023, put it into a file in `/etc/systemd/resolved.conf.d/`. On Ubuntu, put it into a netplan file in `/etc/netplan/`. [[kc-dns u-netcfg]]",
        "An old line in `/etc/hosts` wins over DNS. [[u-netcfg]]",
        "Some lookups fail under heavy load. One network interface may send only 1,024 packets per second to the local AWS services. DNS shares this limit with instance metadata and time, and it can't be raised. [[vpc-dns r53-scaling]]"
      ],
      cmds: [
        { c: "getent hosts NAME", m: "The address that programs on this server really get, `/etc/hosts` included. [[x-getent]]" },
        { c: "dig NAME", m: "`NOERROR` with an answer is good. `NXDOMAIN`: the name does not exist. `SERVFAIL`: the DNS server had a problem. A timeout: no DNS server answered. [[u-dig2]]" },
        { c: "dig @169.254.169.253 NAME", m: "Asks the VPC DNS server directly. If this works and plain `dig` fails, the server asks another DNS server that is wrong or down. That address comes from the settings on the server, or from the DHCP options of the VPC (the network settings that each instance gets at the start). [[vpc-dns kc-dns]]" },
        { c: "resolvectl status", m: "Which DNS servers are used, for each interface. [[m-resolvectl]]" }
      ],
      q: "From a server you can ping an IP address, but not a name. What do you check?",
      a: "The network works, because the IP address answers. So the problem is the step before: turning the name into an address. First I ask: does one name fail, or do all names fail? One name points to its DNS record, or to an old line in the hosts file. All names point to the DNS settings of the server. Then I use dig. If dig times out, the server can't reach its DNS server. I look at resolvectl status to see which server it uses, and then I ask the VPC DNS server directly, at 169.254.169.253. If that works, my server asks a DNS server that is wrong or down. That address comes from the settings on the server, or from the DHCP options of the VPC, the network settings that every instance gets at the start. I would not edit resolv.conf by hand, because systemd-resolved writes it again. At Volvo Cars I helped users with VPN and network problems. A name that works only inside the VPN is a good example: the name is right, but the computer asks the wrong DNS server.",
      basis: "work", s: "kc-dns vpc-dns u-dig2 m-resolvectl" },

    { id: "ports", group: "net", imp: "more", title: "Ports and listening services",
      what: "A port is a number that says which program on a server gets the traffic. The program must listen on the port, and on the right address: `127.0.0.1` takes only local connections, and `0.0.0.0` takes connections on every IPv4 address of the server. [[m-ip7 m-ss]]",
      breaks: [
        "The app listens only on `127.0.0.1`. It works on the server, and everybody else gets `Connection refused`. [[m-ip7 m-connect]]",
        "Another program already uses the port: `Address already in use`. [[x-bind]]",
        "The app wants a port below 1024, such as 80, but does not run as root: `Permission denied`. [[m-ip7]]",
        "The app is running, but it is still starting, so nothing listens yet."
      ],
      cmds: [
        { c: "sudo ss -tlnp", m: "Address, port and program. No line for your port: nobody listens. [[m-ss]]" },
        { c: "curl -v http://localhost:8080/", m: "Tests the app on the server itself. [[m-curl]]" },
        { c: "nc -zv SERVER 8080", m: "Tests the port from another machine. The standard Amazon Linux 2023 image has no `nc`. There, `curl -v http://SERVER:8080/` shows the same: connected, refused or a timeout. [[u-nc2 w-alimage]]" },
        { c: "sudo lsof -i :8080", m: "Which process holds the port. [[m-lsof]]" }
      ],
      q: "curl to localhost works on the server, but other machines get \"Connection refused\". What is the reason?",
      a: "The app runs, because it answers on the server itself. The other machines reach the server, because \"refused\" is an answer. A closed security group would give a timeout. So the most likely reason is the address on which the app listens. I check it with ss minus t l n p. If it shows 127.0.0.1 and the port, the app takes only local connections. The fix is in the app settings: listen on 0.0.0.0, or on the private address of the server. If it already shows 0.0.0.0, I look at the local firewall, because a firewall rule can refuse a connection too. I use Docker every day, and there it is the same: if an app in a container listens only on localhost, the published port does not help. One safety point: before I open the app to the network, I check who should reach it, and I set the security group for that.",
      basis: "work", s: "m-ip7 m-ss m-connect kc-sshconn" },

    { id: "firewall", group: "net", imp: "less", title: "The local firewall",
      what: "A local firewall filters traffic on the server itself, in addition to the security group. `nftables` and `iptables` write the rules into the kernel, and `firewalld` (Red Hat type systems) and `ufw` (Ubuntu) are easier tools on top. [[x-fwbackend x-nftman m-iptables u-ufw]]",
      breaks: [
        "The security group is open, but a `DROP` rule on the server throws the packets away. The client sees a timeout. [[m-iptables]]",
        "`firewall-cmd` without `--permanent` changes only the running rules. After a reload or a reboot they are gone. [[x-fwrun]]",
        "Somebody switches on `ufw` without a rule for SSH and is locked out. Allow SSH first. [[u-ufw]]",
        "Ports that Docker publishes go around the `ufw` rules. [[d-runcli]]"
      ],
      cmds: [
        { c: "sudo firewall-cmd --list-all", m: "The open services and ports in firewalld. [[x-fwcmd]]" },
        { c: "sudo ufw status verbose", m: "The rules on Ubuntu. `inactive` is the default. [[u-ufw]]" },
        { c: "sudo nft list ruleset", m: "All nftables rules in the kernel. [[x-nftman]]" },
        { c: "sudo iptables -L -n -v", m: "The rules with packet counters. A counter that grows on a `DROP` rule is your proof. [[m-iptables]]" }
      ],
      q: "The security group allows port 443, but clients still time out. What can block the traffic on the server itself?",
      a: "A timeout tells me that something drops the packets. If only the program were missing, the client would see \"refused\". So first I check the outside again, the network ACL and the route, because they cause timeouts too. If that is fine, I look at the local firewall. The tool depends on the system: ufw on Ubuntu, firewalld on Red Hat, and iptables or nftables below them. The standard Amazon Linux 2023 image has none of them, so there a local firewall exists only if somebody installed one. The list of rules shows packet counters. If the counter of a drop rule grows while the client tries, I have found it. Then I add a rule for 443 and make it permanent, because with firewalld a normal change is gone after a reload. On EC2, many teams use only security groups, so a local firewall is easy to forget. I have not managed firewall rules on a server at work. So I would change one rule at a time and keep a second session open, so that I don't lock myself out.",
      basis: "bridge", s: "m-iptables x-fwrun u-ufw m-ss" },

    // ------------------------------------------------------------ logs and scheduled jobs
    { id: "logs", group: "logs", imp: "more", title: "Logs: journalctl, /var/log and app logs",
      what: "systemd collects the messages of the kernel and of all services in the journal, and you read it with `journalctl`. Many programs also write files in `/var/log`, and your own app may log somewhere else. [[x-journaldsvc m-journalctl m-hier]]",
      breaks: [
        "You look for `/var/log/messages`, but Amazon Linux 2023 does not have it by default. Use `journalctl`. [[al-journald]]",
        "The entries from before the reboot are gone, because the journal was kept only in memory. [[m-journaldconf]]",
        "A very noisy service loses lines. The journal has a limit for each service: 10,000 messages in 30 seconds by default, and more when the disk has a lot of free space. It drops the rest. [[m-journaldconf]]",
        "The app writes to its own file, so the journal is empty. Look in the app settings for the path."
      ],
      cmds: [
        { c: "journalctl -u NAME --since \"1 hour ago\"", m: "One service, one time window. [[m-journalctl]]" },
        { c: "sudo journalctl -k", m: "Only the kernel: disk errors, OOM killer, drivers. [[m-journalctl]]" },
        { c: "journalctl -b -1 -n 100", m: "The last 100 lines before the last reboot. [[m-journalctl]]" },
        { c: "tail -F /path/app.log", m: "Follows a log file live. [[m-tail]]" },
        { c: "grep -i -n -C 3 \"error\" FILE", m: "Every error, with the lines around it. [[m-grep]]" }
      ],
      q: "How do you use logs to find the cause of a crash?",
      a: "I start with the time. When exactly did it fail? Then I read the logs around that time, in order, and I look for the first error, not the last one. The last errors are often only a result. On a Linux server I use journalctl with the service name and a time range. I also read the kernel log, because it shows things that the app can't see, such as the OOM killer. Then I compare with what changed: a deployment, an update, more traffic. At Proptimal, where I was the freelance tech lead, we had a crash in production, and I debugged it from the logs. The app ran in containers on Render, not on a Linux server that I managed, but the method is the same. Before I change anything, I want to have one log line that explains the failure. If there is no such line, I add better logging first, because then the next crash will explain itself.",
      basis: "work", own: "What the first useful log line said, what the cause was, and what you changed so it does not come back.", s: "m-journalctl k-oom" },

    { id: "rotate", group: "logs", imp: "less", title: "Log rotation",
      what: "Log rotation renames an old log, starts a new one, and deletes the oldest ones, so that logs do not fill the disk. The program `logrotate` normally does this once a day, started by cron or by a systemd timer. [[m-logrotate]]",
      breaks: [
        "The app keeps writing to the old, renamed file, and the new log stays empty. The app needs a signal to open the new file. [[m-logrotate]]",
        "The rotation restarts the service, so users see a short failure every night. [[m-logrotate]]",
        "Your own app has no rotation rule, so its log grows until the disk is full.",
        "Docker's default log files have no size limit. Set `max-size` and `max-file`. [[d-jsonfile]]"
      ],
      cmds: [
        { c: "systemctl list-timers", m: "When each timer ran last. Look for `logrotate.timer`. [[m-systemctl m-logrotate]]" },
        { c: "cat /etc/logrotate.d/NAME", m: "The rule for one service. `postrotate` is what runs after the rotation. [[m-logrotate]]" },
        { c: "sudo logrotate -d /etc/logrotate.conf", m: "A dry run: shows what would happen and changes nothing. [[m-logrotate]]" }
      ],
      q: "A web service fails for a few seconds every night at the same time. How can log rotation be the reason?",
      a: "Log rotation renames the old log file and starts a new one. The program must notice this. So the rotation job often sends the service a signal, or it reloads or restarts it. If it does a full restart, the service is away for some seconds, every night at the same time. To prove it, I compare the times. Systemctl list-timers shows when logrotate ran, and the journal of the service shows if it restarted at that moment. Then I read the rule of the service in /etc/logrotate.d and look at the part called postrotate. A reload is better than a restart, because the service opens the new file without stopping. If the times don't match, I look at the other night jobs: backups, cron and automatic updates. I have not had this case at work. But the method is the same for every failure at a fixed time: list what is scheduled, and compare the clocks.",
      basis: "bridge", s: "m-logrotate m-systemctl m-journalctl" },

    { id: "cron", group: "logs", imp: "more", title: "Scheduled jobs: cron and systemd timers",
      what: "Cron runs commands at fixed times from a list called a crontab. systemd timers do the same job, and Amazon Linux 2023 uses them by default instead of cron. [[m-crontab5 m-systemdtimer al-crontimers]]",
      ex: { label: "A cron line that you can debug", code: "0 2 * * *  /opt/jobs/backup.sh >> /var/log/backup.log 2>&1",
        note: "Minute, hour, day of month, month, day of week. This one runs at 02:00 every day and writes normal output and errors to one log. [[m-crontab5]]" },
      breaks: [
        "The job works by hand but not in cron. Cron uses `/bin/sh` and its own PATH, and does not read your login settings. [[m-crontab5 m-cron]]",
        "The command has a `%`. In a crontab this means a new line. Write `\\%`. [[m-crontab5]]",
        "Day of month and day of week are both set. Then the job runs when either one matches. [[m-crontab5]]",
        "The job takes longer than its interval, and two copies run at the same time. `flock -n` prevents this. [[m-flock]]"
      ],
      cmds: [
        { c: "crontab -l", m: "The jobs of the current user. Every user has a separate list. [[m-crontab1]]" },
        { c: "journalctl -u crond --since today", m: "Did cron start the job? On Ubuntu the service is called `cron`. [[m-cron v-cronfiles]]" },
        { c: "systemctl list-timers", m: "The systemd timers: last run and next run. [[m-systemctl]]" },
        { c: "env -i HOME=\"$HOME\" LOGNAME=\"$USER\" PATH=/usr/bin:/bin /bin/sh -c '/opt/jobs/backup.sh'", m: "Runs the script with almost no settings, close to what cron does. Do this as the user of the job. [[t-env m-crontab5]]" }
      ],
      q: "A script works when you run it yourself, but not from cron. Why?",
      a: "When I run it myself, my login shell has loaded my settings: the PATH, the variables, maybe a Python environment. Cron loads none of that. It starts the script with /bin/sh and its own PATH. So I check five things. One: did cron start it at all? The journal of crond tells me. Two: which user owns the job? Three: are all commands and files written with their full path? Four: where does the output go? I send it to a log file, with the errors too. Five: special characters, because a percent sign means a new line in a crontab. Then I repeat the problem by hand with an empty environment: env minus i, and then the command. I work with Python every day, so I would also look at the virtual environment. In cron I call the Python inside that environment with its full path.",
      basis: "work", s: "m-crontab5 m-cron t-env m-journalctl" },

    // ------------------------------------------------------------ Linux on EC2
    { id: "checks", group: "ec2", imp: "more", title: "EC2 status checks: system or instance",
      what: "AWS tests every running instance once a minute. The system check looks at the AWS side (the host, its power and its network), and the instance check looks at your side: does the operating system answer on the network? [[ec2-status]]",
      breaks: [
        "System check failed: a problem on the AWS host. Wait for AWS, or stop and start an EBS-backed instance to move it. [[ec2-status]]",
        "Instance check failed: wrong network or startup settings, memory used up, a damaged file system, or a kernel that does not fit. You fix it. [[ec2-status]]",
        "Attached EBS check failed (Nitro types only): the instance can't reach a volume or can't finish reads and writes. [[ec2-status]]",
        "The instance check also fails for a short time during a normal reboot. Wait some minutes. [[ec2-status]]",
        "Both checks are fine, but the app is down. That is normal: the instance check only tests if the operating system answers on the network, not if your app works. An optional application status check can test the app over HTTP. [[ec2-status]]"
      ],
      cmds: [
        { c: "EC2 console: Status and alarms", m: "The result of each check for this instance. [[ec2-trouble-inst]]" },
        { c: "aws ec2 describe-instance-status --instance-ids ID", m: "The same on the command line. `impaired` is bad. [[t-descstatus]]" },
        { c: "EC2 console: Get system log", m: "Under Actions, Monitor and troubleshoot. For a failed instance check, read the last lines. [[ec2-trouble-inst]]" }
      ],
      q: "What is the difference between the system status check and the instance status check?",
      a: "The system check is about the AWS side: the physical host, its power, its network and its software. If it fails, I can't repair it from inside the server. I wait, or I stop and start the instance, and it usually comes up on a healthy host. Before that, I check for instance store disks, because their data is lost, and I check if the public IP will change. The instance check is about my side. AWS sends a small network request to the instance and waits for an answer. If this check fails and the system check is fine, something in the operating system is wrong: a bad line in fstab, a full disk, no memory, or a broken network setting. Then I read the system log. So the two checks answer the most useful first question in support: who has to act, AWS or the customer?",
      basis: "know", s: "ec2-status ec2-trouble-inst ec2-lifecycle" },

    { id: "ways", group: "ec2", imp: "more", title: "Four ways into an instance",
      what: "You can log in with SSH and a key, with EC2 Instance Connect (AWS adds a temporary key), with Session Manager (through an agent, no open port) or with the EC2 serial console (works without any network). Each one needs different things, so if one fails, try the next. [[ec2-connecting ec2-eic-pre ssm-sm ec2-serial]]",
      table: { head: ["Way in", "Needs", "Best when"], rows: [
        ["SSH", "Port 22 open for you, the right user name, your private key [[ec2-connecting]]", "The normal case"],
        ["EC2 Instance Connect", "Port 22 open for the AWS range, the package on the instance, an IAM permission. The key works for 60 seconds [[ec2-eic-pre ec2-eic-methods]]", "You have no key file"],
        ["Session Manager", "The SSM Agent, an IAM role on the instance, a way out on port 443 [[ssm-prereq]]", "Port 22 is closed, or the key is lost"],
        ["Serial console", "Switched on for the account in this Region, a Nitro instance, a Linux user with a password that was set before [[ec2-serial-access ec2-serial-pre]]", "The network, the firewall or the boot is broken"]
      ] },
      breaks: [
        "Session Manager shows `TargetNotConnected`: the agent does not run, has no role, or can't reach the Systems Manager service on port 443. [[ssm-trouble ssm-prereq]]",
        "A full disk or no free memory can stop the agent too. [[ssm-trouble]]",
        "The serial console is off by default. An admin can switch it on for the account at any time. But to log in you need a Linux user with a password, and that password must be set before the emergency. [[ec2-serial-access]]"
      ],
      cmds: [
        { c: "aws ssm start-session --target INSTANCE_ID", m: "Opens a shell without SSH. Your computer needs the AWS CLI and the Session Manager plugin. Or use Connect in the EC2 console. [[t-startsess]]" },
        { c: "sudo systemctl status amazon-ssm-agent", m: "Is the agent running? On Ubuntu the agent is normally a snap package, and its service is called `snap.amazon-ssm-agent.amazon-ssm-agent.service`. [[ssm-trouble y-ssmagentpre]]" },
        { c: "ssh -v -i key.pem ec2-user@HOST", m: "Shows every step of the SSH login, and where it stops. [[ec2-connecting m-ssh]]" }
      ],
      q: "You can't use SSH to reach an instance. What other ways in do you have, and what does each one need?",
      a: "I have three other ways, and I choose by what is broken. If only port 22 is closed or the key is lost, Session Manager is my first choice. It needs the Systems Manager agent on the instance, an IAM role, and a way out on port 443, but no open port and no key. If I have no key file but port 22 is open, EC2 Instance Connect works: AWS puts a temporary public key on the instance for 60 seconds. If the network or the boot itself is broken, both are useless. Then I use the EC2 serial console, which works like a screen and keyboard on the machine. One thing must be prepared before: a Linux user with a password. The console is also off by default, but an admin can switch it on for the account at any time. If nothing works, I attach the root volume to a helper instance. I have set up an EC2 instance myself, but I have not needed the serial console in an emergency yet. So for a customer I would check these points before there is a problem.",
      basis: "bridge", s: "ssm-prereq ec2-eic-methods ec2-serial ec2-serial-access" },

    { id: "pubkey", group: "ec2", imp: "more", title: "\"Permission denied (publickey)\" and a lost key",
      what: "This message means that you reached the SSH server, but it did not accept your key. SSH uses a pair: the private key stays with you, and the public key is in the file `~/.ssh/authorized_keys` on the server. [[ec2-connecting m-sshd]]",
      breaks: [
        "Wrong user name. Amazon Linux uses `ec2-user`, Ubuntu uses `ubuntu`, Debian uses `admin`. [[ec2-connecting]]",
        "Wrong private key, or its file is open to other users. `chmod 400 key.pem` fixes the second one. [[ec2-connecting]]",
        "Wrong rights on the server. The home folder, `.ssh` and `authorized_keys` must belong to the user, and nobody else may write to them. A safe repair is 700 for the two folders and 600 for the file. [[m-sshd ec2-connecting]]",
        "The private key is lost. Then you add a new public key through another way in. [[kc-key]]"
      ],
      cmds: [
        { c: "ssh -v -i key.pem USER@HOST", m: "Shows which key is offered and what the server answers. [[m-ssh ec2-connecting]]" },
        { c: "ssh-keygen -y -f key.pem", m: "Prints the public key of your private key. Compare it with the line on the server. [[t-keygen]]" },
        { c: "ls -ld ~ ~/.ssh ~/.ssh/authorized_keys", m: "On the server: owner and rights of the three places. [[t-ls]]" },
        { c: "sudo journalctl -u sshd -n 20", m: "On the server: the reason for the refusal. On Ubuntu the service is called `ssh`. [[m-journalctl v-sshunit]]" }
      ],
      q: "A customer has lost the private key of a running instance. How do you get them back in?",
      a: "First I look for a way without a stop. If the instance has the Systems Manager agent and a role, Session Manager opens a shell without any key. Then the customer adds a new public key to authorized_keys, and it is done. EC2 Instance Connect is the second way, if it is installed and port 22 is open. If neither works, there is an AWS runbook, a ready-made script, called AWSSupport-ResetAccess. It makes a new key, but it stops the instance. The manual way is to attach the root volume to a helper instance in the same Availability Zone, add the new public key, and attach the volume again with the same device name. Before any stop I warn the customer: data on instance store disks is lost, and the public IP can change. I have not done this recovery at work. But I helped users with sign-in and access at Volvo Cars, and I would treat this customer the same way: the safest option first, and a clear warning before any downtime.",
      basis: "work", s: "kc-key ssm-runbook-reset ec2-connecting" },

    { id: "userdata", group: "ec2", imp: "more", title: "User data and cloud-init",
      what: "User data is a script that you give an EC2 instance at launch. cloud-init, a program in the image, runs it as root, by default only at the first boot. [[ec2-userdata]]",
      breaks: [
        "The script fails in the middle, and the instance still shows as running. The reason is in `/var/log/cloud-init-output.log`. [[ec2-userdata]]",
        "The first line, `#!/bin/bash`, is missing. [[ec2-userdata]]",
        "You stop the instance, change the script and start it again. Nothing happens, because it ran already. [[ec2-userdata kc-userdata]]",
        "A command waits for an answer. Nobody can type one, so use options such as `-y`. [[ec2-userdata]]",
        "An AWS command in the script has no permission, because the instance has no role. [[ec2-userdata]]"
      ],
      cmds: [
        { c: "cloud-init status --long", m: "`done` means that cloud-init finished. It does not prove that every command in your script worked. With `error`, the details show what failed. [[s-cloudinit s-cloudfail]]" },
        { c: "sudo tail -n 100 /var/log/cloud-init-output.log", m: "The output of your script. Find the first error. [[ec2-userdata s-cloudinit]]" },
        { c: "sudo less /var/log/cloud-init.log", m: "What cloud-init did itself, step by step. [[s-cloudinit]]" }
      ],
      q: "You launch an instance with a user data script, but the app is not installed. What do you check?",
      a: "I log in and check cloud-init, because it runs the script. Cloud-init status with the long option tells me if it finished or if there was an error. But even if it says done, a command in the middle of my script can have failed. So I also read cloud-init-output.log, which has the output of my script, and I look for the first error. The usual reasons are: the first line with the shell is missing, a command waited for a yes, a package could not be downloaded because the subnet has no way to the internet, or an AWS command had no role. If I stopped the instance, changed the script and started it again, that is the reason, because user data runs only at the first boot. After the fix I launch a new instance instead of repairing the old one. Then I know that the script works from start to end. I set up an EC2 GPU instance with drivers and several containers, so I know that such a setup has many steps. So I would let the script stop at the first error.",
      basis: "work", s: "ec2-userdata s-cloudinit kc-userdata" },

    { id: "imds", group: "ec2", imp: "less", title: "Instance metadata (IMDSv2)",
      what: "Every instance can ask a small local web address, `169.254.169.254`, for facts about itself and for the temporary keys of its IAM role. Version 2 (IMDSv2) wants a token first. [[ec2-imds y-iamroles]]",
      ex: { label: "First the token, then the question", code: "TOKEN=$(curl -s -X PUT http://169.254.169.254/latest/api/token \\\n  -H \"X-aws-ec2-metadata-token-ttl-seconds: 300\")\ncurl -s -H \"X-aws-ec2-metadata-token: $TOKEN\" \\\n  http://169.254.169.254/latest/meta-data/instance-id",
        note: "The token is valid for 300 seconds here. [[ec2-imds]]" },
      breaks: [
        "An old script asks without a token and gets `401`. [[ec2-imds]]",
        "It works on the host, but not in a container. The answer may cross only a small number of network hops, and a container adds one. Set the hop limit to 2. [[ec2-imds-new ec2-imds-access]]",
        "The instance has no IAM role, so there are no keys to get. [[y-iamroles]]"
      ],
      cmds: [
        { c: "aws ec2 modify-instance-metadata-options --instance-id ID --http-put-response-hop-limit 2", m: "Lets containers on this instance reach the service. [[v-modmeta ec2-imds-options]]" },
        { c: "aws sts get-caller-identity", m: "Which user or role the AWS commands on this server use. [[t-sts]]" }
      ],
      q: "An app on EC2 gets its AWS keys without a problem, but in a container on the same instance it fails. Why?",
      a: "Both ask the instance metadata service for the temporary keys of the IAM role. With version 2, the program first asks for a token with a PUT request. The answer to this request may cross only a limited number of network hops. From the host it is one hop. From a container on a Docker network there is one more hop, so with a limit of 1 the answer never arrives, and the request just times out. The fix is to set the hop limit of the instance to 2, or to give the container its own role, for example with ECS tasks. On Amazon Linux 2023 the image already uses 2, so this often comes up on other images. To be sure, I run the same token request on the host and in the container and compare. I set up an EC2 GPU instance with several containers for an internal image service, and in such a setup this is one of the first things to check when a container gets no AWS access.",
      basis: "work", s: "ec2-imds-new ec2-imds-options al-imds ec2-imds-access" },

    { id: "distros", group: "ec2", imp: "more", title: "Amazon Linux or Ubuntu: what matters",
      what: "Both use the Linux kernel and systemd, so most commands are the same. The differences that cause support cases are the names, the package tools and the default settings.",
      table: { head: ["What", "Amazon Linux 2023", "Ubuntu 24.04 and 26.04"], rows: [
        ["Login user", "`ec2-user` [[ec2-connecting]]", "`ubuntu` [[ec2-connecting]]"],
        ["Packages", "`dnf` and `rpm` [[al-pkg]]", "`apt` and `dpkg` [[u-pkg]]"],
        ["Updates", "Locked to one release. You choose when to move [[al-determ]]", "Security updates every day by default [[u-unattended]]"],
        ["System log", "`journalctl` only [[al-journald]]", "`journalctl`, and text files in `/var/log` [[w-ubman26]]"],
        ["Cron", "Not installed by default [[al-crontimers]]", "Installed [[w-ubman26]]"],
        ["Extra security", "SELinux, permissive [[al-selinux]]", "AppArmor, on [[u-apparmor]]"],
        ["SSH service", "`sshd`", "`ssh` [[v-sshunit]]"],
        ["`/bin/sh`", "`bash`. Check with `ls -l /bin/sh` [[w-alimage]]", "`dash`, not bash [[z-ubsh]]"]
      ] },
      breaks: [
        "Amazon Linux 2 reached its end of support on June 30, 2026. Customers who move to 2023 miss `crontab` and `/var/log/messages`. [[al2-faq al-crontimers al-journald]]",
        "On Amazon Linux 2023, `dnf upgrade` says `Nothing to do`, because the version is locked. Use `sudo dnf check-release-update`. [[al-determ-usage al-determ]]",
        "On Ubuntu 24.04 and later, an automatic update can restart services. [[u-rel2404]]",
        "Amazon Linux 2027 exists only as a preview, so it is not for production yet. SELinux blocks by default there. [[al27-compare]]"
      ],
      cmds: [
        { c: "cat /etc/os-release", m: "Which Linux and which version. Always the first question. [[t-cat al-osrel]]" },
        { c: "sudo dnf check-release-update", m: "Is there a newer Amazon Linux 2023 release? [[al-determ]]" },
        { c: "apt list --upgradeable", m: "Which updates are waiting on Ubuntu. [[t-apt]]" }
      ],
      q: "Which differences between Amazon Linux and Ubuntu matter when you support a customer?",
      a: "The basics are the same. Both use systemd, so systemctl and journalctl work on both. A few differences cause most of the trouble. The login user is ec2-user on Amazon Linux and ubuntu on Ubuntu, so the wrong name gives a publickey error. The package tools are dnf and apt, and some packages have other names. The SSH service is called sshd on one and ssh on the other. The extra security layer is SELinux on Amazon Linux and AppArmor on Ubuntu. And Amazon Linux 2023 has no cron and no /var/log/messages by default. That surprises people who come from Amazon Linux 2, which has been out of support since June 2026. So the first thing I ask a customer for is the output of cat /etc/os-release. I use Docker every day, and there it is the same question: the base image decides which tools and names I have.",
      basis: "work", s: "ec2-connecting al-pkg al-selinux al-crontimers al-journald al2-faq u-apparmor" },

    // ------------------------------------------------------------ containers
    { id: "container", group: "box", imp: "more", title: "What a container really is",
      what: "A container is a normal Linux process that the kernel keeps apart from the others. Namespaces limit what it can see (processes, network, files), and cgroups limit how much memory and CPU it can use. [[m-namespaces m-cgroups d-overview]]",
      breaks: [
        "The container uses the kernel of the host. An image for another CPU type fails with `exec format error`. [[d-multiplat m-execve]]",
        "By default a container has no memory limit. One container can use up the memory of the whole host. [[d-resource]]",
        "`localhost` inside a container is the container itself, not the host, because it has its own network. [[m-namespaces d-network]]"
      ],
      cmds: [
        { c: "docker stats --no-stream", m: "CPU and memory of each container, next to its limit. [[d-stats]]" },
        { c: "docker inspect NAME", m: "All settings: limits, network, folders from the host, last state. [[d-inspect]]" },
        { c: "ps aux", m: "On the host you see the processes of the containers too, because they are normal processes. [[m-ps d-container]]" }
      ],
      q: "Explain what a container is to a customer who knows only virtual machines.",
      a: "A virtual machine is like a whole computer in software. It has its own operating system with its own kernel. A container is much lighter. It is a normal process on the host, with two kinds of limits. Namespaces are like walls: the process sees only its own files, its own network and its own process list. Cgroups are like a budget: how much memory and CPU it may use. All containers on one host share the same kernel. That is why they start fast, and also why an image for one CPU type does not run on another. For a customer, two practical points are important. The container lives only as long as its main process. And files written inside it are lost when it is removed, unless they are on a volume. I use Docker every day. At Proptimal, the back end and the front end ran in containers, and at Volvo Cars I worked on a data platform with Spark on Kubernetes.",
      basis: "work", s: "m-namespaces m-cgroups d-container d-storage" },

    { id: "image", group: "box", imp: "less", title: "Image or container",
      what: "An image is the template: the program and everything it needs, in layers that do not change. A container is a running copy of an image, with a thin layer on top where it can write. [[d-image d-overview d-storagedrv]]",
      breaks: [
        "You fix something inside a running container. After the next deployment the fix is gone, because the new container starts from the image. [[d-storage]]",
        "You change the Dockerfile but do not build a new image, or you do not replace the old container. The old version keeps running. [[d-image]]",
        "Data is written into the container instead of a volume, and it is lost when the container is removed. [[d-storage]]"
      ],
      cmds: [
        { c: "docker image ls", m: "The images on this machine, with name, tag and size. [[d-storagedrv]]" },
        { c: "docker ps", m: "The running containers, and the image each one uses. [[d-ps]]" },
        { c: "docker system df", m: "How much disk space images, containers and volumes use. [[d-df]]" }
      ],
      q: "What is the difference between an image and a container?",
      a: "An image is the template. It holds the program, its libraries and its files, in layers that do not change. A container is a running copy of that image, with a thin layer on top where it can write. From one image I can start many containers. When I remove a container, its own layer is gone, but the image stays. This has two results for daily work. First, I never repair only the running container. I change the Dockerfile, build a new image and start a new container. Second, data that must survive goes to a volume or a database, not into the container. I worked with this at Proptimal, where the front end and the back end were Docker containers on Render, with Postgres as the database.",
      basis: "work", s: "d-image d-overview d-storage" },

    { id: "exits", group: "box", imp: "more", title: "Why a container exits: ps, logs, exec",
      what: "A container runs only as long as its main process runs. When this process ends, the container exits, and the exit code tells you how. [[d-run]]",
      table: { head: ["Exit code", "Meaning", "Look at"], rows: [
        ["0", "The command finished normally. Maybe it was never a long-running service", "The start command"],
        ["1 or another small number", "The app stopped with its own error [[d-run]]", "`docker logs`"],
        ["126 or 127", "The command can't be run, or was not found [[d-run]]", "Path, rights and spelling in the start command"],
        ["137", "Killed by signal 9: memory limit, or it did not stop in time [[m-bash d-stop]]", "`OOMKilled`, memory limit"],
        ["143", "Stopped by signal 15, a normal stop [[m-bash d-stop]]", "Who stopped it: a deployment or a health check"]
      ] },
      breaks: [
        "A setting or a password is missing, so the app stops at the start. The reason is in the last log lines. [[d-logs]]",
        "The app writes its log to a file inside the container, so `docker logs` is empty. It shows only the normal output and the error output. [[d-viewlogs]]",
        "A restart policy such as `always` hides the crash: `docker ps` shows `Up`, but the container started only a minute ago. [[d-restart]]"
      ],
      cmds: [
        { c: "docker ps -a", m: "Status and exit code, also for stopped containers. [[d-ps]]" },
        { c: "docker logs --tail 50 NAME", m: "The last output, also after the container stopped. [[d-logs]]" },
        { c: "docker inspect -f \"{{.State.ExitCode}} {{.State.OOMKilled}} {{.RestartCount}}\" NAME", m: "Exit code, killed for memory or not, number of restarts. If the container runs again, the first two start again at 0 and `false`. Then `docker events` still shows the old code. [[y-dockerevents w-swagger d-inspect d-restart]]" },
        { c: "docker exec -it NAME sh", m: "A shell inside a running container. [[d-exec]]" },
        { c: "docker run --rm -it --entrypoint sh IMAGE", m: "Starts the image with a shell, to look around when the app stops at once. [[d-runcli]]" }
      ],
      q: "A container exits right after it starts. What do you do?",
      a: "I do three things in order. First, docker ps minus a, to see the exit code. Second, docker logs, to read the last lines. Third, docker inspect, to see the settings and if it was killed for memory. The code tells me the direction. Zero means that the command finished, so maybe the container has no long-running process. One is an error in the app, very often a missing variable or a database that it can't reach. 127 means that the start command was not found, for example a wrong path in the Dockerfile. 137 means that it was killed, often because of the memory limit. If the logs are empty, I start the same image with a shell instead of the app, and I run the start command by hand. Then I see the error directly. I use Docker every day, and at Proptimal the back end and the front end ran as containers on Render, so this order is close to my daily work.",
      basis: "work", s: "d-run d-ps d-logs d-inspect" }
  ]);
})();
