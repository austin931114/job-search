# Review of the study plans for support, cloud, DevOps and solutions jobs (2026-12-24)

How well do the plans of this practice site prepare for an interview when time is short? A script measured the plans of eight job families. Cloud support, support, DevOps and solutions were also tested with 93 new interview reports (622 questions) that the plans were not built from. Nothing on the site was changed.

- **Version.** The review began on commit `3e676efe` (15:20). The site changed during the work, so all plans were measured again on `7d91d500` (16:13). The rules of the plans stayed the same. 26 of the 128 plans have slightly other questions than at the start, because new questions were added, and the cheat sheet grew from one area to all areas. On `c3f64156` (16:25) all 128 plans were still the same, and the line numbers below are from there.
- **"40 / 74".** The first number is the share of new interview questions that are *fully* covered: a question of the plan has the answer. The second is the share that is *at least partly* covered: the plan has the answer or a related one.
- **Facts and opinion.** In section 2, "Measured" and "My advice" are kept apart. Section 3 is my proposal with its test. Sections 4 and 5 are measured facts and scores. Section 6 is opinion.

## 1. Verdicts

| Plan | New questions covered | Coverage | Order | Time | Practice | Combination | Clarity | Average | Verdict |
|---|---|---|---|---|---|---|---|---|---|
| Cloud support, technical, 1 day | 40 / 74 | 3 | 3 | 2 | 3 | 3 | 4 | 3.0 | Ready after fixes |
| Cloud support, technical, 2 days | 48 / 80 | 4 | 3 | 2 | 3 | 3 | 4 | 3.2 | Ready after fixes |
| Cloud support, final loop, 1 and 2 days | 33 / 62, its technical questions 0 / 50 | 1 | 4 | 2 | 2 | 2 | 3 | 2.3 | **Not ready** |
| Support, technical, 1 day | 21 / 56 | 2 | 4 | 2 | 2 | 3 | 4 | 2.8 | Ready after fixes |
| Support, technical, 2 days | 25 / 67 | 2 | 3 | 2 | 2 | 3 | 4 | 2.7 | Ready after fixes |
| Support, final loop, 1 and 2 days | 54 / 82 | 4 | 4 | 2 | 2 | 2 | 3 | 2.8 | Ready after fixes |
| DevOps, technical, 1 day | 31 / 58 | 3 | 3 | 2 | 2 | 3 | 4 | 2.8 | Ready after fixes |
| DevOps, technical, 2 days | 38 / 70 | 3 | 3 | 2 | 2 | 3 | 4 | 2.8 | Ready after fixes |
| DevOps, final loop, 1 and 2 days | 31 / 45, its technical questions 5 / 16 | 1 | 3 | 2 | 2 | 2 | 3 | 2.2 | **Not ready** |
| Solutions, technical, 1 day | 43 / 81 | 3 | 3 | 2 | 3 | 3 | 4 | 3.0 | Ready after fixes |
| Solutions, technical, 2 days | 47 / 81 | 4 | 2 | 2 | 3 | 3 | 3 | 2.8 | Ready after fixes |
| Solutions, final loop, 1 and 2 days | 57 / 93 | 4 | 4 | 2 | 2 | 2 | 3 | 2.8 | Ready after fixes |

Scores go from 1 (poor) to 5 (very good). Section 5 has the rules and the evidence for each score. The final loop has one row, because its plans for 1 day and 2 days are the same. The final loops of cloud support and DevOps were changed on the same evening (change 1), and are not scored again. The other four families were measured, not scored.

**What stands behind the table**

1. **The site has the answers, but the plans do not always pick them.** The site has at least a related answer for 96 to 99% of the new questions. The technical plans for one day reach 56 to 81%.
2. **The plans choose no better than a plain list** of the most reported questions. With the same number of questions, the list fully covers 1 to 4 points more in one day. In the same time it covers 4 to 10 points more, because it has no quizzes and tasks. What a plan adds is practice, and this test cannot measure that.
3. **After about 35 questions, more questions add little.** From 35 to 60 questions, the fully covered share grows by 2 to 6 points.
4. **The final loop is the weakest plan.** It leaves out most technical questions, uses about 3 hours, and then says "That's enough", also when the reader has two days.

**What helps today, before any change (my advice)**

- **Join both rounds for a final loop.** Open the plan for the technical round, then Change, "A second interview", "Pick the interview", the final loop of the same job, and "Add it to my plan". The share of last-round questions that is at least partly covered rises from 62 to 90% for cloud support, and from 45 to 64% for DevOps. Start from the technical round, because in the other order the plan has no tasks. (Since the evening of 2026-12-24, the final loops of cloud support and DevOps have technical sets of their own: change 1.)
- **With one day, do about 40 questions** (8 sets). Use the other hours for repeats, your own stories and one mock interview.
- **Read the 15-minute cheat sheet** first, and again on the morning of the interview.
- **Choose the kind of task yourself.** Tap "Choose how" on the next set and add a kind under "Kinds of tasks": "Write a script or a command" for DevOps (from set 1), "Write SQL" for support (set 2), "Answer the customer" for solutions (set 2). The choice stays for every set where it fits.

## 2. The ten most valuable changes

The order is my judgment of the effect on passing an interview.

**State on 2026-12-24, 20:00** (commit `d1763b54`). Changes 1, 2 and 9 are built. Change 3 is built for eleven other jobs, but for none of the eight jobs of this report: the 1-day technical plan for DevOps still opens no script, and the one for support no SQL. Change 8 is not built. The other changes were not checked again.

### 1. Give the final loop its technical part, and use the whole time

- **Measured.** In the new reports, 12 of 21 last-round questions for cloud support and 19 of 42 for DevOps were technical or coding. The final loop plan fully covers none of the 12 and one of the 19. It plans 160 to 180 minutes, also when the reader has 660, and then says "That's enough".
- **Measured.** The site's own text describes these interviews: "two technical interviews in the final round" for cloud support, and "7 of 12 had one" for the DevOps design round. The cheat sheet for the final loop has the same gap: it has the topics of 5 of the 12 questions for cloud support and of 1 of the 19 for DevOps.
- **Measured.** In a copy, I filled the free time with technical sets. The share that is at least partly covered rises from 62 to 90% for cloud support. For DevOps it rises from 45 to 64% in one day, and to 74% in two. Support and solutions lose nothing.
- **My advice.** Take turns: one set about you, one technical set, until the time is full. Add the design round for DevOps.
- **Files.** `site/ask.js` line 766 (`need` ends the plan after the last question reported for this round) and line 843 (no tasks in a final loop). `tools/build-asked.mjs`, because the banks file a technical question under the technical round, also when it was asked in the last one. `site/concepts.js` (`reports`, `weights`) for the cheat sheet.
- **Built on 2026-12-24** (commit `03d1292a`). Every second set of the final loop for cloud support and DevOps now comes from the technical round, and set 1 begins with "Tell me about yourself" and "Why do you want to work on this team?". `research/81-technical-sets-final-loop-2026-12-24.md` says which other jobs have such sets, and why.
  - **Measured.** Last-round questions of the new reports that the plan covers at least partly, with the fully covered ones in brackets:

    | Plan | All questions, before | Now | Technical questions, before | Now |
    |---|---|---|---|---|
    | Cloud support, 1 day | 18 (9) of 32 | 23 (8) | 0 of 12 | 6 |
    | Cloud support, 2 days | 21 (13) of 32 | 30 (9) | 3 of 12 | 11 |
    | DevOps, 1 day | 13 (11) of 42 | 18 (12) | 0 of 19 | 7 |
    | DevOps, 2 days | 16 (12) of 42 | 23 (13) | 0 of 19 | 10 |

  - "Before" is not the plan of section 1: all plans had become shorter that evening (`research/73-plan-review-study-method.md`). The 32 questions come from the 12 recent reports and 4 older ones.
  - **Support and solutions have no technical sets.** In a trial with every second set technical, the 1-day plan covered fewer last-round questions: 14 instead of 16 of 28 for support, and 14 instead of 20 of 30 for solutions.
  - **The first questions matter as much.** Without the two questions at the start of set 1, the 1-day plan fully covered fewer questions than before: 4 instead of 9 for cloud support, and 6 instead of 11 for DevOps.
  - **Not changed:** a final loop has no quiz and no task, and its cheat sheet names no technical topics. Both are rules of the owner.

### 2. Plan the day, not only the sets

