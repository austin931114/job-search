# University course questions on operating systems, Linux, databases and SQL that match job interviews

Researched 2026-12-23. All sources are files the course or a student society publishes without sign-in. Questions are paraphrased. Some CS 162 files carry a line asking that their content not be shared or uploaded, although the course posts them publicly, so only paraphrases and links appear here.

## 1. Questions

98 questions (61 operating systems, 37 databases). How to read the table:

- The right answer is the official solution's answer, shortened. Where this note adds something or disagrees, the row says so.
- "What students get wrong" is mostly the tempting wrong answer. The solutions rarely report what students actually did, so read this column as the trap, not as a measured mistake rate.
- Choosing a question as interview-relevant is my judgment. These exams do not say anything about job interviews, and no interview reports were checked here.
- Rows marked "homework, archived copy" are not exams. CMU's database site did not answer, so those three files were read from the Internet Archive.

| id | tag | question, paraphrased | right answer | what students get wrong / tempting wrong answer | course, exam, year | URL |
|---|---|---|---|---|---|---|
| OS-01 | lin-process | Code calls fork several times in a row. How many processes reach each line? | Each fork doubles the callers; both parent and child continue from the return of fork. | Thinking the child starts at main(), or counting only the parent. | Wisconsin CS 537, Midterm 2, Fall 2019 | https://canvas.wisc.edu/courses/154998/files/10315911/download |
| OS-02 | lin-process | Parent and child each print after forks, with waits. Which output orders are possible? | Both run concurrently, so letters interleave; a later fork runs in both, so its output appears twice. | Assuming the parent or child always prints first. | MIT 6.1810, Quiz I, 2024 | https://pdos.csail.mit.edu/6.1810/2024/quiz/q24-1-sol.pdf |
| OS-03 | lin-process | A child changes a variable after fork. What value does the parent see? | The old value: each process has its own copy of memory. | Thinking globals are shared between parent and child. | MIT 6.1810, Quiz I, 2024 | https://pdos.csail.mit.edu/6.1810/2024/quiz/q24-1-sol.pdf |
| OS-04 | lin-process | A program forks in a loop, the child increments a counter, the original process prints it. What prints? | 0. The original never runs the increment. | Printing 7 or 3, as if the counter were shared. | Berkeley CS 162, Spring 2023 MT1 | https://cs162.org/static/exams/sp23-mt1-solutions.pdf |
| OS-05 | lin-process | A function calls exec twice, both valid. How many new processes appear? | None. exec replaces the current program, and the second call never runs. | "Two": treating exec as if it created a process. | Berkeley CS 162, Fall 2025 MT1 | https://cs162.org/static/exams/fa25-mt1-solutions.pdf |
| OS-06 | lin-process | Does fork keep the parent, while exec creates a new process and kills the parent? | No. exec keeps the same process and swaps in a new program. | The solution marks this statement false outright. | Berkeley CS 162, Fall 2023 MT1 | https://cs162.org/static/exams/fa23-mt1-solutions.pdf |
| OS-07 | lin-process | A shell starts a thread, calls exec inside it, and waits in the first thread. Does this work? | No. exec replaces the whole process, waiting thread included. Use fork, then exec. | Treating exec as per thread. | Berkeley CS 162, Spring 2024 MT2 | https://cs162.org/static/exams/sp24-mt2-solutions.pdf |
| OS-08 | lin-process | Do open file descriptors survive exec? | Yes. The process record keeps its descriptor table (except those marked close-on-exec, which the solution does not discuss). | Thinking exec starts with a clean table. | Berkeley CS 162, Fall 2025 MT1 | https://cs162.org/static/exams/fa25-mt1-solutions.pdf |
| OS-09 | lin-process | When a parent exits, must its children exit too? | No, they keep running and are adopted by another process. | The solution says the grandparent adopts them; on Linux it is init or a designated subreaper, so do not repeat that. | Berkeley CS 162, Spring 2023 MT1 | https://cs162.org/static/exams/sp23-mt1-solutions.pdf |
| OS-10 | lin-process | Must a finished child's kernel state stay until its parent exits? | No. It can be freed once the parent collects it with wait. | Mixing up a zombie's lifetime with the parent's lifetime. | Berkeley CS 162, Spring 2023 MT1 | https://cs162.org/static/exams/sp23-mt1-solutions.pdf |
| OS-11 | lin-process | Which events are guaranteed to kill a process: SIGKILL, a segfault, an interrupt, a trap instruction? | Only SIGKILL. SIGSEGV can be handled; interrupts and system calls do not end a process. | Treating a segfault signal as always fatal. | Berkeley CS 162, Fall 2024 MT1 | https://cs162.org/static/exams/fa24-mt1-solutions.pdf |
| OS-12 | lin-process | True or false: every signal's handler can be overridden, and kill only sends SIGKILL. | Both false. SIGKILL and SIGSTOP cannot be caught; kill sends any signal. | Reading the command name "kill" as the signal it sends. | Berkeley CS 162, Fall 2023 MT1 | https://cs162.org/static/exams/fa23-mt1-solutions.pdf |
| OS-13 | lin-process | SIGCHLD is blocked while a parent waits for three children in turn. How often does the handler run? | Once: standard signals do not queue, so one is pending at unblock. | Expecting one handler run per child. | CMU 15-213, practice final 1, undated | https://www.cs.cmu.edu/~213/practiceexam/15213-practice-exam-sol.pdf |
| OS-14 | lin-process | A SIGCHLD handler is installed between two forks, the second with no wait. Which print orders are possible? | Order follows the process graph: wait forces the first child first; the second child and parent can interleave. | Assuming the handler runs before the parent's next line. | CMU 15-213/513, practice final 2, undated | https://www.cs.cmu.edu/~213/practiceexam/15213-practice-exam-2-sol.pdf |
| OS-15 | lin-process | A program waits for its child, then both print a changed global. What prints, and what if wait is removed? | Child's value first with wait; each sees only its own change. Without wait the order can flip. | Letting one process's increment show in the other. | CMU 15-213, practice final 1, undated | https://www.cs.cmu.edu/~213/practiceexam/15213-practice-exam-sol.pdf |
| OS-16 | lin-process | How does the OS get the CPU back from a program stuck in an infinite loop? | A hardware timer interrupt, then the scheduler picks another thread. | "An exception or trap": the loop makes no call and causes no fault. | Berkeley CS 162, Spring 2025 MT1 | https://cs162.org/static/exams/sp25-mt1-solutions.pdf |
| OS-17 | lin-process | Does a system call library switch to kernel mode, then call the handler's address? | No. One trap instruction switches mode and jumps to a fixed, kernel-chosen handler table. | Letting user code choose or know kernel addresses. | Berkeley CS 162, Spring 2023 MT1 | https://cs162.org/static/exams/sp23-mt1-solutions.pdf |
| OS-18 | lin-process | Why are a process control block and the interrupt handler table kept in kernel memory? | User code could otherwise rewrite them and take control of the machine. | "Safe because programs do not edit them directly." | Berkeley CS 162, Fall 2024 MT1 | https://cs162.org/static/exams/fa24-mt1-solutions.pdf |
| OS-19 | os-threads | Can one thread change another thread's local (stack) variables? | Yes. Threads share one address space; a pointer is enough. | Saying each thread's stack is private and protected. | Berkeley CS 162, Fall 2025 MT1 | https://cs162.org/static/exams/fa25-mt1-solutions.pdf |
| OS-20 | os-threads | Can threads in different processes share data? | Yes, through shared memory, pipes, files, sockets or signals. | Saying processes can never share anything. | Berkeley CS 162, Spring 2023 MT1 | https://cs162.org/static/exams/sp23-mt1-solutions.pdf |
| OS-21 | os-threads | Can a thread be preempted while holding a lock? | Yes. The lock only blocks others that want the same lock. | Believing a lock stops the scheduler. | Berkeley CS 162, Fall 2024 MT1 | https://cs162.org/static/exams/fa24-mt1-solutions.pdf |
| OS-22 | os-threads | Two threads check a counter against a limit of 5, then add one without a lock. What is the highest final value? | 6: both can pass the check at 4. | Assuming the check guarantees the limit. | Berkeley CS 162, Fall 2025 MT1 | https://cs162.org/static/exams/fa25-mt1-solutions.pdf |
| OS-23 | os-threads | One thread adds under lock A, another subtracts under lock B, on one shared variable. What is the final value? | Unpredictable: two different locks do not exclude each other. | Seeing locks in the code and calling it safe (answer 0). | Wisconsin CS 537, Midterm 2, Fall 2019 | https://canvas.wisc.edu/courses/154998/files/10315911/download |
| OS-24 | os-threads | A function guards a computation with a mutex but returns a pointer to a static result. Is it thread safe? | No. Another call overwrites the buffer after unlock; copy to the caller's own memory under the lock. | "The mutex covers it." | CMU 15-213, practice final 1, undated | https://www.cs.cmu.edu/~213/practiceexam/15213-practice-exam-sol.pdf |
| OS-25 | os-threads | A server allocates one heap slot for the client descriptor before its accept loop, then passes it to each thread. Bug? | Threads race on the same slot; allocate a new one per connection. | Thinking heap memory is private to the new thread. | CMU 15-213/513, practice final 2, undated | https://www.cs.cmu.edu/~213/practiceexam/15213-practice-exam-2-sol.pdf |
| OS-26 | os-threads | Must 1000 threads that only read a shared array synchronize? | No. Without a writer there is no race. | Adding a lock because many threads are involved. | Berkeley CS 162, Spring 2023 MT1 | https://cs162.org/static/exams/sp23-mt1-solutions.pdf |
| OS-27 | os-threads | Is a semaphore started at 1 always the same as a lock? | No. Any thread can post it, even unheld, letting two into the critical section. | "A binary semaphore is a mutex." | Berkeley CS 162, Spring 2023 MT1 | https://cs162.org/static/exams/sp23-mt1-solutions.pdf |
| OS-28 | os-threads | What happens if one thread locks a normal mutex twice in a row? Waits twice on a semaphore? | Relocking is undefined and in practice hangs; a semaphore just counts down again. | Assuming locks are reentrant by default. | Berkeley CS 162, Fall 2024 MT1 | https://cs162.org/static/exams/fa24-mt1-solutions.pdf |
| OS-29 | os-threads | Why must waiting on a condition variable release the lock and sleep in one atomic step? | Otherwise a signal can arrive in the gap and the waiter sleeps forever. | Treating unlock-then-sleep as equivalent. | Berkeley CS 162, Fall 2024 MT1 | https://cs162.org/static/exams/fa24-mt1-solutions.pdf |
| OS-30 | os-threads | A wakeup call is moved before the lock and the data update. Does input still work? | No. The sleeper can check, find nothing, sleep, and never be woken (lost wakeup). | Thinking wakeups are remembered. | MIT 6.S081, Quiz I, 2019 | https://pdos.csail.mit.edu/6.1810/2024/quiz/q19_1_sol.pdf |
| OS-31 | os-threads | A woken thread is signalled about a condition. Is the condition still true when it runs? | Not guaranteed (Mesa semantics); recheck it in a while loop. | Using if instead of while. | Berkeley CS 162, Spring 2023 MT1 | https://cs162.org/static/exams/sp23-mt1-solutions.pdf |
| OS-32 | os-threads | With signal placed before setting the done flag, both while holding the mutex, is join still correct? | Yes. No other thread can see the order until the lock is released. | Calling it broken without noticing the lock. | Wisconsin CS 537, Midterm 2, Fall 2019 | https://canvas.wisc.edu/courses/154998/files/10315911/download |
| OS-33 | os-threads | Does a signal on a condition variable get saved for a later waiter? | No. It has no memory, so keep a state variable. | Treating a condition variable like a semaphore. | Wisconsin CS 537, Midterm 2, Fall 2019 | https://canvas.wisc.edu/courses/154998/files/10315911/download |
| OS-34 | os-threads | Does a cycle in a resource allocation graph prove deadlock? | No. It is necessary but not sufficient when a resource has several instances. | "Cycle equals deadlock." | Berkeley CS 162, Fall 2024 MT2 | https://cs162.org/static/exams/fa24-mt2-solutions.pdf |
| OS-35 | os-threads | Name ways to avoid or prevent deadlock. | One fixed lock order; refuse requests that lead to an unsafe state; remove one of the four conditions. | Choosing priority donation, which fixes priority inversion, not deadlock. | Berkeley CS 162, Summer 2022 final | https://cs162.org/static/exams/su22-final-solutions.pdf |
| OS-36 | os-threads | If a deadlock exists, what must be true: circular wait, hold and wait, CPU preemption off, starvation, a mutex? | Circular wait and hold and wait; the solution also ticks starvation of the threads involved. | Confusing preempting the CPU with taking away a held resource. | Berkeley CS 162, Spring 2025 MT2 | https://cs162.org/static/exams/sp25-mt2-solutions.pdf |
| OS-37 | os-sched | Can a thread starve under a preemptive scheduler? | Yes, for example under strict priorities. | "Preemption guarantees fairness." | Berkeley CS 162, Fall 2023 MT2 | https://cs162.org/static/exams/fa23-mt2-solutions.pdf |
| OS-38 | os-sched | What is priority inversion, and does donating priority only to the direct lock holder fix it? | A high-priority thread waits behind a lower one; donation must follow the whole chain of holders. | Donating one level only. | Berkeley CS 162, Fall 2023 MT2 | https://cs162.org/static/exams/fa23-mt2-solutions.pdf |
| OS-39 | os-sched | Is a longer round-robin time slice better for throughput, and what does a shorter one do? | Longer slices mean fewer switches and higher throughput; shorter ones improve response time at more overhead. | Picking one slice length as better at everything. | Berkeley CS 162, Spring 2024 MT2 | https://cs162.org/static/exams/sp24-mt2-solutions.pdf |
| OS-40 | os-sched | Is a descheduled running process moved to Blocked? | No, to Ready. Blocked means waiting for an event such as input. | Mixing up Ready and Blocked. | Wisconsin CS 537, Midterm 1, Fall 2019 | https://canvas.wisc.edu/courses/154998/files/9842500/download |
| OS-41 | os-vm | Can two processes share memory just by both using the same virtual address? | No. Virtual addresses are per process; sharing needs a shared mapping. | "Same address, same data." | Berkeley CS 162, Fall 2023 MT1 | https://cs162.org/static/exams/fa23-mt1-solutions.pdf |
| OS-42 | os-vm | Does a TLB miss mean a page fault? | No. A miss means reading the page table; a fault means the page is not mapped or not in memory. | Equating TLB miss with a trip to disk. | CMU 15-213/513, practice final 2, undated | https://www.cs.cmu.edu/~213/practiceexam/15213-practice-exam-2-sol.pdf |
| OS-43 | os-vm | After the kernel handles a page fault, where does the program resume? | It reruns the faulting instruction. | "At the next instruction." | Berkeley CS 162, Fall 2024 MT2 | https://cs162.org/static/exams/fa24-mt2-solutions.pdf |
| OS-44 | os-vm | Does a program that page faults get terminated? | Not necessarily: stack growth and paged-out data are normal faults. | Reading every page fault as a segfault. | Berkeley CS 162, Summer 2022 final | https://cs162.org/static/exams/su22-final-solutions.pdf |
| OS-45 | os-vm | How does copy-on-write make fork cheap? | Share pages read-only; the first write faults and that one page is copied. | Saying fork copies all memory at once. | Berkeley CS 162, Fall 2024 MT2 | https://cs162.org/static/exams/fa24-mt2-solutions.pdf |
| OS-46 | os-vm | Does adding physical memory always reduce page faults? | No. FIFO can get worse with more memory (Belady's anomaly). | "More memory is never worse." | Berkeley CS 162, Summer 2022 final | https://cs162.org/static/exams/su22-final-solutions.pdf |
| OS-47 | os-vm | Is LRU always better than random eviction? | No. Looping over data slightly bigger than memory makes LRU miss every time. | Treating LRU as optimal. | Berkeley CS 162, Fall 2023 MT2 | https://cs162.org/static/exams/fa23-mt2-solutions.pdf |
| OS-48 | os-vm | Demand paging: is the whole program loaded when it starts? | No. Each page is loaded on first access. | Equating virtual size with memory used. | Wisconsin CS 537, Midterm 1, Fall 2019 | https://canvas.wisc.edu/courses/154998/files/9842500/download |
| OS-49 | os-vm | Is the file cache the same thing as demand paging? | No. One caches disk blocks; the other moves process pages between memory and disk. | Lumping page cache and swap together. | Berkeley CS 162, Summer 2022 final | https://cs162.org/static/exams/su22-final-solutions.pdf |
| OS-50 | os-files | A process opens one file twice. Do the two descriptors share an offset? | No. Two open calls make two open-file entries. dup would share one. | Confusing open with dup. | Berkeley CS 162, Fall 2023 MT1 | https://cs162.org/static/exams/fa23-mt1-solutions.pdf |
| OS-51 | os-files | Code reads through a dup'ed descriptor and a reopened one. What bytes come out? | The dup shares the offset; the reopened descriptor starts again at byte 0. | Treating the descriptor number as the file position. | CMU 15-213/513, practice final 2, undated | https://www.cs.cmu.edu/~213/practiceexam/15213-practice-exam-2-sol.pdf |
| OS-52 | os-files | After fork, do parent and child share the file offset? If one closes, is it closed for the other? | Offset shared, yes; closing only drops that process's reference. | "Close in the child closes it for the parent." | Berkeley CS 162, Fall 2024 MT1 | https://cs162.org/static/exams/fa24-mt1-solutions.pdf |
| OS-53 | os-files | If one thread closes a descriptor, what happens in the other threads? Contrast with a forked child. | Closed for all threads; a child has its own table. | Applying the fork rule to threads. | Berkeley CS 162, Fall 2025 MT1 | https://cs162.org/static/exams/fa25-mt1-solutions.pdf |
| OS-54 | os-files | Does creating a pipe create a file on disk? | No. It is a buffer in kernel memory with two descriptors. | "Everything is a file, so it is on disk", or a user-space buffer. | Berkeley CS 162, Spring 2024 MT1 | https://cs162.org/static/exams/sp24-mt1-solutions.pdf |
| OS-55 | os-files | Does every fread call make a read system call? What differs for write versus fwrite? | No, the library buffers. A raw write may be partial, so loop. | Assuming one write call writes everything. | Berkeley CS 162, Fall 2023 MT1 | https://cs162.org/static/exams/fa23-mt1-solutions.pdf |
| OS-56 | os-files | A name has no read permission, but you may create links. Which link type would get around metadata stored in directory entries? | In that design a hard link could; a soft link still goes through the original entry's check. | Picking the soft link. | Berkeley CS 162, Fall 2023 MT3 | https://cs162.org/static/exams/fa23-mt3-solutions.pdf |
| OS-57 | os-files | A file's link count is wrongly lowered from 2 to 1. What breaks when one name is deleted? | The data and inode are freed while the other name still points at them. | Thinking a name is the file. | MIT 6.S081, Quiz II, 2019 | https://pdos.csail.mit.edu/6.1810/2024/quiz/q19_2_sol.pdf |
| OS-58 | os-files | A symlink points to itself. What does reading it do? | The open fails with a loop error. | "File not found" or a crash. | MIT 6.1810, Quiz II, 2024 | https://pdos.csail.mit.edu/6.1810/2024/quiz/q24-2-sol.pdf |
| OS-59 | os-files | A journaling file system wrote the commit record. Is the change already in its final place on disk? | No, but it will be replayed after a crash. | "Committed means written back." | Berkeley CS 162, Fall 2024 MT3 | https://cs162.org/static/exams/fa24-mt3-solutions.pdf |
| OS-60 | os-files | A program makes directory A, then directory B, and power fails. What can survive recovery on ext3? | Neither, A only, or both; never B alone, since order is kept. | Assuming a successful call is already on disk. | MIT 6.1810, Quiz II, 2024 | https://pdos.csail.mit.edu/6.1810/2024/quiz/q24-2-sol.pdf |
| OS-61 | os-files | Why eject a USB stick even when nothing is visibly copying? | Writes may still be buffered in memory. | "The write call returned, so it is saved." | Berkeley CS 162, Spring 2025 MT3 | https://cs162.org/static/exams/sp25-mt3-solutions.pdf |
| DB-01 | sql-joins | Find items with no matching sales: NOT IN, LEFT JOIN with IS NULL, or outer join with HAVING COUNT = 0. Which work? | NOT IN and the zero count work; the given LEFT JOIN starts from sales, so it returns nothing. | Putting the wrong table on the preserved side. | Berkeley CS W186, Midterm 1, Fall 2019 | https://hkn.eecs.berkeley.edu/examfiles/csw186_fa19_mt1_sol.pdf |
| DB-02 | sql-joins | A right outer join, then WHERE preserved_table.id IS NULL, to find non-submitters. Works? | No. The preserved side's key is never NULL; test the other side's. | Testing IS NULL on the wrong table. | Berkeley CS W186, Midterm 1, Spring 2020 | https://tbp.studentorg.berkeley.edu/exams/6799/download |
| DB-03 | sql-joins | One row per enrolled student with a matching ID or NULL: chained LEFT JOINs or comma joins with WHERE? | LEFT JOINs. The comma join drops students with no match. | Adding IS NOT NULL to an inner join and expecting missing rows back. | Berkeley CS W186, Midterm 1, Spring 2020 | https://tbp.studentorg.berkeley.edu/exams/6799/download |
| DB-04 | sql-joins | Can this query's output contain NULLs or duplicates, and is it the same on every run? | NOT NULL columns, no NULLs; two people with one name duplicate; a tie under LIMIT 1 is arbitrary. | Assuming ORDER BY plus LIMIT 1 is deterministic. | Berkeley CS W186, Midterm 1, Fall 2019 | https://hkn.eecs.berkeley.edu/examfiles/csw186_fa19_mt1_sol.pdf |
| DB-05 | sql-joins | A foreign key has ON DELETE SET NULL and ON UPDATE CASCADE. What do children show after parent rows change? | Deleted parent leaves NULL; a renamed key follows. | Also: such a nullable column cannot be part of a primary key. | Berkeley Data 101, midterm, Fall 2025 | https://data101.org/fa25/assets/exams/DATA_101_Fa25_Exams_Sol.pdf |
| DB-06 | sql-group | Count students who submitted an assignment when resubmissions are allowed. | COUNT(DISTINCT student_id). | COUNT(*) or COUNT(id), which count submissions. | Berkeley CS W186, final, Fall 2019 | https://hkn.eecs.berkeley.edu/examfiles/csw186_fa19_f_sol.pdf |
| DB-07 | sql-group | Get each student's latest submission: correlated subquery, GROUP BY with HAVING on raw columns, or join to MAX? | Subquery or join to MAX per student. | Selecting columns that are not grouped or aggregated. | Berkeley CS W186, Midterm 1, Spring 2020 | https://tbp.studentorg.berkeley.edu/exams/6799/download |
| DB-08 | sql-group | Which clause keeps groups with fewer than two related rows: WHERE COUNT or HAVING COUNT? | HAVING. | Writing the aggregate in WHERE. | Berkeley Data 101, midterm, Fall 2025 | https://data101.org/fa25/assets/exams/DATA_101_Fa25_Exams_Sol.pdf |
| DB-09 | sql-group | A query should give one total per state for the latest year but groups by state and county. Find the faults. | Remove county from grouping and add the year filter; a row filter belongs in WHERE. | Moving the row filter to HAVING or adding DISTINCT inside SUM. | Berkeley Data 101, midterm, Fall 2025 | https://data101.org/fa25/assets/exams/DATA_101_Fa25_Exams_Sol.pdf |
| DB-10 | sql-group | A query for late submissions joins a one-row due date to all submissions. What goes wrong? | It forgets to restrict submissions to that assignment. | Filtering only the table that supplies the date. | Berkeley CS W186, final, Fall 2019 | https://hkn.eecs.berkeley.edu/examfiles/csw186_fa19_f_sol.pdf |
| DB-11 | sql-window | Show each order with its customer's total, without window functions. Which rewrite matches SUM OVER PARTITION BY? | Aggregate per customer in a CTE and join back. | GROUP BY the order id as well, which returns each row's own amount. | Berkeley Data 101, midterm, Fall 2025 | https://data101.org/fa25/assets/exams/DATA_101_Fa25_Exams_Sol.pdf |
| DB-12 | sql-window | Divide each amount by the sum of that customer's last five, current row included. Which frame? | PARTITION BY customer ORDER BY id ROWS BETWEEN 4 PRECEDING AND CURRENT ROW. | 5 PRECEDING, RANGE instead of ROWS, or no PARTITION BY. | Berkeley Data 101, midterm, Fall 2025 | https://data101.org/fa25/assets/exams/DATA_101_Fa25_Exams_Sol.pdf |
| DB-13 | sql-window | A running total partitioned by a yes/no flag gives a wrong value on the no rows. Why? | Each partition keeps its own total. | Using PARTITION BY when you meant to filter what gets added. | Berkeley Data 101, final, Fall 2024 | https://data101.org/sp25/assets/exams/fa24/fa24_final_sol.pdf |
| DB-14 | sql-window | Write a running total of traffic per bridge over time. | SUM(x) OVER (PARTITION BY bridge ORDER BY time). | The task asks for each row kept, so GROUP BY is the wrong tool. | Berkeley Data 101, final, Fall 2023 | https://data101.org/sp24/resources/assets/exams/fa23/fa23_final_sol.pdf |
| DB-15 | sql-window | Rank staff within each game and show the change from their previous game. | RANK partitioned by game; LAG partitioned by staff, ordered by date. | Using one partition for both questions. | Berkeley Data 101, midterm, Spring 2025 | https://data101.org/fa25/assets/exams/sp25_midterm_sol.pdf |
| DB-16 | sql-window | For each attempt, show the same climber's next attempt and keep those that got harder. | LEAD partitioned by climber, ordered by date; filter in an outer query. | Filtering on the window result in the same query level. | Berkeley Data 101, final, Spring 2025 | https://data101.org/fa25/assets/exams/sp25_final_sol.pdf |
| DB-17 | db-index | Is an index scan always faster than a full table scan? | No. Fetching many rows one by one costs more than reading the table in order. | "Index always wins." CMU notes PostgreSQL often prefers a sequential scan for large result fractions. | CMU 15-445, Homework 4, Fall 2023 (homework, archived copy) | https://web.archive.org/web/20240806222447id_/https://15445.courses.cs.cmu.edu/fall2023/files/hw4-sols.pdf |
| DB-18 | db-index | Which queries use an index on the ID: equality, LIKE with a leading wildcard, select all, join? | Equality and the join; not the leading-wildcard LIKE or select all. | Expecting an index to help '%word%'. | Berkeley Data 101, final, Fall 2023 | https://data101.org/sp24/resources/assets/exams/fa23/fa23_final_sol.pdf |
| DB-19 | db-index | After adding indexes, which get slower: lookups, full scans, grouping on the key, INSERT, DELETE? | Inserts and deletes slow down; key lookups and grouping can speed up; full scans unchanged. | Seeing indexes as free. | Berkeley Data 101, final, Fall 2023 | https://data101.org/sp24/resources/assets/exams/fa23/fa23_final_sol.pdf |
| DB-20 | db-index | Unclustered index, half the rows match: compare its cost with a full scan. | Far worse: about one page read per matching row (2501 against 100 here). | Ignoring clustering and row count. | Berkeley CS W186, Midterm 2, Fall 2019 | https://hkn.eecs.berkeley.edu/examfiles/csw186_fa19_mt2_sol.pdf |
| DB-21 | db-index | Two predicates, each could use an index. Does an unindexed second condition cut the index scan's I/O? | No. It filters after the rows are fetched; the more selective clustered index can be much cheaper. | Crediting every WHERE condition with less I/O. | Berkeley CS W186, Midterm 2, Fall 2019 | https://hkn.eecs.berkeley.edu/examfiles/csw186_fa19_mt2_sol.pdf |
| DB-22 | db-index | EXPLAIN ANALYZE shows estimated 617 rows and actual 3. Name the index, join method and both numbers. | Read the plan nodes: cost and rows are estimates, actual is measured. | Quoting the estimate as what happened. | Berkeley Data 101, final, Fall 2023 | https://data101.org/sp24/resources/assets/exams/fa23/fa23_final_sol.pdf |
| DB-23 | db-index | Is a view or a materialized view faster to read, and which makes writes costlier? | Materialized reads faster; writes to its source tables pay for upkeep. | Expecting a plain view to store results. | Berkeley Data 101, final, Fall 2023 | https://data101.org/sp24/resources/assets/exams/fa23/fa23_final_sol.pdf |
| DB-24 | db-tx | A crash leaves money withdrawn but not deposited, or committed data lost. Which ACID property broke? | Half a transfer: atomicity (and consistency). Lost commit: durability. | Calling a partial write an isolation problem. | Berkeley Data 101, final, Spring 2025 | https://data101.org/fa25/assets/exams/sp25_final_sol.pdf |
| DB-25 | db-tx | Two users check out the same copy, both reading before either writes. Serializable? Isolated? | Neither: the conflict graph has a cycle, risking a lost update or double booking. | "Both committed, so it is fine." | Berkeley Data 101, final, Spring 2025 | https://data101.org/fa25/assets/exams/sp25_final_sol.pdf |
| DB-26 | db-tx | Under locking that drops read and write locks at once, which anomalies can a reader see? | Dirty, non-repeatable and phantom reads. | Forgetting that new rows cannot be row-locked. | CMU 15-445, Homework 5, Spring 2023 (homework, archived copy) | https://web.archive.org/web/20240802160050id_/https://15445.courses.cs.cmu.edu/spring2023/files/hw5-sols.pdf |
| DB-27 | db-tx | Can repeatable-read style row locks held to commit still show phantoms? | Yes. You cannot lock rows that do not exist yet. | "Holding all read locks makes it serializable." | CMU 15-445, Homework 5, Spring 2023 (homework, archived copy) | https://web.archive.org/web/20240802160050id_/https://15445.courses.cs.cmu.edu/spring2023/files/hw5-sols.pdf |
| DB-28 | db-tx | If one transaction releases write locks early, can another lose updates or be forced to abort? | Yes: lost updates and cascading aborts. | Judging a transaction by its own isolation level only. | CMU 15-445, Homework 5, Spring 2023 (homework, archived copy) | https://web.archive.org/web/20240802160050id_/https://15445.courses.cs.cmu.edu/spring2023/files/hw5-sols.pdf |
| DB-29 | db-locks | Does strict two-phase locking prevent deadlocks? | No. It prevents cascading aborts; deadlocks still need detection or prevention. | The trap answer is "yes, strict 2PL avoids both". | CMU 15-445, Homework 4, Fall 2023 (homework, archived copy) | https://web.archive.org/web/20240806222447id_/https://15445.courses.cs.cmu.edu/fall2023/files/hw4-sols.pdf |
| DB-30 | db-locks | Does plain two-phase locking still give conflict-serializable schedules? | Yes. Strictness is about aborts, not serializability. | "Only strict 2PL is serializable." | CMU 15-445, Homework 4, Fall 2023 (homework, archived copy) | https://web.archive.org/web/20240806222447id_/https://15445.courses.cs.cmu.edu/fall2023/files/hw4-sols.pdf |
| DB-31 | db-log | With dirty pages flushed any time (steal) and not forced at commit, what is on disk after a crash? | It can be old or new; the log decides. | Assuming uncommitted changes never reach disk, or committed ones always do. | CMU 15-445, Homework 5, Fall 2023 (homework, archived copy) | https://web.archive.org/web/20240806222447id_/https://15445.courses.cs.cmu.edu/fall2023/files/hw5-sols.pdf |
| DB-32 | db-log | Recovering from the log, what happens to transactions that committed before the checkpoint, after it, or never? | Nothing; redo; undo. | Redoing or undoing everything. | CMU 15-445, Homework 5, Fall 2023 (homework, archived copy) | https://web.archive.org/web/20240806222447id_/https://15445.courses.cs.cmu.edu/fall2023/files/hw5-sols.pdf |
| DB-33 | db-repl | With asynchronous replication, you commit on the primary, it fails, and you read the replica. Can your write be missing? | Yes. The replica may be behind, even for the same session. | Assuming you always read your own writes after failover. | CMU 15-445, Homework 5, Spring 2023 (homework, archived copy) | https://web.archive.org/web/20240802160050id_/https://15445.courses.cs.cmu.edu/spring2023/files/hw5-sols.pdf |
| DB-34 | db-repl | Can a replica reading at READ UNCOMMITTED see a later change without an earlier one? | No. The log is applied in order, though uncommitted values can show. | Thinking replica reads are random. | CMU 15-445, Homework 5, Spring 2023 (homework, archived copy) | https://web.archive.org/web/20240802160050id_/https://15445.courses.cs.cmu.edu/spring2023/files/hw5-sols.pdf |
| DB-35 | ds-consensus | In two-phase commit the coordinator crashes before logging commit. What happens? | It aborts on recovery. | "Everyone voted yes, so it commits." | Berkeley CS 162, Fall 2024 MT3 | https://cs162.org/static/exams/fa24-mt3-solutions.pdf |
| DB-36 | ds-consensus | It crashes just after logging commit. What happens? | The decision stands; it resends it until all acknowledge. | Re-running the vote. | Berkeley CS 162, Fall 2024 MT3 | https://cs162.org/static/exams/fa24-mt3-solutions.pdf |
| DB-37 | ds-consensus | A participant voted yes, then crashed. Will it commit when it recovers? | Only if the coordinator decided commit; it must ask. | "I voted yes, so commit." | Berkeley CS 162, Fall 2024 MT3 | https://cs162.org/static/exams/fa24-mt3-solutions.pdf |

## 2. How often

Counted over 36 exam files: CS 162 17 (Summer 2022 to Spring 2026), Data 101 7 (Fall 2022 to Fall 2025), CS W186 4 (Fall 2019 to Spring 2020), MIT 4 (2019, 2024), Wisconsin CS 537 2 (2019), CMU 15-213 2 (practice finals, undated). Homework is not counted.

**Method and its limits.** A script counted an exam for a tag when the file had at least 2 keyword matches for that tag. This is a keyword count, not a hand reading of every question, so treat the numbers as rough. It includes course-project code questions, and a topic mentioned twice in passing counts. CS 162 is 17 of the 39 files, which inflates the operating system tags against anything only other courses teach.

| tag | exams that ask it (of 36) | courses (of 6) |
|---|---|---|
| lin-process (processes, fork, exec, signals, system calls) | 21 | 4 |
| os-vm | 20 | 4 |
| os-files | 18 | 4 |
| os-threads | 17 | 4 |
| os-sched | 10 | 3 |
| sql-joins | 10 | 2 |
| sql-group | 10 | 2 |
| db-index | 8 | 2 |
| db-tx | 8 | 4 |
| db-log (WAL, recovery, journaling) | 6 | 4 |
| sql-window | 6 | 1 (Data 101 only) |
| ds-consensus (two-phase commit) | 6 | 2 |
| db-locks | 4 | 3 |
| db-repl | 0 | 0 (homework only) |

Finer topics, same method:

| topic | exams | courses |
|---|---|---|
| race conditions, locks, critical sections | 20 | 5 |
| threads versus processes, shared address space | 17 | 4 |
| fork and exec | 16 | 4 |
| condition variables and semaphores | 13 | 3 |
| file descriptors | 12 | 4 |
| deadlock | 8 | 3 |
| page faults | 9 | 3 |
| scheduling and starvation | 9 | 3 |
| inodes and links | 8 | 2 |
| signals | 7 | 3 |
| outer joins and NULL | 7 | 2 |
| pipes | 5 | 1 |
| zombies, wait, reaping | 4 | 3 |
| copy-on-write | 2 | 1 |

What this says (my reading): the questions that come back in exam after exam and across courses are fork and what parent and child share, threads sharing memory and races on it, file descriptors after open, dup and fork, what a page fault is and is not, deadlock conditions, and on the database side GROUP BY with HAVING, outer joins with NULL, index cost, and ACID or serializability. Zombies, pipes, links and replication are asked much less often here than interview folklore would suggest.

## 3. CompTIA Linux+ XK0-006

Source: CompTIA's certification page, https://www.comptia.org/en-us/certifications/linux/ (exam version V8, series XK0-006, launched July 15, 2025, at most 90 questions), and the objectives PDF labelled "Document Version 5.0", https://lecbyo.files.cmp.optimizely.com/download/90b9ac985c0e11f0b004a2a93c999a21 . The PDF carries CompTIA's name and copyright and is served from a content host, not from comptia.org; a web search surfaced the link, and I did not find it linked in the page's HTML by a simple check. A Version 3.0 copy also exists at https://lecbyo.files.cmp.optimizely.com/download/4ae79a48529711f08baa4a1390fb0d85 . A file marked DRAFT on comptiacdn.azureedge.net was not used.

Domain weights: System Management 23%, Services and User Management 20%, Security 18%, Automation, Orchestration and Scripting 17%, Troubleshooting 22%.

### Troubleshooting (domain 5, 22%)

- 5.1 Monitoring: SLA, SLI and SLO; SNMP; agent and agentless collection; health checks, webhooks, log aggregation; thresholds and alerts.
- 5.2 Hardware, storage and OS faults: kernel panic, corruption, filesystem that will not mount, full OS filesystem, inode exhaustion, unwritable partition, GRUB misconfiguration, failed systemd units, killed or unresponsive processes, segmentation faults, memory leaks, PATH errors, package dependency problems, quotas, missing drivers, unreachable or dead server.
- 5.3 Networking: firewall, DHCP, DNS, interface settings (MTU mismatch, bonding, MAC spoofing, subnet), routing and gateway, IP conflicts, IPv4 and IPv6 dual stack, link down or negotiation faults, cannot ping.
- 5.4 Security: SELinux policy, context and booleans; file permissions, ACLs and attributes; account access; unpatched systems; exposed services; remote access, certificate and cipher problems; misconfigured repositories.
- 5.5 Performance: swapping, out of memory, high CPU, high load average, context switching, I/O wait, disk latency, blocked processes, packet drops, jitter, random timeouts and disconnects, slow startup, slow terminal, slow remote storage, failed logins.

### Services and user management (domain 2, 20%)

- 2.1 Files: find, lsof, stat and the rest; symbolic and hard links; block and character devices.
- 2.2 Accounts: add, delete, modify, lock and expire users and groups; /etc/passwd, /etc/shadow, /etc/group; UID, GID, effective IDs; system versus service accounts.
- 2.3 Processes and jobs: ps, top, strace, lsof; PID and PPID; states running, blocked, sleeping, stopped, zombie; nice and renice; signals 1, 9, 15; job control, nohup; cron, at, anacron.
- 2.4 Software: package managers, repositories, dependencies, signatures; basic DNS, NTP/PTP, DHCP, web and mail service setup.
- 2.5 systemd: units (services, timers, mounts, targets); systemctl start, stop, enable, disable, mask, reload, daemon-reload; systemd-analyze; journal-related and time tools.
- 2.6 Containers: runtimes, images and Dockerfile, volumes, networks, logs, privileged versus unprivileged.

### System management (domain 1, 23%)

- 1.1 Boot process, bootloader, kernel parameters, initrd, filesystem hierarchy, distributions, licences.
- 1.2 Kernel modules and hardware tools (dmesg, lspci, lsblk-style listing).
- 1.3 Storage: LVM, RAID, partitions, filesystems, fstab and mount options, NFS and SMB, inodes, df and du.
- 1.4 Network configuration: hosts, resolv.conf, nsswitch, NetworkManager, Netplan; ip, ss, dig, curl, tcpdump, traceroute, mtr, nc.
- 1.5 Shell: variables, redirection, text tools, editors.
- 1.6 Backup and restore: tar, compression, dd, ddrescue, rsync.
- 1.7 Virtualisation: KVM and QEMU, disk images, VM states, VM network types.

Closest to interviews (my judgment): 2.3, 2.5, 5.2, 5.3 and 5.5, then 2.1, 1.3 and 1.4.

## 4. Best explanations

1. **exec does not make a process.** Why two exec calls in a row create nothing new, and why a threaded shell cannot exec and then wait. CS 162 Spring 2024 MT2, question 1c: https://cs162.org/static/exams/sp24-mt2-solutions.pdf
2. **Shared versus separate file offsets.** A descriptor-table and open-file-table walk through open, dup, close and reopen, with a variant. CMU 15-213 practice final 2: https://www.cs.cmu.edu/~213/practiceexam/15213-practice-exam-2-sol.pdf
3. **Reference counts, unlink and hard links.** A file is freed only when its link count reaches zero; fork shares the open-file entry. OSTEP chapter "Files and Directories": https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf
4. **Why wait in a while loop, and why keep a state variable.** Broken versions of join shown one by one; a signal is only a hint (Mesa semantics). OSTEP "Condition Variables": https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf
5. **Lost wakeup.** Moving one wakeup call before or after the lock, and exactly why one of the two breaks. MIT 6.S081 2019 Quiz I, section VII: https://pdos.csail.mit.edu/6.1810/2024/quiz/q19_1_sol.pdf
6. **Lost or reordered writes after power failure.** What ext3 can and cannot show after a crash. MIT 6.1810 2024 Quiz II, section II: https://pdos.csail.mit.edu/6.1810/2024/quiz/q24-2-sol.pdf
7. **Outer joins, NULL and COUNT.** Three "never ordered" queries, one of which returns nothing. CS W186 Fall 2019 Midterm 1: https://hkn.eecs.berkeley.edu/examfiles/csw186_fa19_mt1_sol.pdf
8. **What each isolation shortcut breaks.** Dirty, non-repeatable and phantom reads, lost updates and cascading aborts, derived from when locks are released. CMU 15-445 Spring 2023 Homework 5 (archived copy): https://web.archive.org/web/20240802160050id_/https://15445.courses.cs.cmu.edu/spring2023/files/hw5-sols.pdf
9. **When the planner skips an index.** CMU 15-445 Fall 2023 Homework 4, question 1e (archived copy): https://web.archive.org/web/20240806222447id_/https://15445.courses.cs.cmu.edu/fall2023/files/hw4-sols.pdf
10. **Two-phase commit crashes, case by case.** Who may decide what after each log write. CS 162 Fall 2024 MT3, the two-phase commit question: https://cs162.org/static/exams/fa24-mt3-solutions.pdf

Errors to avoid copying from solutions: CS 162 Spring 2023 MT1 says orphaned children pass to the grandparent (on Linux, init or a subreaper). CS 162 Fall 2024 MT3 question 1d says hard or symbolic links let several names refer to one inode; only hard links do, since a symlink has its own inode and stores a path.

## 5. Gaps

- **CMU 15-445:** 15445.courses.cs.cmu.edu timed out every time. Its practice exams are also restricted to CMU users, so no 15-445 exam was read. Three homework solution files came from the Internet Archive. The SQL homework (where window functions are set) was not found there.
- **Isolation levels by name:** no exam read here tested READ COMMITTED, REPEATABLE READ or SERIALIZABLE anomalies directly. The only rows on them are from CMU homework. MVCC, snapshot isolation and write skew are not covered by any row.
- **Window functions:** every exam hit is from one course, Data 101. ROW_NUMBER, DENSE_RANK and tie handling were not found as their own questions.
- **Duplicates and NULL traps:** NOT IN against a list containing NULL, NULL in comparisons, and COUNT(col) versus COUNT(*) with NULLs were not found as explicit questions.
- **Linux specifics:** permissions (chmod, setuid, sudo), disk full with deleted-but-open files, load average, the OOM killer and swap are barely or not at all in these exams. Use the CompTIA objectives and other sources for them. There are no lin-perms rows.
- **Replication:** no exam file reached the count; the two rows are from homework.
- **Refused or closed:** Berkeley's inst.eecs pages and several University of Washington CSE 414/344 files ask for sign-in; CS 186's recent exam files on Google Drive ask for a Google sign-in; none were signed into. Stanford CS 145 and CS 111 exams were not found or not tried beyond search. MIT's and CMU 15-213's older exams were skipped as too old.
- **OSTEP homework and Wisconsin other years:** OSTEP's homework is mostly simulators and was not used for rows. One Wisconsin 2016 answer file returned "not found"; the 2015 answer files were left out of the rows as older than 2019.
- **Undated:** the two CMU 15-213 practice finals carry no year.
- **Not read closely:** CS 162 Spring 2026 MT1 and Spring 2025 MT3 short answers were only counted or partly read; there may be more good questions in them.
