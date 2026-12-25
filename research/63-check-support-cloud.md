# Fact check and missing topics: cloud support, technical support, AWS support (2026-12-24)

This report covers six areas of the study site: net, linux, web, aws, trouble and customer. Part 1 lists wrong facts. Part 2 lists missing topics. The texts were read at commit `1059107c`, and the texts added later that day at `f31af2b5`. The line numbers were checked again at `00663b61`. Paths start at `site/data/`.

**Status:** the 14 errors of Part 1 were corrected on the site on the same day, in commit `9862ad0f`. "Now" and the line numbers show the texts from before. The two must-have topics of Part 2 were added on the same day, in commits `5ab4ade4` and `c4ee03c7`. Numbers 3 and 4 followed later that day, as one follow-up each, and numbers 5 to 10 in commit `f0b0ae2a`. The 11 small additions in the table "one follow-up or one line in an answer that exists" came last, in commit `e20d2793`. Three points from "AWS's own pages disagree" and from the list of thin topics came later that day: the word gp3 says to set the IOPS and the throughput yourself when you change a volume from gp2, DevOps Guru takes no new customers since October 29, 2026, and `network#ike` names the policy-based VPN. Only the four points under "Not confirmed" stay open, because no official page settles them.

**Corrected date:** the first version of this report dated a review on the slow LAMP server to late 2025. It is from December 3, 2021.

**Corrected evidence:** the first version said that several reviews for technical support engineers at Verkada ask about VLANs. Three new searches show the question only for an intern in technical support, without a sure date, and "two computers can't ping each other" for a solutions engineer. Number 5 says it right now.

The number 63 stands twice in this folder. `63-cloud-support-specialties-2026-12-24.md` is another report. It lists the gaps of the special areas of AWS support, which are not repeated here.

## Result

- **No answer is badly wrong.** There are 14 errors: 2 medium, 12 low.
- **No quiz question has a wrong answer key.** All 771 questions of the six areas were read.
- **Two topics were missing that candidates should know:** a slow LAMP server with Nginx, and a Java app that hangs. Both are on the site now.
- 8 more topics were thin, and 11 need one follow-up or one line. All of them are on the site now.
- 1,376 facts were compared with an official page or with a command. On 4 points AWS's own pages disagree.

## Part 1: facts to correct

"Serious" means: what happens if a candidate says this in an interview. "Place" is the position in the plan for the technical round of AWS support, when all 376 questions are shown.

### Medium

**1. A cloned Elastic Beanstalk environment** (`interview/web-topics-3.js:352`, topic `web#eb`, place 193; also `t/cicd.js:472`, word Platform branch, and `q/cicd.js:366`, explanation of `cicd-12`)