- **Measured.** The 1-day plan has 60 questions in 300 minutes. By the words on the pages, somebody new to the topics needs about 480 to 500 minutes.
- **Measured.** Missed questions come back the same day and the next morning. If the reader misses 20 to 60%, that takes 100 to 210 minutes on the first day and 100 to 200 the next morning, at one minute each. The plan leaves 60 minutes free and does not say what for. Breaks, stories and the full mock interview after the last set have no minutes.
- **Measured.** Note 49 (`research/49-short-plans-2026-12-23.md`) had planned breaks of 10 and 30 minutes, a 30-minute redo of the day's misses, and 15 minutes on the morning. Today's plan has none of these.
- **My advice.** About 40 questions for one day and 70 for two, with a repeat after every third set, an hour for stories, a mock interview and a short morning. Section 3 shows such a day.
- **Needs a decision first.** `AGENTS.md` says that a plan holds "no steps of its own". Times between the sets would fit that rule. Steps with a tick for stories, repeats and breaks would not.
- **Files.** `site/data/plans.js` (`set.day`), `site/ask.js` lines 731 and 831 (`ROOM`, `LEARN`, `SAY`, `TASK`), `site/plan.html` line 220 (`days`).
- **Built on 2026-12-24,** after the owner said yes to times for breaks, repeats and stories. My plan shows them between the sets, from now until the interview. Steps with a progress of their own were not added.
  - **How:** `site/day.js` works out the list each time from the clock and the answers. After a late start or a long pause, the list has new times, and the sets that no longer fit stand under "No time left for these".
  - **One day for cloud support, from 9:00:** the five sets, a break of 10 minutes after each 40 to 60 minutes of work, an hour at 12:40, stories twice for 25 minutes, a repeat at 20:00, and the last 65 minutes before the interview. That is 6 hours of work. Note 73 has 5 h 45 min for it.
  - **Tested** with 816 simulated readers. They begin at 9:00, 13:10, 18:20 or 22:10, some have less time than the plan says, and 144 lose 7 or 20 minutes after every step. Before the last part of the plan, no list had more than 85 minutes of work without a break. None had a new set right before the interview, or work between 23:00 and 9:00, except before an early interview.
  - **Not measured:** whether this day brings more than another one. The length of a block, the hour of the evening repeat and the end of the day are habit and opinion.

### 3. Choose tasks by what the round asks

- **Measured.** The plan takes the kind of task from the number of the set: set 1 opens the first kind that fits its topics, set 3 the second, set 5 the third. The job and the round play no part. So the 1-day DevOps plan opens no script, although 25 fit its topics and its first question asks for one. The support plan opens no SQL (22 fit) and no script (54 fit).
- **Measured.** In 7 of 20 support reports and 7 of 20 DevOps reports the candidate had to write or trace code, mostly short puzzles with strings, lists and trees. SQL is named in 6 support reports. Of the 20 solutions reports, 11 name a case, a role play, a demo or a presentation. The final loop for solutions opens no task, although "Answer the customer" fits 4 of its 9 sets.
- **My advice.** Let the job and the round decide: a coding task for DevOps, support and cloud support, SQL for support, "Answer the customer" and a design for solutions. Do the same in the final loop.
- **Files.** `site/practice.html` line 107, `site/practice.js` (`kinds`), `site/ask.js` line 843.

### 4. Give the reader's own stories time in the plan

- **Measured.** Of the last-round questions in the new reports, 64% for support and 50% for DevOps and solutions were about the person: stories, background and motives.
- **Measured.** A story question on the site shows a frame with blanks ("Fill it with your own facts") and a link to the general page My stories. That page says that five true stories answer about 8 in 10 questions about past work. But no set asks the reader to write one, and the plan has no minutes for it. A quarter of the final loop's minutes goes to multiple-choice questions.
- **My advice.** In sets of story questions, replace the quiz with "Pick your story, write five key words, say it in two minutes". Let the link open the question that the reader just saw.
- **Files.** `site/ask.js` line 832 (`balance`), `site/practice.js`, `site/learn.html` line 599 (the link).

### 5. Rank better where reports are few

- **Measured.** In the 1-day support plan, 41 of 60 questions rest on one or two reports, and 43 of 60 in the solutions plan. Object-oriented programming came up in 4 of the 20 new support reports, and it is in no support plan, not even in the full list of 314 questions.
- **Measured.** In a copy, I let reports from all other jobs count a little: 50 of them as much as one report of the job itself. The 1-day support plan rises from 21 / 56 to 30 / 60, and DevOps from 31 / 58 to 34 / 63. Solutions stays about the same (43 / 79). I chose the weight on these three jobs and then tested it on cloud support, where nothing was matched yet: 40 / 74 became 40 / 78.
- **Measured.** In a technical round, questions about the person count half. Counting them fully helps solutions: after a quarter of the 1-day plan, 38 instead of 30% are fully covered. The other jobs change by 1 or 2 points.
- **My advice.** Do both. Add the new reports of section 8 to the banks, but keep a third of them out as a test for the next change.
- **Files.** `site/ask.js` line 550 (`worth`), `research_notes/Asked questions by job/`, `tools/build-asked.mjs`.

### 6. Ask quiz questions about the set itself

- **Measured.** The quiz takes questions from the topics of the set, not from its five questions. I read 50 quiz questions of 10 sets (cloud support and DevOps). By my judgment, 16 of them, about one in three, belong to one of the set's own questions. The quiz takes 60 of the 300 minutes.
- **My advice.** Link each quiz question to the question that it tests, and ask those first.
- **Files.** `site/map.js` line 45 (`quizIds`), `site/quiz.html` line 279.

### 7. Ask for the specialty first, and offer Focus for more jobs

- **Measured.** None of the 33 new reports of the cloud support family asks about Spark, Hadoop or data warehouses. The general 1-day plan has four such questions, in sets 5, 7 and 12.
- **Measured.** With the focus Deployment, the questions from its own topics rise from 7 to 21 of 60. Only cloud support has a Focus. An employer card changes little: for support, DevOps and solutions the 1-day plan keeps 92 to 97% of its questions (median).
- **My advice.** Ask "Which area is your interview about?" before the first set, and leave big data out until the reader names it. Add areas for DevOps (Kubernetes, pipelines, Terraform, cloud) and support (SQL, web and APIs, Linux, IT desk).
- **Files.** `site/data/focus.js`, `site/index.html`, `site/plan.js` line 175 (`levels`), `site/data/paths.js`.

### 8. Give network engineers their own plan

- **Measured.** The site counts network engineers as cloud support. Their interviews differ: 20 of the 83 questions in 16 new reports were about routing and switching, such as BGP, OSPF and VLANs. In the 12 recent cloud support reports it was 3 of 74.
- **Measured.** The general 1-day plan covers 18 / 47 of their technical questions, the lowest result of all technical plans in this review. OSPF stands at place 228 of 378, and "a switch or a router" at 198. With the focus Networking the result is 22 / 60.
- **Measured.** For 12 of their 62 technical questions the site has nothing: VLANs and router-on-a-stick, data center networks (MPLS, VXLAN, spine-leaf), route reflectors, multicast, wireless faults, IP phones, and working on the command line of a switch.
- **My advice.** Make it a job of its own. Start its question bank with two thirds of the 16 reports in section 8, and write VLANs and spanning tree first, because three reports ask about them.
- **Files.** `site/data/paths.js` line 63 (`match`), `site/data/focus.js`, `research_notes/Asked questions by job/`, the network files in `site/data/interview/`.

### 9. Give the cheat sheet a moment in the plan

- **Measured.** Since 16:09 the cheat sheet has every area. Its 15-minute version for the cloud support technical round has 108 concepts from 93 topics. The 1-day plan has 50 topics and the 2-day plan 73.
- **Measured.** Most new questions of the technical rounds have their topic on that version: 45 of 46 for cloud support, 87 of 94 for DevOps, 30 of 38 for support and 14 of 16 for solutions. One line is not an answer, but no other 15 minutes reach so many topics.
- **Measured.** The plan shows the cheat sheet as a link, without a time or a moment. The list "The morning of the interview" does not name it.
- **My advice.** Read it first (15 minutes, to see what is new to you) and last (on the morning). No area has to be written next. The next step is the final loop version (change 1). It lacks Linux, logs, VPC and coding for cloud support, and Kubernetes, pipelines, scripts, coding, Terraform, Docker and SQL for DevOps.
- **Files.** `site/plan.html` lines 357 and 384, `site/ask.js` line 1056 (`sheetRow`).

### 10. Count documentation apart from interview reports, and close small gaps

- **Measured.** About 37 of the 239 reports behind the technical cloud support plan are pages of product documentation, and 17 of 177 for DevOps. Without them, 4 and 3 of the 60 questions change. The effect is small.
- **Measured.** Apart from the network engineers, the site had nothing at all for 18 of 539 new questions, for example service mesh, gRPC, managed file transfer, NTP, and tracing code by hand.
- **My advice.** Correct the count, and write these answers last.
- **Files.** `tools/build-asked.mjs`, `site/data/interview/`.

## 3. My best plan for cloud support, hour by hour

