// Written by tools/card-digest.js from career-data/interview-prep/chainguard-technical-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["chainguard-technical-support-engineer"] = {
 "first": [
  "k8s-bad",
  "docker"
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "docker"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "process"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ecs-eks"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vuln"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "terraform"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "angry"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "linux-logs"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "linux-inside"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "git"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-support"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "patterns"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  }
 ]
};
