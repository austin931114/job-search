# Verisign, Site Reliability Engineer, AI Platform (tracker #39): interview research notes

Researched 2026-12-23 for the card `verisign-site-reliability-engineer-ai-platform.md`. The job: Greenhouse job 8010830003, Req ID 7889, hybrid in Reston, VA, base $89,900 to $121,700 plus a discretionary bonus, "2+ years of related experience", Ansible required. Applied 2026-12-18 (tracker row 39). Evaluation report: `career-data/reports/039-verisign-2026-12-18.md` (legitimacy High Confidence).

How this was gathered: Glassdoor (every regional domain tried), Indeed, investor.verisign.com, blog.verisign.com and Business Wire refused automated fetches (HTTP 403). So every Glassdoor finding below comes from search-result text, not an opened page, and a few search summaries could not be tied with certainty to one review page; each such line says so. Verisign's filings were read from SEC EDGAR instead of the investor site. The shared web search budget ran out near the end of this research, so some items stay in Gaps.

## 1. Interview steps in order, number of rounds, and time to offer

### Takeaway
Process in one line (no SRE report exists, so this is pieced together from other Verisign roles): recruiter or HR screen, then a hiring manager call, then one or two technical interviews with engineers (Linux, Kubernetes, networking and DNS, sometimes a light coding problem), then a final talk with a director that mixes technical and behavioral questions, then references and a criminal record and background check after the offer. About 3 to 5 conversations over 3 weeks to 2 months [candidate reports only].