- **Now, `web#eb`:** "Move to a supported branch: test it in a cloned environment, then swap the addresses."
- **Now, the word:** "Move off a retired branch with a cloned environment and a blue/green URL swap."
- **Now, `cicd-12`:** "Suggest moving to a supported branch, tested in a cloned environment, with a blue/green URL swap."
- **Correct:** "Move to a supported branch: create a new environment on that branch, deploy and test the app there, then swap the addresses. A clone doesn't help, because it stays on the same branch."
- **Checked:** AWS says "You can only clone an environment to a different platform version of the same platform branch." Sources: [clone](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.managing.clone.html), [change the branch](https://docs.aws.amazon.com/elasticbeanstalk/latest/dg/using-features.platform.upgrade.html). AWS also allows a change of the branch in place, after a test in another environment.
- **Serious:** medium. It is typical work in the area Deployment, and the advice leaves the customer on the retired branch. The marked answer of `cicd-12` is right.

**2. CloudTrail events older than 90 days** (`interview/web-topics-3.js:1160`, topic `web#trail`)

- **Now:** "Data events, such as reading a file in S3, and anything older than 90 days. For those, set up a trail or an event data store."
- **Correct:** "Data events, such as reading a file in S3, and anything older than 90 days. For those, set up a trail. An event data store (CloudTrail Lake) is only for customers who already use it: it has taken no new ones since May 31, 2026."
- **Checked:** [AWS on CloudTrail Lake](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-lake-service-availability-change.html).
- **Serious:** medium. A new customer can't follow the advice. The site has it right in `guide/changes.js:453` and `media.js:135`.

### Low

**3. NAT gateway and fragments** (`interview/network-topics-1.js:1265`, topic `network#natgw`, place 104)

- **Now:** "Large pings fail behind it, for example `ping -s 10000 example.com`, because it does not pass on fragments. Normal TCP traffic is not affected. An app that must send fragments needs a NAT instance."
- **Correct:** "Large pings fail behind it, for example `ping -s 10000 example.com`, because it drops fragments of ICMP and TCP. Fragments of UDP pass. Normal TCP traffic is not affected. An app that must send TCP in fragments needs a NAT instance."
- **Checked:** [AWS, NAT gateways and NAT instances](https://docs.aws.amazon.com/vpc/latest/userguide/vpc-nat-comparison.html), [troubleshooting](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-troubleshooting.html).
- **Serious:** low to medium. With UDP, for example a VPN or large DNS answers, the candidate would blame the wrong part. The quiz has it right (`q/chains-base.js:116`).

**4. `last -x` on new systems** (`interview/linux-scenarios.js:110`, case `linux#sc-restarted`, also lines 106 and 116; `interview/linux-topics-4.js:104`, topic `linux#reboots`, place 205)

- **Now, line 110:** "Check it in a second place." with the command `last -x reboot shutdown | head`
- **Now, topic:** `last -x reboot shutdown | head     # a reboot with no shutdown before it: not clean`
- **Correct:** keep the command and add: "Ubuntu 26.04 and Debian 13 come without `last`. The package `wtmpdb` brings it back, but it may not know older restarts. `journalctl --list-boots` needs no extra package."
- **Checked:** run. Ubuntu 26.04 has no `last`, and the package `wtmpdb` brings it. Amazon Linux 2023 has it. The package keeps its own list, and takes over the old file `/var/log/wtmp` only if there is one (read in the Debian package). Source: [Debian 13 release notes](https://www.debian.org/releases/trixie/release-notes/issues.en.html).
- **Serious:** low to medium. In a live Linux round the command isn't there. The site says it right in `interview/linux-review.js:143` and `interview/linux-practice.js:129`.

**5. `nice` and other services** (`interview/linux-topics-1.js:501`, topic `linux#load`, place 47)

- **Now:** "Start it with a lower priority, `nice -n 19 COMMAND`, so other work gets the CPU first."
- **Correct:** "Start it with a lower priority, `nice -n 19 COMMAND`. That puts it behind the other programs of the same session. Against a separate service, such as the web app, it may change nothing. Then use a low weight: `sudo systemd-run -p CPUWeight=5 COMMAND`." The rest can stay.
- **Checked:** run on one CPU of Ubuntu 26.04. Between two groups, `nice -n 19` had no effect (2.23 against 2.34 million loops). Inside one group it did (0.07 against 4.93 million). Source: [sched(7)](https://man7.org/linux/man-pages/man7/sched.7.html).
- **Serious:** low to medium. `nice` is the usual first answer, and the follow-up about a service is likely. The quiz has it right (`os-18`). The table in `interview/linux-topics-4.js:203` names `nice` without the limit, too.

**6. The log line after a crash of a Lambda function** (`interview/web-topics-2.js:145`, topic `web#api-codes`)

- **Now:** "A crash gives a 502 too. The execution log then says \"Execution failed due to configuration error\"."
- **Correct:** "A crash gives a 502 too. The execution log tells the two apart: \"Execution failed due to configuration error\" is an answer with the wrong shape, and \"Lambda execution failed with status 200 due to customer function error\" is a crash."
- **Checked:** [AWS re:Post](https://repost.aws/knowledge-center/malformed-502-api-gateway) shows both lines.
- **Serious:** low to medium. The line decides where to search next.

**7. A service that systemd has given up on** (`interview/linux-scenarios.js:578`, simulation `linux#sim-502`, and `:272`, case `linux#sc-service`)

- **Now, line 578:** "systemd had given up after 5 starts, so it needs `reset-failed` first. The shop is back."
- **Now, line 272:** "Correct the cause and start it again. After too many failed starts, run `sudo systemctl reset-failed NAME` first."
- **Correct, line 578:** "systemd had given up after 5 starts within 10 seconds. `reset-failed` clears the counter, so you can start it again at once. The shop is back."
- **Correct, line 272:** "Correct the cause and start it again. If systemd says that it was started too often, wait 10 seconds, or run `sudo systemctl reset-failed NAME` first."
- **Checked:** run on Ubuntu 26.04. A start right after the limit fails. A start 11 seconds later works without `reset-failed`. Source: [systemd.unit(5)](https://man7.org/linux/man-pages/man5/systemd.unit.5.html).
- **Serious:** low. The command does no harm, but "needs" is wrong.

**8. ENA Express** (`interview/network-topics-3.js:468`, topic `network#iperf`, place 175)

- **Now:** "ENA Express between supported instances in the same zone allows up to 25."
- **Correct:** "ENA Express between supported instances in the same Region allows up to 25. A few Regions support it only inside one zone."
- **Checked:** [AWS on ENA Express](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ena-express.html). The page that the site cites, [network bandwidth](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html), still says "same Availability Zone".
- **Serious:** low. The site contradicts itself, because the quiz question `nd-60` says Region.

**9. The metric for errors of the load balancer** (`q/deployops.js:504`, explanation of `dops-15`)

- **Now:** "The load balancer counts only the 502, 503 and 504 that it makes itself in HTTPCode_ELB_5XX_Count."
- **Correct:** "In HTTPCode_ELB_5XX_Count, the load balancer counts every 5XX that it makes itself, most often 502, 503 and 504."
- **Checked:** [metrics](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-metrics.html), [list of codes](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html): also 500, 501, 505, 507, 561 and 562.
- **Serious:** low. The marked answer is right.

**10. What a Lambda function must return** (`t/serverless.js:240`, word `proxy-integration`)

- **Now:** "The response needs a statusCode, optional headers, and a body that is a string. Anything else gives 502."
- **Correct:** "On a REST API, the response needs a statusCode, optional headers, and a body that is a string. Anything else gives 502. An HTTP API with format 2.0 is less strict: valid JSON without a statusCode counts as a 200."
- **Checked:** [AWS on HTTP APIs and Lambda](https://docs.aws.amazon.com/apigateway/latest/developerguide/http-api-develop-integrations-lambda.html).
- **Serious:** low.

**11. Two writers in a DynamoDB global table** (`interview/web-topics-3.js:565`, topic `web#ddb-throttle`, place 125)

- **Now:** "This lock doesn't protect across the Regions of a global table."
- **Correct:** "In a global table with the default setting, this lock doesn't protect across Regions. With multi-Region strong consistency it does."
- **Checked:** [strong](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/global-tables-mrsc.html), [default](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/global-tables-mrec.html).
- **Serious:** low.

**12. Device Farm and a VPC** (`interview/web-topics-3.js:710`, topic `web#devicefarm`)

- **Now:** "If the server is in a VPC, your private network on AWS, connect Device Farm to that VPC."
- **Correct:** "If the server is in a VPC, your private network on AWS, Device Farm can join that VPC, but only with private devices, which AWS sets up on request, or with virtual devices." The rest can stay. It is the way for the shared public phones.
- **Checked:** [AWS on Device Farm and VPCs](https://docs.aws.amazon.com/devicefarm/latest/developerguide/vpc-eni.html).
- **Serious:** low. It counts only for the area Web and Mobile.

**13. A CloudWatch alarm that opens an incident** (`guide/support-chains-deploy.js:114`, section `sup-chd-auto`, place 163)

- **Now:** "a CloudWatch alarm can act directly: stop, terminate, reboot or recover the instance, notify through SNS, or open an OpsItem or an incident."
- **Correct:** "a CloudWatch alarm can act directly: stop, terminate, reboot or recover the instance, notify through SNS, or open an OpsItem. It opens an incident only in accounts that already use Incident Manager, which has taken no new customers since November 7, 2025."
- **Checked:** [AWS on Incident Manager](https://docs.aws.amazon.com/incident-manager/latest/userguide/incident-manager-availability-change.html).
- **Serious:** low.

**14. The key exchange in OpenSSH** (`interview/linux-topics-2.js:361`, topic `linux#pubkey`, place 156, and `t/linux.js:14`, word SSH)

- **Now, topic:** "OpenSSH 10.0 (April 2025) dropped DSA keys and uses a post-quantum key exchange by default"
- **Now, word:** "OpenSSH 10.0 (April 2025) uses a post-quantum key exchange by default, one meant to resist future quantum computers, and dropped DSA keys."
- **Correct:** "OpenSSH 10.0 (April 2025) dropped DSA keys. A post-quantum key exchange has been the default since 9.0 (April 2022)." The explanation in brackets can stay.
- **Checked:** [OpenSSH](https://www.openssh.com/pq.html). Version 10.0 only changed the method.
- **Serious:** low.

### AWS's own pages disagree

- **From gp2 to gp3** (`t/aws-core.js:1218` and `:1220`, word gp3): "They must provision at least 6,144 IOPS on gp3." The [EBS guide](https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modify-volume.html) says that without a value AWS sets the old performance or the gp3 baseline, whichever is higher. The [API page](https://docs.aws.amazon.com/AWSEC2/latest/APIReference/API_ModifyVolume.html) says that the default is 3,000. The site's advice is the safe one under both. "Set the IOPS yourself, because AWS's pages disagree on the default" would be exact. A test volume would settle it.
- **End of DevOps Guru** (`guide/changes.js:460`): September 29, 2027 in the [list of AWS](https://docs.aws.amazon.com/general/latest/gr/sunset_services.html), September 30 on the [page of the service](https://docs.aws.amazon.com/devops-guru/latest/userguide/devops-guru-end-of-support.html). The site doesn't say that new customers are shut out since October 29, 2026.
- **How a customer gets the 5-minute answer** (`guide/support.js:147`): the [FAQ](https://aws.amazon.com/premiumsupport/faqs/) says the same as the site, "service Incident Detection and Response, category Active Incident". The [guide](https://docs.aws.amazon.com/awssupport/latest/user/uo-gs-incident-response.html) says to choose the affected service.
- **ENA Express:** see number 8.

### Not confirmed

**Second try on December 24, 2026.** Many pages that refuse a script opened for another reader, so most points are settled.

- **Corrected: reboot of a Multi-AZ database** (task `sup-w03`). The good answer said that a reboot with failover shortens the outage. [AWS](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_RebootInstance.html) doesn't say that. It says that an outage occurs both ways, that a failover stops the database abruptly, and that transactions should be stopped before it. The answer now says that a reboot is a short outage, also on Multi-AZ, and a longer one when the database is busy.
- **Confirmed: GitLab** and a blocked address. [GitLab](https://docs.gitlab.com/user/group/access_and_permissions/) says that an IP restriction can be the reason when a user sees a 404 error.
- **Confirmed: the numbers from GitLab's handbook.** Its text files say "at least 3 specific pain points" ([Solutions Architects](https://handbook.gitlab.com/handbook/solutions-architects/)), 30 to 60 minutes for a demonstration ([workshops](https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/workshops/)), follow up "within 24/48 hours" ([objections](https://handbook.gitlab.com/handbook/solutions-architects/sa-practices/effective-objection-handling-practice/)), and that questions and a demo in one call are "suboptimal" ([sales plays](https://handbook.gitlab.com/handbook/solutions-architects/playbooks/sales-plays/)).
- **Still open: 503 from an HTTP API** when Lambda throttles (`web#lam-conc`, `web#apigw-throttle`, `guide/support-deploy.js`): no AWS page says it. The number comes from a public test.

### Looks wrong, but is right

Nobody needs to check these again: S3 serves 11,000 reads per second for each prefix (since November 20, 2026). macOS 27 no longer takes the old update commands. Microsoft 365 E3 costs 39 dollars and E5 60. Amazon Linux 2027 is a preview since September 3, 2026. SnapStart works with container images since September 2026. On x86-64, the number of a system call goes in `eax` (`interview/linux-topics-3.js:194`): the [manual page](https://man7.org/linux/man-pages/man2/syscall.2.html) said `rax` until [May 2025](https://git.kernel.org/pub/scm/docs/man-pages/man-pages.git/log/man/man2/syscall.2), and the first version of this report listed it as an error by mistake.

## Part 2: missing topics

**How the evidence was read**

- **Reports in the repository:** 899 rows for cloud support and technical support in `research_notes/Asked questions by job/`. A script compared 715 different questions with the answer they lead to. 318 answers lacked a key word of the question and were looked at. About 10 lacked the answer itself.
- **New reports:** 203 interview pages of PracHub. They are second-hand and edited with AI, so one of them alone is weak evidence. Glassdoor refuses automated readers. Its reviews were only seen in the text that a search engine shows.
- **Postings:** 139 support postings from 56 employers, open in December 2026. 16 are from AWS.

**What the ranks mean.** Must have: candidates for these jobs report it, and without it one question fails. Useful: some evidence, or only for one kind of employer. Skip: no report, trivia, or another job.

`research/64-check-developer-data.md` has the gaps of the developer side. They are not repeated here.

### Must have

**1. Done: a web server with PHP and a database is slow (LAMP), and how Nginx works.** The new question is `web#lamp`, in the topic CPU, memory and load (area `linux`). With 3 reports it stands at place 111 for AWS support, and at place 148 for software support.

- **On the site before:** nothing on LAMP, PHP workers or the times in the Nginx log. Searched: LAMP, PHP-FPM, Apache workers, worker process, slow query log, request time. `web#web-servers` explains the errors of Nginx, not a slow page. `sup-osbasics` covers the slow machine, `db#slowcase` the slow database.
- **Reports:** three for AWS cloud support. Two ask how to troubleshoot a slow LAMP server: [August 31, 2021](https://static.glassdoor.fr/Interview/cloud-support-interview-questions-SRCH_KO0,13_IP937.htm) and [December 14, 2023](https://www.glassdoor.com.au/Interview/Amazon-Interview-E6036-RVW82591037.htm). The third, from [December 3, 2021](https://www.glassdoor.com/Interview/Amazon-Interview-RVW56157133.htm), calls it "definitely a hot one" and advises to learn how Nginx works. All three were seen as search text only. I found no newer report that names LAMP.
- **Explanation:** LAMP means Linux, Apache, MySQL and PHP. Look at the machine first: CPU, memory, disk. Then ask the web server for a plain file and for a PHP page. If the file is fast and the page is slow, the time goes into PHP or the database. A PHP worker handles one request at a time. If all workers are busy, new requests wait in line, and a few slow queries are enough for that. Nginx itself stays fast: a master process reads the settings, and a few worker processes each handle many connections, because they react to events. In the Nginx log, `$request_time` is the whole request and `$upstream_response_time` is the app's part. Both high: the app. Only the first high: the client or the network. Then the slow logs of PHP and of the database name the script or the query. Don't just raise the number of workers. First find out what they wait for.
- **Checked:** run as a full LAMP server on Amazon Linux 2023, with Apache 2.4.72, Nginx 1.30.8, PHP 8.6.1, MariaDB 10.11 and five PHP workers. The slow page runs a query over 2.5 million rows. With 20 requests for it at once, a plain file took less than 1 ms, but a PHP page that does nothing took 5.8 seconds, and 15 requests stood in line. PHP's slow log named the file and the line, and the database's slow log named the query. With an index, the page took less than a millisecond. In the older setup, where Apache runs PHP inside its own processes (`mod_php`), even the plain file took 5.3 seconds. Sources: [Nginx guide](https://nginx.org/en/docs/beginners_guide.html), [request time](https://nginx.org/en/docs/http/ngx_http_log_module.html), [upstream time](https://nginx.org/en/docs/http/ngx_http_upstream_module.html), [PHP workers and slow log](https://www.php.net/manual/en/install.fpm.configuration.php), [Apache workers](https://httpd.apache.org/docs/2.4/mod/mpm_common.html).

**2. Done: a Java app hangs or runs out of memory.** The new question is `linux#java`, in the topic CPU, memory and load (area `linux`). With 4 reports it stands at place 4 for software support, and at place 286 for AWS support. Must have for support at software companies, useful for AWS support.

- **On the site before:** no question. Searched: thread dump, heap dump, jstack, jcmd, garbage collection, OutOfMemoryError, JVM. `jstack` stands once in a quiz explanation (`q/customers.js:264`), and "Java heap space" only for Spark and in the area code. `linux#strace` explains a hung process, but for a Java app it mostly shows threads that wait.
- **Reports:** Wiz, senior support engineer, June 2025, [a Linux server that runs a Java application is slow](https://static-pc.glassdoor.fr/Entretien/senior-support-engineer-questions-entretien-d-embauche-SRCH_KO0,23_IP50.htm). Glassdoor, senior support engineer, no date, ["How would you troubleshoot a hang issue in a Java application?"](https://clear.glassdoor.nl/Interview/senior-support-engineer-interview-questions-SRCH_KO0,23_IP86.htm). Confluent, technical support engineer, [thread dumps and heap dumps](https://www.glassdoor.com.au/Interview/Confluent-Technical-Support-Engineer-Interview-Questions-EI_IE1048428.0,9_KO10,36.htm). PracHub, [Atlassian, senior product support engineer, 2024](https://prachub.com/interview-experiences/atlassian-senior-product-support-engineer-interview-on-jvm-and-sql-diagnostics-21122).
- **Postings:** 34 of 139 name Java, 5 stack traces, 2 thread dumps or JVM settings.
- **Explanation:** First see with `top` if the process is busy or idle. Busy means a thread in a loop, or Java cleaning up memory all the time. Idle means threads that wait for something. Take a thread dump, a list of all threads with the line of code where each one is: `jcmd PID Thread.print`. Take several, some seconds apart, and compare. A thread that stands at the same line in all of them is the suspect, and the dump names two threads that block each other. Without `jcmd`, `kill -3 PID` prints the same dump to the app's own output and does not end it. For `OutOfMemoryError: Java heap space`, the heap is too small or the app keeps objects that it no longer needs. A heap dump shows which ones: `jcmd PID GC.heap_dump FILE`. It can stop the app for a while, so ask first.
- **Checked:** run with Java 8, 11, 17, 21 and 25 (Amazon Corretto). The dump named the deadlock, the app went on after `kill -3`, and `-XX:+HeapDumpOnOutOfMemoryError` wrote the file. Java 8 prints no `cpu=` time in the dump. With one CPU or 1 GB of memory, the cleanup runs in `VM Thread`, not in a thread with `GC` in its name. With Java 21, a heap dump of 1.5 GB stopped the app for 0.7 seconds, and a test token from its memory could be read in the file. Sources: [Oracle on hangs](https://docs.oracle.com/en/java/javase/26/troubleshoot/troubleshoot-process-hangs-loops.html), [Oracle on memory](https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html), [jcmd](https://docs.oracle.com/en/java/javase/21/docs/specs/man/jcmd.html).

### Useful: a new question or two follow-ups

**3. Done: the fields of a TCP header.** Area `net`, topic TCP. The new follow-up is in `network#handshake` (place 5).

- **On the site before:** the handshake uses sequence numbers, but no text lists the fields or counts with real numbers. Two rows in the question lists ask for it and lead to this answer.
- **Evidence:** [AWS cloud support associate, 2020](https://www.geeksforgeeks.org/amazon-aws-interview-experience-for-cloud-support-associate-2020/) and a [Glassdoor report for AWS networking](https://www.glassdoor.com/Interview/1-Most-questions-were-around-TCP-IP-four-layers-Be-through-with-each-and-every-layer-most-questions-are-from-layer4-i-e-QTN_2958372.htm) without a date. For network engineers in 2026: [Google](https://prachub.com/interview-experiences/google-network-engineer-interview-on-tcp-flags-and-bgp-37361) and [Cisco](https://prachub.com/interview-experiences/cisco-network-engineer-interview-on-tcp-bgp-and-packet-behavior-39465).
- **Explanation:** The two ports, the sequence number, the acknowledgment number, the header length, the flags, the window, the checksum, the urgent pointer and the options. The acknowledgment number is the next byte that the sender of the segment expects. SYN and FIN count as one each. Example with real numbers: SYN with 3693974320, the answer acknowledges 3693974321. After 87 bytes of data, the other side acknowledges 3693974408.
- **Checked:** recorded with `tcpdump -S`. Source: [RFC 9293, section 3.1](https://www.rfc-editor.org/rfc/rfc9293.html#section-3.1).

**4. Done: single sign-on to AWS accounts (IAM Identity Center).** The new follow-up is in `web#sso` (place 122), because the report that asks for it leads there.

- **On the site before:** `web#sso` explains SAML for one app. Identity Center is named four times and never explained.
- **Evidence:** [EPAM, AWS and DevOps engineer, 2026](https://prachub.com/interview-experiences/epam-aws-and-devops-engineer-interview-on-sso-and-live-scripting-37715), "How does single sign-on work in AWS?". SAML or single sign-on stands in 24 of 139 postings. No report from an AWS support interview.
- **Explanation:** People sign in once, in one portal, with the company's own directory such as Entra ID or Okta. An admin assigns a group to an AWS account with a permission set, which is a template of policies. Identity Center makes an IAM role from it in each account. Whoever picks an account gets temporary credentials for that role, 1 hour by default and 12 at most. So nobody needs an IAM user with a long-lived key. Sources: [what it is](https://docs.aws.amazon.com/singlesignon/latest/userguide/what-is.html), [permission sets](https://docs.aws.amazon.com/singlesignon/latest/userguide/permissionsetsconcept.html).

**5. Done: VLAN, trunk and spanning tree.** Area `net`, topic IP. The two new follow-ups are in `network#switch`. With the new reports it stands at place 64 for AWS support (198 before) and 102 for software support. Must have for the area Networking.

- **On the site before:** one quiz question (`nd-75`), one line in `network#dx`, and a short text on spanning tree for data center technicians (`dct-cli`). Access ports, trunk ports and tags: none.
- **Evidence:** Verkada, seen as search text only: [how VLANs work](https://www.glassdoor.com/Interview/Verkada-Technical-Support-Engineer-Intern-Interview-Questions-EI_IE2153775.0,7_KO8,41.htm), for an intern in technical support, and [two computers that can't ping each other](https://www.glassdoor.ie/Interview/1-Explain-DNS-2-DHCP-Working-DORA-Process-3-TCP-IP-Questions-TCP-Three-way-handshake-4-How-does-HTTPS-work-Mainly-QTN_6131157.htm), for a solutions engineer. Both without a sure date. For network engineers: [Google, 2026](https://prachub.com/interview-experiences/google-network-engineer-interview-on-vlans-and-traceroute-37359) and [Cisco, 2025](https://prachub.com/interview-experiences/cisco-network-engineer-interview-on-vlan-and-dhcp-troubleshooting-37439). VLANs are named in 8 of 139 postings, among them the [AWS posting for Networking](https://www.amazon.jobs/en/jobs/10604682/cloud-support-engineer-networking-aws-support-engineering).
- **Explanation:** A VLAN splits one switch into separate networks. A broadcast stays inside its VLAN, so ARP finds nobody in another one, even with addresses in the same subnet. Traffic between VLANs needs a router, or a switch that can route. An access port carries one VLAN to one machine. A trunk between two switches carries many VLANs, each frame with a tag. Spanning tree blocks a second path between switches, so that a broadcast doesn't go round for ever, and opens it when the first path fails. To use both cables at once, you join them into one link (link aggregation).
- **Checked:** run with a Linux bridge. Same VLAN: 0% loss. Other VLAN: 100% loss, and `ip neigh` shows INCOMPLETE, then FAILED. A VLAN that is missing on the trunk cuts off only that VLAN. Without spanning tree, a loop raised the count of frames from 534 to 354,134 in one second. With the classic version, the second cable took over after 31 seconds. Sources: [Linux kernel on bridges](https://docs.kernel.org/networking/bridge.html), [Juniper on access ports, trunk ports and routing between VLANs](https://www.juniper.net/documentation/us/en/software/junos/multicast-l2/topics/topic-map/bridging-and-vlans.html), [Juniper on spanning tree](https://www.juniper.net/documentation/us/en/software/junos/stp-l2/topics/topic-map/spanning-tree-overview.html).

**6. Done: the caller wants access and can't prove who they are.** The new question is `support#u-identity`, in the topic "Angry customers, and saying no" (area `customer`), because the pressure is the hard part. With one report it stands at place 132 for software support and 295 for AWS support.

- **On the site before:** `it-accounts` (place 27) says "First I confirm who is calling". What to do when the caller can't prove it and pushes is missing.
- **Evidence:** [EXL, technical support engineer, 2024](https://prachub.com/interview-experiences/exl-technical-support-engineer-interview-on-verifying-a-customer-s-identity-15900): confirm the identity before you help. [BP, 2023](https://prachub.com/interview-experiences/bp-senior-software-engineering-manager-interview-on-leadership-and-an-overnight-support-call-20581): a support call at 2 a.m. The lost phone in the new question is an example of this site, not of a report.
- **Explanation:** Stay friendly and change nothing yet. A name, an address or a birthday proves nothing, because strangers can find them. Follow the company's procedure: for example, another admin of the customer confirms it from their own login, or you call back the number on file. Make no exception because of a hurry. Write down who asked for what, and tell the owner of the account. Sources: [CISA on calls to help desks](https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a), [NCSC New Zealand on how attackers push](https://www.ncsc.govt.nz/insights-and-research/insights-reports/quarter-two-cyber-security-insights-2025/attack-on-the-helpdesk/), [NIST: account recovery needs a notice to the owner](https://pages.nist.gov/800-63-4/sp800-63b.html).

**7. Done: a take-home exercise with the company's own product.** Area `customer`, topic Reply. The new table row and the two follow-ups are in `support#r-tickets` (place 133 for software support, 285 for AWS support, which has no take-home).

- **On the site before:** `support#r-tickets` teaches the written reply well. Working in the company's test environment with its documentation, and a small data task, were missing. `support#r-path` counted 15 accounts from 2020 to 2024. It names the newer count too now.
- **Evidence:** 17 of the 92 new reports for support and customer engineer jobs, from 2023 to 2026, have a take-home, for example [Plaid, 2026](https://prachub.com/interview-experiences/plaid-technical-support-engineer-interview-with-an-api-sandbox-take-home-and-a-rescheduled-manager-interview-28512), [Stripe, 2024](https://prachub.com/interview-experiences/stripe-product-support-specialist-interview-with-api-troubleshooting-and-a-two-part-take-home-27853) and [Retool, 2025](https://prachub.com/interview-experiences/retool-support-engineer-interview-with-a-take-home-and-a-teaching-exercise-31136).
- **Explanation:** Read everything first, and note the time limit and the rules, for example on AI tools. Get the quickstart running. Make the customer's call yourself, look up the error code in the documentation, change one thing and try again. The reply says what is wrong, which step fixes it, how to test it, and where the documentation says so. If you can't repeat the error, say that and ask for the request ID. In the data task, first look at the rows, the dates, and what is double or empty. This is advice from the reports. Sources for the tools: [Stripe on request IDs](https://docs.stripe.com/api/request_ids), [Plaid on its test environment](https://plaid.com/docs/sandbox/), [GitLab on its assessment](https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing/).

**8. Done: when does an incident become a problem, and which kinds of change are there?** Area `trouble`, topic Incidents. The two new follow-ups are in `incident#inc-lead`. With two new reports it stands at place 19 for software support (222 before), and still at 121 for AWS support.

- **On the site before:** `it-tickets` explains it, but it is in no plan for these jobs.
- **Evidence:** [Cognizant, incident manager, 2026](https://prachub.com/interview-experiences/cognizant-incident-manager-interview-service-operations-and-technical-delivery-4774), [UBS, support analyst, 2026](https://prachub.com/interview-experiences/ubs-trading-support-analyst-interviews-on-linux-and-sql-34061), [ServiceNow, support account manager, 2025](https://prachub.com/interview-experiences/servicenow-support-account-manager-interview-with-slow-communication-2148). At least 25 of 139 postings name incident management or incident response.
- **Explanation:** An incident is something that is broken now. The goal is to bring the service back, and a workaround is fine. A problem is the cause behind one or more incidents, and the goal is that it never comes back. Open one when the same incident returns, or when it's over and nobody knows why. A standard change is common, low in risk and approved in advance. A normal change needs a review first. An emergency change gets a much shorter one. Sources: [AWS on incidents and problems](https://docs.aws.amazon.com/wellarchitected/latest/operational-excellence-pillar/ops_event_response_event_incident_problem_process.html), [kinds of change](https://www.atlassian.com/itsm/change-management/types).

**9. Done: a queue or a stream?** Area `aws`, topic Messages. The new follow-up is in `web#sqs` (place 40 for AWS support), because `web#events` is in no plan for these jobs.

- **On the site before:** `web#events` compares SQS, SNS, EventBridge and Step Functions, and `sup-an` (place 76) explains Kinesis. No text compared a queue with a stream.
- **Evidence:** [AWS cloud support, 2024](https://interview.tw/i/65a01636030dee205405a43a) (what is Kinesis), [Sprinklr, cloud engineer, 2025](https://prachub.com/interview-experiences/sprinklr-senior-cloud-engineer-interview-with-kubernetes-and-aws-design-2529) (SQS or Kafka). Few postings: 4 of 139 name such a service.
- **Explanation:** A queue hands out work: one worker takes a message, does the job and deletes it. A stream is a log of events: a record stays for a set time, in Kinesis 24 hours by default and at most 365 days, and several apps can read the same records, each at its own speed. The order holds inside one shard. If `GetRecords.IteratorAgeMilliseconds` grows, a reader falls behind. New since November 2026: Kinesis can also hand out its records through a queue, one by one and without a fixed order. Sources: [retention](https://docs.aws.amazon.com/streams/latest/dev/kinesis-extended-retention.html), [slow readers](https://docs.aws.amazon.com/streams/latest/dev/troubleshooting-consumers.html), [SQS](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/welcome.html), [queues in Kinesis](https://docs.aws.amazon.com/streams/latest/dev/consuming-with-queues.html).

**10. Done: the answers of an AI product are slow, stop early or fail with 429.** The new question is `web#ai-slow`, in the topic "An API call fails, or is slow" (area `web`). Must have for support at an AI company. It is in no plan by itself, because no interview report names it yet, and the order of a plan comes only from reports. With that topic set to More, it comes up in set 2.

- **On the site before:** one line in `sup-ml` (place 72) tells 429 from 503. The rest is in the area for AI engineers (`aieng#d-stream`, `aieng#d-cost`), which support plans don't use.
- **Evidence:** 13 of 139 postings from 11 employers ask for knowledge of an AI product, for example [Crusoe](https://jobs.ashbyhq.com/Crusoe/f5961d4a-cd6f-49ca-b3cc-e68272fd94e7) ("TTFT, TPOT, and tokens/sec": time to the first token, time per token). No interview report shows the question yet.
- **Explanation:** Split the time in two. The wait for the first word grows with the length of the input. The writing grows with the length of the answer. If the input or the answers got longer, something changed at the customer's end. If the tokens per second fell, it's the service. If the first word comes later although the input is the same, the prompt cache may not be used any more, so compare the cached tokens. 429 means that this customer is over a limit. 503 means that the service has too little capacity right now. An answer that stops in the middle has often reached `max_tokens`. Sources: [Bedrock on slow answers](https://docs.aws.amazon.com/bedrock/latest/userguide/monitoring-runtime-otps.html), [429 and 503](https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html), [prompt caching](https://docs.aws.amazon.com/bedrock/latest/userguide/prompt-caching.html).

### Useful: one follow-up or one line in an answer that exists

All 11 are on the site since the same day (commit `e20d2793`). Each source page was read again before that. Three texts say more than this table:

- **Costs:** an hour of full use costs less on Fargate or EC2 than on Lambda. My sum for one month without a pause, at the prices for US East (N. Virginia) on December 24, 2026: $86.40 for a function with 2 GB (about 1.2 vCPU), and $35.55 for a Fargate task with 1 vCPU and 2 GB. Sources: [Lambda](https://aws.amazon.com/lambda/pricing/), [Fargate](https://aws.amazon.com/fargate/pricing/).
- **Access Troubleshooter:** AWS keeps the details for at least 24 hours. The [list of services](https://docs.aws.amazon.com/IAM/latest/UserGuide/troubleshoot_access-denied-authorization-id.html) names EC2, KMS and SQS, for example, but not yet S3. Not tried in an AWS account.
- **Mail ports:** EC2 blocks port 25 to the internet by default ([AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-resource-limits.html)).

The reports on BGP and on the mail ports are not in the question banks, so no plan changed. The Amazon report belongs to the reports that `research/70-plan-review-support.md` tests the plans with.

| Gap | Where | Evidence | What to add | Source |
|---|---|---|---|---|
| How many TCP connections are there with a load balancer? | net, `network#elb` (place 13) | [AWS technical account manager, 2025](https://prachub.com/interview-experiences/amazon-technical-account-manager-tam-interview-with-tls-and-load-balancer-questions-638) | Two with an ALB: client to ALB, and ALB to server. Requests of several clients can share one connection to a server. An NLB keeps each TCP connection on one server. | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/how-elastic-load-balancing-works.html), [NLB](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/introduction.html) |
| How do you end a process and its children? | linux, `linux#process` (place 9) | [AWS cloud support engineer, 2021](https://www.goodjob.life/experiences/61b2ea968ff7380012195eb4) | `kill PID` ends only the parent, and the children go on under PID 1. `kill -- -PGID` ends the whole group. For a service, `systemctl stop` ends all of them by default. | Run on Ubuntu 26.04 and Amazon Linux 2023. [kill(2)](https://man7.org/linux/man-pages/man2/kill.2.html), [systemd.kill(5)](https://man7.org/linux/man-pages/man5/systemd.kill.5.html) |
| How do you design roles with few rights? | aws, `web#iam-role` (place 41) | [Capgemini, 2025](https://prachub.com/interview-experiences/capgemini-cloud-platform-engineer-interview-with-aws-infrastructure-and-terraform-at-a-walk-in-38471), [Infosys, 2025](https://prachub.com/interview-experiences/infosys-cloud-and-platform-engineer-interview-on-aws-python-and-deployment-decisions-37466) | One role for each app, only the actions and resources that it needs, conditions where they fit. Later remove what the role never used. Access Analyzer can write a policy from the calls that were really made. | [AWS](https://docs.aws.amazon.com/IAM/latest/UserGuide/best-practices.html) |
| What does the kernel do for security? | linux, `linux#kernel` (place 43) | [AWS technical account manager, 2025](https://prachub.com/interview-experiences/amazon-technical-account-manager-tam-interview-with-tls-and-load-balancer-questions-638) | It gives each process its own memory and checks the rights at each system call. It splits the power of root into capabilities. seccomp can forbid system calls. SELinux and AppArmor add their own rules. | [capabilities(7)](https://man7.org/linux/man-pages/man7/capabilities.7.html), [seccomp](https://docs.kernel.org/userspace-api/seccomp_filter.html), [security modules](https://docs.kernel.org/admin-guide/LSM/index.html) |
| Business continuity or disaster recovery? | trouble, `incident#res-dr` (place 54) | [Azure support engineer, 2026](https://www.geeksforgeeks.org/interview-experiences/hcl-tech-azure-l3-support-devpos-interview-questions/) | Business continuity is the plan for the whole company: people, places, suppliers, systems. Disaster recovery is the part about bringing the systems back. | [AWS](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html) |
| How do you keep workloads apart? | net, `network#sgnacl` (place 33) | [Albertsons, 2026](https://prachub.com/interview-experiences/albertsons-companies-cloud-platform-engineer-interview-with-two-rounds-on-load-balancing-and-network-isolation-38325) | A VPC for each workload, subnets for the tiers, private subnets for what the internet must not reach, then security groups. | [AWS](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/infrastructure-security.html) |
| How does BGP choose a path? iBGP or eBGP? | net, `network#bgp` (place 103) | [Amazon, service engineer, 2026](https://prachub.com/interview-experiences/amazon-service-engineer-interview-on-bgp-aws-and-automation-37264), [Cisco, 2026](https://prachub.com/interview-experiences/cisco-network-engineer-interview-on-tcp-bgp-and-packet-behavior-39465) | Highest local preference, then the shortest AS path, then the lowest MED from the same neighbor, then a path from outside before one from inside. eBGP runs between two networks, iBGP inside one. Only for the area Networking. | [RFC 4271](https://www.rfc-editor.org/rfc/rfc4271.txt) |
| Runlevels | linux, `linux#systemd` (place 114) | [AWS cloud support engineer (Linux)](https://www.glassdoor.com/Interview/Amazon-Cloud-Support-Engineer-Linux-Interview-Questions-EI_IE6036.0,6_KO7,35.htm), no date | The old names of what is now a systemd target: 0 power off, 1 rescue, 3 without a desktop, 5 with a desktop, 6 reboot. systemd 258 removed the command `runlevel`: Ubuntu 26.04 no longer has it, Amazon Linux 2023 still does. | Run on both. [systemd NEWS](https://github.com/systemd/systemd/blob/main/NEWS) |
| Ports of mail and file transfer | net, `network#ports` (place 134) | [Proofpoint, 2024](https://prachub.com/interview-experiences/proofpoint-associate-service-reliability-engineer-interview-with-questions-on-networking-fundamentals-25365), [AWS cloud support associate, 2023](https://www.geeksforgeeks.org/interview-experiences/aws-interview-experience-for-cloud-support-associate-on-campus/) | SMTP: 25 between mail servers, 587 for programs that hand in mail, 465 with TLS from the start. FTP: 21. SFTP runs inside SSH: 22. | RFC [5321](https://www.rfc-editor.org/rfc/rfc5321.txt), [6409](https://www.rfc-editor.org/rfc/rfc6409.txt), [8314](https://www.rfc-editor.org/rfc/rfc8314.txt), [959](https://www.rfc-editor.org/rfc/rfc959.txt) |
| Which way to host an app costs the least? | aws, `web#compute` (place 161) | [Deloitte, 2026](https://prachub.com/interview-experiences/deloitte-cloud-and-platform-engineer-interview-on-aws-networking-and-costs-37403) | Few or uneven calls: Lambda, which costs nothing while idle. Steady load: Fargate or EC2, where you pay for what you reserve. | [AWS](https://docs.aws.amazon.com/decision-guides/latest/decision-guides/fargate-or-lambda.html) |
| AccessDenied: the new Access Troubleshooter | aws, `web#iam` (place 97) | No report. AccessDenied itself is asked | Since November 17, 2026, the error message of some services carries an ID. With it you see which policies AWS checked for this request. | [AWS](https://aws.amazon.com/about-aws/whats-new/2026/11/iam-access-troubleshooter/) |

### Skip

- **AWS services for one special area:** Object Lock and replication in S3, AWS Backup, FSx, DataSync, Storage Gateway, AWS Network Firewall, KMS in depth, GuardDuty, Security Hub, Macie, Inspector, AWS Config. No row in the question lists names them. `63-cloud-support-specialties-2026-12-24.md` says who needs which.
- **New at AWS, not asked yet:** the EBS volume types gp3a and io2a, which charge for used storage only (November 30, 2026), and a load balancer that checks tokens itself (November 21, 2025).
- **Products of one employer:** Oracle internals (3 questions of 2024, all from one interview at Oracle), FortiGate, Salesforce Apex, SIP and VoIP, Zero Trust products.
- **Trivia:** what several processors are good for, the Windows registry, the names of rare TCP flags.

### Looked missing, but the site has it

| Reported question | Where the answer is |
|---|---|
| SQL or NoSQL, failover, read replica | `db#dbtypes` (place 10), `db#failover` (place 85), `sup-ch-db` (place 112) |
| You can't connect to a Windows server by Remote Desktop | `devops#azvm` (place 58), `sup-ch-ec2` (place 59) |
| A user can't sign in, Active Directory | `it-accounts` (place 27) |
| A network share is slow | `linux#fstab` (place 45) for NFS, `sup-osbasics` (place 1) for Windows shares |
| Repair a damaged kernel | the question pattern in `interview/linux-patterns.js:21` |
| A device loses its connection after a Windows update | `network#usernet` (place 100), `it-pc` (place 200) |
| A bug report for the developers | `support#r-method` (place 12), `incident#inc-escalate`, `sup-w08` |
| Somebody broke into a customer's account | `web#web-attacks` (place 57) |
| The company proxy opens TLS | `network#proxy`, quiz question `web-20` |
| Policy-based VPN | `network#ike`, without the name |
| How do you use AI at work? | `incident#ai-work` (place 180) |
| Kinesis, Athena, Kafka | `sup-an` (place 76), `dataeng#kafka` |

## What was checked

- **1,376 comparisons** with an official page or a command. A few facts were checked twice. 1,348 were right.
- **New and changed texts first:** in what was added or changed after review 62, a script found 432 sentences with a number, a limit, a version or a date, in 174 items. 111 of these items have at least one fact compared with a source. The other 63 hold made-up case numbers, advice, or facts that another item already covers.
- **Then the older texts:** two researchers read all older lines of net, linux, trouble, web and aws. They compared 412 and 595 facts.
- **Quiz:** all 771 questions, with every option.
- **Charts, cheat sheet, tasks and words:** all 64 charts, all 62 rows of the cheat sheet tables, all 39 technical tasks, 28 customer tasks for support jobs, all word explanations.
- **AWS news:** the titles of 644 AWS announcements from October to December 2026 were compared with the site. Nothing on the site was overtaken.
- **Run:** Amazon Linux 2023, Ubuntu 26.04, a LAMP server with Nginx, Java 8 to 25, `tcpdump`, a Linux bridge.

## What was not checked

- **Most sentences were read, not compared.** The six areas hold about 52,900 sentences.
- **Nothing was tested in an AWS, Azure or Google account.** Limits, console wording and error messages come from the documentation.
- **50 customer tasks** for sales and solutions jobs were only skimmed.
- **Counts of interview reports and surveys** on the site can't be checked on an official page.
- **Troubleshooting** has the thinnest cover: 33 of its 110 items have a compared fact among the older texts.
- **Pages that refuse a script:** Glassdoor, MySQL, some pages of GitLab and PracHub. The three reports on the slow LAMP server rest on search text.
- **No test questions:** sites that sell or leak test content were not opened.

The lists of all checked facts and the full evidence for the gaps are in `research_notes/Check support cloud 2026-12-24/`.

## The 10 most important fixes

1. Done: **add the slow LAMP server and how Nginx works** (`web#lamp`). Reported three times for AWS support, in 2021 and 2023.
2. Done: **correct the cloned Beanstalk environment** in three places (`web#eb`, `cicd-12`, word Platform branch). A clone stays on the retired branch.
3. Done: **add the Java app that hangs or runs out of memory** (`linux#java`). It counts most for software companies.
4. Done: **correct `web#trail`:** CloudTrail Lake takes no new customers, so set up a trail.
5. Done: **correct the log line after a Lambda crash** (`web#api-codes`).
6. Done: **say that `last` is missing on Debian 13 and Ubuntu 26.04** (`linux#sc-restarted`, `linux#reboots`).
7. Done: **correct the NAT gateway:** it drops fragments of TCP and ICMP, not of UDP (`network#natgw`).
8. Done: **correct `nice`:** against a separate service, use `CPUWeight=` (`linux#load`).
9. Done: **correct `reset-failed`:** after 10 seconds a normal start works (`linux#sim-502`, `linux#sc-service`).
10. Done: **add two follow-ups:** the fields of a TCP header (`network#handshake`) and single sign-on to AWS accounts (`web#sso`).
