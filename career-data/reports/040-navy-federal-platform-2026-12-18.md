# Evaluation: Navy Federal Credit Union - Platform Engineer

**Date:** 2026-12-18
**Via:** none (direct application)
**Archetype:** Platform and cloud operations (Kubernetes on Azure). Nearest profile fit: target titles "Cloud Operations Engineer (junior or mid)" and "Site Reliability Engineer (junior or mid)" in config/profile.yml, and the infrastructure side of archetype 2 (Data, Analytics and Automation, "Systems Automation")
**Score:** 3.7/5
**Decision:** Apply
**Legitimacy:** High Confidence
**Work Auth:** ➖ Not needed
**URL:** https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/33977
**PDF:** output/040-navy-federal-platform-cv-yong-nan-chang-2026-12-18.pdf
**Batch ID:** 2026-12-18-040
**Verification:** active. On 2026-12-18 Oracle's public REST API (recruitingCEJobRequisitionDetails, Id 33977, site CX_1001) returned the full requisition: ExternalPostedStartDate 2026-12-09T21:48:55+00:00, ExternalPostedEndDate 2026-12-23T05:00:00+00:00 (11:59 PM Eastern on 2026-12-22).
**Posting ID:** Navy Federal req 33977 (Oracle RequisitionId 300007079755453).
**Earlier Navy Federal report:** 013 (Associate AI Engineer, job 34618). The owner applied there on 2026-12-17.

**Apply.** A mid-level Kubernetes platform role (2 to 5 years) on Azure that matches the Volvo Cars platform work in cv.md (Kubernetes clusters, Helm, autoscaling, Terraform on Azure), posted at $79,200 to $124,500 at a stable employer; the gaps are depth of production cluster administration, AKS by name, and the monitoring stack, and the commute to Vienna is borderline.

---

## A) Role Summary

| Field | Value |
|---|---|
| Archetype detected | Platform and cloud operations engineer (Kubernetes administration, preferably AKS). Not one of the four ranked archetypes in modes/_profile.md, but the target titles "Cloud Operations Engineer (junior or mid)" and "Site Reliability Engineer (junior or mid)" are in config/profile.yml target_roles, and the profile lists "Kubernetes and Terraform platform work" as a rank-2 proof point |
| Domain | Financial services. Navy Federal Credit Union, a member-owned credit union; enterprise IT for business-critical applications |
| Function | Run Kubernetes clusters (preferably AKS) in production: lifecycle (upgrades, patching, node pools, scaling), troubleshooting pods, nodes, ingress, networking and DNS, incident root cause analysis, infrastructure automation with Azure DevOps, Bicep or Terraform, and documentation |
| Seniority | Mid. Title has no level word. "2-5 years of experience in Cloud Engineering, Platform Engineering, Systems Engineering, or related fields." Range $79,200 to $124,500. Navy Federal also posts separate Senior platform seats, so this is the non-senior rung |
| Remote / work mode | Hybrid. Primary location Vienna, VA (Headquarters, 820 Follin Ln SE); second listed location Pensacola, FL. Monday to Friday, 8:00 AM to 4:30 PM. Office days per week not stated |
| Commute | Borderline. Vienna is on the owner's borderline list. About 21.9 miles in a straight line from Aldie to the headquarters coordinates in the posting; road distance not measured |
| Team size | Not stated |
| Culture screen | not evaluated in batch. Context: "An assessment may be required to compete for this position"; form not stated |
| TL;DR | Hands-on Kubernetes administration for a large financial institution, on Azure. Good tool match; the stretch is depth in day-to-day cluster operations |
| Profile caps applied | Location: Vienna is borderline (small penalty, flagged "borderline commute"). Low pay: the range floor ($79,200) sits $800 under the owner's $80,000 floor, but the top ($124,500) and midpoint are above it, so no "below your floor" flag. No hard limit hit |

**Work authorization:** ➖ Not needed. The role is in the US (`authorized_in: ["United States"]`) and `needs_sponsorship` is false. The posting has no sponsorship sentence.

**Dealbreaker gate:** no hit.
1. Location: hybrid in Vienna, VA, a borderline city that the owner's rules include with a flag. (Pensacola, FL is an alternative location, not a requirement.)
2. No citizenship, clearance, polygraph or public trust language anywhere in the requisition. The only regulatory line is a Bank Secrecy Act compliance clause.
3. Not senior; range $79,200 to $124,500, wholly below $150,000.
4. Not Amazon or AWS (AWS appears only as one of three acceptable clouds).
5. Not remote-hands, cabling, field service or trade work.
6. Travel not stated.

## B) CV Match

Importance was set from the JD alone before cv.md was read. article-digest.md does not exist.