### Cited Findings
- Software Engineer II, DNS and Security Platform team, Reston, VA: four main stages over about three and a half weeks; not hired. The search text does not show the date (see Inferences for an estimate) [candidate reports only; search text, page not opened]. [Glassdoor review RVW93788374](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW93788374.htm)
- Software Engineer, July 2025, Herndon, VA (per search text): an online interview with the hiring manager, then an onsite round, then an interview with a director; "1 month or so"; offer accepted; rated a negative experience and average difficulty (as of 2025-07) [candidate reports only; search text could not be tied with certainty to one review page]. [Glassdoor review page RVW288103](https://www.glassdoor.com/Interview/Verisign-Interview-E7492-RVW288103.htm)
- Software Engineer, university hire, Reston, November 2024: first round "relatively simple, easy leetcode style questions along with some resume review", second round "easy-medium leetcode"; "not very difficult, just very long"; about 3 months; offer accepted, positive (as of 2024-11) [candidate reports only; search text]. A second search summary put a similar description in a 2025 Herndon review, so the year and office are uncertain. [Glassdoor review page RVW92655012](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW92655012.htm)
- Software Engineer, Reston, May 2024, applied through a university: no offer, positive experience (as of 2024-05) [candidate reports only; search text]. [Glassdoor review page RVW92655012](https://www.glassdoor.co.uk/Interview/Verisign-Interview-E7492-RVW92655012.htm)
- Analyst, May 2025: recruiter screen, then a remote one-on-one with the hiring manager, then an in-person panel, with a writing example requested during the panel stage; offer accepted, positive (as of 2025-05) [candidate reports only; search text]. [Glassdoor review RVW97727509](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW97727509.htm)
- Undergraduate technical intern, April 2025: one panel of three people, all technical: a Java framework question, then an easy to medium LeetCode-style problem (as of 2025-04) [candidate reports only; search text, page mapping uncertain]. [Glassdoor review page RVW96889067](https://www.glassdoor.com.hk/Interview/Verisign-Interview-E7492-RVW96889067.htm)
- Campus interview, early 2026 (month not shown): "mostly behavorial questions" with a small coding question (as of 2026) [candidate reports only; search text, page mapping uncertain]. [Glassdoor review page RVW102074744](https://www.glassdoor.ca/Interview/Verisign-Interview-E7492-RVW102074744.htm)
- Role not named, older (its review number suggests about 2016): first round with a senior engineer, about one hour, very technical with many networking questions; second round on past experience; final round with a director, technical and behavioral; about 2 months. Older source, kept because it is the only infrastructure-flavored loop found [candidate reports only; search text]. [Glassdoor review RVW11788176](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW11788176.htm)
- Systems Engineer, Reston, 2017, met at a career fair at headquarters: questions "mostly based on resumes", plus big data tools and AWS security questions. Older source [candidate reports only; search text]. [Glassdoor review RVW16695832](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW16695832.htm)
- Summer intern, Reston, April 2022: two rounds over about one week, "after which there was a thorough background check"; one question on how DNS works. Older source [candidate reports only; search text]. [Glassdoor Reston interviews page](https://www.glassdoor.sg/Interview/Verisign-Reston-Interview-Questions-EI_IE7492.0,8_IL.9,15_IC1130404.htm)
- Research engineer, Reston, 2020: about one week. Older source [candidate reports only; search text]. [Glassdoor Reston interviews page](https://www.glassdoor.sg/Interview/Verisign-Reston-Interview-Questions-EI_IE7492.0,8_IL.9,15_IC1130404.htm)
- Project Manager, Washington, DC, February 2022: a written interview sent as an email attachment with six questions; about 6 weeks. Older source [candidate reports only; search text]. [Glassdoor Project Manager interviews page](https://www.glassdoor.co.in/Interview/Verisign-Project-Manager-Interview-Questions-EI_IE7492.0,8_KO9,24.htm)
- Software Engineer IV, Switzerland, September 2015: contact through a headhunter, then a Codility test, then a phone interview with a senior engineer, then later rounds; offer accepted. Older source [candidate reports only]. [Taro interview account](https://www.jointaro.com/interviews/companies/verisign/experiences/software-engineer-iv-switzerland-september-22-2015-accepted-offer-positive-7a94ec80)
- Software Engineer IV, 2014: five interviewers plus a manager and a vice president. Older source [candidate reports only; search text]. [Glassdoor review page RVW507327](https://www.glassdoor.co.uk/Interview/Verisign-Interview-E7492-RVW507327.htm)
- Blind lists two Verisign interview threads, both 2021: "Verisign Final Interview: System Design" (April 2021) and "Verisign 90 minute java interview" (August 2021). Page read 2026-12-23 [candidate reports only]. [Blind company page](https://www.teamblind.com/company/Verisign/)
- Glassdoor's Verisign Software Developer interview page: 11 ratings, difficulty "Average", experience "Mostly positive", 56% of candidates came through campus recruiting (as of 2026-12-23, search text). [Glassdoor Software Developer page](https://www.glassdoor.com/Interview/Verisign-Software-Developer-Interview-Questions-EI_IE7492.0,8_KO9,27.htm)
- After an offer, Verisign may "take up references and/or carry out a criminal record and other background checks" where the law permits, and may require "a credit check or references for the role" (Applicant Privacy Notice, "Last Updated and Effective: June 5, 2025"; read 2026-12-23). [Verisign privacy notice for job applicants](https://www.verisign.com/legal-center/privacy/privacy-job-applicants/)
- Verisign's careers, culture and team pages describe no hiring steps, no assessments and no candidate FAQ (as of 2026-12-23). [Careers](https://www.verisign.com/careers), [Our culture](https://www.verisign.com/careers/our-culture), [Meet our teams](https://www.verisign.com/careers/meet-our-teams)
- The posting was first published 2026-10-27, last updated 2026-11-30, and was still on Verisign's Greenhouse board on 2026-12-23 (as of 2026-12-23). [Greenhouse API, job 8010830003](https://boards-api.greenhouse.io/v1/boards/verisign/jobs/8010830003?questions=true)

### Inferences
- Experienced-hire loops at Verisign look like 3 to 5 conversations: recruiter, hiring manager, one or two technical rounds with engineers, and a director at the end. Campus loops are shorter and lean on coding.
- Time to offer for experienced hires: about 3.5 weeks to 2 months; university hires saw up to 3 months.
- Glassdoor review numbers rise over time across the site. RVW92655012 is dated November 2024 and RVW96889067 April 2025 in the search text, so RVW93788374 (the DNS Software Engineer II report) is probably from late 2024 or early 2025. This is an estimate, not a stated date.
- The analyst writing sample and the project manager's written interview show Verisign sometimes asks for writing. A written runbook or incident note would fit this job's duties, but no engineering report mentions one.

### Gaps
- No interview report for any Verisign SRE, DevOps, platform or production operations job was found on Glassdoor, Blind, Reddit, Indeed or LeetCode Discuss (searches on 2026-12-23).
- Glassdoor pages could not be opened, so dates and steps rest on search summaries; two Herndon software engineer summaries (one says 2024, one 2025, one mentions "a low-key coding problem followed by some discussion" and 4 weeks) may describe the same review.
- The number of rounds for this team, and whether a new team adds a take-home or a practical exercise, are unknown.

## 2. What each round tests

### Takeaway
No SRE report exists, so this rests on the job posting, Verisign's sister SRE postings and nearby reports. The recruiter screen checks the hybrid and 70-mile rule, Ansible, pay and work authorization. The engineer rounds most likely test Linux host troubleshooting, Kubernetes operations, Ansible and automation, networking and DNS fundamentals (Verisign interviewers have drilled into DNS internals), monitoring and alert handling, CI/CD and Git, and runbook writing. The director round mixes technical depth with past projects and judgment. A light coding problem is possible: software engineer loops from 2024 to 2026 report easy to medium LeetCode-style problems, but no operations loop reports one.

### Cited Findings
- The posting's duties: deploy, configure and support Kubernetes infrastructure in development, QA and production; "routine platform maintenance and operational troubleshooting, following established change-management and security practices"; "user onboarding, access provisioning, and access lifecycle activities for AI platform services"; runbooks, configuration documentation and deployment procedures; CI/CD workflows and platform integrations; "infrastructure automation and configuration-management solutions using Ansible"; "monitoring, alert response, problem isolation, and resolution" with infrastructure, security and engineering teams (as of 2026-12-23). [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
- The posting's requirements: Linux administration and production troubleshooting; "Working knowledge of Kubernetes, containers, and infrastructure automation; experience with Ansible is required"; source control, CI/CD and operational documentation; "Foundational understanding of networking, access controls, and secure systems operations". Desired: Red Hat Enterprise Linux, Jenkins, GitHub, Jira or Confluence; Python or Bash; monitoring and observability, incident response or IT service management platforms (as of 2026-12-23). [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
- Sister posting, Site Reliability Engineer, Kubernetes, Reston (job 8215249003): the team builds "the Verisign Kubernetes platform on which our mission-critical services depend": "on-prem, bare-metal Kubernetes clusters ... across multiple data centers"; a "monthly patching cycle" kept "within agreed change windows"; Prometheus, Alertmanager, Grafana and Splunk; changes promoted "through GitOps in accordance with Verisign change policies"; SLIs, SLOs and error budgets; RBAC, network policies, Kyverno admission policies, secrets and certificate management; onboarding tenants and managing access; runbooks "for our first-line support teams and NOC"; "Participate in a 24x7 on call rotation for tier 2/3 support"; "a mostly Kanban workflow"; depth wanted in etcd, kubeadm or Cluster API, Calico or Cilium, troubleshooting "from the node up" (kubelet, journald, conntrack, iptables or eBPF), Flux or Argo CD, Helm, Kustomize, Terraform and Ansible, DNS, TLS and mTLS, cert-manager and Vault, Python or Go; 8+ years; $135,800 to $183,800 (as of 2026-12-23). [Greenhouse posting 8215249003](https://job-boards.greenhouse.io/verisign/jobs/8215249003)
- Network Management Systems Engineer, Reston (job 8235837003): "Participate in a 24x7 on call rotation for tier 3 support"; automation pipelines "with tools such as Jenkins and Ansible"; hybrid; $135,800 to $183,800 (as of 2026-12-23). [Greenhouse posting 8235837003](https://job-boards.greenhouse.io/verisign/jobs/8235837003)
- Ansible appears in 9 of the 19 postings on Verisign's Greenhouse board (2 of the 19 are general applications): both SRE Kubernetes postings, this one, network management, storage, Oracle DBA, big data and two C, C++ and Rust software postings (as of 2026-12-23). [Greenhouse board API](https://boards-api.greenhouse.io/v1/boards/verisign/jobs?content=true)
- DNS depth: in the Software Engineer II report, follow-ups went past DNS basics into zone transfers, DNSSEC, key rotation and caching behavior [candidate reports only; search text]. [Glassdoor review RVW93788374](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW93788374.htm) Other reports asked how DNS works (2022 intern) and, in older senior-level reviews, how a resolver works [candidate reports only; search text, page mapping uncertain]. [Glassdoor Reston interviews page](https://www.glassdoor.sg/Interview/Verisign-Reston-Interview-Questions-EI_IE7492.0,8_IL.9,15_IC1130404.htm), [Glassdoor review page RVW12785632](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW12785632.htm)
- Networking: the older multi-round loop opened with about an hour of networking questions from a senior engineer [candidate reports only; search text]. [Glassdoor review RVW11788176](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW11788176.htm)
- Resume depth: older reports describe walking through the architecture of the candidate's most complex product and being drilled on it, and resume-based questions for a systems engineer [candidate reports only; search text]. [Glassdoor review RVW16695832](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW16695832.htm)
- Coding, software and intern roles only: easy, then easy to medium LeetCode-style rounds (2024 to 2025); a Herndon report with "a low-key coding problem followed by some discussion" on array and string tasks (2024 or 2025; summaries disagree); older online tests: Codility with three problems in 90 minutes (2015), an emailed Java file with three coding questions (2012), a four-part online test (2018 intern). Older sources for the tests [candidate reports only; search text]. [Glassdoor review page RVW92655012](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW92655012.htm), [Glassdoor review page RVW8038610](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW8038610.htm), [Taro interview account](https://www.jointaro.com/interviews/companies/verisign/experiences/software-engineer-iv-switzerland-september-22-2015-accepted-offer-positive-7a94ec80)
- The SRE archetype elsewhere: interviewers in 2025 and 2026 report dropping live coding for SRE and platform roles in favor of troubleshooting games from real incidents, reviewing a pull request or AI-written Terraform, and "walk me through a decision"; GitLab infrastructure loops check Linux administration, CI/CD, monitoring, containers and being on call, then one 90-minute technical interview and three behavioral talks (repository research note, 2026-12-22). [research/30-devops-interview-experiences-2026-12-22.md](../../research/30-devops-interview-experiences-2026-12-22.md)
- SRE reviews elsewhere name TCP, DNS, the TCP handshake and close, TIME_WAIT, "network and OS quite deep" and load balancers (repository note, search text of Glassdoor SRE reviews, 2026-12-23). [research_notes/Support infra prep verification/networking.md](../Support%20infra%20prep%20verification/networking.md)

Round-by-round guide for the card (questions are not from Verisign SRE candidates unless marked):
- Recruiter screen: the 70-mile rule and office days; sponsorship (none needed); pay inside $89,900 to $121,700; how much Ansible you have; why Verisign [inferred from JD and the application form].
- Hiring manager: walk through the Kubernetes platform you ran; how you would onboard a new engineer to an internal AI platform and remove access when they leave; what goes into a runbook; how you work inside change windows [inferred from JD].
- Engineer rounds: a Linux service will not start, a disk fills up, a node goes NotReady; Ansible playbooks, idempotency, handlers, check mode, Ansible next to Terraform; a pod stuck Pending (including a GPU request), CrashLoopBackOff, RBAC; how traffic reaches a pod; how DNS resolution and caching work, and what a DNSSEC validation failure looks like; an alert fires, what next [inferred from JD]. DNS internals possible [candidate reports only].
- Director: past projects, ownership, judgment, mixed with technical depth [candidate reports only].

### Inferences
- The AI platform probably runs on or beside the shared bare-metal Kubernetes platform, with the same GitOps, Kyverno and change windows. Learn that stack well enough to name each piece and say what it does.
- This is the junior SRE grade, so expect "foundational" networking and Kubernetes questions, not etcd quorum recovery; but a new team may want someone who can work without much direction.
- DNS questions come up across Verisign engineering roles, so a clean DNS basics answer (resolution path, caching and TTL, authoritative and recursive servers, SERVFAIL on a failed DNSSEC check) is cheap insurance.

### Gaps
- No report shows whether SRE candidates get a coding test, a live terminal, a take-home or a written exercise.
- Whether interviews allow AI tools is not stated anywhere Verisign publishes.

## 3. Product and domain knowledge the rounds expect

### Takeaway
A compact primer: Verisign runs the .com and .net registries (sold through registrars), is the root zone maintainer under a contract with ICANN, operates the A and J root servers (2 of 13 letters; 2,060 root server instances worldwide on 2026-12-23), signs the root zone as its ZSK operator, and the root key (KSK) rollover finished in October 2026. The domain name base reached 182.5 million in Q3 2026, with AI website tools credited for growth, and .web launches from December 2026. Nothing public describes the internal AI platform beyond the job posting.

### Cited Findings
- Verisign provides registry services for .com and .net, which it says "support the majority of global e-commerce" (Form 10-K for 2025, filed 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- IANA lists "VeriSign Global Registry Services" as the .com manager (IANA record last updated 2026-03-10; read 2026-12-23). [IANA .com record](https://www.iana.org/domains/root/db/com.html)
- Verisign is the Root Zone Maintainer under its agreement with ICANN (the RZMA), whose current term ends 2032-10-20 (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- Until 2016 the root zone work ran under the Cooperative Agreement with the Department of Commerce; Amendment 33 (October 2016) released Verisign from those duties, and under the RZMA Verisign maintains the root zone, manages the root zone's zone signing key and distributes the root zone file to root operators. Older source (2016), still true because the RZMA term runs to 2032 (search text). [NTIA: Verisign Cooperative Agreement](https://www.ntia.gov/page/verisign-cooperative-agreement), [ICANN: RZMA](https://icann.org/en/stewardship-implementation/root-zone-maintainer-agreement-rzma)
- ICANN is the root KSK operator and Verisign the root ZSK operator; the DNSSEC Practice Statement for the root ZSK operator, version 2.2, took effect July 2024 (search text; PDF not opened). [IANA: DPS for the root ZSK operator v2.2](https://iana.org/dnssec/procedures/zsk-operator/dps-zsk-operator-v2.2.pdf)
- Root KSK rollover: KSK-2024 started signing the root zone on 2026-10-11 at 14:00 UTC; an ICANN headline dated 2026-10-15 reports the rollover "Completed as Planned". [ICANN: KSK rollover](https://www.icann.org/resources/pages/ksk-rollover) Verisign's blog has a post titled "2024 2026 root zone KSK rollover initial observations" (search result only; blog refused fetches). [Verisign blog](https://blog.verisign.com/security/2024-2026-root-zone-ksk-rollover-initial-observations/)
- Root servers: 13 letters run by 12 independent operators; Verisign operates A and J; 2,060 operational instances at 2026-12-23T17:09Z; the page lists 56 sites for A and 147 for J. [root-servers.org](https://root-servers.org/)
- The 10-K says Verisign operates "two of the thirteen" root servers, with secure data centers in Dulles and Ashburn, Virginia, and New Castle, Delaware, plus more than 200 points of presence worldwide (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- Domain name base: 182.5 million .com and .net registrations at 2026-09-30, up 6.1% year over year; 3.36 million net added in the quarter; 13.1 million new registrations in Q3 2026 against 10.6 million a year earlier (as of 2026-10-22). [Q3 2026 earnings release](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000038/q32026earningsrelease.htm) .com alone went from 166.6 million to 169.8 million. [Domain Name Wire, 2026-10-22](https://domainnamewire.com/2026/10/22/verisign-sets-another-registration-record-web-sunrise-in-december/)
- .com wholesale price: $10.26 to $10.97 per year from 2026-11-01, announced 2026-04-23. [Q1 2026 earnings release](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000019/q12026earningsrelease.htm), [Domain Name Wire, 2026-04-23](https://domainnamewire.com/2026/04/23/breaking-verisign-raising-wholesale-com-prices/) The contract allows up to 7% a year in each of the final four years of each six-year period; the current period began 2024-10-26 (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- .net wholesale price: $10.91 to $12.00 from 2027-03-01, announced 2026-08-27. [Domain Name Wire, 2026-08-27](https://domainnamewire.com/2026/08/27/verisign-announces-net-price-increase/) The .net agreement allows up to 10% a year (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- .web: delegated into the root zone with Verisign as registry operator (as of 2026-07-23). [Q2 2026 earnings release](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000026/q22026earningsrelease.htm) A trademark sunrise starts mid-December 2026, a limited registration period from mid-January 2027 into about April, then general availability (as of 2026-10-23). [webhosting.today, 2026-10-23](https://webhosting.today/2026/10/23/verisign-record-13-1-million-new-com-and-net-names-as-growth-speeds-up/)
- AI as a demand driver: the Q3 2026 10-Q credits "the evolution of AI tools used in content and website creation", and the CEO called AI a tailwind (as of 2026-10-23). [webhosting.today, 2026-10-23](https://webhosting.today/2026/10/23/verisign-record-13-1-million-new-com-and-net-names-as-growth-speeds-up/)
- AI as a risk: the 10-K says AI tools make cyberattacks more sophisticated, feed the growth in DDoS attacks, scale up social engineering, and raise Verisign's costs through demand for AI compute and network hardware (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- The AI platform itself: the only public description is the posting: "a new engineering team responsible for establishing and operating the company's on-premises Artificial Intelligence and Large Language Model platform", running "Kubernetes-based infrastructure and automation that enable secure, reliable AI tooling for engineers" (as of 2026-12-23). [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
- Verisign's blog lists a post built on a paper titled "Efficient and Secure Discovery for AI Agents: The Case for DNS" (search text only; date not shown). [Verisign blog](https://blog.verisign.com/)

### Inferences
- Keeping the AI platform on-premises fits a company whose 10-K stresses security and keeps its own data centers; expect questions on keeping data inside, access control and audit.
- An interviewer may ask why reliability matters so much here: a fault in .com resolution touches a large share of the web, and Verisign's mission line is about "reliability and confidence".

### Gaps
- No Verisign publication names the models, GPUs, inference servers or storage behind the AI platform.
- The KSK rollover blog post and the AI-agent discovery post could not be read (blog returned 403).

## 4. Verisign's stated values and the behavioral round

### Takeaway
Verisign's mission and values page (checked 2026-12-23) lists four values: stewardship of the internet and the company, passion for technology and continuous improvement, respect and integrity, and responsibility with "a higher standard". The behavioral bar, inferred from those values and the postings: careful change discipline and owning mistakes on systems where uptime is the product, curiosity and steady improvement (automation, less toil), honest communication, and clear writing.

### Cited Findings
- Mission: "Verisign enables the world to connect online with reliability and confidence, anytime, anywhere." (no date on the page; checked 2026-12-23). [Mission and values](https://www.verisign.com/about-us/mission-values/)
- The four values, verbatim (checked 2026-12-23): "We are stewards of the internet and our company" ("every decision and action preserves the trust people place in us and creates value for our shareholders"); "We are passionate about technology and continuous improvement" ("We embrace new technologies, ideas, and the potential they promise"); "We respect others and exhibit integrity in our actions"; "We take responsibility for our actions and hold ourselves to a higher standard". [Mission and values](https://www.verisign.com/about-us/mission-values/)
- Short form used by Verisign: "Stewardship, passion, responsibility and respect are at the core of who we are" (search text of a Verisign page, 2026-12-23). [Mission and values](https://www.verisign.com/about-us/mission-values/)
- Culture page: stewardship means Verisign "acts as a force for good online, in our communities, and on behalf of our employees"; employee communities and the Verisign Cares giving program (checked 2026-12-23). [Our culture](https://www.verisign.com/careers/our-culture)
- The posting calls Verisign "a mission focused, values driven company" and the role "a hands-on platform operations role focused on dependable execution, automation, and continuous improvement" (as of 2026-12-23). [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
- The sister SRE posting wants people "with a sense of purpose and for whom detail and craftsmanship are of their essence; individuals that are curious, demonstrate initiative, and love solving problems", and a "customer-oriented mindset" (as of 2026-12-23). [Greenhouse posting 8215249003](https://job-boards.greenhouse.io/verisign/jobs/8215249003)
- All employees take annual ethics and compliance training and monthly data security training; average tenure is about 11 years and turnover is "relatively low" against benchmarks (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- Behavioral themes in older reports: a project you completed, a deep walk through your most complex system, and how you balance life outside work; the final director round mixes technical and behavioral questions [candidate reports only; search text]. [Glassdoor review RVW11788176](https://www.glassdoor.ie/Interview/Verisign-Interview-E7492-RVW11788176.htm)
- Employee sentiment, 2025: Glassdoor review titles from systems engineers include "Once a Strong Culture, Now a Leadership Crisis" and "Once a Great Company, Now Losing Its Way", and an August 2025 review is titled "Unmotivating"; another 2025 review lists flexible schedules as a pro (employee reviews, search text; one review shows conflicting dates). [Glassdoor RVW98675636](https://www.glassdoor.ca/Reviews/Employee-Review-Verisign-E7492-RVW98675636.htm), [Glassdoor RVW100988262](https://www.glassdoor.ca/Reviews/Employee-Review-Verisign-E7492-RVW100988262.htm), [Glassdoor RVW99557514](https://www.glassdoor.ie/Reviews/Employee-Review-Verisign-E7492-RVW99557514.htm)
- Blind: 3.7 overall from 15 reviews; work-life balance 4.6, compensation 3.3, culture 3.3, management 3.0, career growth 2.7 (as of 2026-12-23). [Blind company page](https://www.teamblind.com/company/Verisign/)

### Inferences
- Story mapping for the candidate: stewardship and responsibility, a time you followed a change process, rolled back, or owned a mistake; passion for technology and continuous improvement, the self-hosted Qwen image platform and the automation that cut validation time 50%; respect and integrity, saying plainly that Ansible is new and showing the learning project; a higher standard, the lost-rows fix checked against a count from the source.
- With 2025 reviews pointing at leadership and morale, expect "why Verisign" to be probed; mission and stability answers (11-year average tenure, profitable) are the honest ones.

### Gaps
- Verisign publishes no behavioral interview format or competency model.

## 5. Company facts, recent news and the team

### Takeaway
Verisign is a profitable, slow-growing registry business (2025 revenue $1.66 billion, net income $826 million, 928 employees) whose 2026 ran ahead of plan: domain base growth guidance rose from 1.5% to 3.5% in February to 6.5% to 7.0% in October. It returns cash through buybacks and an $0.81 quarterly dividend. Jim Bidzos is Executive Chairman, President and CEO; John Calys became CFO in May 2025. No layoffs were found. The AI platform team is new and its manager is not named.

### Cited Findings
- What it sells and to whom: .com and .net registry services, root zone maintenance and two root servers (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm) Domains are sold through registrars: Verisign planned to offer .web "through its registrar channel" (as of 2026-07-23). [Q2 2026 earnings release](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000026/q22026earningsrelease.htm)
- Full year 2025 (released 2026-02-05): revenue $1.66 billion, up 6.4%; operating income $1.12 billion; net income $826 million; diluted EPS $8.81; domain base 173.5 million, up 2.6%; 3.4 million shares bought back for $859 million; $1.08 billion of authorization left; dividends paid $215.2 million in 2025; on 2026-02-03 the board raised the quarterly dividend 5.2% to $0.81. [Q4 2025 earnings release](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000005/q42025earningsrelease.htm)
- Q1 2026 (released 2026-04-23): revenue $429 million, up 6.6%; net income $215 million; diluted EPS $2.34; base 176.1 million, up 3.7%; 11.5 million new registrations; $214 million of buybacks. [Q1 2026 earnings release](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000019/q12026earningsrelease.htm)
- Q2 2026 (released 2026-07-23): revenue $434.6 million, up 6.0%; net income $217 million; diluted EPS $2.38; base 179.1 million, up 5.1%; a record 12.7 million new registrations; the board added about $884 million to the buyback, for $1.50 billion available. [Q2 2026 earnings release](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000026/q22026earningsrelease.htm)
- Q3 2026 (released 2026-10-22): revenue $443.0 million, up 5.7%; operating income $296.5 million; net income $212.6 million; diluted EPS $2.35 after a $7.5 million pre-tax loss "related to certain assets held for sale"; base 182.5 million, up 6.1%; $189 million of buybacks, $1.36 billion left; cash and securities $476 million; dividend $0.81 paid 2026-11-24. [Q3 2026 earnings release](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000038/q32026earningsrelease.htm)
- 2026 guidance (given on calls, not in releases): domain base growth 1.5% to 3.5% in February (search text and report 039), 5.2% to 6.0% in July, 6.5% to 7.0% in October; revenue $1.755 billion to $1.760 billion and operating income $1.188 billion to $1.192 billion in October. [Domain Name Wire, 2026-02-05 (search text)](https://domainnamewire.com/2026/02/05/verisign-reports-earnings-plans-future-product-launch-and-hints-at-price-increase/), [webhosting.today, 2026-10-23](https://webhosting.today/2026/10/23/verisign-record-13-1-million-new-com-and-net-names-as-growth-speeds-up/)
- Assets held for sale: the Q4 2025 call tied part of a rise in operating expenses to "an impairment charge on real estate held for sale" (search text of a transcript); the Q3 2026 release does not say what the assets are. [Q4 2025 call transcript (search text)](https://www.aol.com/articles/verisign-vrsn-q4-2025-earnings-222526168.html)
- Executive officers as of 2026-02-05: D. James Bidzos, Executive Chairman (since 2009), CEO (since 2011) and President (since April 2024); John D. Calys, EVP and CFO since May 2025; Danny R. McPherson, EVP, Technology and Chief Security Officer since April 2022; Thomas C. Indelicarto, EVP, General Counsel and Secretary. [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- CFO change: George E. Kilguss III, EVP and CFO, retired effective 2025-05-31 and consulted until 2025-07-24. [8-K, 2025-05-30](https://www.sec.gov/Archives/edgar/data/1014473/000101447325000028/vrsn-20250530.htm) Calys, then SVP, Global Controller and Chief Accounting Officer, was named his successor in February 2025. [8-K exhibit, 2025-02-13](https://www.sec.gov/Archives/edgar/data/1014473/000101447325000007/vrsn8-k21325xex991.htm)
- Board changes: Thomas F. Frist III resigned 2025-06-10 [8-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447325000030/vrsn-20250610.htm); Matthew J. Desch (CEO of Iridium) joined 2025-10-06 [8-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447325000042/vrsn-20251006.htm); Timothy Tomlinson, a director since 1995, resigned 2025-11-21 [8-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447325000051/vrsn-20251121.htm). At the 2026-05-21 annual meeting all seven nominees were elected, the equity plan was extended to 2036, and a stockholder proposal for an independent chair failed. [8-K, 2026-05-21](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000023/vrsn-20260521.htm)
- No executive officer change was filed in 2026 through 2026-10-22 (the only 2026 Item 5.02 filing covers the equity plan) (as of 2026-12-23). [EDGAR 8-K list](https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=0001014473&type=8-K&dateb=&owner=include&count=40)
- Contracts with ICANN and the US government: the Cooperative Agreement with the Department of Commerce covers .com, renewed automatically on 2024-11-30 for six years and renews again on 2030-11-30 unless Commerce objects; the .com Registry Agreement with ICANN must be renewed by 2030-11-30 and carries a "presumptive" right of renewal; the .net agreement was renewed 2023-06-29 and runs to 2029; the 10-K also cites OFAC sanctions rules and China registry licenses (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- Workforce: 928 employees at 2025-12-31 (926 full-time), 859 (about 93%) in the US; "Most employees are in the office a minimum of two days per week" (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- Hiring now: 19 postings on Verisign's Greenhouse board (2 are general applications), mostly Reston plus New Castle, DE and Fribourg, Switzerland: two SRE Kubernetes jobs, data center, network, storage, database, security, software and finance roles (as of 2026-12-23). [Greenhouse board API](https://boards-api.greenhouse.io/v1/boards/verisign/jobs?content=true)
- Layoffs: Blind's Verisign page shows no layoff posts (as of 2026-12-23). [Blind company page](https://www.teamblind.com/company/Verisign/) Report 039 found no layoff reporting in a search on 2026-12-18. [Report 039](../../career-data/reports/039-verisign-2026-12-18.md)
- The team: "a new engineering team responsible for establishing and operating the company's on-premises Artificial Intelligence and Large Language Model platform"; it works with "infrastructure, security, and engineering teams"; team size and manager not stated (as of 2026-12-23). [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)

### Inferences
- The team probably sits in the technology organization led by the EVP, Technology and Chief Security Officer, since it serves Verisign's engineers and runs on internal infrastructure. Not stated anywhere.
- A record growth year, a .web launch and a $1.36 billion buyback make 2026 a confident year; budget for the new team looks safe, but that is an inference.

### Gaps
- Whether the dividend began in 2024 or earlier is not stated in the sources read (2025 payments prove it existed before 2025).
- What the assets held for sale are (the transcript points to real estate; not confirmed).
- The AI team's size, manager, users and stack.

## 6. Five questions to ask

### Takeaway
Ask about the stack, on-call, office days, what a new team must deliver first, and where Ansible fits. Each question rests on a sourced fact.

### Cited Findings
1. "The Kubernetes SRE posting describes on-prem, bare-metal clusters with Kyverno policies, GitOps and a monthly patching cycle. Does the AI platform run on that shared platform or on its own GPU clusters, and what serves the models?" Ties to the sister posting (as of 2026-12-23). [Greenhouse posting 8215249003](https://job-boards.greenhouse.io/verisign/jobs/8215249003)
2. "The Kubernetes and network management postings name a 24x7 on-call rotation; this one names alert response but no rotation. Will this role join a rotation, at what tier, and how is it paid?" (as of 2026-12-23). [Greenhouse posting 8235837003](https://job-boards.greenhouse.io/verisign/jobs/8235837003)
3. "The 10-K says most employees are in the office at least two days a week. Which days does this team keep, and is it the same for a new team?" (as of 2026-02-05). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
4. "This is a new team. What must the platform deliver in its first six months, who are its first users, and how will you know it works: adoption, SLOs, tickets?" [inferred from JD] [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
5. "Where does Ansible sit next to GitOps and Terraform here: node builds, GPU drivers, RHEL settings? How much is expected on day one?" [inferred from JD] [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
- Spare: "What data may go into the platform, and how are models and containers vetted before they run, given the 10-K's notes on AI-driven attacks?" [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- Spare: "How does a change to the AI platform pass Verisign's change policies, and how long does a normal change take?" [inferred from JD]

### Inferences
- Questions 1 and 5 also show that the candidate read the sister posting and understands the platform, which a new-team hiring manager will notice.

### Gaps
- None beyond the open facts in sections 2 and 5.

## 7. Site topics for this job

### Takeaway
Study Linux host troubleshooting and Kubernetes first, then the Ansible topic (inside the Terraform subject), monitoring and incidents, DNS, and pipelines. The site lacks LLM serving on Kubernetes, IT change management for platform work, bare-metal Kubernetes lifecycle, access lifecycle, and the root zone and registry primer.

### Cited Findings
Site coverage checked by searching `site/data/` on 2026-12-23 (read only):
- Ansible: a topic "Ansible: setting up servers" in the DevOps guide (`interview/devops-topics-3.js`, tagged imp "less", with a playbook, handlers and idempotency), linked from subject `terraform`, plus a term card in `t/pipetools.js`. [site/data/interview/devops-topics-3.js](../../site/data/interview/devops-topics-3.js)
- RHEL: SELinux sits in subject `process` and dnf in subject `boot`; RHEL is named in `q/linux.js` and `interview/linux-sources.js`. [site/data/subjects.js](../../site/data/subjects.js)
- Kubernetes RBAC: in subject `k8s` (`devops#rbac`, and a RoleBinding term in `t/k8s.js`); a GPU case (`devops#cs-gpu`) in subject `k8s-bad`. [site/data/subjects.js](../../site/data/subjects.js)
- etcd and kubeadm appear only in `t/k8s.js`, `guide/devops.js` and `interview/devops-deep.js`; Kyverno, cert-manager, vLLM, Ollama, "model serving", "GPU Operator" and "device plugin" have no hits. [site/data](../../site/data/)
- On-call appears in 16 files (for example `guide/support-deploy.js`, `behavioral.js`); "change management" and "change window" have no hits, while ITIL and change advisory boards appear only in the IT support and data center material (`t/itsupport.js`, `guide/dc-tech.js`). [site/data](../../site/data/)
- DNS at a DNS company: `guide/support.js` section `sup-net`, linked from subject `dns`, covers authoritative and recursive servers, zone transfers, negative caching, DNSSEC and anycast; "KSK" and "rollover" have no hits. [site/data/guide/support.js](../../site/data/guide/support.js)
- The site's Verisign text says Verisign "runs the .com registry and two of the 13 root server names" and that the 13 names are served by "more than 2,000" instances. Both match the sources: IANA lists VeriSign Global Registry Services for .com, and root-servers.org shows Verisign running A and J and 2,060 instances on 2026-12-23. [IANA .com record](https://www.iana.org/domains/root/db/com.html), [root-servers.org](https://root-servers.org/)

Subject ids, in order:
- More important:
  - `linux-short`, then `process` (permissions, SELinux), `boot` (systemctl, journalctl, dnf), `disk`, `load`, `linux-logs`, `linux-net`: the posting requires Linux administration and production troubleshooting, and desires RHEL.
  - `k8s` and `k8s-bad`: the core of the job; RBAC is in `k8s`, and a pod Pending on a GPU request is in `k8s-bad`.
  - `terraform`: it holds the Ansible topic, which this posting requires. The site tags Ansible Less important overall; for this job treat it as More important.
  - `monitoring`: alert response, SLOs, dashboards.
  - `incident` and `postmortem`: alert response, problem isolation, writing it up.
  - `method`: how to search for a fault out loud, which every troubleshooting round rewards.
  - `dns`, including its "DNS at a company that runs DNS" section: Verisign's product, and DNS depth shows up in Verisign reports.
  - `pipeline` and `git`: CI/CD workflows, source control, GitOps.
  - `rounds-devops`: what DevOps and platform rounds look like.
  - `project` and `stories`: resume deep dives and the director round.
- Less important: `net-short`, `tcp`, `tls`, `lb`, `firewalls`, `net-tools` (the posting asks for foundational networking); `docker`; `release`; `iam` and `signin` (least privilege and sign-in ideas for access provisioning; both lean on AWS and web apps); `aicost` (what the platform's users care about: model, speed, cost); `scripts`; `ready`; `why-that`; `why`; `recruiter`; `questions`; `ai-tools`; `code-puzzle` only if the recruiter announces a coding round.
- Can skip: AWS-only subjects (`aws-core`, `lambda`, `dynamo`, `ecs-eks`, `cfn`, `vpc`, `endpoints`, `hybrid`, `cdn`, `dns-aws`, `apigw`, `hosting`, `compute`, `aws-news`), customer-facing subjects (`roleplay`, `demo`, `objections`, `pilot`), data and BI subjects, project management and data center subjects.
- Not on the site yet:
  1. Serving LLMs on Kubernetes on your own hardware: GPU nodes and how pods get a GPU, inference servers, model storage, quotas per team.
  2. Change management for platform operations: change windows, approvals, a rollback plan, patch cycles.
  3. Bare-metal Kubernetes lifecycle at a working level: etcd backup and restore, version upgrades, certificate rotation, admission policies such as Kyverno.
  4. Access lifecycle for an internal platform: onboarding, access reviews, offboarding.
  5. Registry and root zone primer: registry and registrar, root zone maintainer, KSK and ZSK, the 2026 KSK rollover.

### Inferences
- With Ansible required and the candidate new to it, the `terraform` subject's Ansible topic plus a small real playbook project is the highest-value study item that the site already has.

### Gaps
- I did not read each subject page in full; coverage was judged by term searches.

## 8. Risks for this candidate

### Takeaway
No citizenship, clearance or export-control wording appears in this posting or in any of Verisign's 19 open postings, and the applicant privacy notice mentions only references, criminal record, credit and other background checks after an offer. The real risks are the required Ansible, light RHEL administration evidence, a possible on-call rotation, a hybrid schedule of about two office days with a 70-mile rule, and a small chance of a LeetCode-style problem.

### Cited Findings
- No "citizen", "clearance", "polygraph", "export control" or "ITAR" wording in any of the 19 postings on Verisign's Greenhouse board; "background" appears only as "technical background" (scan on 2026-12-23). [Greenhouse board API](https://boards-api.greenhouse.io/v1/boards/verisign/jobs?content=true)
- The applicant privacy notice (effective 2025-06-05) covers "ordinary background checks where permitted under applicable law", criminal record checks and references after an offer, and a credit check "for the role" where required. It does not mention citizenship, export control, government screening or drug tests (read 2026-12-23). [Verisign privacy notice for job applicants](https://www.verisign.com/legal-center/privacy/privacy-job-applicants/)
- The 10-K's human capital section says nothing about clearances or citizenship, and the filing does not discuss export controls directly (first 100,000 of about 220,000 characters read). [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm)
- The application form asks whether the applicant is or was a US government civilian or military employee, and whether the applicant has "a personal (extended family or friend) or business relationship with a Non-U.S. government official or employee of a state-owned enterprise"; both are required yes or no questions, next to questions on prior Verisign work and relatives at Verisign (as of 2026-12-23). No Verisign page explains how the answers are used. [Greenhouse API, job 8010830003](https://boards-api.greenhouse.io/v1/boards/verisign/jobs/8010830003?questions=true)
- Hybrid and distance: the form says "Reston-based employees must live within a 70-mile driving distance of the office" (as of 2026-12-23) [Greenhouse API, job 8010830003](https://boards-api.greenhouse.io/v1/boards/verisign/jobs/8010830003?questions=true); "Most employees are in the office a minimum of two days per week" (as of 2026-02-05) [10-K](https://www.sec.gov/Archives/edgar/data/1014473/000101447326000006/vrsn-20251231.htm); 2025 employee reviews mention a two-day return-to-office mandate (employee reviews, search text; dates conflict between summaries). [Glassdoor reviews page](https://www.glassdoor.com.hk/Reviews/Verisign-upper-management-Reviews-EI_IE7492.0,8_KH9,25.htm)
- On-call: the two Kubernetes SRE postings and the network management posting require a 24x7 rotation; this posting says only "monitoring, alert response, problem isolation, and resolution" (as of 2026-12-23). [Greenhouse posting 8215249003](https://job-boards.greenhouse.io/verisign/jobs/8215249003), [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
- Change management is part of the job: maintenance "following established change-management and security practices" (as of 2026-12-23). [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003)
- Coding tests: software engineer loops in 2024 and 2025 used easy to medium LeetCode-style problems; older software loops used Codility (three problems in 90 minutes, 2015). None is reported for operations roles [candidate reports only; search text]. [Glassdoor review page RVW92655012](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW92655012.htm), [Glassdoor review page RVW8038610](https://www.glassdoor.co.in/Interview/Verisign-Interview-E7492-RVW8038610.htm)
- Senior bar: none. "2+ years of related experience" at $89,900 to $121,700, against 8+ years at $135,800 to $183,800 for SRE Kubernetes (as of 2026-12-23). [Greenhouse posting 8010830003](https://job-boards.greenhouse.io/verisign/jobs/8010830003), [Greenhouse posting 8215249003](https://job-boards.greenhouse.io/verisign/jobs/8215249003)
- The required-tool gap: "experience with Ansible is required", and the CV shows none; Linux administration shows only as listed skills and Kubernetes work (as of 2026-12-18). [Report 039](../../career-data/reports/039-verisign-2026-12-18.md)

### Inferences
- The disclosure questions read like conflict-of-interest and anti-bribery screening, not eligibility rules; nothing Verisign publishes says they bar anyone. If the honest answer to the non-US government question was yes (for example a relative in a Taiwan government or state-owned job), expect a short follow-up, and answer it plainly.
- A green card holder who cannot hold a clearance is not blocked by anything found for this job. Verisign's US government ties (the Commerce Department agreement) are contracts about .com, not personnel clearances.
- On-call is likely at some point for a platform that engineers depend on, even if the posting is silent.

### Gaps
- The rest of the 10-K (about 120,000 characters) was not read for personnel security wording.
- Office days for this specific team, on-call terms, and whether a coding round applies to SRE candidates are unknown; ask the recruiter.

## Coverage

Candidate reports counted (interview reports only; employee reviews listed separately):
- Glassdoor: 17 interview reports, all read as search text because Glassdoor refused fetches. By year: 2026: 1 (campus); 2025: 3 (software engineer, July, Herndon; analyst, May; technical intern, April); 2024: 2 (software engineers, May and November, Reston); 2022: 2 (intern, Reston; project manager, Washington, DC); 2020: 1 (research engineer); 2018: 1 (intern online test); 2017: 1 (systems engineer); 2015: 1 (Codility); 2014: 1 (software engineer IV); 2012: 1 (Java test); undated: 3 (Software Engineer II on the DNS platform, probably late 2024 or early 2025; a networking-heavy loop, probably about 2016; a senior software engineer in Bengaluru with DNS basics). A Herndon summary with "a low-key coding problem" (2024 or 2025) may duplicate the July 2025 report and is not counted separately.
- Blind: 2 interview threads, both 2021.
- Taro: 1 (2015).
- Reddit: 0. Indeed: 0 (page refused the fetch). LeetCode Discuss: 0.
- Total: 20 reports, 4 of them from 2025 or 2026 (5 if the DNS Software Engineer II report is from 2025). None is for an SRE, DevOps, platform or operations job.
- Employee reviews used for culture and office days: 4 Glassdoor reviews from 2025 (search text) and Blind's rating page.
- Employer sources: 8 Verisign pages or postings (job posting and API, two sister postings, board API, mission and values, culture, careers, meet our teams, applicant privacy notice) and 13 SEC filings or exhibits (10-K, four earnings releases, six 8-Ks, the 8-K list, one exhibit). Neutral or news sources: root-servers.org, IANA (2 pages), ICANN (2 pages), NTIA, Domain Name Wire (4 articles, one as search text), webhosting.today, one transcript as search text.

Where intel is sparse:
- No SRE or platform interview report at Verisign; the round-by-round guide leans on the posting, the sister SRE posting and other roles' loops.
- Nothing public on the AI platform's stack, users or team size.
- Office days and on-call for this team; whether SRE candidates get a coding test.
- Glassdoor dates come from search summaries, and two summaries disagree on the year of one Herndon report.

Disagreement with the study site:
- None on facts. The site's Verisign line ("runs the .com registry and two of the 13 root server names", "more than 2,000" instances) matches IANA and root-servers.org (A and J; 2,060 instances on 2026-12-23).
- Weighting note, not an error: the site tags its Ansible topic Less important overall, but this posting requires Ansible, so the card should raise it to More important for this job.
- The site's DNS-company section predates the root KSK rollover; a line that KSK-2024 began signing the root zone on 2026-10-11 would make it current.

Missing site topics: LLM serving on Kubernetes on your own hardware (GPU nodes, inference servers, model storage, quotas); change management for platform operations; bare-metal Kubernetes lifecycle (etcd backup and restore, upgrades, certificate rotation, Kyverno); access lifecycle for an internal platform (onboarding, access reviews, offboarding); registry and root zone primer (registry and registrar, root zone maintainer, KSK and ZSK, the 2026 KSK rollover).