I fixed the questions of this plan before any new cloud support report was matched. But I had collected and read those reports by then, so this is not a blind test, and the numbers of my plan may be a little too good. The test showed two gaps, and I then added two questions: Leadership Principles, and "Which AWS services have you worked with?". The rows "with the two additions" are therefore only a count, not a test.

| Plan | Questions | Minutes | Technical rounds | Last round | All but the recruiter call |
|---|---|---|---|---|---|
| Mine, 1 day, before the additions | 38 | 455, with stories, repeats and a mock interview | 36 / 66 | 14 / 90 | 30 / 73 |
| Mine, 1 day, with the two additions | 40 | 455 | 40 / 66 | 38 / 90 | 39 / 73 |
| Site, technical, 1 day | 60 | 300 | 40 / 74 | 5 / 67 | 30 / 72 |
| Site, both rounds joined, 1 day | 60 | 300 | 34 / 66 | 33 / 90 | 34 / 73 |
| Site, final loop, 1 day | 45 | 180 | 20 / 38 | 33 / 62 | 24 / 45 |
| Mine, 2 days, before the additions | 69 | 795 | 46 / 76 | 19 / 90 | 38 / 80 |
| Mine, 2 days, with the two additions | 70 | 795 | 48 / 76 | 38 / 90 | 45 / 80 |
| Site, technical, 2 days | 110 | 550 | 48 / 80 | 14 / 71 | 38 / 77 |
| Site, both rounds joined, 2 days | 110 | 550 | 42 / 76 | 33 / 90 | 39 / 80 |

My plan covers about as much as the site's plans with a third fewer questions. The time that this saves goes to repeats, stories and mock interviews. It is not better at choosing questions: without the two additions, its fully covered share is about the same.

### 1 day

| Time | What to do | Minutes |
|---|---|---|
| 9:00 | Cheat sheet, 15-minute version. Note what is new to you | 15 |
| 9:15 | Block 1: opening a website | 45 |
| 10:10 | Block 2: a slow server | 45 |
| 11:05 | Block 3: finding faults, VPC, load balancer | 45 |
| 11:50 | Repeat what you rated Not yet | 10 |
| 12:00 | Lunch | |
| 12:45 | Block 4: daily work on Linux, and no access | 45 |
| 13:40 | Block 5: your own area | 45 |
| 14:35 | Block 6: network basics, and how to start a coding problem | 45 |
| 15:30 | Your stories: six stories, five key words each, then say each one in two minutes. Match each to a Leadership Principle | 60 |
| 16:40 | Mock interview out loud: 7 technical questions and 3 stories, with follow-up questions | 30 |
| 17:10 | Repeat what you missed today | 20 |
| Evening | Repeat once more, then stop | 20 |
| Next morning | Say who you are, why this team, and which AWS services you know. Read your stories and the cheat sheet once. Nothing new | 30 |

Breaks of 10 minutes stand between the blocks. This is about 7 hours of work. With only 6 hours, leave out block 6. If the next round is one phone call and not a loop, cut the stories to 20 minutes and add block 7.

### 2 days

| Time | Day 1 | Minutes | Day 2 | Minutes |
|---|---|---|---|---|
| 9:00 | Cheat sheet, 15-minute version | 15 | Repeat what you missed on day 1 | 15 |
| 9:15 | Block 1: opening a website | 45 | Block 5: your own area | 45 |
| 10:10 | Block 2: a slow server | 45 | Block 8: deployment | 45 |
| 11:05 | Block 3: finding faults, VPC, load balancer | 45 | Block 9: AWS services | 45 |
| 11:50 | Repeat | 10 | Repeat | 10 |
| 12:00 | Lunch | | Lunch | |
| 12:45 | Block 4: daily work on Linux, and no access | 45 | Block 10: customers | 45 |
| 13:40 | Block 6: network basics, and a coding start | 45 | Block 11: scripts and slow apps | 45 |
| 14:35 | Six stories | 60 | Six more stories | 60 |
| 15:45 | Block 7: network faults | 45 | Mock interview: a full loop, technical questions and stories | 30 |
| 16:40 | Mock interview, technical | 30 | Repeat what you missed on both days | 20 |
| 17:10 | Repeat what you missed today | 20 | | |
| Next morning | | | As in the 1-day plan | 30 |

### How a block of 45 minutes goes

1. **5 minutes.** Look at the five questions and say what you already know. Do not read yet.
2. **20 minutes.** Open the answers one by one. After each, look away and say the 30-second answer.
3. **10 minutes.** One task that fits: a case of "Find the cause", or a small script.
4. **10 minutes.** Answer all five again out loud, each with one follow-up question. Rate yourself honestly. "Not yet" brings the question back.

### The blocks

| Block | Questions on the site |
|---|---|
| 1 Opening a website | `network#open`, `network#dns`, `network#handshake`, `network#tls`, `network#http` |
| 2 A slow server | `sup-osbasics`, `linux#boot`, `linux#full`, `linux#memory`, `linux#load` |
| 3 Finding faults, VPC, load balancer | `support#r-method`, `network#layers`, `network#vpc`, `network#elb`, `network#sgnacl` |
| 4 Daily work on Linux, and no access | `linux#process`, `linux#cmds`, `linux#perms`, `linux#ways`, `sup-ch-ec2` |
| 5 Your own area, when it is not known yet | `design#app`, `db#dbtypes`, `web#web-rest`, `web#iam-role`, `web#cf-basics` |
| 5 Your own area is deployment | `sup-dep-basics`, `devops#pipe`, `sup-chd-k8s`, `devops#image`, `sup-dep-terraform` |
| 5 Your own area is networking | `network#bgp`, `network#ospf`, `network#switch`, `network#arp`, `network#mtu` |
| 6 Network basics, and a coding start | `network#tcpudp`, `network#dhcp`, `network#records`, `network#nat`, `coding#cue` |
| 7 Network faults | `network#mtu`, `network#trace`, `network#down`, `network#cidr`, `network#natgw`. When block 5 was networking: `network#ping` in place of `network#mtu` |
| 8 Deployment | `sup-dep-basics`, `devops#pipe`, `sup-chd-k8s`, `devops#image`, `sup-dep-terraform`. When block 5 was deployment: `sup-dep-ecs`, `sup-chd-cfn2`, `sup-dep-codedeploy`, `sup-chd-config`, `sup-dep-eks` |
| 9 AWS services | `web#aws-storage`, `web#sqs`, `web#iam`, `support#y-aws`, `incident#res-dr` |
| 10 Customers | `support#u-queue`, `support#u-angry`, `support#u-unsure`, `support#p-plain`, `incident#inc-lead` |
| 11 Scripts and slow apps | `sup-scripts`, `devops#sre-files`, `coding#hashmap`, `web#api-slow`, `web#web-perf` |
| Stories, day 1 | `hire#conflict`, `se#stories`, `se#p-story`, `support#y-reflect`, `se#manager`, `hire#disagree`, and `sup-lp` for the Leadership Principles |
| Stories, day 2 | `hire#nopower`, `hire#notmyjob`, `hire#faster`, `hire#datachoice`, `analytics#ba-push`, `hire#teammate` |
| Morning | `hire#intro`, `hire#manager`, `support#y-aws` |

- **The same plan for network engineers.** With networking as the own area, the 38 questions cover 23 / 55 of the technical questions in the 16 network engineer reports. The site's 60 questions cover 18 / 47, and 22 / 60 with the focus Networking. The same limit holds: I had read these reports before.
- **With the site as it is,** the closest choice is sets 1 to 4, 6 and 7 of the technical plan and sets 1 and 2 of the final loop. These 39 questions cover 24 / 75 of all rounds but the recruiter call.

## 4. Measured facts

### 4.1 All eight job families

The time that a plan may fill is 50, 200, 360 and 660 minutes for 1 hour, 4 hours, 1 day and 2 days. No plan has a question twice. One frequent question is left out: the one about unlawful interview questions (`hire#illegal`, 3 reports) in the 1-hour recruiter plan for cloud support. "Frequent" means 2 or more reports and at least 1 in 20 of the round.

**Technical round**

