// Term cards, primary topic Operating system basics. Same fields as in the other term files.
window.GLOSSARY = (window.GLOSSARY || []).concat([
 {
  "id": "cpu-basics", "term": "CPU", "full": "Central processing unit, the processor", "topic": "osbasics",
  "match": ["CPU", "CPUs", "processor", "processors"],
  "short": "The part of a computer that does the work of the programs. A server usually has several, so it can do several things at the same time.",
  "more": "When all of them are busy, other work has to wait, and the server feels slow. `top` shows which program uses them.",
  "ex": "`top` shows `95.0 id`: the CPU is idle 95% of the time, so the server is probably slow for another reason.",
  "vs": "Memory holds what the programs are working on. The CPU does the work.",
  "see": ["top", "process", "load-average"], "topics": ["osbasics"], "roles": ["support", "devops", "solutions", "data-ai", "analyst", "bi-ae", "pm", "dc-capacity"], "from": ["new"]
 },
 {
  "id": "utilization-basics", "term": "Utilization", "topic": "osbasics",
  "match": ["utilization", "utilisation"],
  "short": "How busy something is, in percent. A CPU at 100% has no time left, so new work has to wait.",
  "more": "A CPU near 100% for minutes is a likely reason for a slow server. An SSD can be 100% busy and still take more work, so look at its wait time (`await`).",
  "vs": "Load counts the tasks that run or wait for their turn. Utilization is how much of the time a part is busy.",
  "see": ["cpu-basics", "load-average"], "topics": ["osbasics"], "roles": ["support", "devops", "solutions", "data-ai", "analyst", "bi-ae"], "from": ["new"]
 },
 {
  "id": "race-condition",
  "term": "Race condition",
  "topic": "osbasics",
  "match": [
   "race condition",
   "race conditions"
  ],
  "short": "A mistake that appears only when two things happen in an unlucky order, for example two requests that both read a value before either one saves it.",
  "more": "The gap lies between \"check\" and \"act\". Tests rarely hit it, because tests run one request at a time. A fix makes the two steps one: a database constraint, a lock, or one command that checks and changes together.",
  "ex": "Two people book the last seat in the same second, and both get a confirmation.",
  "vs": "In a deadlock, two jobs wait for each other for ever. In a race, both go on, and the result is wrong.",
  "test": "Ask what happens if two requests arrive at the same moment.",
  "see": [
   "deadlock",
   "mutex",
   "idempotent"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "more",
   "devops": "less"
  },
  "from": [
   "support-reports:race-condition"
  ]
 },
 {
  "id": "mutex",
  "term": "Lock (mutex)",
  "topic": "osbasics",
  "match": [
   "mutex"
  ],
  "short": "A key that only one thread or process can hold at a time. The others wait until it's given back.",
  "more": "\"Mutex\" is short for mutual exclusion. A lock prevents a race, but it can bring a deadlock when two locks are taken in different orders. Hold it for a short time only.",
  "ex": "Two copies of a nightly job may not run at the same time, so the script takes a lock first with `flock`.",
  "vs": "A semaphore lets a fixed number in at once, not only one.",
  "test": "Take locks always in the same order, and set a time limit for waiting.",
  "see": [
   "race-condition",
   "deadlock"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-reports:mutex"
  ]
 },
 {
  "id": "process-scheduler",
  "term": "Process scheduler",
  "topic": "osbasics",
  "match": [
   "process scheduler",
   "time slice"
  ],
  "short": "The part of the kernel that decides which process may use the CPU next, and for how long.",
  "more": "Each ready process gets short turns, so that all of them seem to run at once. Under first come, first served, one long job would make all others wait. `nice` gives a process a lower or a higher share within its session. Between separate services, `CPUWeight=` in systemd decides.",
  "ex": "A report started with `nice -n 19` steps back for the other programs of its session.",
  "vs": "The Kubernetes scheduler picks a machine for a Pod. The process scheduler picks a process for a CPU.",
  "test": "In `vmstat`, column `r` shows how many processes want the CPU right now.",
  "see": [
   "load-average",
   "process",
   "iowait"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-reports:process-scheduler"
  ]
 },
 {
  "id": "user-mode",
  "term": "User mode and kernel mode",
  "topic": "osbasics",
  "match": [
   "user mode",
   "kernel mode"
  ],
  "short": "Programs run in user mode, with limits. Only the kernel may touch the hardware directly, in kernel mode.",
  "more": "A program that needs a file or the network asks the kernel with a system call. In `top`, `us` is time in user mode and `sy` is time in kernel mode. A high `sy` points to very many system calls or small network packets.",
  "ex": "A script that writes a file one byte at a time shows a high `sy`.",
  "vs": "Being root is about permissions. A program of root still runs in user mode.",
  "test": "High `sy`? Use `strace -f -c -p PID` for a few seconds and see which calls lead the list.",
  "see": [
   "system-call",
   "kernel",
   "strace"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-reports:user-mode"
  ]
 },
 {
  "id": "shell-pipe",
  "term": "Pipe",
  "topic": "osbasics",
  "match": [
   "shell pipe",
   "named pipe"
  ],
  "short": "A small buffer in the kernel that hands the output of one program to the next one, as in `a | b`.",
  "more": "When it's full, the writer waits. When it's empty, the reader waits. So nothing is lost, and memory use stays low. Pipes, sockets, files and shared memory are the common ways for processes to pass data to each other (inter-process communication).",
  "ex": "`zcat app.log.2.gz | grep ERROR | wc -l`",
  "vs": "`>` sends output to a file. `|` sends it to another program.",
  "test": "The exit status of the whole line is that of the last program, unless `pipefail` is set.",
  "see": [
   "redirection",
   "pipefail",
   "stdout-stderr"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "support-reports:shell-pipe"
  ]
 },
 {
  "id": "active-directory",
  "term": "Active Directory",
  "full": "Active Directory Domain Services (AD DS)",
  "topic": "osbasics",
  "match": [
   "Active Directory"
  ],
  "short": "Microsoft's directory for a company network. It holds the users, computers and groups, and it signs people in.",
  "more": "The servers that run it are called domain controllers. Sign-in uses Kerberos, and finding a domain controller uses DNS. So \"I can't sign in\" is often a DNS problem or a wrong clock.",
  "ex": "A Windows server on EC2 can't join the domain, because its DNS servers aren't those of the domain.",
  "vs": "Microsoft Entra ID is the cloud service for sign-ins to web apps. It isn't a domain controller.",
  "test": "Check DNS, the clock, and whether the domain controller can be reached, in this order.",
  "see": [
   "kerberos",
   "saml",
   "dns"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:active-directory"
  ]
 },
 {
  "id": "kerberos",
  "term": "Kerberos",
  "topic": "osbasics",
  "match": [
   "Kerberos"
  ],
  "short": "The protocol that signs users in to a Windows domain. A user signs in once and gets a first ticket. With it, the computer fetches a separate ticket for each server, so the password isn't sent around.",
  "more": "Tickets carry the time. When the clocks of the computer and the domain controller differ by more than about 5 minutes, the sign-in is refused.",
  "ex": "One laptop can't open the file server. Its clock is 20 minutes slow.",
  "vs": "SAML does a similar job between companies, in the browser.",
  "test": "Compare the clocks first. Then look at DNS names, because a ticket is made for one server name.",
  "see": [
   "active-directory",
   "saml"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:kerberos"
  ]
 },
 {
  "id": "ntfs-permission",
  "term": "Share and NTFS permissions",
  "topic": "osbasics",
  "match": [
   "NTFS permission",
   "NTFS permissions",
   "share permission",
   "share permissions"
  ],
  "short": "On Windows, a shared folder has two sets of permissions: one on the share, one on the folder itself (NTFS). Over the network, the stricter one counts.",
  "more": "Someone who is signed in on the server itself meets only the folder's permissions. That is why the same file opens there and not over the network.",
  "ex": "The share gives \"Read\", the folder gives \"Modify\". Over the network the user can only read.",
  "vs": "On Linux, a network folder (NFS) also has two gates: the rules of the export and the permissions of the file.",
  "test": "Try the file on the server, then over the network. The difference shows which gate is closed.",
  "see": [
   "file-permissions",
   "active-directory"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:ntfs-permission"
  ]
 },
 {
  "id": "event-viewer",
  "term": "Event Viewer",
  "topic": "osbasics",
  "match": [
   "Event Viewer"
  ],
  "short": "The place on Windows where the system and the programs write what happened, sorted into logs such as System and Application.",
  "more": "Look at the level (Error, Warning), the source, the event ID and the time. The ID is what you search for in Microsoft's documentation. In PowerShell, `Get-WinEvent` reads the same logs.",
  "ex": "A service didn't start after a reboot. The System log says that its password is wrong.",
  "vs": "`journalctl` is the closest thing on Linux.",
  "test": "Filter by the time of the problem first, then by level.",
  "see": [
   "journalctl"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:event-viewer"
  ]
 },
 {
  "id": "test-netconnection",
  "term": "Test-NetConnection",
  "topic": "osbasics",
  "match": [
   "Test-NetConnection"
  ],
  "short": "A PowerShell command that tests whether a port on another computer can be reached.",
  "ex": "`Test-NetConnection db.example.com -Port 5432` ends with `TcpTestSucceeded : True` when something answers there.",
  "vs": "`ping` tests the computer and not the port. `nc -zv` is the same test on Linux.",
  "test": "Ask for this output early. It splits \"the network\" from \"the app\".",
  "see": [
   "nc",
   "ping",
   "connection-refused"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:test-netconnection"
  ]
 },
 {
  "id": "group-policy",
  "term": "Group Policy",
  "full": "Group Policy Objects (GPO)",
  "topic": "osbasics",
  "match": [
   "Group Policy",
   "gpresult",
   "gpupdate"
  ],
  "short": "Settings that an Active Directory domain has for its computers and users, such as password rules, mapped drives or software.",
  "more": "A policy is linked to a site, a domain or an OU (a folder in the directory), and it reaches the computers and users inside it. Computers fetch it at start, users at sign-in, and both again about every 90 minutes.",
  "ex": "`gpupdate /force` fetches the policies again. `gpresult /r` shows which ones were applied to this computer and to the signed-in user.",
  "vs": "Microsoft Intune sets similar rules for computers that are managed from the cloud.",
  "test": "\"The setting didn't arrive\": check the OU or group first, then run `gpresult /r`.",
  "see": [
   "active-directory"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "from": [
   "support-reports:group-policy"
  ]
 },
 {
  "id": "smb",
  "term": "SMB",
  "full": "Server Message Block",
  "topic": "osbasics",
  "match": [
   "SMB",
   "SMB signing"
  ],
  "short": "The protocol Windows uses for shared folders, on TCP port 445.",
  "more": "Signing protects each message from tampering. Windows 11 24H2 Pro, Enterprise and Education require it by default, in both directions, and Windows Server 2025 for outgoing connections. It costs some speed, but Microsoft advises keeping it on. Over the network a user needs both the share permission and the folder's NTFS permission, and the stricter one counts.",
  "ex": "`Get-SmbConnection` shows each connection's server, share and SMB version (the dialect).",
  "vs": "NFS is the usual way to share folders between Linux machines.",
  "test": "Many small files copy slowly: try `robocopy /MT`, which uses several threads, before you blame the network.",
  "see": [
   "ntfs-permission",
   "nfs"
  ],
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "infra-bank-2026-12-23:smb"
  ]
 },
 {
  "id": "execution-policy",
  "term": "Execution policy",
  "topic": "osbasics",
  "match": [
   "execution policy",
   "RemoteSigned",
   "Set-ExecutionPolicy"
  ],
  "short": "The PowerShell setting that decides which scripts may run on a Windows computer.",
  "more": "In Windows PowerShell 5.1, which comes with Windows, the default is Restricted on clients and RemoteSigned on servers. PowerShell 7 uses RemoteSigned on both. RemoteSigned runs local scripts but asks for a signature on scripts marked as downloaded. Microsoft says it is not a security boundary.",
  "ex": "`Get-ExecutionPolicy -List` shows the policy for each scope, and `Unblock-File .\\setup.ps1` clears the downloaded mark on a script you trust.",
  "test": "A downloaded script won't start on a server: check the policy and the downloaded mark before anything else.",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support",
   "devops"
  ],
  "imp": {
   "support": "less",
   "devops": "less"
  },
  "from": [
   "infra-bank-2026-12-23:execution-policy"
  ]
 }
]);
