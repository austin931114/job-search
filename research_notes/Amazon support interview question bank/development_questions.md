# Development profile interview questions for AWS Cloud Support Engineer and AWS Support Engineer (Web and Mobile, Developer and Mobile Services, Serverless), 2024 to 2026

## Which development questions do candidates report, with the round, date, location and source?

### Takeaway
Only one first-hand report from 2024 to 2026 names the development profile and lists its questions. A candidate in Taiwan interviewed in March 2025 for "Developer, Mobile, Messaging and Serverless" and was hired. The phone round asked about web basics, REST, HTTP and HTTPS, two API troubleshooting cases, Git, Linux permissions, the Go language and memory leaks. Two follow-ups checked claims on the resume: the name of a Lambda concurrency setting, and the SQL behind an optimization. Every other source gives only scraps. Glassdoor search snippets name HTTP status codes, REST basics, Git commands, Lambda one-liners and log and shell script work, mostly with no profile and no date. No first-hand report from 2024 to 2026 asks about DynamoDB, SQS, SNS, EventBridge, Step Functions, Cognito, Amplify, AppSync, CORS, presigned URLs, SDK retries, idempotency, OAuth, JWT or mobile push.

### Cited Findings

#### How to read the labels
- **A**: first-hand report, AWS cloud support title, development profile named.
- **B**: first-hand report, AWS cloud support or AWS Support Engineer title, with the profile not named or another profile.
- **C**: second-hand, meaning a list compiled from other people, or advice from an employee.
- **Old**: before 2024. Kept only where it adds a question shape not seen in newer reports.
- **Read**: "Full page" means the page text was read here. "Visible part" means the page was read but part of it is paywalled or locked. "Snippet" means only search-engine text was seen. Glassdoor showed a sign-in wall to both the fetch tool and the built-in browser, so every Glassdoor item is a snippet. No sign-in was attempted.

#### Question bank, first-hand reports (A and B)