| Job | Reports | Questions in 1 h, 4 h, 1 day, 2 days | Minutes planned | Topics | 1 day: minutes to read / say / quiz / tasks | Questions without a report for this round, 1 and 2 days |
|---|---|---|---|---|---|---|
| Cloud support (`aws-support`) | 239 | 15, 35, 60, 110 | 50, 180, 300, 550 | 15, 32, 50, 73 | 120 / 60 / 60 / 60 | 0, 0 |
| Support (`support`) | 116 | 15, 35, 60, 110 | 50, 180, 300, 550 | 15, 33, 48, 68 | 120 / 60 / 60 / 60 | 0, 0 |
| DevOps (`devops`) | 177 | 15, 35, 60, 110 | 50, 180, 300, 550 | 13, 27, 41, 71 | 120 / 60 / 60 / 60 | 0, 0 |
| IT technician or analyst (`it-gov`) | 42 | 15, 35, 60, 110 | 50, 180, 300, 550 | 8, 16, 20, 30 | 120 / 60 / 60 / 60 | 32, 82 |
| Solutions (`solutions`) | 77 | 15, 35, 60, 80 | 50, 180, 300, 400 | 14, 29, 47, 48 | 120 / 60 / 60 / 60 | 0, 0 |
| Implementation and customer success (`implementation`) | 122 | 15, 35, 60, 110 | 50, 180, 300, 550 | 14, 30, 47, 77 | 120 / 60 / 60 / 60 | 0, 0 |
| Forward deployed (`fde`) | 119 | 15, 35, 60, 65 | 50, 180, 300, 330 | 12, 27, 33, 37 | 120 / 60 / 60 / 60 | 0, 4 |
| GTM engineer (`gtm`) | 31 | 15, 35, 60, 110 | 50, 170, 300, 550 | 11, 19, 24, 30 | 120 / 60 / 60 / 60 | 37, 87 |

**Final loop**

| Job | Reports | Questions in 1 h, 4 h, 1 day, 2 days | Minutes planned | Topics | 1 day: minutes to read / say / quiz / tasks | Questions without a report for this round, 1 and 2 days |
|---|---|---|---|---|---|---|
| Cloud support | 138 | 15, 35, 45, 45 | 50, 140, 180, 180 | 7, 16, 22, 22 | 90 / 45 / 45 / 0 | 6, 6 |
| Support | 128 | 15, 35, 45, 45 | 50, 140, 180, 180 | 8, 19, 23, 23 | 90 / 45 / 45 / 0 | 4, 4 |
| DevOps | 116 | 15, 35, 40, 40 | 50, 140, 160, 160 | 8, 19, 21, 21 | 80 / 40 / 40 / 0 | 2, 2 |
| IT technician or analyst | 111 | 15, 35, 40, 40 | 50, 140, 160, 160 | 8, 16, 18, 18 | 80 / 40 / 40 / 0 | 3, 3 |
| Solutions | 124 | 15, 35, 45, 45 | 50, 140, 180, 180 | 8, 18, 22, 22 | 90 / 45 / 45 / 0 | 3, 3 |
| Implementation and customer success | 141 | 15, 35, 55, 55 | 50, 140, 220, 220 | 8, 19, 24, 24 | 110 / 55 / 55 / 0 | 0, 0 |
| Forward deployed | 116 | 15, 35, 40, 40 | 50, 140, 160, 160 | 8, 17, 20, 20 | 80 / 40 / 40 / 0 | 3, 3 |
| GTM engineer | 100 | 15, 35, 35, 35 | 50, 140, 140, 140 | 8, 17, 17, 17 | 70 / 35 / 35 / 0 | 3, 3 |

**Recruiter call**

| Job | Reports | Questions in 1 h, 4 h, 1 day, 2 days | Minutes planned | Topics | 1 day: minutes to read / say / quiz / tasks | Questions without a report for this round, 1 and 2 days |
|---|---|---|---|---|---|---|
| Cloud support | 58 | 15, 35, 40, 40 | 50, 140, 160, 160 | 9, 18, 20, 20 | 80 / 40 / 40 / 0 | 11, 11 |
| Support | 56 | 15, 35, 35, 35 | 50, 140, 140, 140 | 9, 17, 17, 17 | 70 / 35 / 35 / 0 | 8, 8 |
| DevOps | 59 | 15, 35, 35, 35 | 50, 140, 140, 140 | 9, 15, 15, 15 | 70 / 35 / 35 / 0 | 10, 10 |
| IT technician or analyst | 55 | 15, 35, 35, 35 | 50, 140, 140, 140 | 9, 14, 14, 14 | 70 / 35 / 35 / 0 | 9, 9 |
| Solutions | 64 | 15, 35, 40, 40 | 50, 140, 160, 160 | 9, 19, 19, 19 | 80 / 40 / 40 / 0 | 11, 11 |
| Implementation and customer success | 65 | 15, 35, 40, 40 | 50, 140, 160, 160 | 10, 17, 17, 17 | 80 / 40 / 40 / 0 | 11, 11 |
| Forward deployed | 105 | 15, 35, 40, 40 | 50, 140, 160, 160 | 11, 17, 18, 18 | 80 / 40 / 40 / 0 | 9, 9 |
| GTM engineer | 54 | 15, 35, 35, 35 | 50, 140, 140, 140 | 9, 14, 14, 14 | 70 / 35 / 35 / 0 | 9, 9 |

**Online test**

| Job | Reports | Questions in 1 h, 4 h, 1 day, 2 days | Minutes planned | Topics | 1 day: minutes to read / say / quiz / tasks | Questions without a report for this round, 1 and 2 days |
|---|---|---|---|---|---|---|
| Cloud support | 3 | 15, 35, 60, 100 | 50, 180, 300, 500 | 15, 19, 19, 28 | 120 / 0 / 120 / 60 | 56, 96 |
| Support | 7 | 15, 35, 60, 80 | 50, 180, 300, 400 | 15, 20, 20, 24 | 120 / 0 / 120 / 60 | 51, 71 |
| DevOps | 4 | 15, 35, 60, 75 | 50, 180, 300, 380 | 9, 9, 11, 15 | 120 / 0 / 120 / 60 | 55, 70 |
| IT technician or analyst | 1 | 15, 20, 20, 20 | 50, 100, 100, 100 | 7, 7, 7, 7 | 40 / 0 / 40 / 20 | 19, 19 |
| Solutions | 5 | 15, 35, 60, 100 | 50, 180, 300, 500 | 9, 12, 12, 16 | 120 / 0 / 120 / 60 | 55, 95 |
| Implementation and customer success | 9 | 15, 35, 55, 55 | 50, 170, 270, 270 | 9, 10, 17, 17 | 110 / 0 / 110 / 50 | 48, 48 |
| Forward deployed | 10 | 15, 35, 60, 110 | 50, 180, 300, 550 | 11, 13, 16, 20 | 120 / 0 / 120 / 60 | 53, 103 |
| GTM engineer | 1 | 15, 15, 15, 15 | 50, 60, 60, 60 | 7, 7, 7, 7 | 30 / 0 / 30 / 0 | 14, 14 |

**Main areas of the 1-day plans, with the number of questions**

| Job | Technical round (60 questions) | Final loop (35 to 55 questions) |
|---|---|---|
| Cloud support | Networking 16, Linux and operating systems 12, Deployment, containers and pipelines 7, Web, APIs and sign-in 4, Data and analytics 4 | The interview itself 28, Working with customers 7, Networking 4, Troubleshooting and incidents 2 |
| Support | Linux and operating systems 10, The interview itself 9, Networking 8, SQL and databases 7, Coding 6 | The interview itself 27, Working with customers 9, Troubleshooting and incidents 2, Linux and operating systems 2 |
| DevOps | Deployment, containers and pipelines 21, Linux and operating systems 11, Networking 6, Coding 5, The interview itself 4 | The interview itself 28, Troubleshooting and incidents 3, Working with customers 3, Deployment, containers and pipelines 2 |
| IT technician or analyst | The interview itself 38, Working with customers 9, Linux and operating systems 7, Networking 3, Troubleshooting and incidents 2 | The interview itself 29, Linux and operating systems 4, Working with customers 3, Projects and programs 1 |
| Solutions | The interview itself 13, System and solution design 10, Working with customers 8, Data and analytics 5, SQL and databases 5 | The interview itself 31, Working with customers 8, First calls, agencies and offers 2, Projects and programs 1 |
| Implementation and customer success | The interview itself 14, Working with customers 11, System and solution design 8, Networking 7, Coding 4 | The interview itself 30, Working with customers 15, Projects and programs 4, Troubleshooting and incidents 2 |
| Forward deployed | The interview itself 20, AI systems 14, Coding 11, System and solution design 6, Working with customers 5 | The interview itself 30, Working with customers 4, Coding 2, Projects and programs 1 |
| GTM engineer | The interview itself 30, Business knowledge 10, Coding 8, Web, APIs and sign-in 4, Working with customers 3 | The interview itself 26, First calls, agencies and offers 4, Working with customers 3, Projects and programs 1 |

What stands out:

- **The final loop stops early in all eight families.** It uses 140 to 220 of 660 minutes for two days, and it has no tasks.
- **Two technical plans are thin.** 32 of the 60 one-day questions for IT technicians and 37 of 60 for GTM engineers have no report for this round, because only 42 and 31 reports exist.
- **The online test plans rest on 1 to 10 reports.** Nearly all of their questions have no report for this round.
- **Both rounds together** take 440 to 520 minutes for one day. A reader who has one day for both needs the joined plan.