| Requirement | Importance | Match | JD signal | Evidence / gap |
|---|---|---|---|---|
| Administer, maintain and troubleshoot Kubernetes clusters in production | critical (structural) | ⚠️ Partial | First bold qualification: "Hands-on experience administering, maintaining, and troubleshooting Kubernetes clusters in production environments."; first responsibility | "Managed Kubernetes clusters and Helm-deployed microservices with high availability, autoscaling, logging, and metrics." (Volvo Cars, Aug 2024 to Mar 2026, about 1 year 7 months). One bullet; cv.md does not describe upgrades, patching or specific incidents |
| Support large-scale containerized applications on Kubernetes | critical (structural) | ⚠️ Partial | Bold qualification: "Experience supporting large-scale containerized applications on Kubernetes"; repeated in responsibilities | Helm-deployed microservices with high availability and autoscaling; "Azure cloud architecture for an enterprise-scale distributed Spark platform". No scale figure (nodes, clusters, traffic) in cv.md |
| Kubernetes architecture: networking, storage, scheduling, resource management | high (structural) | ⚠️ Partial | "Strong understanding of Kubernetes architecture, networking, storage, scheduling, and resource management." | Autoscaling is in cv.md; networking, storage and scheduling are not named. Crossplane XRD APIs show work with Kubernetes custom resources |
| Troubleshoot workloads, cluster infrastructure and production incidents; root cause analysis | high (structural) | ⚠️ Partial | "Experience troubleshooting Kubernetes workloads, cluster infrastructure, and production incidents."; "Investigate production incidents, perform root cause analysis" | Root-cause troubleshooting is shown outside Kubernetes: "troubleshooting lost rows led to parallel 2-page PDF windows, which raised rows read from a 300-unit rent roll from 40 to all 301". No Kubernetes incident in cv.md |
| Scripting, infrastructure automation, CI/CD, containers | high (structural) | ✅ Strong | "Working knowledge of scripting, infrastructure automation, CI/CD pipelines, and container technologies." | Python, Bash, SQL, C#; Terraform infrastructure as code; "set CI/CD best practices" on an 11,000+ star open-source project; GitHub Actions, Docker, Linux in skills; "Cut validation time 50% with parallel automation scripts in C#, Bash, and SQL" |
| Cloud platform: Azure, AWS or GCP | high (structural) | ✅ Strong | "Experience with cloud platforms such as Microsoft Azure, AWS, or GCP." | Azure architecture with Terraform (Volvo Cars); Spark ETL into Azure Synapse and Azure Data Lake Storage (Stampin' Up!); AWS (S3, EC2, Lambda, SageMaker); GCP BigQuery |
| 2-5 years in Cloud, Platform or Systems Engineering, or related fields | high (structural) | ✅ Strong | "2-5 years of experience in Cloud Engineering, Platform Engineering, Systems Engineering, or related fields." | Resume says 4+ years; about 3 years full-time (Stampin' Up! on Azure data, Volvo Cars AI & Platform Engineer, Yatta Ops) plus freelance since Aug 2023. Platform-titled time is about 1 year 7 months; the rest is "related" cloud and data engineering |
| Bachelor's degree in CS, IT, Engineering, or equivalent | meaningful (structural) | ✅ Strong | "Bachelor's degree in Computer Science, Information Technology, Engineering, or equivalent combination of education and experience." | B.S. Statistics (Data Science), Minor in IT, BYU; M.Eng. Industrial Engineering & Operations Research, UC Berkeley |
| Infrastructure automation with Azure DevOps, Bicep, Terraform; Helm and GitOps | meaningful (structural) | ⚠️ Partial | Responsibility: "Develop and maintain infrastructure automation using Azure DevOps, Bicep, Terraform, or similar tools." | Terraform and Helm are in cv.md. Azure DevOps, Bicep and GitOps are not |
| Kubernetes security, RBAC, identity management | meaningful (structural) | ❌ Missing | Responsibility: "Support Kubernetes networking, load balancing, ingress configurations, identity management, and security controls." | Not in cv.md. Nearest: CVE vulnerability data at CrowdStrike, secure local LLM inference |
| Hands-on AKS administration, including upgrades, node pools, autoscaling | preferred (structural) | ⚠️ Partial | Desired: "Hands-on experience administering Azure Kubernetes Service (AKS)"; "AKS upgrades, node pool management, cluster autoscaling" | Kubernetes and Azure are both in cv.md and autoscaling is named, but cv.md does not say the clusters were AKS. Do not claim AKS unless the owner confirms it |
| Monitoring: Azure Monitor, Log Analytics, Prometheus, Grafana, Dynatrace | preferred (structural) | ⚠️ Partial | Desired: "Familiarity with Azure Monitor, Log Analytics, Prometheus, Grafana, Dynatrace, or similar monitoring solutions." | cv.md says "logging, and metrics" on the Kubernetes platform; no tool named |

+4 lower-importance requirements not listed: NGINX ingress, Azure Load Balancer, private endpoints and Azure networking (preferred, missing); Kubernetes or Azure certification such as CKA or Azure Administrator Associate (preferred, missing); documentation and operational procedures (low_signal, partial: specs written as product owner); collaboration (low_signal, met).

### Gaps

1. **Production Kubernetes administration depth (critical, partial).**
   - Blocker? No. The Volvo Cars bullet is direct evidence, and the posting is mid-level.
   - Interview risk: scenario questions such as "a node is NotReady", "pods stuck in Pending", "an AKS upgrade failed halfway", "DNS resolution fails inside a pod", asked by people who do this daily.
   - Mitigation: prepare two real stories from the Volvo Cars cluster work (what broke, how it was found, what changed). Then rehearse a standard triage order out loud: `kubectl describe` and events, node conditions, resource requests and limits, CoreDNS, ingress controller logs. If time allows, stand up a small AKS cluster on a free Azure account and run one version upgrade and one node pool change, and describe it as practice.
2. **Large-scale containerized applications (critical, partial).**
   - Interview risk: "How many nodes and clusters? What traffic?" cv.md gives no numbers.
   - Mitigation: the owner should recall the real scale of the Volvo Cars platform before the screen. Never estimate a number that cannot be backed.
3. **Kubernetes networking, storage, scheduling; incident root cause analysis (high, partial).**
   - Interview risk: questions on Services and kube-proxy, CNI choices (Azure CNI vs kubenet), persistent volumes, taints and tolerations, and a "walk me through an incident" question.
   - Mitigation: one evening on each topic with the Kubernetes docs; use the lost-rows story as the root cause example (reproduce, isolate, fix, measure: 40 to all 301 rows), then connect it to how the same method applies to a cluster incident.

## C) Level and Strategy

1. **Level detected:** mid. 2 to 5 years asked, no level word, $79,200 to $124,500. Navy Federal posts separate "Senior Platform Engineer" seats (for example Oracle Cloud at $114,500 to $179,500, found by search). The candidate's natural level is entry to mid (4+ years on the resume, about 3 full-time). This sits in band.
2. **Sell the level without stretching:**
   - "I ran Kubernetes clusters and Helm-deployed microservices at Volvo Cars, with high availability, autoscaling, logging and metrics."
   - "I designed the Azure architecture for an enterprise-scale Spark platform and wrote it as Terraform."
   - "I built Crossplane XRD APIs so developer teams could get infrastructure on their own." Self-service platform tooling is what platform teams build.
   - "I set CI/CD best practices on an 11,000+ star open-source project."
3. **If they downlevel:** an associate platform seat at Navy Federal is still a good long-term path (Kubernetes and Azure skills, a large stable employer). Hold base near $100,000 (target), and accept down to $90,000 without discussion; $80,000 to $90,000 only because this job has good long-term potential.

## D) Compensation and Demand

- **Company type:** Government / academic / nonprofit tier is the closest fit for reliability purposes: a member-owned, not-for-profit credit union with published grade-based ranges. Operationally it behaves like an enterprise / traditional corporate employer (formal HR, Oracle HCM, structured grades). High confidence.
- **Compensation reliability:** High. The posting states "Targeted Salary Range: $79,200 - $124,500 annually", and says "You are paid within the salary range, based on your experience, location and market position."

| Source | Figure | Notes |
|---|---|---|
| Advertised (this posting) | "$79,200 - $124,500 annually" | "Targeted Salary Range" field; base pay, annual, USD |
| Navy Federal, other Platform Engineer postings (job boards, via search) | Mid-level Platform Engineer (Azure Cloud) and (Desktop Infrastructure): $96,100 to $123,200; an untitled-level Platform Engineer: $78,400 to $123,200 | Third-party copies, not verified on Navy Federal's own site. Consistent with this range |
| Navy Federal, Senior Platform Engineer (Oracle Cloud), via search | $114,500 to $179,500 | Senior rung, out of scope; confirms this posting is the non-senior seat |

- **Advertised range:** $79,200 to $124,500 base.
- **Likely guaranteed base:** for 2 to 5 years asked and about 3 years full-time, likely the middle of the range, roughly $95,000 to $110,000 (estimate, not a figure from the posting). The posting says Navy Federal "reserves the right to fill this role at a higher/lower grade level".
- **Variable / conditional cash components:** none stated in the posting.
- **Expected stable cash:** the base.
- **Non-cash benefits:** not listed in the posting; it points to the Benefits page of the Navy Federal Career Site (not opened).

**Read:** the midpoint ($101,850) matches the owner's target (about $100,000), and the top sits inside the acceptable range. Market median for a mid-level Kubernetes and Azure platform engineer in Northern Virginia is likely higher at tech firms, but this is a stable financial employer. Long-term potential is good (a core infrastructure skill set at a large employer), so an $80,000 to $90,000 offer would still be within the owner's rule, though below target. Comp scores 3.0/5.

**Form-range note:** the profile answer ($110,000 to $130,000) overlaps the posted range's upper part; $130,000 is above the posted top of $124,500.

**HR verification questions:**
1. Which grade is this seat, and where in the $79,200 to $124,500 range would someone with about 3 years full-time plus freelance work land?
2. How many office days per week at Vienna, and is the Pensacola location an alternative or a separate team?
3. Is there an on-call rotation for the clusters, and how is it compensated?
4. What does the "assessment" for this position involve (online test, hands-on lab, technical interview)?
5. What bonus or incentive pay applies to this grade, if any?

**Demand trend:** steady. Search found several Navy Federal platform engineering seats posted in late 2026 (Azure Cloud, SRE, Desktop Infrastructure, Virtual Server Engineering) and job-board reports of large batches of new Navy Federal postings in October and December 2026. No Navy Federal layoffs found. Navy Federal's own 2026 press release reports a "best place to work in IT" recognition.

Sources: [Built In: Navy Federal Platform Engineer (Azure Cloud)](https://builtin.com/job/platform-engineer-azure-cloud/8991715), [The Muse: Navy Federal platform engineer listings](https://www.themuse.com/jobs/navyfederalcreditunion/platform-engineer-azure-cloud), [The Muse: Senior Platform Engineer (Oracle Cloud)](https://www.themuse.com/jobs/navyfederalcreditunion/senior-platform-engineer-oracle-cloud), [Navy Federal press release: best place to work in IT 2026](https://www.navyfederal.org/about/press-releases/2026-press-releases/best-place-to-work-in-it-2026.html), [Built In: Navy Federal stability](https://builtin.com/company/navy-federal-credit-union/faq/stability-growth).

## E) Personalization Plan

| # | Section | Current state | Proposed change | Why |
|---|---------|---------------|------------------|-----|
| 1 | Headline | "AI & Data Engineer" | "AI & Platform Engineer, Kubernetes, Terraform, Azure" (the real Volvo Cars title) | Closest real title to "Platform Engineer"; no title inflation |
| 2 | Professional Summary | Opens with GenAI and fine-tuning | Open with Kubernetes clusters, Helm, high availability, autoscaling, logging and metrics; then Azure architecture with Terraform; Crossplane self-service; CI/CD; automation (50%); root-cause troubleshooting (40 to all 301 rows) | The JD's core is cluster operations and automation on Azure |
| 3 | Core Competencies | None | 8 tags from cv.md terms: Kubernetes Clusters & Helm; High Availability & Autoscaling; Logging & Metrics; Terraform Infrastructure as Code; Azure Cloud Architecture; CI/CD & GitHub Actions; Docker & Linux; Python, Bash & SQL Automation | Mirrors the qualifications list |
| 4 | Volvo Cars bullets | AI bullets first | Platform bullets first (Kubernetes, Azure with Terraform, Crossplane), AI bullets after | Puts the matching evidence at the top of page 1 |
| 5 | Freelance bullets | Proptimal agent work first | Aden CI/CD and backend first, then the lost-rows troubleshooting, then team lead and agent work; the prompt-caching bullet dropped | CI/CD and troubleshooting match the duties |
| 6 | Stampin' Up! | Validation bullet first | Azure Synapse and Azure Data Lake Storage bullet first | Adds a second Azure employer to the Azure story |
| 7 | Skills | Languages first | Cloud/DevOps line first; every line kept | JD order |

**Applied in the tailored CV** (output/040-navy-federal-platform-cv-yong-nan-chang-2026-12-18.pdf, 2 pages, letter): all seven changes. `verify-cv-facts.mjs` passed with one advisory warning (education associations not checked; no config/cv-facts.json). No claim was flagged. AKS, Azure DevOps, Bicep, Prometheus, Grafana and RBAC were not added, because cv.md does not show them.

**LinkedIn, top 5 changes:**
1. Headline: "AI & Platform Engineer | Kubernetes, Helm, Terraform | Azure, AWS, GCP".
2. About: open with the Volvo Cars Kubernetes and Azure platform work.
3. Skills: pin Kubernetes, Terraform, Helm, Azure, Linux.
4. If the Volvo Cars clusters were AKS, say so in the Volvo Cars entry (owner confirms first).
5. Open to Work: add Platform Engineer and Cloud Operations Engineer, Northern Virginia hybrid.

## F) Interview Plan

| # | JD requirement | STAR+R story | S | T | A | R | Reflection |
|---|----------------|--------------|---|---|---|---|------------|
| 1 | "administering, maintaining, and troubleshooting Kubernetes clusters in production" | Kubernetes platform (Volvo Cars) | Microservices on Kubernetes | Keep them available and observable | Managed clusters and Helm-deployed microservices with high availability, autoscaling, logging and metrics | Platform ran with logging and metrics (cv.md gives no metric) | Bring one concrete incident from that platform, told in full |
| 2 | "infrastructure automation using Azure DevOps, Bicep, Terraform" | Azure Spark platform (Volvo Cars) | Enterprise-scale distributed Spark platform | Design its cloud setup | Azure cloud architecture with Terraform infrastructure as code | Platform built (cv.md gives no metric) | Be ready to compare Terraform with Bicep honestly |
| 3 | "Collaborate with application and infrastructure teams" | Crossplane self-service (Volvo Cars) | Developer teams needed infrastructure | Let them get it without tickets | Created Crossplane XRD APIs for self-service infrastructure tooling | Self-service tooling delivered (cv.md gives no metric) | Platform work is a product for internal teams |
| 4 | "Investigate production incidents, perform root cause analysis" | Lost rows (Proptimal) | PDF and spreadsheet extraction pipeline | Rows from a 300-unit rent roll were going missing | Traced the loss and moved to parallel 2-page PDF windows | Rows read went from 40 to all 301; a 22-page read from 87s to 29s | Reproduce, isolate, fix, measure: the same order as a cluster incident |
| 5 | "scripting, infrastructure automation" | Validation automation (Stampin' Up!) | Slow manual data validation | Speed it up | Parallel automation scripts in C#, Bash and SQL plus Great Expectations checks | Validation time cut 50% | Automation is the lever; same idea for cluster maintenance runbooks |
| 6 | "CI/CD pipelines" | Open-source CI/CD (Aden) | An 11,000+ star open-source AI project | Keep community contributions reliable | Reviewed community pull requests and set CI/CD best practices | Practices set (cv.md gives no metric) | Links to GitOps, which the JD names |
| 7 | "Experience with cloud platforms such as Microsoft Azure" | Azure data platform (Stampin' Up!) | Data from OAuth REST APIs | Land it in Azure | Spark ETL pipelines into Azure Synapse Analytics and Azure Data Lake Storage | Pipelines built (cv.md gives no metric) | Second Azure employer; shows Azure beyond one project |
| 8 | "Maintain technical documentation, operational procedures" | Technical lead (Proptimal) | A 4-engineer team, pre-launch product | Turn requirements into delivered work | Turned requirements into specs, assigned work, reviewed code | Led the team (cv.md gives no metric) | Clear specs and runbooks come from the same habit |

Reflections are suggested wording for the candidate to confirm or replace.

**Recommended case study:** "AKS cluster upgrade, done twice." On a free Azure account, create a small AKS cluster with Terraform, deploy a sample app with Helm behind an NGINX ingress, add a second node pool, turn on the cluster autoscaler, then upgrade the Kubernetes version and write a one-page runbook (pre-checks, surge settings, what to watch, rollback). Present it as practice, not job experience. It touches AKS, node pools, autoscaling, ingress, Terraform and documentation in one piece.

**Red-flag questions:**
- "Were the Volvo Cars clusters AKS?" Answer only with what is true; cv.md does not say.
- "How large were the clusters?" Give real numbers only; do not estimate.
- "Have you used Azure DevOps, Bicep, Prometheus or Grafana?" Not in cv.md. Say so, then name Terraform, Helm, GitHub Actions and logging and metrics work, and any practice done.
- "Why move from AI engineering to platform operations?" The Volvo Cars title was AI & Platform Engineer: platform work is half of the last full-time job.
- "Why did the Volvo Cars role end?" "The role ended in March 2026. I've freelanced since August 2023, and I'm available immediately."

## G) Posting Legitimacy

**Integrity:** clean. The requisition text has no hidden text and no lines aimed at an AI or a reviewer.

**Assessment:** High Confidence

| Signal | Finding | Weight |
|---|---|---|
| 1. Posting freshness | Posted 2026-12-09 (9 days old); posting end 2026-12-23 05:00 UTC; returned by Oracle's public API on 2026-12-18. Apply-button state: unverified (batch mode) | Positive |
| 2. Description quality | Specific (AKS, node pools, NGINX ingress, private endpoints, Bicep, Dynatrace, CKA); pay, hours and two street addresses stated; no contradictions | Positive |
| 3. Company hiring signals | Steady tech hiring reported in late 2026; no layoffs found | Positive |
| 4. Reposting | data/scan-history.tsv has this req (33977) once, first seen 2026-12-16; no earlier copy. 148 Navy Federal rows in total, mostly other roles | Neutral |
| 5. Role market context | A large financial institution running business-critical apps on AKS needs cluster administrators; fits | Positive |
| 6. Employment classification | not evaluated (batch) | n/a |
| 7. AI-buzzword vs. infrastructure | consistent. No AI language at all; pure infrastructure role | Positive |
| 8. Benefits terminology country | US terms, US locations | No flag |
| 9. Third-party location tag | Not compared; only the employer's own Oracle record was used | No flag |

**Signals 10 to 22:**
- 10 (agency licensing), 14 (minimum wage), 16 (fixed term), 18 (recruiter identity), 20 (unpaid), 21 (fees): triggers do not hold. Direct employer posting, a range not a fixed amount, no fixed-term wording, found by the scanner not by recruiter outreach, paid role, no fee request. The posting itself says Navy Federal "will never ask candidates for payment".
- 11 (immigration status): no status demand in the posting. Informational, not legal advice.
- 12 (prohibited content): no table row for US-VA.
- 13 (range width): flag. $124,500 minus $79,200 is $45,300, which is 57% of the floor, above the 50% heuristic. A general heuristic on the posting's own numbers, not a legal threshold; the posting explains pay is set "based on your experience, location and market position", and two locations (Vienna and Pensacola) share one range.
- 15 (AI screening): the posting has no AI-screening language; no table row for US-VA.
- 17 (relocation purchasing power): not evaluated. The candidate would work at the primary location, Vienna, VA, in the same state as Aldie; Pensacola is an alternative, not a required move.
- 19 (vacancy status): the posting is silent; no table row for US-VA.
- 22 (accommodation): (a) the posting states accommodation is available: "If you need accommodation or assistance for a qualifying condition to complete the online application". (b) not needed. Informational only.

**Anomalies:** none aimed at a reviewer. "Navy Federal reserves the right to fill this role at a higher/lower grade level" and "An assessment may be required" are standard Navy Federal disclaimers (both also appear in report 013's posting).

**Prior contact:** the owner applied to Navy Federal's Associate AI Engineer (job 34618, report 013) on 2026-12-17. No earlier contact for this req.

## Verdict (lead)

**Apply.** A mid-level Kubernetes platform role (2 to 5 years) on Azure that matches the Volvo Cars platform work in cv.md (Kubernetes clusters, Helm, autoscaling, Terraform on Azure), posted at $79,200 to $124,500 at a stable employer; the gaps are depth of production cluster administration, AKS by name, and the monitoring stack, and the commute to Vienna is borderline.

## Risk Summary

| Signal | Status |
|--------|--------|
| Posting legitimacy | ✅ High Confidence |
| Employment classification | not evaluated |
| Culture screen | not evaluated |
| Interview red flags | no interview sessions yet |
| AI claims vs. infrastructure | ✅ consistent |
| AI-screening disclosure | no jurisdiction match |
| Fixed-term contract | ✅ no fixed term disclosed |
| Relocation purchasing power | not evaluated |
| Vacancy-status disclosure | no jurisdiction match |
| Unpaid placement | not evaluated |
| Candidate-paid fee | not evaluated |
| Accommodation notice | ℹ️ states accommodation available: "If you need accommodation or assistance for a qualifying condition to complete the online application" |

## Score Evidence

| Dimension | Score | Status | Source or observation | Unresolved question |
|---|---|---|---|---|
| CV match | 3.7/5 | supported | JD requirements against cv.md: Kubernetes clusters, Helm, autoscaling, logging and metrics, Terraform, Azure, CI/CD, scripting, containers, degree met or partly met; AKS by name, Azure DevOps, Bicep, RBAC, Prometheus or Grafana, CKA and Kubernetes incident stories not in cv.md | Whether the Volvo Cars clusters were AKS, and their scale |
| North Star alignment | 3.5/5 | supported | config/profile.yml target_roles lists "Cloud Operations Engineer (junior or mid)" and "Site Reliability Engineer (junior or mid)"; profile names Kubernetes and Terraform platform work as a rank-2 proof point; not a rank-1 customer-facing role | none |
| Compensation | 3.0/5 | supported | Posting: "$79,200 - $124,500 annually"; midpoint about $101,850 matches the ~$100,000 target | Where in the range the offer would land |
| Cultural signals | 3.5/5 | partial | Hybrid at Vienna (borderline commute, about 21.9 miles straight line), fixed 8:00 to 4:30 hours, large stable employer with IT workplace awards | Office days per week; on-call; assessment format |
| Red flags | -0.1 | supported | Borderline commute (flag). No hard limit | none |

| Dimension | Score |
|-----------|-------|
| CV match | 3.7/5 |
| North Star alignment | 3.5/5 |
| Compensation | 3.0/5 |
| Culture / working model | 3.5/5 |
| Red flags | -0.1 |
| **Global** | **3.7/5** |

**Global:** 3.7/5. The tools and the platform half of the last full-time job match closely, at a mid level, with a fair range and a stable employer. Held under 4.0 by thin evidence of day-to-day cluster administration (one cv.md bullet), the missing Azure-specific tools, a non-top-ranked role family, and the borderline commute. Above the 3.5 apply bar.

**Evidence confidence:** Medium. Office days, on-call and the assessment format are not stated, and whether the Volvo Cars clusters were AKS is unknown.

Verification priorities:
1. Owner: confirm whether the Volvo Cars Kubernetes clusters ran on AKS, and their rough size.
2. Ask the recruiter how many office days per week at Vienna.
3. Ask what the "assessment" involves.

**Positioning band:** target - a mid-level (2 to 5 years) platform seat in a target title family (cloud operations, SRE), whose core tools (Kubernetes, Helm, Terraform, Azure) are in cv.md, with partial gaps only in depth and Azure-specific tooling.

---

## Extracted Keywords

- Platform Engineer
- Kubernetes
- Azure Kubernetes Service (AKS)
- Azure
- Terraform
- Bicep
- Azure DevOps
- Helm
- GitOps
- CI/CD
- containers
- NGINX
- ingress
- autoscaling
- node pool
- Prometheus
- Grafana
- Dynatrace
- Azure Monitor
- RBAC
- root cause analysis
- AWS
- GCP

## Keyword Coverage

**ATS coverage: 39%** (9/23 keywords present)

_Scanned: cv.md (base CV, before per-role tailoring)._

**Present (9):** Platform Engineer, Kubernetes, Azure, Terraform, Helm, CI/CD, autoscaling, AWS, GCP

**Missing (14):** Azure Kubernetes Service (AKS), Bicep, Azure DevOps, GitOps, containers, NGINX, ingress, node pool, Prometheus, Grafana, Dynatrace, Azure Monitor, RBAC, root cause analysis

Missing means the keyword was not matched by this check. Your CV may describe the skill in other words.

> Diagnostic only. Add a missing keyword **only** if it reflects real experience: reformulated from your background, never fabricated.

### In your CV, not named in this JD (review, keep the differentiators)

Python, SQL, Bash, C#, R, GenAI, LLMs (GPT, Claude, Llama, Qwen), LangGraph, Multi-Agent Systems, RAG, MCP, Fine-Tuning (QLoRA, Unsloth), Transformers, PyTorch, Scikit-learn, NLP, Claude Code (AI coding agents), FastAPI, Next.js, React, .NET, SQLAlchemy, Alembic, Pytest, Playwright, Cypress, Postman, Tableau, Apache Spark, SparkSQL, ETL Pipelines, Data Modeling, Data Warehousing, Data Quality (Great Expectations), Relational Databases (PostgreSQL, Microsoft SQL Server), Azure Synapse Analytics, BigQuery, MongoDB, AWS (S3, EC2, Lambda, SageMaker), Docker, Linux, GitHub Actions, English (fluent), Mandarin (fluent)

Informational only. These terms do not change coverage. Keep relevant strengths even when the JD does not name them.

Note: cv.md shows Docker and Helm-deployed microservices, which this check does not count as "containers". "Root cause analysis" is not a cv.md phrase; the lost-rows troubleshooting is the closest evidence. The other missing terms (AKS, Bicep, Azure DevOps, GitOps, NGINX, node pool, Prometheus, Grafana, Dynatrace, Azure Monitor, RBAC) are not in cv.md and were not added to the tailored CV.

---

## Job Description (archived verbatim)

<!-- The employer's en dash in "2-5 years" is written here as "-" (house rule: no em or en dashes in reports). Everything else is the JD file text (jds/040-2026-12-18_navy-federal_platform-engineer.md) unchanged, as read from Navy Federal's Oracle requisition API on 2026-12-18. -->

# Platform Engineer, Navy Federal Credit Union (req 33977)

- **Title:** Platform Engineer
- **Company:** Navy Federal Credit Union
- **Req:** 33977 (Oracle RequisitionId 300007079755453), category Platform Engineering, Experienced Hires, Full time
- **URL:** https://fa-etbx-saasfaprod1.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/33977
- **Location:** Vienna, VA, United States (Headquarters, 820 Follin Ln SE, Vienna, VA 22180); also Pensacola, FL (Greater Pensacola Operations, 5510 Heritage Oaks Dr, Pensacola, FL 32526). Workplace type: Hybrid
- **Pay:** Targeted Salary Range: $79,200 - $124,500 annually
- **Posted:** 2026-12-09 (ExternalPostedStartDate 2026-12-09T21:48:55+00:00)
- **Posting ends:** 2026-12-23 (ExternalPostedEndDate 2026-12-23T05:00:00+00:00)
- **Source:** fetched 2026-12-18 from Oracle's public REST API (recruitingCEJobRequisitionDetails, Id 33977, siteNumber CX_1001); HTML converted to text, wording unchanged.

---

## Overview

Design, implement, administer, and maintain scalable, reliable, and secure cloud infrastructure platforms supporting enterprise applications. This role focuses on Kubernetes administration, preferably Azure Kubernetes Service (AKS), with an emphasis on managing large-scale, business-critical applications in production environments.

Responsible for Kubernetes cluster administration, lifecycle management, monitoring, troubleshooting, performance optimization, and automation. Collaborate with application development, infrastructure, and operations teams to ensure platform availability, security, scalability, and operational efficiency.

## Responsibilities

- Administer, configure, maintain, and troubleshoot Kubernetes clusters, preferably AKS, in enterprise production environments.
- Support **large-scale, business-critical applications running on Kubernetes**, ensuring availability, scalability, performance, and reliability.
- Manage Kubernetes cluster lifecycle activities, including upgrades, patching, node pool management, scaling, and maintenance.
- Troubleshoot Kubernetes infrastructure and workloads, including pods, nodes, deployments, ingress controllers, networking, DNS, and resource utilization.
- Monitor and optimize cluster performance, resource allocation, workload scheduling, and autoscaling.
- Investigate production incidents, perform root cause analysis, and implement improvements to enhance platform stability.
- Support Kubernetes networking, load balancing, ingress configurations, identity management, and security controls.
- Develop and maintain infrastructure automation using Azure DevOps, Bicep, Terraform, or similar tools.
- Collaborate with application and infrastructure teams to support deployments, resolve technical issues, and improve operational efficiency.
- Maintain technical documentation, operational procedures, and platform engineering standards.

## Qualifications

- Bachelor's degree in Computer Science, Information Technology, Engineering, or equivalent combination of education and experience.
- 2-5 years of experience in Cloud Engineering, Platform Engineering, Systems Engineering, or related fields.
- **Hands-on experience administering, maintaining, and troubleshooting Kubernetes clusters in production environments.**
- **Experience supporting large-scale containerized applications on Kubernetes**, including workload management, scalability, performance, and availability.
- Strong understanding of Kubernetes architecture, networking, storage, scheduling, and resource management.
- Experience troubleshooting Kubernetes workloads, cluster infrastructure, and production incidents.
- Experience with cloud platforms such as Microsoft Azure, AWS, or GCP.
- Working knowledge of scripting, infrastructure automation, CI/CD pipelines, and container technologies.
- Strong analytical, problem-solving, and collaboration skills.

**Desired Qualifications**

- **Hands-on experience administering Azure Kubernetes Service (AKS)** in enterprise production environments.
- Experience with AKS upgrades, node pool management, cluster autoscaling, and Kubernetes networking.
- Experience supporting high-availability, large-scale applications across multiple Kubernetes nodes and clusters.
- Knowledge of NGINX ingress controllers, Azure Load Balancer, private endpoints, and Azure networking.
- Experience with Azure DevOps, Azure Bicep, Terraform, Helm, and GitOps.
- Familiarity with Azure Monitor, Log Analytics, Prometheus, Grafana, Dynatrace, or similar monitoring solutions.
- Understanding of Kubernetes security, RBAC, identity management, and vulnerability remediation.
- Kubernetes or Azure certifications, such as CKA or Azure Administrator Associate.

**Additional Information**

**Hours:**

- Monday - Friday, 8:00AM - 4:30PM

**Location:**

- 820 Follin Lane, Vienna, VA 22180
- 5510 Heritage Oaks Drive, Pensacola, FL 32526

## About Navy Federal

Navy Federal provides much more than a job. We provide a meaningful career experience, including a culture that is energized, engaged and committed; and fierce appreciation for our teams, who are rewarded with highly competitive pay and generous benefits and perks.

Our approach to careers is simple yet powerful: Make our mission your passion.

- FORTUNE 100 Best Companies to Work For® 2025

- Yello and WayUp Top 100 Internship Programs

- Computerworld® Best Places to Work in IT

- Newsweek Most Loved Workplaces

- 2025 PEOPLE® Companies That Care

- Newsweek Most Trustworthy Companies in America

- Military Times 2025 Best for Vets Employers

- Best Companies for Latinos to Work for 2025

- Forbes® 2025 America’s Best Large Employers

- Forbes® 2025 America's Best Employers for New Grads

- Forbes® 2025 America's Best Employers for Tech Workers

- 2025 RippleMatch Campus Forward Award Winner for Overall Excellence 

- Military.com Top Military Spouse Employers 2025 

- 2025 Handshake Early Talent Award

From Fortune. ©2025 Fortune Media IP Limited. All rights reserved. Used under license. Fortune and Fortune Media IP Limited are not affiliated with, and do not endorse products or services of, Navy Federal Credit Union.

**Equal Employment Opportunity:** All qualified applicants will receive consideration for employment without regard to age, race, sex, color, religion, national origin, disability, veteran status, pregnancy, sexual orientation, genetic information, gender identity or any other basis protected by applicable law.

**Accommodations:** If you need accommodation or assistance for a qualifying condition to complete the online application (or during any stage of the hiring process), you can contact Navy Federal's Medical Accommodations team at medicalaccommodations@navyfederal.org or by calling 1-888-503-6013. This team cannot provide any information on job postings or application status.

**Disclaimers:** Navy Federal reserves the right to fill this role at a higher/lower grade level based on business need. An assessment may be required to compete for this position. Job postings are subject to close early or extend out longer than the anticipated closing date at the hiring team’s discretion based on qualified applicant volume. Navy Federal Credit Union assesses market data to establish salary ranges that enable us to remain competitive. You are paid within the salary range, based on your experience, location and market position. For additional details regarding compensation and benefits, review the Benefits page of the Navy Federal Career Site.

**Protect Yourself from Job Scams:** Navy Federal Credit Union jobs are posted on our career site, jobs.navyfederal.org and reputable job boards (e.g., LinkedIn, Indeed). We do not post jobs on social media marketplaces, messaging apps or unverified websites. We will never ask candidates for payment, bank details or personal financial information during the hiring process.

**Bank Secrecy Act:** Remains cognizant of and adheres to Navy Federal policies and procedures, and regulations pertaining to the Bank Secrecy Act.

---

## Machine Summary

```yaml
company: "Navy Federal Credit Union"
role: "Platform Engineer"
job_facts_cache: null
score: 3.7
legitimacy_tier: "High Confidence"
archetype: "Platform and cloud operations (Kubernetes on Azure); nearest profile fit Cloud Operations Engineer / SRE (junior or mid)"
final_decision: "Apply"
hard_stops: []
soft_gaps:
  - "Production Kubernetes administration shown in one cv.md bullet (Volvo Cars, about 1 year 7 months); no upgrade, patching or incident detail"
  - "AKS not named in cv.md; Azure DevOps, Bicep and GitOps missing"
  - "Kubernetes security, RBAC and identity management missing"
  - "Monitoring tools (Azure Monitor, Prometheus, Grafana, Dynatrace) not named; no CKA or Azure certification"
  - "Borderline commute: hybrid at Vienna, VA, about 21.9 miles straight line; office days not stated"
top_strengths:
  - "Managed Kubernetes clusters and Helm-deployed microservices with high availability, autoscaling, logging, and metrics (Volvo Cars)"
  - "Azure cloud architecture for an enterprise-scale distributed Spark platform with Terraform infrastructure as code"
  - "Crossplane XRD APIs for developer self-service infrastructure"
  - "CI/CD best practices on an 11,000+ star open-source project; Python, Bash and SQL automation (validation time cut 50%)"
risk_level: "Medium"
confidence: "Medium"
score_evidence:
  cv_match: "supported"
  north_star: "supported"
  compensation: "supported"
  culture: "partial"
  red_flags: "supported"
confidence_gaps:
  - "Whether the Volvo Cars clusters were AKS, and their scale"
  - "Office days per week at Vienna"
  - "Format of the assessment"
positioning_band: "target"
positioning_band_reason: "Mid-level 2 to 5 year platform seat in a target title family whose core tools (Kubernetes, Helm, Terraform, Azure) are in cv.md, with partial gaps in depth and Azure-specific tooling."
positioning_band_evidence:
  role_family: "partial"
  seniority: "supported"
  required_experience: "supported"
  scope: "supported"
evidence_freshness: "not_evaluated"
next_action: "Owner confirms whether the Volvo Cars clusters were AKS, then submits with the tailored CV before the posting ends 2026-12-22 11:59 PM Eastern"
work_auth: "not_needed"
discard_reasons: []
via: null
company_confidential: false
advertised_comp: "$79,200 - $124,500 annually"
reports_to: null
posting_location: "Vienna, VA, United States"
requirement_importance:
  - requirement: "Administer, maintain and troubleshoot Kubernetes clusters in production"
    jd_signal: "Qualifications list, first bold item; first responsibility"
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "Support large-scale containerized applications on Kubernetes"
    jd_signal: "Qualifications list, bold item; repeated in responsibilities"
    evidence: "structural"
    importance: "critical"
    match: "partial"
  - requirement: "Kubernetes architecture: networking, storage, scheduling, resource management"
    jd_signal: "Qualifications list"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Troubleshoot workloads, cluster infrastructure and production incidents; root cause analysis"
    jd_signal: "Qualifications list; responsibilities"
    evidence: "structural"
    importance: "high"
    match: "partial"
  - requirement: "Scripting, infrastructure automation, CI/CD, containers"
    jd_signal: "Qualifications list"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Cloud platform: Azure, AWS or GCP"
    jd_signal: "Qualifications list"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "2-5 years in Cloud, Platform or Systems Engineering, or related fields"
    jd_signal: "Qualifications list"
    evidence: "structural"
    importance: "high"
    match: "strong"
  - requirement: "Bachelor's degree in CS, IT, Engineering, or equivalent"
    jd_signal: "Qualifications list"
    evidence: "structural"
    importance: "meaningful"
    match: "strong"
  - requirement: "Infrastructure automation with Azure DevOps, Bicep, Terraform; Helm and GitOps"
    jd_signal: "Responsibilities; Desired Qualifications"
    evidence: "structural"
    importance: "meaningful"
    match: "partial"
  - requirement: "Kubernetes security, RBAC, identity management"
    jd_signal: "Responsibilities; Desired Qualifications"
    evidence: "structural"
    importance: "meaningful"
    match: "missing"
  - requirement: "Hands-on AKS administration, including upgrades, node pools, autoscaling"
    jd_signal: "Desired Qualifications"
    evidence: "structural"
    importance: "preferred"
    match: "partial"
  - requirement: "Monitoring: Azure Monitor, Log Analytics, Prometheus, Grafana, Dynatrace"
    jd_signal: "Desired Qualifications"
    evidence: "structural"
    importance: "preferred"
    match: "partial"
risk_summary:
  legitimacy: "high_confidence"
  classification: "not_evaluated"
  culture: "not_evaluated"
  interview_redflags: "not_evaluated"
  ai_infra: "consistent"
  ai_screening_disclosure: "no_match"
  fixed_term: "not_detected"
  relocation_purchasing_power: "not_evaluated"
  vacancy_disclosure: "no_match"
  unpaid_placement: "not_evaluated"
  candidate_fees: "not_evaluated"
  accommodation_notice: "states_accommodation"
```