| # | Paraphrased question | Topic | Round | Year | Location | Profile | Label | Source | Read |
|---|---|---|---|---|---|---|---|---|---|
| 1 | What happens when you type a URL into a browser? | Web basics: DNS, TCP, TLS, HTTP | Phone, 1 hour, an engineer from the team | Interviewed 2025-03, posted 2025-07-05 | Taiwan, video | Developer, Mobile, Messaging and Serverless | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 2 | Explain REST. | REST | Same phone round | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 3 | What is the difference between HTTP and HTTPS? | HTTP, TLS | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 4 | A customer says their API is slow. How do you troubleshoot it? | API troubleshooting, latency | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 5 | A customer's API call returns 200 but they don't get the resource, while your own test of it works. How do you troubleshoot it? | API troubleshooting; works here, fails there | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 6 | How do you undo changes in Git? | Git | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 7 | Which commands show and set permissions on files and folders? Follow-up: what does `chmod 777` mean? | Linux | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 8 | In Go, what is the difference between `make` and `new`? What does `make([]int, 3, 5)` create? What does `new(int)` point to? | Programming language | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 9 | When can a memory leak happen? | Programming fundamentals, memory | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 10 | (Resume follow-up) You wrote that you tuned a Lambda setting to control concurrency. What is the setting called? | Lambda concurrency | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 11 | (Resume follow-up) You wrote that you optimized an aggregation on a table. What was the SQL? | SQL | Same | 2025 | Taiwan | Same | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| 12 | About a dozen one-line technical questions inside a 30-minute behavioral phone screen: DNS, TCP versus UDP, SQL, EC2 and Lambda. Later rounds: work through a log file, shell scripts, and the candidate's own automation project | Mixed basics, Lambda basics, logs, scripting | Phone, then later rounds | 2025 or 2026 (two search texts disagree on place and date) | Seattle or Bengaluru, unclear | Support Engineer I, AWS | B | [Glassdoor, AWS Support Engineer I](https://www.glassdoor.com/Interview/Amazon-Web-Services-Support-Engineer-I-Interview-Questions-EI_IE7470741.0,19_KO20,38.htm) | Snippet |
| 13 | What are the HTTP status codes? (asked next to "How does DNS work?") | HTTP | Not given | Not given | Not given | Cloud Support Engineer II, profile not given | B | [Glassdoor, CSE II](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-II-Interview-Questions-EI_IE6036.0,6_KO7,32.htm) | Snippet |
| 14 | What are HTTP error codes, and how would you handle a server failure? | HTTP, failure handling | Not given | Not given | Not given | Cloud Support Engineer, profile not given | B | [Glassdoor HK, CSE page 13](https://www.glassdoor.com.hk/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP13.htm) | Snippet |
| 15 | Git commands and RESTful APIs, listed as technical round topics | Git, REST | Technical round | Not given | Not given | Profile not given | B | [Glassdoor SG, CSE](https://www.glassdoor.sg/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm) | Snippet |
| 16 | One round on networking basics, firewalls, REST API basics and DNS basics | REST, networking | One round | 2024-05 | Not given | Profile not given | B | [Glassdoor, CSE](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm) | Snippet |
| 17 | Troubleshooting at the HTTP layer, especially slowness | HTTP performance | Not given | Not given | Not given | Profile not given | B | [Glassdoor IN, CSE page 2](https://www.glassdoor.co.in/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm) | Snippet |
| 18 | A customer reports intermittent 5xx errors from a web app on EC2 behind a load balancer. How do you troubleshoot it? | Intermittent 5xx, load balancer | Troubleshooting scenario | Not given | Not given | Profile not given | B | One of the Glassdoor Cloud Support Engineer pages, for example [Glassdoor UK, CSE](https://www.glassdoor.co.uk/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm). The exact page is not confirmed | Snippet |
| 19 | Types of HTTP, and what the HTTP codes mean | HTTP | Not given | Not given | Not given | Cloud Support Network Engineer (networking, not development) | B | [Glassdoor, Cloud Support Network Engineer](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Network-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,37.htm) | Snippet |
| 20 | What happens when you type amazon.com into a browser? Also: describe your troubleshooting process; how would you handle a production-down environment? | Web basics, troubleshooting method, outage handling | Not given | Not given (page updated 2026-10-16) | Probably India (AmbitionBox) | Cloud Support Engineer, AWS, profile not given | B | [AmbitionBox, AWS Cloud Support Engineer](https://www.ambitionbox.com/interviews/amazon-web-services-interview-questions/cloud-support-engineer) | Full page (the answers shown there are AI-written, not the candidates') |
| 21 | OS fundamentals listed as round 2 questions: the Linux boot process, `fork()`, process life cycle, threads, paging and demand paging, virtual memory, thrashing, zombie processes, system calls, CPU scheduling, inodes, how ping and traceroute work, and commands to check CPU and disk | OS and programming fundamentals | Technical round 2 | Posted 2024-11-27 | Not given | AWS Cloud Support Engineer, profile not given | B (the post presents these as round 2 questions but does not say each one was asked) | [Medium, Hetvi Shah](https://medium.com/@hetvishah20/aws-cloud-support-engineer-interview-technical-round-2-11843f968bc8) | Full page |

#### Reports that give the format of the round but no question text

- Blind, 2024-02-08: a candidate invited to a virtual loop for CSE II (L5?) in Developer and Mobile Services was told it has two technical and two behavioral rounds. They asked what the technical rounds cover and guessed networking and Linux. Nobody replied. Source: [Blind](https://www.teamblind.com/post/aws-cloud-support-engineer-dms-interview-4enldpjk), full page.
- Glassdoor, Cape Town, October 2024, no offer: a 4-hour loop with four interviewers. Two were managers, one from another domain and one from the domain applied for ("Linux/serverless/Database"), and two were senior Cloud Support Engineers. The questions were scenario-based troubleshooting. Source: Glassdoor Cloud Support Engineer pages, for example [Glassdoor, CSE](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm). Snippet; the exact page is not confirmed.
- Glassdoor, Serverless area, Cape Town, September 2024: the round on operating systems and networks was harder than the phone round. The candidate was rejected and offered a lower level. Source: Recorded in an earlier pass, [note 27](../../research/27-web-mobile-interview-coverage-2026-12-22.md), from search text. Not re-read in this pass.
- Glassdoor, Berlin, October 2025: recruiter contact, a phone round on the same subjects plus Leadership Principles, then 4 one-hour interviews mixing technical questions, troubleshooting and Leadership Principles. Profile not given. Source: [Glassdoor IN, RVW103896863](https://www.glassdoor.co.in/Interview/Amazon-Web-Services-Interview-E7470741-RVW103896863.htm), snippet.
- Glassdoor, Dublin, January 2025: four rounds, two on technical competencies and two on personal competencies. Glassdoor, Dallas, 2025: an online assessment, then 4 rounds (2 behavioral, 2 technical) on OS, networking and AWS concepts. Neither gives a profile. Source: [Glassdoor, AWS Cloud Support Engineer](https://www.glassdoor.com/Interview/Amazon-Web-Services-Cloud-Support-Engineer-Interview-Questions-EI_IE7470741.0,19_KO20,42.htm), snippets.
- Blind, 2024-06-26: an Amazon employee advised working out which services the target support team handles and preparing for those, for example knowing how CDNs work for CloudFront. Source: [Blind](https://www.teamblind.com/post/aws-cloud-support-interview-loop-35p81ly7), full page.
- Taiwan, campus route, applied October 2021, write-up from 2024: the candidate failed the Security and Deployment profiles and passed Developer and Mobile Services, but describes no questions. Source: [leozzmc blog](https://leozzmc.github.io/en/posts/c0ef3a5f.html), full page.

#### Second-hand list (C)

A Medium post dated 2025-11-24 compiles the questions that people who passed AWS, Azure and Google Cloud support interviews said they were asked repeatedly. It does not say which company or profile asked what. The development-related ones, paraphrased: Source: [Medium, Sadhvi Sharma](https://medium.com/@sadhvisharma763/cloud-support-engineer-cse-most-frequently-asked-interview-questions-3908f8f86c51), full page.
- A Lambda function times out. Walk through your steps.
- API Gateway returns 502 errors. What causes them?
- CloudFront returns 504 errors. What are the possible reasons?
- The application hits AWS throttling errors. What do you do?
- S3 uploads fail with 403 Access Denied. How do you debug it?
- An IAM user gets AccessDenied; a role is not being assumed; cross-account access fails; how do you find which policy denied the action?
- Lambda logs are missing. Where do you check? How do you debug Lambda failures with logs?
- You see repeated 5xx errors, or a sudden spike in latency. What do you check?
- What causes S3 SlowDown errors?
- What happens inside when you curl a website from EC2?

#### Older reports (before 2024), kept for question shapes not seen later

- Blind, 2021-06-12: before an onsite for CSE Developer and Mobile Services, an Amazon employee advised knowing REST versus SOAP, having examples from application or mobile work, and knowing web authentication, SQL versus NoSQL, networking and Linux. Asked about troubleshooting scenarios on application development and performance, they said such scenarios are common in any CSE interview. The same post shows the profile's short name: DMS stands for Developer and Mobile Services. Source: [Blind](https://www.teamblind.com/post/amazon-cloud-support-engineer-dms-6c3xynwd), full page. Adds: REST versus SOAP, web authentication.
- interview.tw, 2022-03-29, Cloud Support Associate, Taiwan: the preview names questions on HTTP and CORS, and on using curl and Postman. Source: [interview.tw](https://interview.tw/c/QOLX), visible part. Adds: CORS, API test tools.
- GeeksforGeeks, July 2022, Cloud Support Associate, Bangalore: a hackathon take-home asked for a Python script that uses a Lambda function to download and upload HTML files with HTTP GET and POST. The interview then covered OS, networking and one basic data structures question. Source: [GeeksforGeeks](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-aws-cloud-support-associates-july-2022/), snippet. Recorded as a topic only.

#### Sources that were checked and left out of the bank
- Vendor lists that present sample questions, not reports: [Interview Kickstart](https://interviewkickstart.com/interview-questions/companies/amazon/cloud-support-engineer-interview-guide) gives "debug a Lambda function that times out intermittently" and "script to filter API Gateway logs for intermittent 5xx" as samples. [Prepfully](https://prepfully.com/interview-guides/aws-cloud-support-engineer.md), full page, labels only three behavioral questions as reported.
- A Glassdoor question about API Gateway returning 502 during traffic surges in a serverless mobile app comes from another employer (BigR.io) and reads like a certification practice question. Source: [Glassdoor AU, QTN_7085569](https://www.glassdoor.com.au/Interview/A-company-runs-a-serverless-mobile-app-that-uses-Amazon-API-Gateway-AWS-Lambda-functions-Amazon-Cognito-and-Amazon-Dynam-QTN_7085569.htm), snippet.
- An Amazon "Support Engineer" campus report from Chennai, November 2024, is for an Amazon job outside AWS Support Engineering. It is used only in the coding section below. Source: [Medium, Tharani](https://medium.com/@tharaniarumugam05/amazon-interview-experience-support-engineer-nov-2024-a4e81ba93e3f), full page.

### Inferences
- In the development profile, the phone round tests general web and API basics and one programming language, picked from what the candidate claims to know. In the one detailed report, AWS service questions came up only as checks on the resume (rows 10 and 11). This rests on one report.
- HTTP status codes and REST basics come up across profiles (rows 13 to 17 and 19), so they are safe to expect in any area.
- Lambda, API Gateway, CloudFront, S3 and IAM troubleshooting cases match what the job asks for and appear in the second-hand list. No first-hand development-profile report from 2024 to 2026 confirms them, so treat them as likely, not as reported.

### Gaps
- No interview report was found under the current title "Support Engineer II, AWS Support Engineering". The posting exists ([amazon.jobs 10602405](https://www.amazon.jobs/en/jobs/10602405/support-engineer-ii-aws-support-engineering)), but searches returned no write-ups of its loop.
- No report from a US L5 candidate in the development profile gives question text.
- Glassdoor showed a sign-in wall, so whole reviews could not be read. The built-in browser refused Reddit. YouTube "my interview" videos were found, for example [one video](https://www.youtube.com/watch?v=twaGsgiPqRw), but their transcripts were not read. Most interview.tw reports are paywalled. AmbitionBox had only general questions for this title.
- No first-hand report from 2024 to 2026 was found on DynamoDB, SQS, SNS, EventBridge, Step Functions, Cognito, Amplify, AppSync, S3 presigned URLs, CORS, CloudFront errors, IAM for applications, SDK retries and backoff, idempotency, OAuth, JWT or mobile push. Finding none is not proof that they are not asked.

## Which reported questions take the three shapes: partial failure, intermittent failure, and works here but fails there?

### Takeaway
One first-hand development-profile question has the "works here, fails there" shape: a call returns 200 for the customer without the resource, while the engineer's own test works. One Glassdoor snippet has the intermittent shape: intermittent 5xx errors from a web app behind a load balancer. No reported question has the partial failure shape. The closest are "how would you handle a server failure" and "how would you handle a production-down environment", which ask about recovery but not about state left halfway.

### Cited Findings

| Shape | Reported question | Year, profile | Label | Source | Read |
|---|---|---|---|---|---|
| Works here, fails there | The customer's API call returns 200 but the resource never arrives, while your own test works | 2025, Developer, Mobile, Messaging and Serverless | A | [interview.tw](https://interview.tw/c/QOLX) | Visible part |
| Works here, fails there (weak) | Cross-account access fails; an IAM role is not assumed; S3 uploads fail with 403 | 2025 list, no profile | C | [Medium, Sadhvi Sharma](https://medium.com/@sadhvisharma763/cloud-support-engineer-cse-most-frequently-asked-interview-questions-3908f8f86c51) | Full page |
| Intermittent | A customer reports intermittent 5xx errors from a web app on EC2 behind a load balancer | Date and profile not given | B | Glassdoor Cloud Support Engineer pages, exact page not confirmed, for example [Glassdoor UK](https://www.glassdoor.co.uk/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29.htm) | Snippet |
| Intermittent (weak) | The application hits AWS throttling errors; repeated 5xx errors; a sudden latency spike | 2025 list, no profile | C | [Medium, Sadhvi Sharma](https://medium.com/@sadhvisharma763/cloud-support-engineer-cse-most-frequently-asked-interview-questions-3908f8f86c51) | Full page |
| Slow, not broken | The customer's API is slow; troubleshooting at the HTTP layer, especially slowness | 2025 (A); date not given (B) | A, B | [interview.tw](https://interview.tw/c/QOLX); [Glassdoor IN, CSE page 2](https://www.glassdoor.co.in/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP2.htm) | Visible part; snippet |
| Partial failure (closest) | What are HTTP error codes, and how would you handle a server failure? | Date and profile not given | B | [Glassdoor HK, CSE page 13](https://www.glassdoor.com.hk/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP13.htm) | Snippet |
| Partial failure (closest) | How would you handle a production-down environment? | Date and profile not given | B | [AmbitionBox](https://www.ambitionbox.com/interviews/amazon-web-services-interview-questions/cloud-support-engineer) | Full page |

### Inferences
- The "200 but no resource" case is the clearest reported "works here, fails there" question in this profile. Possible causes to practice: a different account, Region, stage or endpoint; caching; an API that returns 200 with an error in the body; and differences in headers or auth between the two callers. These come from general knowledge, not from the report.
- The slow-API question turns into an intermittent one if the interviewer adds that only some requests are slow. Practicing both versions of that one case covers two shapes at once.
- None of the public reports found here asks about partial failure in application services, for example a Step Functions run that stops halfway, a batch of SQS messages that partly fails, or a write that reached DynamoDB but not the next step. This shape has to be prepared from documentation, not from reports.

### Gaps
- No reported question in the development profile asks about Lambda failing only some of the time, retries that double-process, or a deployment that leaves some of the stack updated and some not.
- The intermittent 5xx question could not be tied to a date, place or profile.

## What coding or scripting is asked in this profile (language, difficulty, format)?

### Takeaway
In the one detailed development-profile report (2025), the recruiter and interviewers said several times that the job does not involve writing code. The programming questions were spoken questions about concepts in the candidate's chosen language (Go), not live coding. An AWS Support Engineer I report from 2025 or 2026 adds working through a log file and shell scripts. No live LeetCode-style coding was reported for AWS cloud support in 2024 to 2026. Amazon "Support Engineer" jobs outside AWS do have live data structures coding, so it is worth confirming which job family an "Amazon Support Engineer" report comes from.

### Cited Findings
- Development profile, Taiwan, 2025: the language questions were conceptual (`make` versus `new`, slice length and capacity, what a pointer from `new` points to, when memory leaks happen). The report says HR and the interviewers stressed several times that the role does not write code, and that the language questions check basic understanding and communication. Source: [interview.tw](https://interview.tw/c/QOLX), visible part.
- The same report's online assessment was all multiple choice: scenarios on what to do first when a customer reports a problem, and theory based on the chosen domain (normalization, ACID, RESTful APIs, HTTP and HTTPS). Topics only. Source: [interview.tw](https://interview.tw/c/QOLX), visible part.
- AWS Support Engineer I, 2025 or 2026: after the phone round, a log file to work through, shell scripts, and the candidate's own automation project. Source: [Glassdoor, AWS Support Engineer I](https://www.glassdoor.com/Interview/Amazon-Web-Services-Support-Engineer-I-Interview-Questions-EI_IE7470741.0,19_KO20,38.htm), snippet.
- Blind, CSE I Analytics, about 2022 (old): an Amazon commenter said no LeetCode is required for CSE roles, and described the technical rounds as basics plus a little depth on the basics. Source: [Blind](https://www.teamblind.com/post/AWS-Cloud-support-engineer-I---analytics-interview-preparation-gm17OnQf), snippet.
- Cloud Support Associate, Bangalore, 2022 (old): a take-home Python script built on Lambda that fetched and posted HTML over HTTP. Source: [GeeksforGeeks](https://www.geeksforgeeks.org/interview-experiences/amazon-interview-experience-for-aws-cloud-support-associates-july-2022/), snippet.
- Not AWS Support Engineering: an Amazon Support Engineer campus drive in Chennai, November 2024, had live coding in a shared editor, two rounds of easy data structures problems (counting a character in a string, reordering an array by index, a missing number, a loop in a linked list), plus SQL `WHERE` and `DISTINCT`, Linux search and edit commands, deadlock and CPU scheduling. Source: [Medium, Tharani](https://medium.com/@tharaniarumugam05/amazon-interview-experience-support-engineer-nov-2024-a4e81ba93e3f), full page.

### Inferences
- For the development profile, prepare to explain code and language concepts out loud in one language you choose, to read logs, and to read or write short shell or Python scripts. Spoken explanation matters more than solving algorithms under time pressure. This rests on one development-profile report and one Support Engineer I snippet.

### Gaps
- No 2024 to 2026 report says whether the L5 development-profile loop uses a shared editor, a written exercise or a script to fix.
- No report names the language the interviewers prefer. In the one detailed report, the candidate chose it.

## How often does each topic appear? (distinct reports per topic)

### Takeaway
The counts are small and thin. Web and HTTP basics, REST, and API troubleshooting are the only development topics with more than one first-hand report. Lambda appears in two first-hand reports, both shallow (one resume follow-up, one one-liner). Most named AWS application services have no first-hand report at all.

### Cited Findings

Counting rules: one report counts once per topic, however many questions it asked on it. "First-hand, 2024 to 2026" counts labels A and B with a known date. Glassdoor items with no date go in their own column. Sources are the rows and bullets above.

| Topic | First-hand, 2024 to 2026 | First-hand, date not given | Second-hand (C) | Older than 2024 | Years seen |
|---|---|---|---|---|---|
| HTTP basics, status codes, HTTP versus HTTPS | 1 (interview.tw) | 3 (Glassdoor CSE II, HK, Network Engineer) | 1 (repeated 5xx) | 1 (interview.tw 2022, Associate) | 2025; 2022 |
| REST and API basics | 2 (interview.tw; Glassdoor 2024-05) | 1 (Glassdoor SG) | 0 | 1 (Blind 2021, REST versus SOAP) | 2024, 2025; 2021 |
| What happens when you type a URL | 1 (interview.tw) | 1 (AmbitionBox) | 1 (curl a website from EC2) | 0 | 2025 |
| API troubleshooting: slow, or 200 without the resource | 1 (interview.tw, 2 questions) | 1 (Glassdoor IN, HTTP slowness) | 1 (latency spike) | 0 | 2025 |
| Lambda (concurrency, basics, timeout, logs) | 2 (interview.tw follow-up; Support Engineer I one-liner) | 0 | 1 | 1 (GFG 2022 take-home) | 2025, 2025 or 2026; 2022 |
| API Gateway (4xx, 5xx, 502, 504, throttling, authorizers, stages) | 0 | 0 | 1 (502) | 0 | none first-hand |
| CloudFront and CDN | 0 | 0 | 2 (504 errors; Blind 2024 advice) | 0 | none first-hand |
| S3 for web apps (403, SlowDown, presigned URLs, static hosting) | 0 | 0 | 1 (403, SlowDown) | 0 | none first-hand |
| IAM for applications (AccessDenied, roles, cross-account) | 0 | 0 | 1 | 0 | none first-hand |
| Throttling, SDK retries, backoff | 0 | 0 | 1 (throttling errors) | 0 | none first-hand |
| CORS | 0 | 0 | 0 | 1 (interview.tw 2022, Associate) | 2022 |
| Web authentication, OAuth, JWT | 0 | 0 | 0 | 1 (Blind 2021 advice) | 2021 |
| DynamoDB, SQS, SNS, EventBridge, Step Functions, Cognito, Amplify, AppSync, mobile push, idempotency | 0 each | 0 each | 0 each | 0 each | none |
| SQL and databases | 2 (interview.tw follow-up; Support Engineer I) | 0 | 0 | 1 (Blind 2021, SQL versus NoSQL) | 2025, 2025 or 2026; 2021 |
| Git | 1 (interview.tw) | 1 (Glassdoor SG) | 0 | 0 | 2025 |
| Linux commands and permissions | 2 (interview.tw; Medium round 2 list) | 0 | 0 | 0 | 2024, 2025 |
| Programming language concepts (Go) | 1 (interview.tw) | 0 | 0 | 0 | 2025 |
| OS and programming fundamentals (memory, threads, processes) | 2 (interview.tw memory leak; Medium round 2 list) | 0 | 0 | 0 | 2024, 2025 |
| Log reading and scripting | 1 (Support Engineer I) | 0 | 0 | 1 (GFG 2022 take-home) | 2025 or 2026; 2022 |
| General troubleshooting cases (intermittent 5xx, scenario rounds, production down, troubleshooting method) | 1 (Cape Town 2024-10) | 2 (intermittent 5xx; AmbitionBox) | 1 | 0 | 2024 |

### Inferences
- Measured by reports, the safest development topics are HTTP, REST, the browser request path and API troubleshooting cases, then one programming language, Git, Linux permissions and SQL. AWS service depth is backed mainly by the job posting and second-hand lists, not by counted reports.

### Gaps
- The counts cannot be weighted by how often each topic really comes up, because most Glassdoor reviews could not be read in full and the search engine shows only fragments.

## What follow-up questions did interviewers ask after the opening question?

### Takeaway
The only follow-up chains on record come from the 2025 development-profile report. They check that resume claims are real by asking for exact names and exact syntax, and they go one or two steps deeper on a language or Linux basic. Another cloud support report from 2024 describes questions on network basics that kept going deeper until the candidate could not answer.

### Cited Findings
1. Resume says "tuned a Lambda setting to control concurrency", then: "What is that setting called?" The candidate read this as a check that the experience was real. Source: [interview.tw](https://interview.tw/c/QOLX), 2025, development profile, visible part.
2. Resume says "optimized an aggregation on a table", then: "Write the SQL you used." Source: [interview.tw](https://interview.tw/c/QOLX), 2025, visible part.
3. "What is the difference between `make` and `new` in Go?", then "What does `make([]int, 3, 5)` give you?", then "What does `new(int)` point to?" Source: [interview.tw](https://interview.tw/c/QOLX), 2025, visible part.
4. "Which commands show and set file permissions?", then "What does `chmod 777` mean?" Source: [interview.tw](https://interview.tw/c/QOLX), 2025, visible part.
5. "What are HTTP error codes?", then "How would you handle a server failure?" The snippet does not make clear whether this was one chain or two separate questions. Source: [Glassdoor HK, CSE page 13](https://www.glassdoor.com.hk/Interview/Amazon-Cloud-Support-Engineer-Interview-Questions-EI_IE6036.0,6_KO7,29_IP13.htm), date not given, snippet.
6. Round sequence, not a single chain: about a dozen one-line questions, then a log file, then shell scripts, then the candidate's own automation project. Source: [Glassdoor, AWS Support Engineer I](https://www.glassdoor.com/Interview/Amazon-Web-Services-Support-Engineer-I-Interview-Questions-EI_IE7470741.0,19_KO20,38.htm), 2025 or 2026, snippet.
7. Pattern: network basics asked deeper and deeper until the candidate could not go on. Cloud support, Taiwan, June 2024, hired. Source: Recorded in an earlier pass, [note 27](../../research/27-web-mobile-interview-coverage-2026-12-22.md), from [GoodJob](https://www.goodjob.life/experiences/6956558e8814aca60b5d6dac). Not re-read in this pass.
8. Not AWS Support Engineering: count a character in a string in O(N), then "can you do it in fewer steps?", then "treat upper and lower case as the same". Source: [Medium, Tharani](https://medium.com/@tharaniarumugam05/amazon-interview-experience-support-engineer-nov-2024-a4e81ba93e3f), Amazon Support Engineer campus drive, 2024-11, full page.

### Inferences
- Every AWS service, setting and number on the resume can become a follow-up asking for its exact name, for example which of Lambda's concurrency controls was used and what it is called. Prepare a one-line exact answer for each claim on the resume.
- The opening question tends to be a basic one (the browser request path, REST, HTTP), and the follow-ups go deeper on the same thread instead of switching topics. This rests on two reports (items 3, 4 and 7).

### Gaps
- No reported chain starts from a troubleshooting case and lists the interviewer's next questions, for example "the logs show nothing, now what?". Those chains are not in any public source found here.