### 4.2 The test with new reports

| Job | New reports | Questions | Dates | Where from |
|---|---|---|---|---|
| Cloud support, recent | 12 | 74 | January 2024 to September 2026 | PracHub 5, Medium 3, Glassdoor 3, interview.tw 1 |
| Cloud support, older | 4 | 82 | 2019 to 2023 | GeeksforGeeks 3, Medium 1 |
| Cloud support, one list for a second-level role | 1 | 31 | October 2026 | Substack |
| Network engineers | 16 | 83 | February 2025 to October 2026 | PracHub |
| Support | 20 | 103 | January 2025 to September 2026 | PracHub |
| DevOps | 20 | 158 | March 2025 to November 2026 | PracHub |
| Solutions | 20 | 91 | January 2025 to September 2026 | PracHub |

**Only 12 recent cloud support reports could be found, and not 15.** So the confidence for this job is lower. The older ones and the network engineers are a second check.

The simple list has the questions with the most reports for the job and the round, and nothing else. "Same time" gives it 3 minutes for each question (read, then say). A plan needs 5, because of quizzes and tasks. "Whole site" is what all questions of the site together would cover.

| Job | Plan | New questions (reports) | Plan | Simple list, same number of questions | Simple list, same time | Whole site | Plan minus list, fully covered, 90% range |
|---|---|---|---|---|---|---|---|
| Cloud support, 12 recent reports | Technical, 1 day: 60 questions, 300 min | 50 (10) | **40 / 74** | 44 / 74 | 50 / 78 (100 questions) | 62 / 98 | -8 to 0 |
| Cloud support, 12 recent reports | Technical, 2 days: 110 questions, 550 min | 50 (10) | **48 / 80** | 50 / 78 | 54 / 94 (183 questions) | 62 / 98 | -4 to 0 |
| Cloud support, 12 recent reports | Final loop, 1 and 2 days: 45 questions, 180 min | 21 (7) | **33 / 62** | 33 / 62 | 33 / 76 (60 questions) | 52 / 100 | 0 to 0 |
| Cloud support, all 16 reports | Technical, 1 day: 60 questions, 300 min | 121 (14) | **39 / 76** | 41 / 79 | 49 / 83 (100 questions) | 64 / 98 | -5 to -1 |
| Cloud support, all 16 reports | Technical, 2 days: 110 questions, 550 min | 121 (14) | **46 / 83** | 49 / 83 | 55 / 93 (183 questions) | 64 / 98 | -4 to 0 |
| Cloud support, all 16 reports | Final loop, 1 and 2 days: 45 questions, 180 min | 32 (11) | **44 / 75** | 44 / 75 | 44 / 84 (60 questions) | 56 / 100 | 0 to 0 |
| Network engineers | Technical, 1 day: 60 questions, 300 min | 73 (16) | **18 / 47** | 19 / 49 | 23 / 56 (100 questions) | 32 / 84 | -4 to 0 |
| Network engineers | Technical, 2 days: 110 questions, 550 min | 73 (16) | **22 / 62** | 23 / 56 | 29 / 71 (183 questions) | 32 / 84 | -4 to 0 |
| Network engineers, with the focus Networking | Technical, 1 day: 60 questions, 300 min | 73 (16) | **22 / 60** | 19 / 49 | 23 / 56 (100 questions) | 32 / 84 | -2 to 7 |
| Network engineers, with the focus Networking | Technical, 2 days: 110 questions, 550 min | 73 (16) | **27 / 71** | 23 / 56 | 29 / 71 (183 questions) | 32 / 84 | 1 to 7 |
| Support | Technical, 1 day: 60 questions, 300 min | 57 (15) | **21 / 56** | 25 / 58 | 26 / 65 (100 questions) | 47 / 93 | -10 to 0 |
| Support | Technical, 2 days: 110 questions, 550 min | 57 (15) | **25 / 67** | 26 / 67 | 28 / 67 (133 questions) | 47 / 93 | -5 to 0 |
| Support | Final loop, 1 and 2 days: 45 questions, 180 min | 28 (13) | **54 / 82** | 54 / 82 | 54 / 86 (60 questions) | 61 / 100 | 0 to 0 |
| DevOps | Technical, 1 day: 60 questions, 300 min | 110 (16) | **31 / 58** | 32 / 58 | 37 / 69 (100 questions) | 55 / 95 | -3 to 0 |
| DevOps | Technical, 2 days: 110 questions, 550 min | 110 (16) | **38 / 70** | 37 / 70 | 42 / 75 (181 questions) | 55 / 95 | -2 to 5 |
| DevOps | Final loop, 1 and 2 days: 40 questions, 160 min | 42 (8) | **31 / 45** | 31 / 50 | 33 / 60 (53 questions) | 57 / 98 | 0 to 0 |
| Solutions | Technical, 1 day: 60 questions, 300 min | 47 (16) | **43 / 81** | 45 / 79 | 47 / 81 (89 questions) | 60 / 100 | -7 to 0 |
| Solutions | Technical, 2 days: 80 questions, 400 min | 47 (16) | **47 / 81** | 47 / 81 | 47 / 81 (89 questions) | 60 / 100 | 0 to 0 |
| Solutions | Final loop, 1 and 2 days: 45 questions, 180 min | 30 (14) | **57 / 93** | 57 / 93 | 57 / 93 (60 questions) | 60 / 97 | 0 to 0 |

- **Range.** The last column draws the reports again and again by chance. It shows how far the difference could move with other reports. Most ranges lie between "clearly behind the list" and "equal".
- **Each report counted once.** So that one long report cannot decide the result, I also took the mean over the reports. The 1-day plan and the list then differ by at most 5 points: 32 and 37% for cloud support, 18 and 18% for support, 32 and 34% for DevOps, 37 and 35% for solutions.
- **Best possible choice.** With hindsight, 18 questions would have been enough for everything that the site can fully cover in the support reports (47%). The plan reaches 21% with 60. Nobody can know those 18 before, but it shows that the choice is the problem here, and not the content.

### 4.3 Order: what is covered when the reader stops early

Share of new questions that is fully covered after 25, 50, 75 and 100% of the time.

| Job | Plan | 25% | 50% | 75% | 100% | Simple list with the same number of questions |
|---|---|---|---|---|---|---|
| Cloud support | Technical, 1 day | 18 | 30 | 38 | 40 | 20, 36, 36, 44 |
| Cloud support | Technical, 2 days | 30 | 38 | 40 | 48 | 32, 42, 44, 50 |
| Cloud support | Final loop | 10 | 14 | 33 | 33 | 10, 14, 33, 33 |
| Network engineers | Technical, 1 day | 5 | 14 | 16 | 18 | 8, 18, 18, 19 |
| Network engineers | Technical, 2 days | 14 | 16 | 19 | 22 | 11, 18, 19, 23 |
| Support | Technical, 1 day | 16 | 18 | 21 | 21 | 16, 19, 21, 25 |
| Support | Technical, 2 days | 18 | 21 | 21 | 25 | 18, 25, 26, 26 |
| Support | Final loop | 18 | 36 | 43 | 54 | 14, 36, 36, 54 |
| DevOps | Technical, 1 day | 14 | 20 | 26 | 31 | 15, 23, 25, 32 |
| DevOps | Technical, 2 days | 17 | 31 | 35 | 38 | 23, 32, 35, 37 |
| DevOps | Final loop | 10 | 26 | 29 | 31 | 10, 29, 29, 31 |
| Solutions | Technical, 1 day | 30 | 36 | 40 | 43 | 34, 38, 40, 45 |
| Solutions | Technical, 2 days | 30 | 40 | 43 | 47 | 38, 40, 45, 47 |
| Solutions | Final loop | 20 | 40 | 57 | 57 | 20, 40, 57, 57 |

In the order of the plan, more questions help less and less:

| Technical round | 15 questions | 35 | 60 | 110 | 220 |
|---|---|---|---|---|---|
| Cloud support | 18 / 40 | 34 / 70 | 40 / 74 | 48 / 80 | 56 / 96 |
| Support | 16 / 39 | 19 / 51 | 21 / 56 | 25 / 67 | 28 / 70 |
| DevOps | 14 / 28 | 25 / 50 | 31 / 58 | 38 / 70 | 45 / 78 |
| Solutions | 30 / 55 | 40 / 72 | 43 / 81 | 47 / 85 | 49 / 87 |

### 4.4 Time: one full set

I went through set 1 of the 1-day cloud support plan from the first question to the last screen. For support I did the reading and the mock interview of set 1, and for DevOps and solutions the reading.

