# Fact checks of the networking guide

Record for `research/25-support-interviews-networking-2026-12-22.md`. All checks ran on 2026-12-22.

## How the checks worked

- Each checker was a separate agent with its own part of the text. Its task was to refute the claims against the official pages: AWS documentation, RFCs, Kubernetes, Docker and Terraform documentation, and the manuals of the tools.
- The pages were saved first, so that a checker read the same text that the guide cites.
- A problem counted only with a quote from the page. I then read the page again before I changed the guide.
- The grades: **wrong** (an interviewer would call it false), **misleading** (an important exception is missing), **minor** (wording or a missing source).

## The checks

| Part | Claims checked | Problems | Wrong |
|---|---|---|---|
| Quick review, patterns | about 300 | 19 | 1 |
| Basics, AWS topics | about 400 | 17 | 1 |
| VPN, tools, scenarios | about 480 | 30 | 2 |
| Practice questions, terms | 153 items | 6 | 0 |
| Additions: website, DHCP, switches, method | about 200 | 13 | 1 |
| Additions: containers, API Gateway, monitoring | about 140 | 25 | 2 |
| Additions: practice, terms, quiz, cards | about 450 | 19 | 4 |
| Additions: HTTP request, iperf3, firewall, ranking | about 165 | 13 | 2 |
| What people report about the interviews, and the ranking | about 260 | 25 | 4 |
| Additions: review of a setup, Docker, Kubernetes, name lookups | about 460 | 15 | 1 |
| The passages that were rewritten after these checks | about 250 | 3 | 0 |

The numbers of claims are estimates by the checkers. The first four rows cover the private version, which has the same technical text.

## Corrections that matter in an interview

| Before | After |
|---|---|
| Put the DNS record back, and ACM renews the certificate | ACM does not renew a certificate that has already expired. Request a new one |
| An S3 endpoint needs a yes from the role and from the bucket policy | In the same account one yes is enough, plus the policy of the endpoint, and no deny. Across accounts you need both |
| A browser opens port 80 first | Current browsers try HTTPS on port 443 first |
| A new route table has no route to the database in the same VPC | This cannot happen. Every route table has the local route |
| The largest `ping` for an MTU of 1500 is 1372 bytes | It is 1472 bytes, plus 28 bytes of headers |
| Ten connections in `iperf3` are much faster than one, so the path is fine | The path has room. Lost packets and a long delay slow down each connection on its own |
| `iperf3` is fast, so the network is not the cause | It mainly measures the amount of data. Many round trips, name lookups and limits on packets do not show up |
| Every HTTP request has a body | The body is optional, and a GET normally has none |
| `iptables` shows the firewall of every Linux machine | Newer systems use nftables. Amazon Linux 2023 comes without both commands |
| A Service of the type `LoadBalancer` in EKS is a Network Load Balancer | With the AWS Load Balancer Controller or EKS Auto Mode, yes. Without them, the default is a Classic Load Balancer |
| Networks with the same address ranges can never be connected | They cannot be peered. Detours are left, such as PrivateLink or a private NAT gateway |
| `dig` always shows what the DNS server says | Only with `@` and the address of the server. Without it, `dig` can ask a small service on the machine itself, and that one can read the hosts file too |
| In a subnet mask, the last number is 256 minus the step | This is true for /24 and smaller ranges. For bigger ones, do the same with the third number |
| "EC2 health check" in Auto Scaling means that the machine has a fault | It means that the machine was stopped or ended. A fault has its own message |
| No list of pods behind a Service means wrong labels | It can also mean that no pod is ready |

## Corrections to what is said about the interviews

| Before | After |
|---|---|
| Nobody reports a coding task | Three older reports about beginners' jobs in India had small ones |
| The loop has two technical interviews and two about the Leadership Principles | Four reports from 2022 and 2024 say so, and so does a technical account manager who passed in 2025. Another report from 2025 says something else: all four were mostly about the Leadership Principles |
| Troubleshooting is the core, and short facts are only the way in | Both count. In the newest report, most questions in the phone interview were about basics |
| The network basics are the same for every area | The postings for four areas begin with the same basics. One candidate says that the questions differ by team |

## What AWS changed

About 5,000 AWS announcements from January 2025 to December 2026 were searched for network subjects. These changed the text of the guide:

| Change | Since | Source |
|---|---|---|
| Route 53 can check private addresses, from inside a VPC | November 2026 | [Route 53](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/health-checks-private-endpoints.html) |
| Public ACM certificates are valid for 198 days, before that 395 | February 2026 | [announcement](https://aws.amazon.com/about-aws/whats-new/2026/02/aws-certificate-manager-updates-default/) |
| ACM ends email validation: no new certificates after March 31, 2027, no renewals after September 30, 2027 | August 2026 | [AWS Security Blog](https://aws.amazon.com/blogs/security/aws-certificate-manager-will-discontinue-email-validation-to-prove-domain-validation-for-certificates/) |
| Direct Connect accepts up to 1,000 ranges on a private or transit virtual interface. The default is still 100 | August 2026 | [Direct Connect](https://docs.aws.amazon.com/directconnect/latest/UserGuide/prefix-controls.html) |
| Client VPN can be linked to a transit gateway, and then the server sees the address of the user | April 2026 | [Client VPN](https://docs.aws.amazon.com/vpn/latest/clientvpn-admin/cvpn-tgw.html) |
| The logs of an ALB can go to CloudWatch Logs | July 2026 | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-cloudwatch-logs.html) |
| An ALB can rewrite the path and the host name | October 2025 | [ALB](https://docs.aws.amazon.com/elasticloadbalancing/latest/application/rule-transforms.html) |

## Other checks

- All subnet results were calculated again by a script.
- `node check-data.js` looks at the form of every item, its sources and its links.
- The Linux commands of the drill were compared with the manuals and then run once in a Linux container.
- When Linux sends a lost first packet again was measured in a container with a new kernel: after 1, 2, 3, 4, 5, 7 and 11 seconds. The kernel documentation says the same. Older kernels wait 1, 3 and 7 seconds.
- Every new source link was opened. Pages of teamblind.com refuse such a check and open only in a browser.
- The pages were opened in a headless browser, in tablet and phone sizes, in light and dark mode: no script errors and no sideways scrolling of the page.
- In the new quiz questions, the right answer is never clearly the longest one.

## What was not checked

- The AWS commands were compared with the reference, not run in an AWS account.
- AWS re:Post refuses automated readers, so its articles were neither used nor cited.
- What people report about interviews cannot be checked. It is labelled as reported.
