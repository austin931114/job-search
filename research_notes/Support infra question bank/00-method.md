# Support and infrastructure question bank: method (2026-12-23)

This folder holds the notes behind `research/44-question-bank-support-infra-2026-12-23.md`.

Roles: technical support engineer at software vendors (not Amazon), technical account manager, DevOps engineer, site reliability engineer, platform engineer, IT analyst, IT technician.

Steps:
1. Collect reported interview questions from 2024 to 2026, each with its source, date, role and round (files `q-*.md`).
2. Set the depth from vendor certification guides and the saved job postings (`depth-certs-and-postings.md`).
3. Map each question to a site item and score it Covered, Shallow or Missing (`map-*.md`).
4. Fill the frequent Missing and Shallow items first, with follow-up chains for More important topics.
5. Re-tag priority by how often questions appear. Can skip only with evidence that interviews do not test a topic.

Every question in these notes is a paraphrase. No leaked or confidential test items, no names of recruiters or interviewers.

## Topic tags (fixed list used by every file)

Networking: net-dns, net-tcp, net-http (status codes, methods, headers), net-tls, net-osi, net-ip-subnet, net-routing-nat, net-lb (load balancers, proxies), net-vpn-firewall, net-tools (ping, traceroute, curl, tcpdump, netstat), net-url (what happens when you type a URL), net-dhcp, net-cdn, net-wifi
Linux and OS: linux-cmd, linux-perf (slow server, CPU, load, memory), linux-disk (full disk, inodes, mounts), linux-boot, linux-proc (processes, signals, fork, zombies), linux-perms, linux-ssh, linux-internals (system calls, kernel, file descriptors), linux-logs
Windows and end user IT: win-ad (Active Directory, Group Policy, domain), win-os (Windows troubleshooting, Event Viewer, registry, BSOD), m365 (Microsoft 365, Exchange, Entra ID, Intune, Teams), hw-pc (PC hardware, laptops, printers, peripherals), itil-ticket (tickets, SLAs, ITIL, prioritizing), it-security (phishing, malware, MFA, patching), it-remote (remote support tools, VPN client)
Cloud and DevOps: k8s, docker, cicd, iac (Terraform, CloudFormation, Bicep), config-mgmt (Ansible, Chef, Puppet), cloud-aws, cloud-azure, cloud-gcp, git, cloud-cost
Reliability: obs (metrics, logs, traces, alerting, dashboards), sre-slo (SLI, SLO, error budgets), incident (on-call, incident handling, postmortems), design (system design), scale (capacity, caching, scaling, performance)
Data: db-sql (writing SQL), db-trouble (slow query, indexes, locks, replication lag, connections), db-dist (sharding, consistency, CAP, distributed databases)
APIs and security: api (REST, API debugging, rate limits, webhooks, SDKs), auth (SSO, SAML, OAuth, OIDC, JWT), security (encryption, certificates, vulnerabilities, least privilege)
Coding: code-script (a log parser, a bash or Python script, a small tool), code-algo (LeetCode style)
Product: product (the employer's own product, for example Snowflake warehouses, MongoDB replica sets, Elastic shards, Datadog agent)
Support craft: ts-method (how would you troubleshoot X, method), cust-angry (difficult or angry customer), cust-explain (explain to a non-technical person), cust-priority (prioritize, escalate, many tickets), cust-roleplay (role play, mock ticket, written reply), cust-unknown (you do not know the answer)
TAM: tam-account (account plans, business reviews, adoption, renewal, churn, stakeholders), tam-present (presentation or demo)
Behavior: beh-story (tell me about a time), beh-why (why this company or role), beh-resume (walk through resume or project), beh-learn (how you learn, stay current), beh-onboard (shift, on-call, work style)
AI: ai (LLMs, AI tools at work)
Other: other:<short-name>

## Table format (every q-*.md file)

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |

- Round: recruiter, phone screen, technical, hands-on, coding, take-home, panel, hiring manager, behavioral, final, assessment, unknown.
- Date: when the report was written or the interview happened, YYYY-MM or YYYY.
- Source type: glassdoor, blind, reddit, leetcode, 1p3a, zhihu, medium, blog, youtube, vendor (Exponent, Prepfully, IGotAnOffer and the like), employer (the employer's own page), other.
- Read how: page (read in full), snippet (seen only as a search result), browser (read with the built-in browser).