- **Words.** The plan gives 2 minutes to read an answer, 1 to say it, 1 for a quiz question and 10 for a task. For somebody who knows the basics, the words on the pages fit this: 278 to 295 minutes for the planned 300.
- **Somebody new.** At 150 words a minute, with the follow-up answers read once, a set takes 30 to 70 minutes and not 20 to 30.

| 1-day technical plan | Planned minutes | Knows the basics | New to the topics |
|---|---|---|---|
| Cloud support | 300 | 278 | 479 |
| Support | 300 | 280 | 485 |
| DevOps | 300 | 292 | 503 |
| Solutions | 300 | 295 | 500 |

For two days, somebody new needs 875, 881, 866 and 635 minutes for 550 planned (solutions: 400). A final loop takes them 269 to 301 minutes for 160 to 180 planned.

- **The mock interview is the tightest part.** It gets 1 minute for each question. One minute of speaking and about 160 words to check take about 2.
- **Tasks are uneven.** Each one counts 10 minutes. The case in set 1 has 151 words and needs 2 to 3 minutes by my estimate. A design has about 740 words.
- **Repeats.** I followed the site's own rules for a made-up reader who studies 12 sets from 9:00 and has the interview the next day. With 40% missed first answers, about 150 minutes of repeats come on the first day and about 150 the next morning.

### 4.5 Formats and the cheat sheet

- **The mix is balanced.** In a 1-day technical plan, 40% of the minutes are reading, 20% saying answers, 20% quiz and 20% tasks. In a final loop it is 50, 25, 25 and 0%.
- **Tasks that the 1-day technical plans open:**

| Plan | Opens | Could offer from its topics |
|---|---|---|
| Cloud support | 2 Find the cause, 1 script, 1 design in writing, 1 put in order, 1 read and decide | 174 Find the cause, 26 scripts, 9 emails |
| Support | 1 each: Find the cause, Answer the customer, email, design in writing, read and decide, put in order | 114 Find the cause, 54 scripts, 22 SQL, 11 Answer the customer |
| DevOps | 2 Find the cause, 1 design, 1 design in writing, 1 read and decide, 1 pick the best answer | 118 Find the cause, 25 scripts, 8 "Write it yourself" |
| Solutions | 1 each: design, Answer the customer, script, email, read and decide, Find the cause | 58 Find the cause, 47 scripts, 31 designs in writing, 29 Answer the customer, 24 SQL, 21 designs |

- **Cheat sheet, technical round.** At the start of the review only Networking existed. It had the topic of 34% of the new technical questions for cloud support, 11% for DevOps, 6% for solutions and 2% for support. Now every area exists. The page says "about 13 minutes" for the 15-minute version, so all topics fit.
- **Cheat sheet, final loop.** 4 to 9 topics of each final loop plan are not on its sheet, for example troubleshooting, Linux basics, DNS, incidents and pipelines.

### 4.6 Personal fit

| Change by the reader | Effect on the 1-day technical plan |
|---|---|
| Focus on Deployment (cloud support) | 39 of 60 questions stay. Its own topics rise from 7 to 21 questions, and they fill four of the five places in set 1 |
| Focus on Networking | 39 stay. Its own topics rise from 1 to 8 |
| Focus on Big Data | 47 stay. Its own topics rise from 4 to 13 |
| An employer card | 92% of the questions stay for support, 92% for DevOps and 97% for solutions (median of 15, 6 and 9 cards). Cloud support has no card |
| "More" for Kubernetes under Edit topics | 12 instead of 1 Kubernetes questions, the first one at place 2 |
| Three topics turned off | Their 4 questions leave, and the minutes stay the same |

- **Focus works well.** The change is large enough to matter, and it keeps the basics. It exists only for cloud support.
- **A focus also changes the final loop.** That plan gets longer (60 instead of 45 questions in one day) and gets technical topics. So it softens the problem of change 1.

### 4.7 The reader's view

Tested in WebKit, the browser engine of the iPad, at 390 x 844 (phone) and 820 x 1180 (iPad), at the start and again on `c3f64156`, after a design pass over all pages.

- **The next step inside a set is always clear.** The plan starts with one card "Next" and one button. Each question has one main button at the bottom, 52 pixels high and always in view. After a rating the next question comes by itself. After the last set, the plan offers a full mock interview.
- **One exception.** In the mock interview on the phone, the reader has to scroll to the button that shows the answer to the follow-up question.
- **Nothing breaks.** No page error, and nothing wider than the screen.
- **Length.** The plan takes 2.0 to 2.8 phone screens and 1.3 to 1.7 iPad screens. An open answer takes 2.2 to 2.7 phone screens for cloud support, and up to 5.4 for solutions.
- **The next step around the sets is not clear.** The page does not say when to read the cheat sheet, take a break, repeat, or work on stories.
- **A wrong signal.** The final loop plan for two days says: "45 questions in 9 sets, the most asked first. About 3 h. That's enough. The other 35 sets are extra."

## 5. Rules and evidence for the scores

| Criterion | Rule (my own) |
|---|---|
| Coverage | New questions covered, fully / at least partly: 5 from 60 / 90, 4 from 45 / 80, 3 from 30 / 55, 2 from 15 / 40, 1 below. For a final loop with 10 or more technical questions in the new reports, the lower of two results counts: all questions, and the technical ones |
| Order | Fully covered after 25 and 50% of the time, against the simple list of the same length: 5 ahead at both, 4 never more than 2 points behind, 3 up to 7 behind, 2 from 8 behind at one, 1 from 8 behind at both |
| Time | 1, plus 1 for each: uses at least 80% of the study time; somebody new can finish within the study time; breaks and repeats have a time; stories have a time |
| Practice | 1, plus 1 for each: at least half of the minutes are active; the tasks have the live exercises that the reports name; the quiz tests the set's own questions; the mock interview at the end has a time |
| Combination | 1, plus 1 for each: every format exists for the topics; the cheat sheet has the plan's technical topics; the plan says when to read it; own stories are a step of the plan |
| Clarity | 1, plus 1 for each: one main step on each screen; no errors on phone and iPad; "That's enough" is right for the round and the time; breaks, repeats, cheat sheet and morning have a time |

A plan is **ready** with an average of 4 or more and no score below 3. It is **not ready** with a coverage of 1 or an average below 2.5. Everything between is **ready after fixes**.

- **Coverage.** From the table in 4.2. A 5 is out of reach for support today, because the whole site covers 47 / 93.
- **Order.** From the table in 4.3. After 25% of the 2 days, DevOps is 6 points behind the list (17 against 23) and solutions 8 points (30 against 38).
- **Time.** Every plan passes one of the four checks. The technical plans use 83% of the time, but somebody new cannot finish them. The final loops and the 2-day solutions plan can be finished, but they use only 24 to 61% of the time. No plan has a time for breaks, repeats or stories.
- **Practice.** All plans are active for at least half of the time. The tasks match the reports for cloud support (one script, two cases) and solutions (one role play, one design). They do not for support (no SQL, no script), DevOps (no script) and all final loops (no task). No quiz tests mainly the set's own questions, and no mock interview at the end has minutes.
- **Combination.** All formats exist. The cheat sheet has the topics of the technical rounds, and it lacks technical topics of the final loops. No plan says when to read it, and stories are only a link.
- **Clarity.** All plans pass the first two checks. "That's enough" is wrong for the final loops, and too early for the 2-day solutions plan (400 of 660 minutes). No plan passes the last check.

## 6. My opinion

- **The base is good.** The answers exist, the pages are clear, and the technical plans start with the right topics. Most changes above are about choosing and time, not about writing more.
- **I would do changes 1 to 4 first.** They repair what costs a candidate the most: a last round that is half technical, a day without repeats, no practice in the kind of exercise that is asked, and stories that are not ready.
- **I would not add questions to the plans.** Forty questions that the reader can say without looking are worth more than sixty that they read once. The curve in 4.3 supports half of this. The other half is my judgment, together with the findings on testing yourself that note 49 cites.
- **A simple list is not enough.** It covers the same questions, but it gives no practice. The plan is worth its extra minutes when the quiz and the tasks fit the questions. Today they often do not.
- **The support plan needs new reports the most.** It has the weakest coverage and the thinnest ranking of the four.

## 7. Method and limits

1. **Measuring.** A script loads the site's own engine from a copy of the repository and builds all 128 plans: 8 families, 4 rounds, 4 times.
2. **New reports.** For support, DevOps, solutions and network engineers, all PracHub reports that the banks do not use were put in a random order and read from the top. A report was kept when it was about the job, was from 2025 or 2026 and named at least two questions. For cloud support this gave too few, so I kept every fitting report from 2024 on that I could find on the web. All 93 addresses were checked against the 2,457 addresses in `research_notes/Asked questions by job/`. None is in there.
3. **Matching.** For each new question, a search over all questions of the site showed the closest ones. Three AI helpers noted the matches without looking at the plans. A script then computed all shares.
4. **Second opinion.** I judged 99 random questions a second time, before I saw the helpers' matches. We gave the same verdict for the 1-day plan in 16 of 20 (support), 18 of 20 (DevOps), 13 of 19 (solutions) and 32 of 40 (cloud support and network engineers). For "at least partly or not at all" it was 18, 19, 17 and 36. For solutions the helper was more generous than I (13 against 9 fully covered). Expect an error of several points in each share.
5. **Check of the sources.** I opened 12 random report pages again. The recorded questions matched the pages.

