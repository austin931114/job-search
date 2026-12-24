// Written by tools/card-digest.js from career-data/interview-prep/chainguard-technical-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["chainguard-technical-support-engineer"] = {
 "id": "chainguard-technical-support-engineer",
 "employer": "Chainguard",
 "title": "Technical Support Engineer, AMER - East",
 "tracker": 36,
 "score": "3.9",
 "status": "Applied",
 "job": "support",
 "line": "a recruiter call, a hiring manager interview (behavioral with light technical questions), a technical assessment of unreported format, then an in-depth technical interview, perhaps a senior leader at the end [candidate reports only, 2 for this job, the fuller one from a January 2024 interview]; two to six weeks across other roles; Chainguard publishes no steps.",
 "risk": "a screen-out on \"how many years in support?\" (no support title against 3+ years asked), followed by a hands-on assessment on minimal images, so lead with an honest count and the Volvo Cars support results, and practice breaking and fixing public Chainguard images first.",
 "first": [
  "k8s-bad",
  "docker",
  "k8s"
 ],
 "short": [
  "Evidence is thin. Two Glassdoor reviews for this job, posted in March and December 2025 and read only as search summaries, describe a recruiter call, a hiring manager interview (behavioral with light technical questions) and a technical assessment, with an in-depth technical interview planned after it [candidate reports only, 2]. The steps after the recruiter call come from the December review, which dates its interview January 2024, so that loop may have changed since. Across other Chainguard roles, search summaries describe a recruiter, then the hiring manager, then a practical step (a take-home, a mock call or a technical assessment), sometimes a senior leader at the end, over two to six weeks [candidate reports only]. The assessment's format is not reported, so ask the recruiter.",
  "The one skill to practice: debugging containers built on minimal images that often have no shell [inferred from JD]. Cover CrashLoopBackOff after a base image switch (a non-root user, a missing library), ImagePullBackOff (registry sign-in, pull tokens, entitlements), and `kubectl debug` with an ephemeral container.",
  "Biggest gaps: no support title against 3+ years supporting enterprise customers, and about 1 year 7 months of Kubernetes and Helm against 3+ years with Linux, Docker and Kubernetes (as of 2026-12-18). Honest answer: \"I have no support title. I ran Kubernetes and Helm platforms and built the classifier that cut support processing time 90% at Volvo Cars, and your posting asks people who are close to apply.\"",
  "Decide your on-call answer now: the job includes an after-hours, weekend and holiday rotation (as of 2026-11-24). Ask how often it comes around. The title says AMER - East, but the posting names no time zone or working hours; its location is remote in the United States, and it was still open on 2026-12-23.",
  "For \"why us\": Support and Engineering are one organization with one reporting chain, support engineers can read the whole codebase, and Support already makes 25% of the fixes that need engineering work.",
  "Both reports are negative, one about silence after the hiring manager left and one about a generic rejection after the recruiter call, so ask for a timeline at each step [candidate reports only, 2 of 2]. A Glassdoor summary says 48% of Chainguard candidates, across all roles, rate their interview positive; seen only in search text and not checked on the page."
 ],
 "steps": {
  "lead": "Typical: not published. Together the two reports show at least 4 steps after the application, and a possible values talk would make 5 [inferred from JD]; time to offer not reported; one candidate waited more than two weeks between steps (interview January 2024, review posted 2025-12-24) [candidate reports only, 2]. Across other roles the loop runs two to six weeks, and some loops end with a senior leader, which supports the possible fifth step [candidate reports only]. No hiring page exists: the careers page, this posting and the first 10 postings in Chainguard's Greenhouse feed have no interview text (as of 2026-12-23).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter call",
    "A call; length not reported",
    "A recruiter",
    "Your background, basic fit"
   ],
   [
    "Hiring manager interview",
    "Behavioral with some light technical questions",
    "The hiring manager",
    "How you work; basic container knowledge"
   ],
   [
    "Technical assessment",
    "Not reported: a lab, a take-home or a quiz",
    "Not reported",
    "Container and Kubernetes troubleshooting [inferred from JD]"
   ],
   [
    "In-depth technical interview",
    "Planned in one report, never held",
    "Probably support engineers or engineering [inferred from JD]",
    "Deeper troubleshooting"
   ],
   [
    "Values or leadership talk",
    "Possible; not reported for this job",
    "A senior leader, as in some loops for other roles",
    "The four values"
   ]
  ],
  "notes": [
   "In the review posted 2025-12-24, the candidate passed the hiring manager interview and the assessment and was promised the in-depth technical interview; two weeks later the hiring manager had left the company, and nothing more came. Rated average, negative, no offer. The review dates the interview January 2024, almost two years before it was posted [candidate reports only]. Corrected on 2026-12-23 (review): this line said the interview date does not fit the post date; search summaries of 2026-12-23 show both dates on the same review (RVW101963079), so read it as a late review of a January 2024 loop.",
   "In the March 2025 review, a recruiter call with questions about the candidate's background ended in a generic rejection email; rated easy, negative, no offer [candidate reports only]. A session on 2026-12-22 also counted 2 Glassdoor reports for this job family.",
   "Other Chainguard jobs: customer success had a peer interview with two CSMs, then the recruiter and the hiring manager, with no presentation or case and about one to two hours of talks in all; an enterprise solutions engineer was asked to explain Docker containers to a non-technical person, then to a technical one (search summaries; one 2026-12-23 summary dates the container question May 2024, the other date is not shown) [candidate reports only, 2]. Pooled summaries for solutions engineer, sales engineer and customer success jobs add questions on handling a disagreement with an account executive and on a deal you closed; one sales loop had five rounds with account research and a mock discovery call, another about four weeks with five interviews and a panel presentation; experiences were mixed, from clear communication to ghosting, rushed interviews and a hiring manager who left mid-process (dates mostly not shown) [candidate reports only].",
   "dataford.io says its Chainguard guide rests on 45 interview reports, with role guides for account executive, customer success engineer, marketing analytics and solutions engineer, and none for support; the page refused reads, so this is search text only [prep-site retelling].",
   "The careers page describes no steps. It says recruiting email comes only from @chainguard.dev addresses, and that Chainguard never asks for money (as of 2026-12-23)."
  ]
 },
 "ask": [
  "\"The posting says Support makes 25% of the fixes that need engineering work. What does a new engineer's first fix look like, and who reviews it?\"",
  "\"How often does AMER East on-call come around, and how are weekends and holidays shared?\"",
  "\"The Repository beta added private uploads on December 8, and premium images reached Amazon ECR Public on November 30. Which products bring the most tickets right now?\"",
  "\"The Guardener converts Dockerfiles. Does Support use it during migrations, or do customers bring its output to you?\"",
  "\"Which ticketing system and SLAs do you use, and where does CSM work end and Support work begin?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "k8s-bad"
   ],
   "why": "CrashLoopBackOff and ImagePullBackOff are the likely core cases."
  },
  {
   "tier": "more",
   "ids": [
    "docker"
   ],
   "why": "what a container is, exit codes, multi-stage builds, and image scanning, SBOMs and signing."
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ],
   "why": "Pods, Services and Helm, the posting's daily tools."
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "one change at a time, said aloud."
  },
  {
   "tier": "more",
   "ids": [
    "hire-fit"
   ],
   "why": "your answer to \"no support title\": the pull toward support, and proof that you have done some of it."
  },
  {
   "tier": "more",
   "ids": [
    "hire-manager"
   ],
   "why": "the one reported hiring manager round for this job mixed behavioral and light technical questions [candidate reports only, 1]."
  },
  {
   "tier": "more",
   "ids": [
    "process"
   ],
   "why": "non-root users and \"Permission denied\" in minimal images."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "a container and an image, for two audiences."
  },
  {
   "tier": "more",
   "ids": [
    "writing"
   ],
   "why": "write-ups of new issues and knowledge base articles."
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ],
   "why": "updates that keep customers informed and SLAs met, and ranking your own queue."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "the after-hours, weekend and holiday on-call rotation."
  },
  {
   "tier": "more",
   "ids": [
    "ecs-eks"
   ],
   "why": "EKS is a plus, and premium images are now in ECR Public."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ],
   "why": "CI/CD and GitHub, and scanner terms such as SBOM."
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ],
   "why": "supply chain security and vulnerability scanning are the posting's bonus points: fix flaws in CISA's KEV list first rather than by CVSS score alone, what an SBOM answers, what SOC 2 proves, and how security vendors earn renewals."
  },
  {
   "tier": "more",
   "ids": [
    "terraform"
   ],
   "why": "named in the requirements."
  },
  {
   "tier": "more",
   "ids": [
    "advise"
   ],
   "why": "bugs and feature requests passed on to Engineering with evidence."
  },
  {
   "tier": "more",
   "ids": [
    "linux-logs"
   ],
   "why": "Linux is a requirement; read its logs when a container will not start."
  },
  {
   "tier": "more",
   "ids": [
    "linux-inside"
   ],
   "why": "the posting asks for 3+ years of Linux; why `docker stop` waits 10 seconds when the app runs as PID 1, and strace and /proc to see which file a process looks for and cannot open."
  },
  {
   "tier": "more",
   "ids": [
    "git"
   ],
   "why": "GitHub is named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "how to answer about EKS, a vulnerability scanner or a knowledge base tool you have not used."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "frontier models are among the tools the posting names."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support"
   ],
   "why": "the usual rounds, since Chainguard publishes none."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ],
   "why": "the technical assessment's format is not reported, so ask which test it is and what its rules are; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "patterns"
   ],
   "why": "an image that runs on a laptop but not in the customer's cluster is the works-only-here shape; no reports either way, and the posting does not name it."
  },
  {
   "tier": "less",
   "ids": [
    "hire-follow"
   ],
   "why": "both reports for this job end without a clear answer or with a generic rejection."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "Chainguard sells subscriptions, and an active subscription is checked on every pull of premium images; how subscription software earns renewals and expansion; no reports either way, and the posting does not name it."
  }
 ],
 "missing": [
  "Package management and dynamic linking in minimal images: glibc versus musl, a binary that will not start because a shared library is missing, and the -dev variants that add a shell and a package manager. The Senior TSE posting names package management and dynamic linking; `linux-inside` shows strace finding a file that a program cannot open, but no subject covers shared libraries, glibc versus musl, or the -dev variants.",
  "Why two vulnerability scanners report different CVE counts for one image, and how to explain the difference to a customer: a likely ticket [inferred from JD]; `docker` covers what a scan finds and what a clean scan does not prove, and `ind-sec` now covers which flaws to fix first (KEV before a CVSS score) and what an SBOM answers, but no subject explains why two scanners disagree."
 ]
};
