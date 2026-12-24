// Quiz questions, primary topic Operating system basics. Original practice questions written from the source in s.
// Fields: as in the other question files. x is an exhibit, such as a log, a table or a script.
window.QUESTIONS = (window.QUESTIONS || []).concat([
 {
  "id": "os-01",
  "t": "osbasics",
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
  "q": "A web server runs as one process with 20 threads. One thread reads a bad memory address, and the process crashes. What happens to the other 19 threads?",
  "o": [
   "They end too, because all threads belong to that one process",
   "They go on, because each thread has its own memory and its own files",
   "They go on, but they can't open new files",
   "The kernel moves them to a new process"
  ],
  "a": [
   0
  ],
  "e": "Threads share the memory and the open files of their process. That makes it cheap to share data, and it means that one bad thread takes all of them down. Separate processes cost more memory but are kept apart. That is why many servers run several worker processes.",
  "w": [
   "",
   "Each thread has its own stack. The data, the heap and the open files are shared.",
   "There is no process left for them to run in.",
   "The kernel doesn't do that."
  ],
  "s": "https://man7.org/linux/man-pages/man7/signal.7.html",
  "from": [
   "support-reports:os-01"
  ]
 },
 {
  "id": "os-02",
  "t": "osbasics",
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
  "q": "Several processes hang. `ps` shows them in state `D`, and `kill -9` changes nothing. What are they waiting for?",
  "o": [
   "Storage, such as a disk or network drive that hangs",
   "CPU time, because the server is busy",
   "Their parent process, which has to collect their exit status",
   "A signal to go on, because someone stopped them with Ctrl+Z"
  ],
  "a": [
   0
  ],
  "e": "`D` is uninterruptible sleep, usually a wait for a disk or a network file system. The process can't act on a signal until the wait ends, so `kill -9` often has to wait too. (On NFS, newer kernels let it end most of these waits.) Look at the storage: `dmesg`, `iostat`, or a network drive (NFS) whose server is gone. When the storage answers again, the processes move on.",
  "w": [
   "",
   "That is state `R`: running, or ready to run.",
   "That is state `Z`, a zombie. It has already finished.",
   "That is state `T`, stopped."
  ],
  "s": "https://man7.org/linux/man-pages/man1/ps.1.html",
  "from": [
   "support-reports:os-02"
  ]
 },
 {
  "id": "os-04",
  "t": "osbasics",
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
  "q": "A program is slow, and it shows a very high number of major page faults. What does that mean?",
  "o": [
   "It often has to wait while data is read from disk into memory",
   "Its code reads memory that it isn't allowed to read",
   "The memory chips are broken, so the kernel has to repeat each read",
   "It writes too many pages of log files"
  ],
  "a": [
   0
  ],
  "e": "A page fault isn't an error. The program touched a page that isn't in its memory yet. A minor fault is solved without the disk. A major fault needs the disk, which is far slower. Many major faults over a long time point to too little memory. A few right after a start are normal.",
  "w": [
   "",
   "That ends in a segmentation fault, and the program stops.",
   "Page faults are a normal part of how memory works.",
   "A page here is a block of memory, usually 4 KB."
  ],
  "s": "https://man7.org/linux/man-pages/man2/getrusage.2.html",
  "from": [
   "support-reports:os-04"
  ]
 },
 {
  "id": "os-06",
  "t": "osbasics",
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
  "q": "The load average is 40 on a server with 8 CPUs, but the CPUs are 85% idle. In `vmstat`, column `b` shows 35. What is the bottleneck?",
  "o": [
   "Storage: processes that wait for it count in the load",
   "The CPUs, because a load of 40 always means too few of them",
   "Memory, because the load average counts memory pages",
   "The network, because idle CPUs mean that no traffic arrives"
  ],
  "a": [
   0
  ],
  "e": "On Linux, the load average counts processes that run, that wait for a CPU, or that are stuck in an uninterruptible wait, usually for a disk. Column `b` shows that 35 are of the stuck kind. `iostat -x 1` shows which device is slow.",
  "w": [
   "",
   "Then the CPUs would be busy.",
   "It counts processes, not memory.",
   "A quiet network gives a low load."
  ],
  "s": "https://man7.org/linux/man-pages/man1/uptime.1.html",
  "from": [
   "support-reports:os-06"
  ]
 },
 {
  "id": "os-07",
  "t": "osbasics",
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
  "q": "Job A updates row 1 and then row 2. Job B updates row 2 and then row 1. Now and then one of them fails with `deadlock detected`. What is the lasting fix?",
  "o": [
   "Make both jobs update the rows in the same order",
   "Give the database more memory",
   "Raise the lock timeout, so that both can wait longer",
   "Run the two jobs on different servers"
  ],
  "a": [
   0
  ],
  "e": "Each job holds the row that the other one needs, so neither can go on. With one fixed order, the second job simply waits for the first. PostgreSQL ends one of the two to break the deadlock, so the job should also be able to try again.",
  "w": [
   "",
   "Memory has nothing to do with the order of the locks.",
   "They would only wait longer for something that never comes.",
   "They still meet at the same two rows."
  ],
  "s": "https://www.postgresql.org/docs/current/explicit-locking.html",
  "from": [
   "support-reports:os-07"
  ]
 },
 {
  "id": "os-08",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A deadlock needs four things at once: a lock has one owner at a time, a job holds one lock while it waits for another, nobody can take a lock away, and the waiting forms a circle. Which one does a fixed lock order remove?",
  "o": [
   "The circle",
   "One owner at a time",
   "Holding one lock while waiting for another",
   "Nobody can take a lock away"
  ],
  "a": [
   0
  ],
  "e": "If everyone takes lock 1 before lock 2, nobody holds 2 and waits for 1, so no circle can form. It's enough to remove one of the four.",
  "w": [
   "",
   "That stays. It is the purpose of a lock.",
   "Each job still holds its first lock while it waits for the second.",
   "Nothing is taken from anyone here."
  ],
  "s": "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf",
  "from": [
   "support-reports:os-08"
  ]
 },
 {
  "id": "os-09",
  "t": "osbasics",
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
  "q": "A booking app checks whether a seat is free and then saves the booking. All tests pass. On busy days, two people sometimes get the same seat. What is this, and what fixes it?",
  "o": [
   "A race condition. Add a unique rule on seat and date",
   "A deadlock. Restart the database when it happens",
   "A cache problem. Keep cached data for a shorter time",
   "A capacity problem. Add a second app server"
  ],
  "a": [
   0
  ],
  "e": "Both requests read \"free\" before either one saves. It fails only when two requests overlap, so it looks random. With a unique constraint, the database does the check and the save as one step. \"It fails only under load\" should make you think of this.",
  "w": [
   "",
   "In a deadlock, the database cancels one of the two bookings and lets the other through. Here both get through.",
   "Even without a cache, both requests can read \"free\" at the same moment.",
   "More servers make it more likely that two requests overlap."
  ],
  "s": "https://www.postgresql.org/docs/current/ddl-constraints.html",
  "from": [
   "support-reports:os-09"
  ]
 },
 {
  "id": "os-10",
  "t": "osbasics",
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
  "q": "`top` shows 15% `us` and 70% `sy`. What does that tell you?",
  "o": [
   "The kernel does most of the work, on behalf of programs",
   "The app's own code does most of the work, such as calculations",
   "The CPUs wait for the disk",
   "Another virtual machine takes the CPU time"
  ],
  "a": [
   0
  ],
  "e": "`us` is the program's own code. `sy` is the kernel at work: opening files, sending packets, switching between threads. `strace -f -c -p PID` counts the calls that a program makes, with all its threads. It slows the program down, so use it for a few seconds only.",
  "w": [
   "",
   "That is `us`.",
   "That is `wa`.",
   "That is `st`."
  ],
  "s": "https://man7.org/linux/man-pages/man1/top.1.html",
  "from": [
   "support-reports:os-10"
  ]
 },
 {
  "id": "os-11",
  "t": "osbasics",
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
  "q": "A team raises the number of threads in an app from 50 to 5,000. The app gets slower, and the `cs` column in `vmstat` is a hundred times higher. Why?",
  "o": [
   "The CPUs spend more of their time switching between threads",
   "Each thread needs a CPU of its own, and the server has only a few",
   "`cs` counts sessions that crashed",
   "The threads fill the disk"
  ],
  "a": [
   0
  ],
  "e": "The kernel gives each thread that is ready to run a short turn, and every switch costs time. Above a certain number, more threads only add switching and waiting for locks. Use a pool of threads with a limit, and let the other requests wait in a queue.",
  "w": [
   "",
   "Threads take turns on the CPUs. None of them owns one.",
   "It is the number of context switches per second.",
   "Each thread needs some memory for its stack, not disk space."
  ],
  "s": "https://man7.org/linux/man-pages/man8/vmstat.8.html",
  "from": [
   "support-reports:os-11"
  ]
 },
 {
  "id": "os-12",
  "t": "osbasics",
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
  "q": "The out-of-memory killer ends a service about every six days. A restart helps each time. What would show a memory leak?",
  "o": [
   "Its memory use climbs steadily, even when traffic stays the same",
   "Its memory use rises every morning and falls again every evening",
   "The `free` column of the `free` command stays low the whole time",
   "Its `VSZ` is larger than the memory of the server"
  ],
  "a": [
   0
  ],
  "e": "Record the `RSS` every few minutes, and put the traffic next to it. A line that keeps going up for days, whatever the traffic does, is probably a leak. A cache levels off. Planned restarts buy time, but say clearly that they aren't the fix.",
  "w": [
   "",
   "That is normal use. The service may need more memory, but it gives it back.",
   "Linux uses spare memory as a cache, so that number is low on healthy servers too.",
   "`VSZ` is address space. It says little about a leak."
  ],
  "s": "https://man7.org/linux/man-pages/man1/ps.1.html",
  "from": [
   "support-reports:os-12"
  ]
 },
 {
  "id": "os-13",
  "t": "osbasics",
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
  "q": "An app starts fine as root. Started as the user `app`, it fails with `bind: Permission denied` on port 80. Why?",
  "o": [
   "Ports below 1024 are kept for privileged processes",
   "Another process already uses port 80",
   "The security group of the server doesn't allow port 80 yet",
   "The user `app` has no home directory"
  ],
  "a": [
   0
  ],
  "e": "Keep the app as a normal user. Let it listen on a port such as 8080 behind a load balancer or a proxy, or give the program the right `CAP_NET_BIND_SERVICE`. Running it as root hides the error and makes every later security hole worse.",
  "w": [
   "",
   "That error is `Address already in use`.",
   "A security group filters traffic outside the server. It can't stop a program from opening a port.",
   "That doesn't matter for opening a port."
  ],
  "s": "https://man7.org/linux/man-pages/man7/ip.7.html",
  "from": [
   "support-reports:os-13"
  ]
 },
 {
  "id": "os-14",
  "t": "osbasics",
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
  "q": "The new version of a service doesn't start. Its log says `bind: Address already in use`. What do you check?",
  "o": [
   "Which process holds the port, with `ss -ltnp`",
   "Whether the firewall lets the port through, with `iptables -L`",
   "Whether DNS points to this server",
   "Whether the disk is full"
  ],
  "a": [
   0
  ],
  "e": "Two programs normally can't listen on the same address and port. Usually the old version still runs, or two services have the same port in their settings. Stop the right one. Don't just change the port, because the clients still use the old one.",
  "w": [
   "",
   "A firewall doesn't stop a program from opening a port.",
   "The program opens a local port. No name is looked up.",
   "That error is `No space left on device`."
  ],
  "s": "https://man7.org/linux/man-pages/man2/bind.2.html",
  "from": [
   "support-reports:os-14"
  ]
 },
 {
  "id": "os-15",
  "t": "osbasics",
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
  "q": "At every release, a few customers lose the request they were sending, because the old version stops at once. What is missing?",
  "o": [
   "The app should finish its open requests on SIGTERM",
   "The deployment tool should send SIGKILL first, and then SIGTERM",
   "The app should ignore all signals",
   "The customers should reload the page"
  ],
  "a": [
   0
  ],
  "e": "SIGTERM is a request to stop, and a program can finish its work first. SIGKILL can't be caught. Docker, for example, sends SIGTERM, waits, and then sends SIGKILL. The load balancer should also stop sending traffic to the old version before it is stopped.",
  "w": [
   "",
   "SIGKILL gives the app no chance to finish anything, and nothing is left to react to a SIGTERM.",
   "Then the tool waits and kills it anyway.",
   "That sends the request again, and a payment might be made twice."
  ],
  "s": "https://docs.docker.com/reference/cli/docker/container/stop/",
  "from": [
   "support-reports:os-15"
  ]
 },
 {
  "id": "os-17",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "On a Windows server, a service didn't start after a reboot. Where do you look first?",
  "o": [
   "In Event Viewer, in the System log",
   "In `/var/log/messages`",
   "In Task Manager, in the list of processes",
   "In the registry, to remove the service and add it again"
  ],
  "a": [
   0
  ],
  "e": "Event Viewer does the job that `journalctl` does on Linux. The System log says why the service failed, for example because the password of its account is wrong. Then open Services, and check the startup type and the account.",
  "w": [
   "",
   "That is a Linux path.",
   "It shows what runs now, not why something failed to start.",
   "Find the cause before you remove anything."
  ],
  "s": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/service-startup-permissions",
  "from": [
   "support-reports:os-17"
  ]
 },
 {
  "id": "os-18",
  "t": "osbasics",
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
  "q": "A nightly report uses all CPUs and makes the web app slow. The report may take longer. What is the smallest change?",
  "o": [
   "Give the report a low CPU priority",
   "Start the web app with `kill -9`",
   "Turn off swap",
   "Buy a server with twice as many CPUs"
  ],
  "a": [
   0
  ],
  "e": "The report still uses the CPUs when they are free, and steps back when the web app needs them. Inside one session, `nice -n 19` does this. Between two separate services, `nice` may change nothing. Then give the report's service a low `CPUWeight=` in systemd. A better lasting fix is to run reports on another machine.",
  "w": [
   "",
   "`kill -9` ends a process. It doesn't speed one up.",
   "The problem is CPU time, not memory.",
   "The report would use those too. It is also the most expensive answer."
  ],
  "s": "https://man7.org/linux/man-pages/man7/sched.7.html",
  "from": [
   "support-reports:os-18"
  ]
 },
 {
  "id": "os-19",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "On a Windows file server, the share gives a user \"Read\". The folder's own permissions (NTFS) give the same user \"Modify\". What can this user do over the network?",
  "o": [
   "Only read, because the stricter of the two counts",
   "Change files, because the folder's own permission always wins",
   "Change files, because the larger permission counts",
   "Nothing, because the two permissions contradict each other"
  ],
  "a": [
   0
  ],
  "e": "Two gates stand one behind the other: the share, then the folder. Over the network, a user has to pass both. To find the problem, try the same file on the server itself. If it works there, look at the share. Many admins open the share fully and control access only with the folder's permissions.",
  "w": [
   "",
   "That is true only for someone who is signed in on the server itself.",
   "It's the other way around.",
   "A difference isn't a denial. Both of them allow reading."
  ],
  "s": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-r2-and-2008/cc754178(v=ws.11)",
  "from": [
   "support-reports:os-19"
  ]
 },
 {
  "id": "os-20",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "One Windows computer can't sign in to the company's domain. All the others can. Its clock is 20 minutes off. Why does the clock matter?",
  "o": [
   "Kerberos refuses a sign-in when the clocks differ too much",
   "The domain controller handles sign-ins in the order of their times",
   "Every password on this computer expires 20 minutes too early",
   "Windows blocks all network traffic while the clock is wrong"
  ],
  "a": [
   0
  ],
  "e": "Active Directory signs people in with Kerberos. Its messages carry the time, so that nobody can send an old one again. The usual limit is 5 minutes. Correct the clock, and then find out why it drifted. A wrong clock also breaks certificates, SAML sign-ins and signed requests to AWS.",
  "w": [
   "",
   "There is no such order.",
   "Twenty minutes don't explain a sign-in that fails all day.",
   "Other traffic still works. Only checks that use the time fail."
  ],
  "s": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2012-r2-and-2012/jj852172(v=ws.11)",
  "from": [
   "support-reports:os-20"
  ]
 },
 {
  "id": "os-21",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "On a Windows server, you want to know whether port 5432 on `db.example.com` can be reached. You can't install anything. Which command tells you?",
  "o": [
   "`Test-NetConnection db.example.com -Port 5432`",
   "`ping -n 10 db.example.com`, and then look at the losses",
   "`ipconfig /all`, and then look at the list of gateways",
   "`nslookup db.example.com`, and then look at the address"
  ],
  "a": [
   0
  ],
  "e": "`TcpTestSucceeded : True` means that something accepts connections on that port. On Linux, `nc -zv db.example.com 5432` does the same job. When an app can't reach its database, ask for this test early. It tells you whether to look at the network or at the app.",
  "w": [
   "",
   "It tests the computer, not the port. Many firewalls also block it.",
   "It shows this server's own network settings.",
   "It shows which address the name has. It says nothing about the port."
  ],
  "s": "https://learn.microsoft.com/en-us/powershell/module/nettcpip/test-netconnection",
  "from": [
   "support-reports:os-21"
  ]
 },
 {
  "id": "os-22",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "Virtual machines of two customers run on the same physical server. What keeps them apart?",
  "o": [
   "The hypervisor, which gives each one its own share of the hardware",
   "Nothing much, because both of them share one operating system",
   "The operating system of the virtual machine that was started first",
   "Two different subnets, one for each customer"
  ],
  "a": [
   0
  ],
  "e": "The hypervisor sits between the hardware and the virtual machines. Each guest starts its own kernel. A container is lighter: it is a group of processes on the host's kernel. That is why a container starts so quickly, and why a kernel problem reaches every container on that host.",
  "w": [
   "",
   "That describes containers. Each virtual machine has an operating system of its own.",
   "It controls only its own machine.",
   "They separate network traffic. Memory and CPU need something below the operating system."
  ],
  "s": "https://aws.amazon.com/what-is/hypervisor/",
  "from": [
   "support-reports:os-22"
  ]
 },
 {
  "id": "os-23",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "One CPU, three jobs. The first needs 10 minutes. The two behind it need 5 seconds each. How can the short ones be done after about 15 seconds?",
  "o": [
   "The scheduler lets all jobs take short turns",
   "They can't, because a CPU always finishes one job before the next",
   "The long job is ended and starts again from the beginning",
   "The short jobs run in memory, so they don't need the CPU"
  ],
  "a": [
   0
  ],
  "e": "Short turns, one job after the other, are called round robin. The two short jobs are done after about 15 seconds, and the long one ends 10 seconds later than it would alone. The price is more switching between jobs. It's the reason why a small command still answers while a large report runs.",
  "w": [
   "",
   "That is first come, first served. Modern systems interrupt a running job after a short time.",
   "It only pauses. Its state is saved, and it goes on from there.",
   "Every program needs the CPU to do work."
  ],
  "s": "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf",
  "from": [
   "support-reports:os-23"
  ]
 },
 {
  "id": "os-24",
  "t": "osbasics",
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
  "q": "`mysqldump shop | gzip > shop.sql.gz` is running. `gzip` is much slower than `mysqldump`. What happens?",
  "o": [
   "`mysqldump` waits whenever the pipe is full",
   "The data between them grows until the server has no memory left",
   "`mysqldump` writes what is left over to a temporary file",
   "`gzip` skips the data that it can't handle in time"
  ],
  "a": [
   0
  ],
  "e": "A pipe is a small buffer in the kernel. When it's full, the writer stops until the reader has taken something out. So the slowest program sets the speed of the chain, and memory use stays low. Pipes, sockets, files and shared memory are the common ways for processes to pass data to each other.",
  "w": [
   "",
   "A pipe has a fixed size, so it can't grow like that.",
   "Nothing here creates such a file.",
   "A pipe loses nothing. The writer waits."
  ],
  "s": "https://man7.org/linux/man-pages/man7/pipe.7.html",
  "from": [
   "support-reports:os-24"
  ]
 },
 {
  "id": "os-25",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A user is locked out of the domain every morning, minutes after you unlock the account. Where do you find the computer that keeps sending the wrong password?",
  "o": [
   "In event 4740 on the domain controller, which names the caller computer",
   "In the Application log of the user's own laptop",
   "In the output of `ipconfig /all` on the user's laptop",
   "Nowhere: Windows doesn't record where a lockout came from"
  ],
  "a": [
   0
  ],
  "e": "Each lockout of a domain account writes event 4740 in the Security log of the domain controller. Its field Caller Computer Name is the computer that sent the bad sign-ins. On that computer, look for whatever still uses the old password: a saved password, a mapped drive, a scheduled task or a service. If you only unlock the account, it locks again.",
  "w": [
   "",
   "Lockouts are in the Security log, and for a domain account on the domain controller.",
   "This shows the network settings, not the sign-ins.",
   "Event 4740 records it, with the caller computer."
  ],
  "s": "https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing/event-4740",
  "from": [
   "support-reports:os-25"
  ]
 },
 {
  "id": "os-26",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "A laptop says \"The trust relationship between this workstation and the primary domain failed\". What is the usual fix?",
  "o": [
   "Repair the computer's secure channel with the domain, for example with `Test-ComputerSecureChannel -Repair` as a local administrator",
   "Reset the user's password",
   "Run `ipconfig /flushdns`",
   "Reinstall Windows"
  ],
  "a": [
   0
  ],
  "e": "The computer has its own account in the domain, with its own password. When the two no longer match, the computer can't prove who it is, whatever the user types. `Test-ComputerSecureChannel -Repair` rebuilds the channel through the Netlogon service. It needs a local administrator, and it is a command of Windows PowerShell 5.1.",
  "w": [
   "",
   "The user's password isn't the problem: the computer's own account is.",
   "An old DNS cache doesn't break the computer's account.",
   "It works, but it destroys the user's setup for a problem that one command fixes."
  ],
  "s": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/test-computersecurechannel?view=powershell-5.1",
  "from": [
   "support-reports:os-26"
  ]
 },
 {
  "id": "os-35",
  "t": "osbasics",
  "topics": [
   "osbasics"
  ],
  "roles": [
   "support"
  ],
  "imp": {
   "support": "less"
  },
  "q": "You link a new policy to the OU with the lab computers. It sets the desktop background under User Configuration. After `gpupdate /force`, people who sign in there still see the old one. Why?",
  "o": [
   "The OU holds computers, and this is a setting for user accounts",
   "A new policy needs up to a day before it reaches every computer",
   "A policy that is linked to the domain wins against one on an OU",
   "User settings work only for people with administrator rights"
  ],
  "a": [
   0
  ],
  "e": "A policy's user settings go to the user accounts in the linked OU, and its computer settings go to the computer accounts. The people here are in another OU. Linked there, the policy would follow them to every computer. For a lab, turn on loopback processing: then whoever signs in gets the user settings of the computers' policies.",
  "w": [
   "",
   "Computers fetch policies about every 90 minutes, and `gpupdate` does it right away.",
   "By default it's the other way round: the OU's policy is applied later and wins.",
   "They work for normal users too."
  ],
  "s": "https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing",
  "from": [
   "quiz-2026-12-24:os-35"
  ]
 },
 // Added 2026-12-23: Windows and Linux processes, and interrupts.
 {
  "id": "os-28", "t": "osbasics", "topics": ["osbasics"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
  "q": "How does starting a new program differ between Linux and Windows?",
  "o": ["Linux usually copies the caller with fork and then loads the program with exec. Windows makes the new process and its first thread in one call, CreateProcess", "Both use fork and then exec", "Windows uses fork, and Linux uses CreateProcess", "Only Windows can start a program from another program"],
  "a": [0],
  "e": "On Linux the two steps let the shell set up redirection and other settings in the child before exec. On Windows, CreateProcess takes the program, its arguments and settings in one call, and the new process runs with the security context of the caller.",
  "w": ["", "Windows has no fork. It creates the new process directly.", "It is the other way round.", "Both systems start programs from other programs all the time."],
  "s": "https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessw",
  "from": ["linux-bank-2026-12-23:os-28"]
 },
 {
  "id": "os-29", "t": "osbasics", "topics": ["osbasics"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
  "q": "On Windows, a stuck program started helper processes. Which command ends it together with everything it started?",
  "o": ["`taskkill /pid 4242 /t /f`", "`taskkill /pid 4242`", "`tasklist /fi \"pid eq 4242\"`", "`shutdown /r /t 0`"],
  "a": [0],
  "e": "`/t` ends the process and the child processes it started, and `/f` forces it, much like `kill -9` on Linux. Without `/f`, taskkill asks the program to close, and a stuck program may not react.",
  "w": ["", "This asks only that one process to end, and a stuck one may ignore it.", "tasklist only lists processes.", "A restart of the whole computer is far too much for one program."],
  "s": "https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill",
  "from": ["linux-bank-2026-12-23:os-29"]
 },
 {
  "id": "os-30", "t": "osbasics", "topics": ["osbasics"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "more" },
  "q": "Which statement about interrupts and signals is right?",
  "o": ["Interrupts go from hardware to the kernel. Signals go from the kernel to a process", "Signals go from hardware to the CPU", "They are two names for the same thing", "A program can install a handler for hardware interrupts in its own code"],
  "a": [0],
  "e": "A network card or the timer raises an interrupt, and the kernel handles it. The kernel then may tell a process about an event with a signal, such as SIGCHLD when a child ends. A process sees a signal when it goes from kernel code back to its own code.",
  "w": ["", "That describes interrupts, not signals.", "They work at different levels and for different receivers.", "Interrupt handlers live in the kernel and its drivers. Programs handle signals."],
  "s": "https://man7.org/linux/man-pages/man7/signal.7.html",
  "from": ["linux-bank-2026-12-23:os-30"]
 },
 {
  "id": "os-31", "t": "osbasics", "topics": ["osbasics"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
  "q": "A folder inherits Deny Write for the group Staff from its parent. On the folder itself, an admin adds Allow Write for Staff. Can Staff write in the folder?",
  "o": ["Yes. Entries set on the folder itself come before inherited ones, so the allow is read first", "No. A deny always beats an allow", "Only after the deny on the parent is removed", "Only for files created after the change"],
  "a": [0],
  "e": "Windows keeps the entries in this order and reads them from the top: explicit deny, explicit allow, inherited deny, inherited allow. An allow set on the folder itself is read before the inherited deny. A deny set on the folder itself would beat everything.",
  "w": ["", "That holds for a deny set at the same level. An inherited deny comes after the explicit entries.", "The explicit allow already wins, so the parent can stay as it is.", "The permissions of a folder pass down to old and new files alike."],
  "s": "https://learn.microsoft.com/en-us/windows/win32/secauthz/order-of-aces-in-a-dacl",
  "from": ["infra-bank-2026-12-23:os-31"]
 },
 {
  "id": "os-32", "t": "osbasics", "topics": ["osbasics"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
  "q": "In PowerShell, how do you list only the services that are stopped?",
  "o": ["`Get-Service | Where-Object Status -EQ Stopped`", "`Get-Service | grep Stopped`", "`Get-Service | cut -f2`", "`Get-Service -Stopped`"],
  "a": [0],
  "e": "The pipe passes service objects, not lines of text, so you filter on a property by its name. `Get-Member` shows which properties an object has, such as Status. The long form, `Where-Object { $_.Status -eq 'Stopped' }`, does the same.",
  "w": ["", "Windows has no grep, and matching text ignores the Status property. Select-String is the nearest command.", "There are no text columns to cut. The output is objects.", "Get-Service has no switch for that. Filter with Where-Object."],
  "s": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/where-object",
  "from": ["infra-bank-2026-12-23:os-32"]
 },
 {
  "id": "os-33", "t": "osbasics", "topics": ["osbasics"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
  "q": "A script downloaded from the internet won't run on a Windows server. Which statement about the execution policy is right?",
  "o": ["The default on Windows servers is RemoteSigned, so a downloaded script needs a signature or Unblock-File, and the policy is not a security boundary", "The default is Unrestricted, so the script must be damaged", "The policy is a security boundary that stops attackers", "Only a domain admin can run scripts on a server"],
  "a": [0],
  "e": "RemoteSigned runs local scripts but asks for a signature on scripts marked as downloaded. `Unblock-File` clears the mark on a script you trust. Microsoft says the policy is not a security boundary: it helps users keep basic rules, and it can be bypassed easily.",
  "w": ["", "Unrestricted is the default only on Linux and macOS. On Windows servers the default is RemoteSigned.", "Microsoft says plainly that it is not one.", "Any user may run scripts that the policy allows."],
  "s": "https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_execution_policies",
  "from": ["infra-bank-2026-12-23:os-33"]
 },
 {
  "id": "os-34", "t": "osbasics", "topics": ["osbasics"], "roles": ["support", "devops"], "imp": { "support": "less", "devops": "less" },
  "q": "Copying 50,000 small files to a Windows share in File Explorer takes hours. What is a good first change?",
  "o": ["Copy with `robocopy /MT`, which uses several threads where File Explorer uses one", "Turn off SMB signing on all computers", "Move the share to FTP", "Defragment the server's disk"],
  "a": [0],
  "e": "Many small files are slow on one thread. `robocopy /MT` uses 8 threads by default and up to 128. Signing costs speed as well, but new Windows versions require it by default, and Microsoft does not advise turning it off.",
  "w": ["", "Signing protects the messages from tampering, and Microsoft advises keeping it on.", "That changes the protocol and the security, not the cause.", "Nothing points to the disk layout. Fix the one-thread copy first."],
  "s": "https://learn.microsoft.com/en-us/troubleshoot/windows-server/networking/slow-smb-file-transfer",
  "from": ["infra-bank-2026-12-23:os-34"]
 }
]);