**Lower confidence**

- **Cloud support rests on 12 reports.** With the 4 older ones, the result is nearly the same: 39 / 76 for one day. Six of the 12 are on Medium and Glassdoor, which I could not open. For those I used the text that the web search showed.
- **8 of the 93 reports were already known to the repository.** Three are sources of answers on the site, and the others are cited in research notes. They did not shape the order of the plans, which comes only from the question banks. Without them, cloud support changes from 40 / 74 to 49 / 77, and the other jobs by at most 2 points. The plan is still 0 to 5 points behind the list.
- **One source.** All 60 reports for support, DevOps and solutions come from one website, PracHub. They are short retellings and often name only a topic, such as "SQL". The question banks use other reports of the same website.
- **Few last rounds.** 7 cloud support, 13 support, 8 DevOps and 14 solutions reports describe one. Two DevOps reports hold 15 of the 19 technical questions there.
- **Coverage is not skill.** The test shows whether the plan has an answer. It does not show whether the reader can say it under pressure.
- **Reading times are estimates** from word counts. No person was timed.
- **The best weight in change 5** was chosen on three of the four jobs, so its gain there may be a little too high.
- **Not checked.** The plans for the recruiter call and the online test against new reports, whether the answers are correct, and the other 15 job families.

## 8. The new reports

These links are the sources of the test. They say nothing about where anybody applied.

