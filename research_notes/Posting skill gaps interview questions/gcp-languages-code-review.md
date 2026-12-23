# Posting skill gaps: Google Cloud, other languages, code review, PyTorch

Researched 2026-12-23 for a Python, SQL, data pipeline and LLM application candidate with AWS experience, applying to support, DevOps, data, AI, solutions and forward deployed engineer jobs in the United States. Postings in the owner's saved set name Google Cloud 20 times, Java 18, JavaScript or TypeScript 17, code review 15, Go 9, Ruby/PHP/Perl 9, React 8, C# 7, PyTorch or TensorFlow 7.

How to read the counts: "Sources: N" counts the separate sources seen in this pass that name the question or topic. Most secondary sources are prep sites or anonymous candidate posts, not employers. Official documents are listed separately and are used to check facts, not to count how often a question is asked. A low count means "rarely written about", not "never asked" (see the owner's rule that a lack of reports is not proof a topic is untested).

Repository rule applied: some question bank pages list candidate-reported tasks under an employer's name. Tracked files here describe the kind of task without naming the employer or linking the page.

## (A) Google Cloud for someone who knows AWS

### Takeaway
When a posting says "AWS, Azure or GCP", interviewers mostly test cloud concepts that carry over (identity, networking, storage, compute, managed data services), and an AWS person can pass by mapping each AWS service to its Google Cloud name and knowing the four differences that trip AWS people up: projects and the resource hierarchy, service accounts in place of IAM roles, a VPC that is global, and BigQuery as a serverless warehouse. Expect "have you used GCP?" and "how would you do X on GCP?", and answer with the AWS version plus the mapping, said honestly.

### Cited Findings

**Official facts (Google Cloud docs, checked 2026-12-23)**
- The official comparison page was last updated December 8, 2026, and calls its entries "similar or comparable offerings", so the mappings are approximate, not one to one. Source: [Google Cloud: Compare AWS and Azure services to Google Cloud](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison)
- Mappings on that page: AWS Organizations to Resource Manager; IAM to IAM; IAM Identity Center to Cloud Identity; IAM Roles Anywhere to Workload Identity Federation; VPC to VPC; EC2 to Compute Engine; S3 to Cloud Storage; EKS to GKE; Lambda to Cloud Run functions; Fargate and App Runner to Cloud Run (Fargate on EKS to GKE Autopilot); Redshift and Athena to BigQuery; Kinesis Data Streams to Pub/Sub; Kinesis with Managed Flink to Dataflow; SNS and SQS to Cloud Tasks; EventBridge to Eventarc; CloudWatch to Cloud Monitoring and CloudWatch Logs to Cloud Logging; CloudTrail to Cloud Audit Logs; RDS and Aurora to Cloud SQL (Aurora also to AlloyDB for PostgreSQL and Spanner); DynamoDB to Firestore and Bigtable; SageMaker to Vertex AI; Bedrock Guardrails to Model Armor; Bedrock Knowledge Bases to Vertex AI RAG Engine; Step Functions to Workflows; Secrets Manager to Secret Manager; KMS to Cloud KMS; ECR to Artifact Registry; CodeBuild, CodeDeploy and CodePipeline to Cloud Build; Glue to Cloud Data Fusion; EMR to Managed Service for Apache Spark; Route 53 to Cloud DNS; CloudFront to Cloud CDN; Elastic Load Balancing to Cloud Load Balancing; Direct Connect to Cloud Interconnect; Transit Gateway to Network Connectivity Center. CloudFormation and STS have no row of their own. Source: [Google Cloud comparison page](https://docs.cloud.google.com/docs/get-started/aws-azure-gcp-service-comparison)
- "VPC networks, including their associated routes and firewall rules, are global resources", not tied to a region or zone; "Subnets are regional resources." Source: [Google Cloud: VPC networks](https://docs.cloud.google.com/vpc/docs/vpc)
- Firewall rules are applied at the VM level; each new project starts with a "default" auto mode network with pre-filled IPv4 firewall rules; auto mode makes one subnet per region; custom mode gives full control of subnets and IP ranges; auto to custom is a one-way conversion; the page recommends custom mode for production. Source: [Google Cloud: VPC networks](https://docs.cloud.google.com/vpc/docs/vpc)
- IAM: the organization is the root node; folders and projects sit under it; an allow policy set on a container "also applies to all resources in that container" (inheritance downward). Role types are basic (broad, advised against in production), predefined (managed by Google) and custom. Deny policies block permissions "even if they're granted a role with the permission." Workload principals include service accounts and federated identities in a workload identity pool. Source: [Google Cloud: IAM overview](https://docs.cloud.google.com/iam/docs/overview)
- Service account keys carry risks the page lists as credential leakage, privilege escalation, information disclosure, non-repudiation and malicious credential configurations. It says to "choose a more secure alternative" (attached service accounts, Workload Identity Federation, Workload Identity Federation for GKE). Org policy constraints that disable key creation and key upload are "enforced by default" for organizations created on or after May 3, 2024. Source: [Google Cloud: Best practices for managing service account keys](https://docs.cloud.google.com/iam/docs/best-practices-for-managing-service-account-keys)
- Cloud Functions was renamed: Cloud Functions (2nd gen) is now Cloud Run functions, 1st gen is Cloud Run functions (1st gen), and the functions infrastructure was unified with Cloud Run. Source: [Google Cloud blog: Cloud Functions is now Cloud Run functions](https://cloud.google.com/blog/products/serverless/google-cloud-functions-is-now-cloud-run-functions); [Cloud Run functions release notes](https://docs.cloud.google.com/functions/docs/release-notes)

**What interviews ask (secondary, counted)**
- More important. "How is GCP organized compared with AWS accounts?" (projects as the unit for resources and billing, folders, the organization, IAM inherited downward). Described as a concept that "often catches AWS engineers off guard." Sources: 1 prep guide seen (cloudwebschool.com, page could not be opened; read through a search summary), plus the official IAM page above for the facts. Source: [CloudWebSchool: GCP interview questions](https://cloudwebschool.com/docs/career/interview-prep/gcp-interview-questions/)
- More important. "How do service accounts differ from AWS IAM roles? Keys or Workload Identity?" Keys are to be avoided, Workload Identity preferred; another guide adds the types: user-managed, default (best avoided) and Google-managed. Sources: 2 prep guides (cloudwebschool, plus one more in the same search, not opened). Source: [CloudWebSchool](https://cloudwebschool.com/docs/career/interview-prep/gcp-interview-questions/); [javainuse: GCP IAM questions](https://www.javainuse.com/interview/gcp-iam)
- More important. "The VPC is global here. What does that change?" (global VPC, regional subnets, firewall rules, VPC peering, Private Service Connect, Cloud Interconnect). Sources: 1 prep guide. Source: [CloudWebSchool](https://cloudwebschool.com/docs/career/interview-prep/gcp-interview-questions/)
- Less important. "Shared VPC or VPC peering?" Sources: 1 prep guide. Source: [CloudWebSchool](https://cloudwebschool.com/docs/career/interview-prep/gcp-interview-questions/)
- Less important. "When would you pick Cloud Run over GKE?" and "design for cost and reliability". Sources: 1 prep guide in the search results. Source: [igotanoffer: Google Cloud interview questions](https://igotanoffer.com/en/advice/google-cloud-interview-questions)
- Evidence that multi-cloud postings test concepts, not one cloud: an AWS solutions architect who interviewed at Google Cloud reported "same interview questions I got when applying to AWS" (Blind, date not shown). Sources: 1. Source: [Blind: solutions architect role in AWS vs Google Cloud](https://www.teamblind.com/post/solutions-architect-role-in-aws-vs-google-cloud-qwzkpsxf)
- A r/dataengineering thread (May 2025): "Basics are very transferable, all the 'gotchas' aren't." One commenter would hire an AWS person "as the second engineer on a GCP team, but not the first." Sources: 1 thread. Source: [r/dataengineering, May 2025 (mirror)](https://redlib.hackliberty.org/r/dataengineering/comments/1kc2mff/guess_skills_are_not_transferable)
- Google's own blog says that to get a cloud engineering role "you're almost certainly going to need to show significant expertise on a specific cloud" (date not shown in the result), and Google Cloud Skills Boost has learning paths for people who already build on AWS or Azure. Source: [Google Cloud blog: how to begin building a cloud career](https://cloud.google.com/blog/topics/training-certifications/how-to-begin-building-a-cloud-career); [Google Cloud blog: how to become a multicloud architect](https://cloud.google.com/blog/topics/training-certifications/how-to-become-a-multicloud-architect)
- A blog argues employers want people who start from the problem (latency, scale, analytics, recovery, automation) and then map services to it. Sources: 1. Source: [ITU Online: why Google Cloud skills are rising in job postings](https://www.ituonline.com/blogs/what-is-gcp-and-why-google-cloud-skills-are-rising-fast-in-job-postings/)

### Inferences

**Which differences trip AWS people up (my ranking from the findings above)**
- More important. Projects, not accounts. On AWS the hard wall is the account; on GCP it is the project, grouped by folders under one organization, with IAM allow policies flowing down. Say "a project is roughly an AWS account, folders are roughly OUs."
- More important. Service accounts, not assumed roles. A workload runs as a service account that is attached to it (VM, Cloud Run service, GKE pod through Workload Identity Federation for GKE). Downloading a JSON key is the GCP version of putting long-lived access keys on a server. New organizations block key creation by default.
- More important. The VPC is global and subnets are regional. On AWS a VPC lives in one region. On GCP one VPC can hold subnets in many regions, and VMs in different regions can talk privately without peering. Firewall rules belong to the VPC and act on VMs (closer to security groups than to network ACLs, my reading).
- More important. BigQuery is serverless. There are no clusters to size as in Redshift provisioned clusters; it behaves more like Athena plus a warehouse. (Pricing details were not checked in this pass; see Gaps.)
- Less important. Names that changed: Cloud Functions is now Cloud Run functions. Saying "Cloud Functions" is still understood, but knowing the new name signals current knowledge.
- Less important. Messaging: the comparison page, as read on 2026-12-23, puts Cloud Tasks against SNS and SQS and Pub/Sub against Kinesis Data Streams. In practice Pub/Sub is also the general publish and subscribe service, so an answer of "Pub/Sub for fan-out events, Cloud Tasks for a queue of jobs to one handler" is safer than one fixed mapping (my inference; check the page again before teaching it).
- Can skip. Exact gcloud flags, every machine type, Bigtable internals, Spanner internals. None of the sources named these for the owner's roles.

**What a good answer contains when the posting says "AWS, Azure or GCP"**
1. The concept in one sentence (for example "least privilege identity for a workload").
2. How you did it on AWS, with a real example.
3. The GCP name and the one difference that matters ("on GCP that is a service account attached to the Cloud Run service, no key file").
4. An honest level ("I have read the docs and done a lab, not run it in production").

**Draft "say it in 60 seconds" answers**

More important. "Have you used Google Cloud?"
> "My production work is on AWS: data pipelines, Lambda and container services, IAM, S3, and logging and alerts in CloudWatch. I have not run production on Google Cloud, but the concepts map closely and I have studied where they differ. The four I watch for are: projects and folders take the place of AWS accounts and OUs, and IAM is inherited down that tree; workloads run as service accounts attached to the resource, and I would avoid key files the way I avoid long-lived access keys on AWS; the VPC is global with regional subnets; and BigQuery is serverless, so the work is in table design and query cost, not cluster sizing. If the team runs on GCP, I would expect to be productive on the basics in a few weeks, and I would start by reading your IAM layout and project structure."

More important. "A service on GCP needs to read files from a Cloud Storage bucket. How do you set that up?"
> "I would create a dedicated service account for that service, grant it a predefined role that only allows reading objects, and grant it on that bucket, not on the whole project, so it gets least privilege. Then I attach the service account to the workload: on Cloud Run or Compute Engine you set it as the service's identity, and on GKE you use Workload Identity Federation for GKE so the pod gets it without a key. I would not download a service account key, because a key is a long-lived secret that can leak, and new organizations block key creation by default. On AWS this is the same idea as an IAM role on the Lambda or the ECS task with a bucket policy. To check it, I would look at the request in Cloud Audit Logs if access is denied."

Less important. "Why does it matter that the VPC is global?"
> "On AWS a VPC sits in one region, so two regions need peering or Transit Gateway. On GCP one VPC spans regions and only the subnets are regional, so VMs in us-east and europe-west can reach each other on private IPs in the same network. Firewall rules and routes belong to the VPC. The catch is that a mistake in one firewall rule can reach every region, so for production I would use a custom mode network with planned IP ranges, not the auto mode default network."

**Key terms (plain one-line definitions, my wording checked against the docs above)**
- Project: the basic container on Google Cloud for resources, billing and permissions, roughly an AWS account.
- Folder: a group of projects under the organization, roughly an AWS organizational unit, used to apply permissions to many projects at once.
- Service account: an identity for a program, not a person; the workload "runs as" it, like an AWS IAM role attached to a service.
- Workload Identity Federation: a way for code outside Google Cloud, or pods in GKE, to act as a service account without a key file.
- Global VPC: one private network that spans all regions; only its subnets are tied to a region.
- BigQuery: Google's serverless data warehouse; you load tables and run SQL without managing clusters.

### Gaps
- No employer-published list of GCP questions for multi-cloud postings was found. Question frequency here rests on 2 to 3 prep guides and 2 forum threads; the prep guide that named the most topics (cloudwebschool.com) could not be opened, so its claims come through a search summary.
- BigQuery pricing (on-demand per data scanned vs capacity slots) and partitioning or clustering were not checked on the docs in this pass.
- The date of the Cloud Functions rename was not shown in the results (from memory it was 2024; not verified here).
- No 2025 or 2026 count of how often support or DevOps interviews ask GCP specifically vs generic cloud questions.

## (B) Programming languages other than Python (Java, Go, TypeScript or JavaScript, C#, Ruby)

### Takeaway
Most general coding rounds let candidates pick a mainstream language, and fluency matters more than which one, but domain roles (front end, mobile) and some teams expect the posting's language, and a third-party guide warns that a language named in the job description may get some questions. For a Python candidate, the answer to "do you know Java?" is an honest level plus evidence you can read it and learn it, and the concept questions that come up are about how the language runs (typing, compiling, garbage collection, Go's goroutines and channels, JavaScript's event loop and promises).

### Cited Findings

**Employer statements on language choice**
- Amazon, on its software development interview topics page: "We do not require that you know any specific programming language before interviewing for a tech position. However, familiarity with a prominent language is generally a prerequisite for success." (quoted from a search result of the amazon.jobs topics page; the current atoz.amazon version of the page, opened 2026-12-23, lists "Programming language" as a topic and says interviewers look for "your ability to apply what you know to solve problems," but the quoted sentence did not appear in what was read). Source: [Amazon: Software development topics (atoz.amazon)](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/software-development-topics); [amazon.jobs Spanish landing page](https://amazon.jobs/es/landing_pages/software-development-topics)
- Amazon's recruiter tips suggest practicing in Livecode if you are rusty coding without an IDE "or in a specific language." Source: [About Amazon: SDE recruiter tips](https://aboutamazon.com/news/workplace/amazon-job-interview-software-development-engineer-recruiter-tips)
- A third-party Amazon guide in the same search says Java, Python, C++, C#, JavaScript, Go and Ruby are commonly accepted, that the choice does not change the score ("fluency does"), and: "If the job description names a language, expect some questions in that language." (The search summary did not say which site; the interviewing.io guide is the likely one but this was not confirmed by opening it.) Source: [interviewing.io: Amazon hiring process guide](https://interviewing.io/guides/hiring-process/amazon)
- Google: a Glassdoor summary says Google wants "fluency in a programming language, Python, Java, C++, whatever you're strong in". A Blind thread reports a recruiter asking a candidate to use Python because the team used it. Google's own page was not found in this pass. Sources: 2. Source: [Glassdoor: Google wants fluency in a language](https://www.glassdoor.ca/Interview/-Google-wants-fluency-in-a-programming-language%E2%80%94Python-Java-C-whatever-you%E2%80%99re-strong-in-The-interviews-involve-live-QTN_7755409.htm); [Blind: Google requiring Python for interview](https://www.teamblind.com/post/google-requiring-python-for-interview-vshvzv8i)
- Airbnb's code review round uses questions from an approved Java or Python bank (as described by a 2026 prep article). Source: [Aced: How to ace a code review interview](https://www.aced.io/blog/how-to-ace-a-code-review/)
- Tech Interview Handbook: domain roles such as front end, iOS or Android may expect a specific language; data science roles need both Python and SQL. (Read through a search summary; the page returned 403.) Source: [Tech Interview Handbook: picking a language](https://www.techinterviewhandbook.org/picking-a-language/)
- Educative: use the language you are most comfortable with, "so long as it is a mainstream language"; it cites Triplebyte data that Python, Ruby, Swift and C# candidates had better pass rates than Java or C++ (Triplebyte data is older, year not given; secondary citation). Source: [Educative: Coding interview FAQ](https://www.educative.io/blog/coding-interview-faq-preparation-guide)
- Online assessments: you can usually choose any language the platform offers, and the more obscure the language, the less likely it is offered. Source: [Exponent: choosing the right language for your technical interview](https://www.tryexponent.com/courses/swe-practice/choosing-the-right-language-for-your-technical-interview)

**Concept questions (secondary, counted)**
- More important (for postings naming JavaScript, TypeScript, React or Node). JavaScript event loop, microtasks vs macrotasks, promises and async/await; the most common format is "what order does this print?" with console.log, setTimeout(0) and Promise.then mixed (the promise callback runs before the timer); code after an await resumes as a microtask; Node adds process.nextTick vs promises. Sources: 5 (two dev.to series, techinterview.org 2025 list, a PracHub resource page, and a Glassdoor question "Explain the event loop, call stack, and task queue"). Source: [dev.to: async JavaScript interview questions 2025](https://dev.to/wynnt3o/top-asynchronous-javascript-interview-questions-2025-16ak); [dev.to: event loop deep dive](https://dev.to/jackm_345442a09fb53b/javascript-interview-series14-event-loop-microtasks-macrotasks-deep-dive-3mep); [techinterview.org: JavaScript and TypeScript questions 2025](https://www.techinterview.org/post/3233474452/javascript-typescript-interview-questions-2025-closures-event-loop-promises-async-await-typescript-generics-react-node/); [PracHub: event loop questions](https://prachub.com/resources/javascript-event-loop-interview-questions-tasks-microtasks-and-async-traps); [Glassdoor: event loop question](https://www.glassdoor.ca/Interview/Wizni-Interview-Questions-E736451.htm)
- More important (for postings naming Go, common in DevOps and infrastructure). Goroutines (lightweight threads run by the Go runtime) and channels (typed pipes to pass data and synchronize); then worker pools, fan-out and fan-in, pipelines; channels vs mutexes; goroutines that leak because they are never cancelled; finding race conditions; context for cancellation; at senior level, how the scheduler maps many goroutines onto fewer OS threads. Sources: 4 (CoderPad, techinterview.org 2025, lemon.io 2025, a Go concurrency Q&A page dated 2025-04-27). Source: [CoderPad: Go interview questions](https://coderpad.io/interview-questions/go-interview-questions/); [techinterview.org: Go questions 2025](https://www.techinterview.org/post/3233474456/go-golang-interview-questions-2025-goroutines-channels-interfaces-error-handling-context-generics-concurrency-patterns/); [lemon.io: Golang questions 2025](https://lemon.io/interview-questions/golang); [Go routine Q&A](https://nesohq.github.io/bgce-archive/interview-qna/topic-wise/go-routine.html)
- Java (JVM, garbage collection), C#, Ruby, static vs dynamic typing, compiled vs interpreted, null handling: no 2025 or 2026 source was opened for these in this pass. See Gaps.

### Inferences

**How interviewers treat a Python candidate when the posting names Java, Go or TypeScript (my reading of the findings)**
- More important. General coding rounds at large employers: Python is almost always allowed. The risk is a team-specific round or an online assessment that limits the menu, so ask the recruiter "which languages can I use in the coding rounds?" before the loop.
- More important. When the posting lists a language as required for the daily work (a Go service for DevOps, TypeScript for a forward deployed engineer who builds front ends, Java for a data platform team), expect at least one "do you know X?" question and possibly reading code in that language. Reading is the realistic bar; writing fluent Java from memory is not.
- Less important. Support engineer roles: postings that name Java, Ruby or PHP usually mean "you will read customer stack traces and code in these." A good answer shows you can read an error and a stack trace in that language.
- Can skip. Deep language trivia (Java generics edge cases, C# LINQ internals, Ruby metaprogramming). No source in this pass named them for the owner's roles.

**What a good answer contains for "do you know Java (or Go, or TypeScript)?"**
1. A true level in one phrase ("I read it well and have written small scripts; I am not fluent").
2. A real example of reading or changing code in it, if there is one (for example a stack trace, a config, a small fix).
3. What transfers from Python (data structures, testing, debugging, API design).
4. How you learn a language fast and a plan ("first two weeks I would ...").
5. No bluffing. A claim of fluency will be tested in the next question.

**Draft "say it in 60 seconds" answers**

More important. "Do you know Java?" (swap in Go or TypeScript)
> "Honestly, my strong language is Python, which I have used every day for about four years for data pipelines, APIs and LLM applications, along with SQL. I can read Java: I can follow a stack trace, understand classes, interfaces and exceptions, and make small changes, but I have not built a Java service from scratch. Most of what makes code good carries over: clear functions, tests, handling errors and edge cases, and logging that helps someone debug at 2 a.m. If this role needs Java day to day, I would start by reading the team's codebase and tests, pairing on a small ticket, and doing the language's official tutorial in the first weeks. Is Java used across the team, or mainly in a few services?"

Less important. "What is the difference between static and dynamic typing, and compiled vs interpreted?"
> "With static typing the type of each variable is checked before the program runs, as in Java, Go, C# and TypeScript, so many mistakes are caught by the compiler. With dynamic typing, as in Python, Ruby and plain JavaScript, types are checked while the program runs, which is faster to write but can fail later. Compiled vs interpreted is about how code runs: Go compiles to a machine binary; Java and C# compile to bytecode that a virtual machine runs; Python is usually run by an interpreter that first turns it into bytecode. In my Python work I use type hints and a type checker to get some of the benefits of static typing."
(These definitions are my wording from general knowledge, not checked against a source in this pass.)

More important if the posting names JavaScript or TypeScript. "Explain async in JavaScript."
> "JavaScript runs on one thread with an event loop. When code starts something slow, like a network request, it hands it off and keeps going, and the result comes back later as a callback. A promise is an object for a value that will arrive later; async and await let you write that code so it reads top to bottom. The event loop first runs all waiting microtasks, which are promise callbacks and the code after an await, and then the next task, like a timer. That is why a Promise.then prints before a setTimeout of zero. It is close to Python's asyncio, which I have used for calling LLM APIs in parallel."

Less important if the posting names Go. "What are goroutines and channels?"
> "A goroutine is a very light thread that the Go runtime schedules, so you can run thousands of them; you start one with the word go before a function call. A channel is a typed pipe that goroutines use to send values to each other and to wait for each other, so you share data by passing it rather than by locking it. A common pattern is a worker pool: a channel of jobs, a fixed number of goroutines reading it, and a channel of results. The mistakes to watch for are goroutines that never stop because nothing cancels them, which is what context is for, and data races, which the race detector can find."

**Key terms**
- Static typing: types are checked before the program runs (Java, Go, C#, TypeScript).
- JVM (Java Virtual Machine): the program that runs compiled Java bytecode and cleans up unused memory for you.
- Garbage collection: automatic freeing of memory that the program no longer uses.
- Goroutine: Go's lightweight thread, managed by the Go runtime.
- Channel: in Go, a typed pipe goroutines use to send values and wait for each other.
- Promise and event loop: in JavaScript, a promise holds a value that arrives later; the event loop decides when its callback runs.

### Gaps
- No official Google, Meta or Stripe page on language rules was opened; Google's position here rests on a Glassdoor summary and a Blind thread.
- No 2025 or 2026 source was opened for Java JVM and garbage collection questions, C#, Ruby, PHP, null handling (Java Optional, TypeScript strict null checks, C# nullable types), or static vs dynamic typing as interview questions. Their frequency is unknown, and the draft definitions above are not source-checked.
- No data on how often support, data or forward deployed engineer interviews include a round in a language other than Python.

## (C) Code review

### Takeaway
Code review shows up in two forms: a behavioral question ("tell me about feedback you got in a code review" or "a disagreement in code review"), which is the most common across the sources, and a hands-on exercise where the candidate reviews or fixes someone else's code, which is spreading in 2025 and 2026 through manager loops, Google's code comprehension round and AI-assisted rounds where the candidate must catch mistakes in AI-written code. A good answer follows the order in Google's public reviewer guide: correctness first, then design and complexity, tests, then naming and style marked as minor.

### Cited Findings

**Official reference (Google engineering practices)**
- What to look for, in order: design; functionality (edge cases, concurrency, bugs); complexity ("can't be understood quickly by code readers", avoid over-engineering); tests (they should fail when the code breaks); naming; comments (explain why, not what); style (prefix optional points with "Nit:"); consistency; documentation; every line; context (does the change improve code health); good things (praise good work). Source: [Google eng-practices: What to look for in a code review](https://google.github.io/eng-practices/review/reviewer/looking-for.html)
- If you are not qualified to review part of a change (for example security or concurrency), make sure a qualified reviewer is added, and say which parts you reviewed. Source: [Google eng-practices: What to look for](https://google.github.io/eng-practices/review/reviewer/looking-for.html)
- Pull request size: small changes are reviewed faster and more thoroughly and are easier to roll back; about 100 lines is "usually reasonable" and about 1,000 lines "usually too large", and files count too (200 lines in one file can be fine, spread over 50 files usually not). Split by stacking, by files, horizontally or vertically; refactorings go in their own change; tests stay with the code. Source: [Google eng-practices: Small CLs](https://google.github.io/eng-practices/review/developer/small-cls.html)

**Hands-on review exercises (counted)**
- More important for 2026 trend, Less important for the owner's current target roles. Formats reported by a 2026 prep article: Airbnb runs a rubric-scored code review round (SDE-2 through staff) with communication, teamwork, problem execution and depth of knowledge, scored on how clearly each issue is raised, not how many; a Google engineering manager (L6) round gave 200+ lines of broken code in a Google Doc with no IDE or AI in 45 minutes; Meta production engineering and manager loops use code review in place of a coding round; an Apple manager round called "code review" was actually writing code from scratch. Sources: 1 article covering 4 employers. Source: [Aced: How to ace a code review interview](https://www.aced.io/blog/how-to-ace-a-code-review/)
- Google in 2026 added a "code comprehension" round: read, debug and optimize an existing codebase, with Gemini available; an AI-assisted pilot for junior and mid-level roles on some US teams uses Gemini; candidates who leaned on AI "without showing their own understanding" got negative feedback (reported from an internal document via Business Insider; repost dated May 13, 2026). Sources: 1 (reposted on 2 university career sites). Source: [Northeastern career blog: Google's AI-assisted coding interview (2026)](https://careers.northeastern.edu/blog/2026/05/13/googles-ai-assisted-coding-interview-2026-guide/)
- Canva (June 11, 2025, employer's own post): an AI-assisted coding interview replaces the CS fundamentals screen for backend and frontend roles; backend, machine learning and frontend candidates are expected to use AI tools; interviewers check whether candidates "identify and fix issues in AI-generated code" and whether the result meets production standards. Source: [Canva engineering blog: Yes, you can use AI in our interviews](https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews)
- Meta replaced one onsite coding round with a 60-minute AI-assisted round (pilot), scored on problem solving, code quality, verification and communication. Sources: 3 secondary (interviewing.io, a Substack, a Medium post); Meta's general guide still bans unauthorized AI help, so rules depend on the round. Source: [interviewing.io: Meta AI-assisted coding interview](https://interviewing.io/blog/how-to-use-ai-in-meta-s-ai-assisted-coding-interview-with-real-prompts-and-examples); [Substack: Inside Meta's AI-enabled coding round](https://dglearning.substack.com/p/inside-metas-new-ai-enabled-coding); [The Register: Canva tells candidates to use AI (June 2025)](https://www.theregister.com/2025/06/11/canva_coding_assistant_job_interviews/)
- A prep vendor describes the round as reviewing a teammate's pull request instead of writing code, usually 15 to 30 minutes (vendor marketing page). Code review rounds are reported more often for engineering manager loops, and some candidates are offered a choice between a coding and a code review round. Sources: 3 (Educative, Exponent or Aced, igotanoffer). Source: [Educative: code review round practice](https://www.educative.io/code-review); [igotanoffer: Google code review interview](https://igotanoffer.com/en/advice/google-code-review-interview)
- A US federal hiring guide (18F) publishes a code review interview exercise, but the site did not resolve in this pass. Source: [18F engineering hiring guide: code review](https://guides.18f.org/eng-hiring/interviews/code-review/)

**Steps and mistakes in a hands-on review (from the 2026 article)**
- Steps: clarify the task, language and whether you are reviewing, fixing or writing; read the whole code once for intent; rank issues with correctness first, then design and complexity, test gaps, style; give specific, reasoned fixes like a teammate; name the edge cases you would test; connect changes to callers and other teams. Mistakes: reading too long and fixing too late; listing issues without ranking them; assuming IDE or AI is allowed without asking; testing one happy case only. Source: [Aced: How to ace a code review interview](https://www.aced.io/blog/how-to-ace-a-code-review/)

**Behavioral questions about code review (counted)**
- More important. "Tell me about a disagreement in code review" or "How do you handle disagreements about code changes or design?" A strong answer separates correctness from preference, settles it with evidence (tests, benchmarks), does not fight over formatting, and does not merge around an unresolved correctness or security concern. Sources: 5 (a PracHub HR screen question, a PracHub onsite question, a Glassdoor question "Did you have conflicts during code reviews?", a 2026 behavioral guide "Describe a hard code review, given or received", and a senior engineer guide on disagree and commit). Source: [PracHub: resolve a disagreement in code review](https://prachub.com/interview-questions/resolve-a-disagreement-in-code-review); [PracHub: resolve conflicts during code reviews](https://prachub.com/interview-questions/resolve-conflicts-during-code-reviews); [Glassdoor: conflicts during code reviews](https://clear.glassdoor.nl/Interview/Did-you-have-conflicts-during-code-reviews-QTN_8644708.htm); [Ophy: software engineer behavioral questions](https://ophyai.com/blog/interview-tips/software-engineer-behavioral-interview-questions-and-answers); [Design Gurus: senior engineer behavioral guide](https://designgurus.substack.com/p/the-senior-engineers-guide-to-behavioral)
- Weak answers describe the dispute without saying what you did or what you learned. Source: [Design Gurus: senior engineer behavioral guide](https://designgurus.substack.com/p/the-senior-engineers-guide-to-behavioral)

### Inferences

**Ranking for the owner's roles**
- More important. Behavioral: "how do you take feedback on your code?" and "a disagreement in code review". It fits every role (support, DevOps, data, AI, solutions) and also feeds Amazon's "Have Backbone; Disagree and Commit", which the owner's practice runs found weakest.
- More important. "How do you review a pull request?" (spoken). Easy to prepare from Google's list.
- More important. Reviewing AI-written code. This is the new 2025 and 2026 angle (Canva, Meta, Google pilots) and fits AI engineer and forward deployed engineer roles where the owner already writes LLM code.
- Less important. A live "review this code" exercise. Reported mostly for manager and senior loops at large tech firms; less likely for the owner's levels, but the same skill is tested inside AI-assisted rounds.
- Can skip. Review tool trivia (Gerrit vs GitHub settings), team-specific review metrics.

**What a good answer contains for "how do you review a pull request?"**
1. Read the description and the ticket first: what is it supposed to do?
2. Correctness: does it do that, including edge cases, errors, retries, nulls, time zones, concurrency?
3. Risk: security (secrets, injection, permissions), data loss, performance on real data sizes, rollback.
4. Design and simplicity: does it belong here, can it be simpler?
5. Tests: do they fail if the code breaks?
6. Readability: names, comments that explain why; mark style points as "Nit:" so they do not block.
7. Tone and size: ask questions, praise good parts, ask to split very large changes (about 100 lines is comfortable, about 1,000 too big).

**Draft "say it in 60 seconds" answers**

More important. "How do you review a pull request?"
> "First I read the description and the linked ticket so I know what the change is meant to do, and I check it is small enough to review well; if it is over a few hundred lines I ask whether it can be split. Then I go in order of risk. Correctness: does it do what it says, and what about empty input, errors, retries and time zones? Then safety: secrets, permissions, SQL built from strings, and whether it can be rolled back. Then design: is there a simpler way, and does it fit the existing code? Then tests: would they fail if the logic broke? Last, naming and style, which I mark as 'nit' so they never block the merge. I write comments as questions with a reason, and I point out what is done well. For a data pipeline change I also ask what happens if the job runs twice."

More important. "Tell me about a time you got critical feedback in a code review." (Fill with a real story; structure only.)
> Situation: the change and why it mattered. Feedback: what the reviewer said, stated fairly. Action: you asked a question to understand, checked it (ran a test, measured), and changed the code, or showed evidence and agreed on a path. Result: what improved (a bug avoided, faster job). Lesson: what you now do before sending a review (for example adding a test for the edge case first). Keep it to about 60 seconds and end with the habit you changed.

More important. "How do you review code that an AI assistant wrote?"
> "I review it as if a new teammate wrote it, but with more doubt about anything it states with confidence. First I check it solves the actual problem and not a nearby one, because AI code often looks right and handles the happy path only. I run it and write or ask for a test for the edge cases. I check every library call and parameter actually exists in the version we use, since made-up or outdated APIs are a common failure. I look for security issues it tends to add, like hard-coded secrets, string-built SQL and too-broad permissions. I make sure I can explain every line; if I cannot, it does not merge. And I keep AI changes small, the same as any other change."
(The habits here are my synthesis; the sources only say that employers check whether candidates catch and fix issues in AI-written code and show their own understanding.)

**Key terms**
- Pull request (PR), called CL at Google: a proposed code change sent for review before it is merged.
- Nit: a small, optional suggestion (style, wording) that should not block the merge.
- Code health: how easy the codebase is to understand, change and keep running; a review should not make it worse.
- Stacked changes: a large change split into a chain of small pull requests, each built on the one before.
- Code comprehension round: an interview where you read, debug and improve existing code instead of writing new code.

### Gaps
- Only one article described employer-specific review exercises, and it is a prep vendor; no employer page other than Canva's was opened.
- No source counted how often support, DevOps or data engineer interviews (as opposed to software engineer and manager loops) include a hands-on review.
- The 18F code review exercise could not be opened.
- No source gave a rubric for reviewing AI-written code beyond "identify and fix issues" and "show your own understanding".

## (D) Deep learning frameworks (PyTorch)

### Takeaway
For LLM application and AI engineer roles, the 2025 and 2026 prep sources center on RAG, fine-tuning choices (LoRA, QLoRA), evaluation, agents and inference cost, and rarely name PyTorch; PyTorch questions there stay basic (tensors, training loop, model.eval vs torch.no_grad, loading a Hugging Face model, GPU memory). For ML engineer and research roles, PyTorch is hands-on: implement attention or a training loop from scratch, or debug a broken one. The owner should prepare the basics well and say plainly that they use models more than they train them.

### Cited Findings

**Official facts (PyTorch docs, version 2.16 autograd notes)**
- requires_grad is "the main way you control which parts of the model are part of the gradient computation"; freeze parameters with .requires_grad_(False). Source: [PyTorch: Autograd mechanics (2.16)](https://docs.pytorch.org/docs/2.16/notes/autograd.html)
- No-grad mode (torch.no_grad) does not record operations for backward; use it for operations autograd should not track, such as the optimizer update. Inference mode (torch.inference_mode) is a stronger, possibly faster version, but tensors made in it cannot later be used in computations recorded by autograd; the page recommends it for data processing and model evaluation. Source: [PyTorch: Autograd mechanics (2.16)](https://docs.pytorch.org/docs/2.16/notes/autograd.html)
- model.eval() is not a gradient switch: it is "completely orthogonal to no-grad mode and inference mode." It changes modules that behave differently in training, for example BatchNorm stops updating its running statistics (and, from general knowledge, dropout is turned off). Use model.train() for training and model.eval() for evaluation even if unsure the model has such modules. Source: [PyTorch: Autograd mechanics (2.16)](https://docs.pytorch.org/docs/2.16/notes/autograd.html)

**What interviews ask (secondary, counted)**
- More important (any role that names PyTorch). "Walk me through a PyTorch training loop", plus tensors, autograd, nn.Module, DataLoader, optimizers, checkpoints, deployment. Sources: 3 question banks dated 2025 or 2026 (Hyring 2026, Zero To Mastery, a PracHub concept page whose round tests whether you can "implement, explain, and debug a complete mini-batch training loop"). Source: [Hyring: PyTorch interview questions (2026)](https://hyring.com/jobseeker-toolkit/interview-questions/technical/pytorch); [Zero To Mastery: PyTorch interview questions](https://zerotomastery.io/blog/pytorch-interview-questions/); [PracHub: PyTorch and NumPy training loops](https://prachub.com/concepts/pytorch-and-numpy-training-loops)
- More important (ML engineer and research roles), Can skip (LLM application, support, solutions roles). Implement multi-head attention from scratch in PyTorch, often in a live round of about 25 minutes to an hour; debug a broken transformer training loop; a 2026 prep guide lists multi-head attention, beam search, top-p and top-k sampling, an autoregressive generation loop or a small LoRA layer as usual tasks in AI engineer loops. Sources: 4 (question bank listings of candidate-reported onsite and phone screen tasks at research labs and large tech firms, one first-hand forum thread about a startup ML engineer phone screen, and a 2026 prep guide; employers not named here per repository rule). Source: [PracHub: PyTorch and NumPy training loops](https://prachub.com/concepts/pytorch-and-numpy-training-loops); [TorchLeet practice set (GitHub)](https://raw.githubusercontent.com/Exorust/TorchLeet/main/README.md)
- More important for LLM application roles (not PyTorch-specific). RAG vs fine-tuning (RAG adds knowledge at query time, fine-tuning mainly changes behavior); full fine-tuning vs LoRA vs QLoRA; RAG evaluation and why hallucinations happen even with the right document retrieved; chunk size and overlap; workflows vs agents; quantization and FP16 vs BF16. The search summary noted that none of these AI engineer guides named PyTorch specifically. Sources: 5 (InterviewBit 2026, Educative, a LeetCode Discuss post, a Level Up article, a dev.to playbook). Source: [InterviewBit: LLM interview questions (2026)](https://www.interviewbit.com/varsity/blog/llm-interview-ques/); [LeetCode Discuss: LLM interview questions](https://leetcode.com/discuss/post/8539717/llm-interview-questions-i-have-been-prep-qv0z/); [Educative: generative AI interview preparation](https://www.educative.io/guide/generative-ai-interview-preparation); [dev.to: AI engineer interview playbook](https://dev.to/truongpx396/the-ai-engineer-interview-playbook-45pb)
- Less important. "CUDA out of memory: how do you fix it?" Order of fixes in one guide: check other processes holding GPU memory (nvidia-smi); halve batch size and use gradient accumulation to keep the effective batch; switch to bf16 or fp16 autocast (bf16 needs no loss scaling, suits Ampere and newer GPUs); turn on gradient checkpointing (store fewer activations and recompute them, about 20% slower by a common rule of thumb); then allocator settings and quantization. A forum case reports mixed precision using more memory than fp32, so measure. Sources: 4 (a DevOps knowledge base, a lab wiki, Hugging Face docs for transformers v4.19, which are dated, and a PyTorch forum thread). Source: [InventiveHQ: CUDA out of memory in PyTorch](https://inventivehq.com/knowledge-base/devops/cuda-out-of-memory-pytorch); [Hugging Face: performance (v4.19, older)](https://huggingface.co/docs/transformers/v4.19.4/performance); [text-machine wiki: OOM errors](https://text-machine-wiki.readthedocs.io/en/latest/oom.html); [PyTorch forums: mixed precision memory](https://discuss.pytorch.org/t/mixed-precision-training-requiring-more-memory-than-normal/84309)
- Canva expects machine learning candidates, as well as backend and frontend, to use AI tools in technical interviews (June 2025). Source: [Canva engineering blog](https://canva.dev/blog/engineering/yes-you-can-use-ai-in-our-interviews)

### Inferences

**Ranking for the owner**
- More important. model.eval() vs torch.no_grad() (a classic trap: they do different jobs and you usually need both at inference).
- More important. The training loop in five steps, said out loud.
- More important. Inference vs training: what changes in memory, mode and gradients; how you load and run a Hugging Face model.
- Less important. GPU memory fixes, mixed precision, gradient checkpointing (useful for AI engineer roles that self-host models).
- Less important. LoRA in one sentence (it overlaps with the LLM application questions the owner already prepares).
- Can skip for the owner's target roles. Writing attention from scratch, custom CUDA, distributed training (FSDP, DeepSpeed) internals. These are ML research and ML engineer interview content. If a posting is research-heavy, it is likely not a fit anyway.
- Of the owner's 170 postings, 7 name PyTorch or TensorFlow, so this is the smallest of the four gaps.

**What a good answer contains**
- Training loop: model.train(); for each batch: move to device, forward pass, loss, optimizer.zero_grad(), loss.backward(), optimizer.step(); then evaluate with model.eval() inside torch.no_grad() or torch.inference_mode(); save a checkpoint.
- eval vs no_grad: eval changes layer behavior (dropout off, BatchNorm uses stored statistics); no_grad stops recording gradients to save memory and time; inference_mode is the stronger version of no_grad when outputs never go back into training.
- Hugging Face: load tokenizer and model with from_pretrained, put the model on the GPU, call model.eval(), run generate under no_grad or inference_mode, pick dtype (bf16 or fp16) to fit memory. (Not source-checked in this pass beyond the general Hugging Face docs.)
- Honesty: "I have used PyTorch to run and evaluate models and done small fine-tuning; I have not trained large models from scratch."

**Draft "say it in 60 seconds" answers**

More important. "What is the difference between model.eval() and torch.no_grad()?"
> "They do two different jobs, and at inference you normally use both. model.eval() switches layers that behave differently in training: dropout stops dropping values and BatchNorm uses its saved statistics instead of the current batch. It does not turn off gradients. torch.no_grad() stops PyTorch from recording operations for backpropagation, which saves memory and time; it does not change dropout or BatchNorm. torch.inference_mode() is a stronger version of no_grad and can be faster, as long as the outputs never go back into training. So for validation or serving I call model.eval() and run the forward pass inside inference_mode, and I call model.train() again before the next training step."

More important. "Walk me through a training loop."
> "I set the model to training mode with model.train(). For each batch from the DataLoader, I move the inputs and labels to the GPU, run the forward pass to get predictions, and compute the loss. Then I clear old gradients with optimizer.zero_grad(), call loss.backward() so autograd computes the gradient for every parameter, and call optimizer.step() to update the weights. After each epoch I switch to model.eval(), run the validation set inside torch.no_grad(), track the metric, and save a checkpoint if it improved. The common bugs are forgetting zero_grad, so gradients pile up, forgetting eval mode, and having the model and data on different devices."

Less important. "Your model runs out of GPU memory. What do you do?"
> "First I check nothing else is holding the GPU with nvidia-smi. For inference I make sure I am in inference mode so no gradients are stored, and I load the model in bf16 or fp16, or a quantized version, which can halve the memory or better. For training I cut the batch size and use gradient accumulation so the effective batch stays the same, turn on mixed precision, and turn on gradient checkpointing, which saves memory by recomputing some activations at about a fifth more time. For LoRA fine-tuning only small adapter weights are trained, which also helps. I measure after each change, because mixed precision does not always save memory."

**Key terms**
- Tensor: PyTorch's multi-dimensional array, like a NumPy array that can live on a GPU and track gradients.
- Autograd: PyTorch's engine that records operations and computes gradients when you call backward().
- model.eval(): puts layers such as dropout and BatchNorm into evaluation behavior; does not stop gradients.
- torch.no_grad() and torch.inference_mode(): turn off gradient tracking to save memory and time when you only need predictions.
- Gradient accumulation: adding up gradients over several small batches before one update, to act like a bigger batch.
- LoRA: fine-tuning that trains small added weight matrices instead of the whole model.

### Gaps
- No first-hand 2025 or 2026 candidate report was found that says how often LLM application or AI engineer interviews ask PyTorch at all; the contrast with research roles rests on prep guides and question banks.
- Hugging Face from_pretrained, device_map and dtype questions were not checked against current Hugging Face docs (only v4.19 docs, which are dated, were seen).
- No source gave the share of AI engineer loops that include a PyTorch coding exercise.
- TensorFlow questions were not researched; only 7 of 170 postings name PyTorch or TensorFlow together.