- **Cloud support, recent:** [Cloud Support Associate Intern, 2025-04](https://prachub.com/interview-experiences/cloud-presentation-and-network-troubleshooting-37014), [Service Engineer, 2026-05](https://prachub.com/interview-experiences/amazon-service-engineer-interview-on-bgp-aws-and-automation-37264), [App Cloud Support Associate, 2026-09](https://prachub.com/interview-experiences/accenture-app-cloud-support-associate-interview-on-aws-and-past-projects-37967), [Cloud Operations Engineer, 2025-04](https://prachub.com/interview-experiences/allcloud-cloud-operations-engineer-interview-over-three-to-four-weeks-12704), [Cloud Support Associate, 2026-03](https://medium.com/@felistanjeri/my-amazon-cloud-support-associate-interview-experience-real-questions-tips-and-key-lessons-4fa305217b26), [Cloud Support Engineer, 2025-10](https://www.glassdoor.co.in/Interview/Amazon-Web-Services-Interview-E7470741-RVW103896863.htm), [Cloud Support Associate, 2024-03](https://vanshikagoel01.medium.com/amazon-csa-cloud-support-associate-2024-interview-experience-2e7f0b8cf004), [Support Engineer, 2024-11](https://medium.com/@tharaniarumugam05/amazon-interview-experience-support-engineer-nov-2024-a4e81ba93e3f), [Support Engineer, 2024-12](https://www.glassdoor.ca/Interview/Amazon-Web-Services-Interview-E7470741-RVW94284730.htm), [Cloud Support Engineer, 2024-01](https://www.glassdoor.ca/Interview/Amazon-Web-Services-Interview-E7470741-RVW85177009.htm), [Technical Support Engineer, 2024-07](https://prachub.com/interview-experiences/rapid7-technical-support-engineer-interview-with-aws-questions-and-unclear-take-home-instructions-32259), [Cloud Support Engineer, 2024-06](https://interview.tw/i/667da39c54e319fafd0ede96)
- **Cloud support, older:** [Cloud Support Associate, 2022-07](https://geeksforgeeks.org/amazon-interview-experience-for-aws-cloud-support-associates-july-2022), [Cloud Support Associate, 2023-11](https://www.geeksforgeeks.org/interview-experiences/aws-interview-experience-for-cloud-support-associate-on-campus/), [Cloud Support Associate, 2019-11](https://www.geeksforgeeks.org/interview-experiences/aws-cloud-support-associate-interview-experience/), [Cloud Support Associate, 2021-04](https://ashishnagpal2498.medium.com/amazon-cloud-support-associate-interview-experience-selection-process-ad922fea1c64)
- **Cloud support, one list for a second-level role:** [AWS Cloud Support L2, 2026-10](https://arvindverma021.substack.com/p/wipro-aws-cloud-support-l2-interview)
- **Network engineers:** [Network Engineer, 2025-08](https://prachub.com/interview-experiences/siemens-healthineers-network-engineer-interview-with-a-deep-dive-into-prior-network-projects-38384), [Network Engineer, 2025-06](https://prachub.com/interview-experiences/cisco-network-engineer-interview-with-cisco-meraki-troubleshooting-labs-37163), [Network Engineer, 2026-10](https://prachub.com/interview-experiences/oracle-network-engineer-interview-on-routing-and-data-center-optics-37614), [Network Engineer, 2026-04](https://prachub.com/interview-experiences/nokia-network-engineer-campus-interview-on-packet-loss-and-network-tools-37211), [Network Engineer, 2026-04](https://prachub.com/interview-experiences/google-network-engineer-interview-on-the-osi-model-and-outage-response-37360), [Network Engineer, 2025-08](https://prachub.com/interview-experiences/cisco-network-engineer-interview-on-vlan-and-dhcp-troubleshooting-37439), [Network Engineer, 2025-07](https://prachub.com/interview-experiences/siemens-network-engineer-interview-with-switching-routing-and-network-troubleshooting-38195), [Network Engineer, 2025-09](https://prachub.com/interview-experiences/oracle-network-engineer-interview-on-bgp-ospf-and-cloud-interconnects-37612), [Network Engineer, 2026-10](https://prachub.com/interview-experiences/fortinet-network-engineer-interview-with-network-fundamentals-and-project-discussion-38487), [Network Engineer, 2026-03](https://prachub.com/interview-experiences/capgemini-network-engineer-interview-with-an-ip-phone-registration-troubleshooting-case-39252), [Network Engineer, 2025-12](https://prachub.com/interview-experiences/imc-network-engineer-interview-modern-cplusplus-and-multicast-protocol-questions-2fe3cb84e6), [Network Engineer, 2025-10](https://prachub.com/interview-experiences/abbott-network-engineer-interview-with-a-project-review-and-a-long-decision-timeline-38364), [Network Engineer, 2025-09](https://prachub.com/interview-experiences/capgemini-network-engineer-interview-on-telecom-and-coding-37849), [Network Engineer, 2025-02](https://prachub.com/interview-experiences/huawei-network-engineer-interview-on-internet-layers-and-teamwork-37550), [Network Engineer, 2026-09](https://prachub.com/interview-experiences/huawei-network-engineer-interview-on-protocols-and-network-topology-37948), [Network Engineer, 2025-08](https://prachub.com/interview-experiences/optiver-network-engineer-interview-with-a-hackerrank-review-and-trading-system-design-37877)
- **Support:** [Software Support Engineer, 2025-02](https://prachub.com/interview-experiences/neuehealth-software-support-engineer-interview-with-a-support-incident-triage-exercise-31030), [Support Engineer, 2026-03](https://prachub.com/interview-experiences/salesforce-support-engineer-interview-on-dynamic-programming-and-negotiation-19210), [Support Engineer, 2025-01](https://prachub.com/interview-experiences/retool-support-engineer-interview-with-a-take-home-and-a-teaching-exercise-31136), [Technical Services Engineer, 2026-08](https://prachub.com/interview-experiences/mongodb-technical-services-engineer-interview-on-sharding-and-client-work-17904), [Associate Technical Support Engineer, 2026-09](https://prachub.com/interview-experiences/salesforce-associate-technical-support-engineer-interview-with-hackerrank-and-a-dublin-visit-21229), [Technical Support Engineer, 2026-01](https://prachub.com/interview-experiences/emerson-technical-support-engineer-interview-on-leadership-and-team-cohesion-18512), [Customer Success Engineer, 2026-07](https://prachub.com/interview-experiences/salesforce-customer-success-engineer-interview-experience-04478ce1d3), [Technical Support Engineer, 2026-03](https://prachub.com/interview-experiences/sap-technical-support-engineer-interview-with-tree-traversal-and-sql-17695), [Technical Support Engineer L5, 2025-07](https://prachub.com/interview-experiences/netflix-technical-support-engineer-l5-interview-with-a-flexible-recruiter-screen-24993), [Technical Support Engineer, 2026-09](https://prachub.com/interview-experiences/salesforce-technical-support-engineer-interview-over-several-weeks-24752), [Technical Solutions Engineer, 2025-03](https://prachub.com/interview-experiences/epic-technical-solutions-engineer-interview-with-timed-math-and-logic-1187), [Product Support Specialist, 2025-03](https://prachub.com/interview-experiences/stripe-product-support-specialist-interview-with-writing-and-data-tasks-1433), [Customer Success Engineer, 2026-07](https://prachub.com/interview-experiences/amazon-advertising-customer-success-engineer-interview-leadership-and-coding-loop-199f6a0d79), [Senior Enterprise Support Engineer, 2025-04](https://prachub.com/interview-experiences/e2open-senior-enterprise-support-engineer-interview-with-technical-and-vp-rounds-28724), [Customer Success Engineer, 2026-06](https://prachub.com/interview-experiences/jfrog-customer-success-engineer-interview-experience-docker-and-linux-background-discussion-d5f201f95b), [Technical Support Specialist, 2026-05](https://prachub.com/interview-experiences/samsara-technical-support-specialist-interview-three-weeks-and-clear-recruiter-updates-3987), [Technical Support, 2025-04](https://prachub.com/interview-experiences/sas-technical-support-interview-with-java-and-array-questions-11681), [Software Support Specialist, 2025-03](https://prachub.com/interview-experiences/tyler-technologies-software-support-specialist-interview-on-troubleshooting-and-clients-15729), [Technical Solutions Engineer, 2026-04](https://prachub.com/interview-experiences/epic-technical-solutions-engineer-interview-with-a-current-engineer-1198), [Product Support Specialist, 2025-05](https://prachub.com/interview-experiences/anthropic-product-support-specialist-interview-take-home-and-manager-round-in-two-weeks-3935)
- **DevOps:** [Senior Cloud Engineer, 2025-05](https://prachub.com/interview-experiences/wells-fargo-senior-cloud-engineer-interview-on-stakeholder-communication-and-change-18732), [Cloud & Platform Engineer, 2026-11](https://prachub.com/interview-experiences/ascendion-cloud-and-platform-engineer-interview-on-terraform-gke-and-pyspark-39461), [SRE Engineer, 2026-03](https://prachub.com/interview-experiences/visa-sre-engineer-interview-on-linux-networking-and-coding-405), [DevOps Engineer, 2026-03](https://prachub.com/interview-experiences/accenture-devops-engineer-interview-with-project-walkthroughs-and-a-long-recruiting-process-38424), [SRE/DevOps Engineer, 2026-10](https://prachub.com/interview-experiences/two-sigma-sre-devops-engineer-interview-with-a-dfs-optimization-problem-30326), [Senior IT Automation Engineer I, 2025-06](https://prachub.com/interview-experiences/samsara-devops-engineer-interview-with-a-take-home-and-us-hours-overlap-38536), [Cloud & Platform Engineer, 2025-12](https://prachub.com/interview-experiences/capgemini-cloud-platform-engineer-interview-with-managed-file-transfer-and-production-support-38473), [Cloud & Platform Engineer, 2026-03](https://prachub.com/interview-experiences/opentext-cloud-and-platform-engineer-interview-with-live-eks-debugging-37216), [Cloud & Platform Engineer, 2026-01](https://prachub.com/interview-experiences/palo-alto-networks-cloud-and-platform-engineer-interview-with-a-live-code-walkthrough-37490), [Cloud & Platform Engineer, 2025-09](https://prachub.com/interview-experiences/deloitte-cloud-and-platform-engineer-interview-on-migrations-and-client-decisions-37399), [Cloud & Platform Engineer, 2026-08](https://prachub.com/interview-experiences/standard-chartered-cloud-and-platform-engineer-interview-on-kubernetes-and-apis-37987), [Cloud & Platform Engineer, 2025-10](https://prachub.com/interview-experiences/mistral-ai-cloud-and-platform-engineer-interview-on-terraform-37766), [Site Reliability Engineer, 2026-01](https://prachub.com/interview-experiences/affirm-site-reliability-engineer-interview-with-an-outage-walkthrough-and-specialization-change-question-38329), [Site Reliability Engineer, 2026-11](https://prachub.com/interview-experiences/citadel-intern-site-reliability-engineer-interview-experience-online-tech-screen-on-k8s-grpc-and-merge-two-sorted-lists), [Site Reliability Engineer, 2026-06](https://prachub.com/interview-experiences/walmart-site-reliability-engineer-interview-on-linux-and-kubernetes-fundamentals-37657), [Cloud & Platform Engineer, 2026-10](https://prachub.com/interview-experiences/accenture-cloud-and-platform-engineer-screen-on-kubernetes-scheduling-37603), [Network Production Engineer, 2025-03](https://prachub.com/interview-experiences/motmans-and-partners-network-production-engineer-interview-on-web-request-flow-37048), [DevOps Engineer, 2026-01](https://prachub.com/interview-experiences/deloitte-devops-engineer-interview-on-jenkins-docker-and-kubernetes-37626), [SRE, 2025-09](https://prachub.com/interview-experiences/tiktok-sre-interview-experience-one-hour-technical-screen-covering-k8s-slos-and-leetcode-94), [DevOps Engineer, 2026-06](https://prachub.com/interview-experiences/accenture-devops-engineer-interview-with-kubernetes-python-and-the-purpose-of-devops-38425)
- **Solutions:** [Solutions Engineer, 2025-07](https://prachub.com/interview-experiences/smartsheet-solutions-engineer-interview-with-a-panel-saas-demonstration-38404), [Data Solutions Consultant, 2025-03](https://prachub.com/interview-experiences/addepto-data-solutions-consultant-interview-with-five-fast-paced-interviews-29401), [Solutions Consultant, 2026-07](https://prachub.com/interview-experiences/solutions-consultant-interview-at-servicenow-positive-interviews-and-silence-cb10e84ce2), [Senior Sales Engineer, 2025-01](https://prachub.com/interview-experiences/hackerone-senior-sales-engineer-interview-with-a-sales-pitch-and-role-play-37998), [Solutions Engineer, 2025-11](https://prachub.com/interview-experiences/nasdaq-solutions-engineer-interview-with-regulatory-reporting-and-client-objections-38351), [Solutions Consultant, 2026-07](https://prachub.com/interview-experiences/kpmg-philippines-solutions-consultant-interview-recruiter-screen-and-manager-discussions-1825de3ab1), [Solutions Engineer, 2026-05](https://prachub.com/interview-experiences/intercom-solutions-engineer-interview-on-customer-success-partnerships-37669), [Solutions Architect, 2026-08](https://prachub.com/interview-experiences/fireblocks-solutions-architect-interview-on-customer-calls-and-technical-designs-19034), [Solutions Consultant, 2025-04](https://prachub.com/interview-experiences/ramp-solutions-consultant-interview-case-presentation-and-live-demo-3331), [Solutions Architect, 2026-09](https://prachub.com/interview-experiences/travelers-solutions-architect-interview-with-a-recruiter-screen-and-architecture-discussion-27609), [Solutions Engineer, 2026-09](https://prachub.com/interview-experiences/databricks-solutions-engineer-interview-with-seven-rounds-over-four-weeks-12262), [Solutions Engineer, 2025-10](https://prachub.com/interview-experiences/confluent-solutions-engineer-interview-cloud-and-data-management-focus-3e8611e015), [Solutions Engineer, 2025-03](https://prachub.com/interview-experiences/zoom-solutions-engineer-interview-with-two-technical-rounds-and-culture-fit-2372), [Solutions Engineer, 2025-12](https://prachub.com/interview-experiences/dell-technologies-solutions-engineer-interview-with-a-mock-discovery-call-37529), [Solutions Engineer, 2025-12](https://prachub.com/interview-experiences/snowflake-solutions-engineer-interview-with-an-in-person-pitch-and-mock-customer-call-38539), [Solutions Engineer, 2026-04](https://prachub.com/interview-experiences/grammarly-solutions-engineer-interview-with-a-presentation-and-live-demo-793eb3ce8a), [Solutions Engineer, 2026-04](https://prachub.com/interview-experiences/adobe-solutions-engineer-interview-with-a-customer-discovery-presentation-38307), [Solutions Engineer, 2026-03](https://prachub.com/interview-experiences/celonis-solutions-engineer-interview-on-explaining-the-product-s-value-37481), [Solutions Consultant, 2026-02](https://prachub.com/interview-experiences/epic-solutions-consultant-interview-mental-math-assessment-and-product-demos-4476), [Solutions Engineer, 2026-07](https://prachub.com/interview-experiences/tiktok-solutions-engineer-interview-resume-discussion-and-leetcode-questions-d2e7b3ce86)
