// Written by tools/card-digest.js from career-data/interview-prep/optum-associate-ai-ml-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["optum-associate-ai-ml-engineer"] = {
 "id": "optum-associate-ai-ml-engineer",
 "employer": "Optum (UnitedHealth Group)",
 "title": "Associate AI/ML Engineer",
 "tracker": 47,
 "score": "3.6",
 "status": "Applied",
 "job": "ai-eng",
 "line": "posting closed as of 2026-12-23; if the application moves: maybe an online assessment, a review of days to weeks, maybe a recorded video, a recruiter call, one or two technical interviews (basic coding, ML and LLM concepts, an AI design), then a manager or HR round.",
 "risk": "the posting is closed (HTTP 404, and UHG's job search finds no requisition 2394474, as of 2026-12-23), so this loop may never start; if it does, the posting requires 2+ years of Java with Spring Boot and Kafka, which you do not have, and a 2025 Optum Java loop went from each concept straight to \"now write it\" [candidate reports only].",
 "first": [
  "rag",
  "agents",
  "project"
 ],
 "short": [
  "**Status first.** The posting (remote anywhere in the US, $77,000 to $137,600) is closed: its link returns HTTP 404 and UHG's job search finds no requisition 2394474 (as of 2026-12-23); it was live on 2026-12-18. Review \"can take several days or weeks\", so the application may still be under review; the tracker stays as it is. No repost was found; the closest open US remote job is Associate Software Engineer, requisition 2397898 (Python AI work with LangGraph, RAG and evals; $60,200 to $107,400; posted 2026-11-06) (as of 2026-12-23).",
  "**What decides it:** your AI work. A July 2026 Associate AI/ML Engineer loop had basic coding, then a design for a system that ingests a company's internal documents (as of 2026-07); another had easy stack-based coding, then an agentic application design (as of 2025-11, date uncertain). A senior India candidate passed the technical rounds but lost at the manager round for lacking \"Agent Development Kit or related AI tooling\" experience (as of 2026-05-23) [candidate reports only].",
  "**Steps UHG prints, and a timed test flag:** an online assessment for some positions, before recruiter review; recorded answers of up to 3 minutes each, in most cases with up to 3 takes, \"reviewed by a human\"; a drug test before you start (as of 2026-12-23). UHG's page names no platform today; an earlier version named HireVue. A November 2025 report began with a \"LeetCode-style coding quiz\" (as of 2025-11), and in February 2026 Optum India's first round for Java roles was \"an AI-based coding round\" that built several features, with no word on AI help (as of 2026-03-30) [candidate reports only]. Practice easy array, stack and hash map problems in Python under a timer, and ask which test applies.",
  "**The one exercise:** a 5-minute walk through the Proptimal agent, ready for two follow-ups Optum interviewers used: \"how did you prove it?\" (a 2025 interviewer asked how a candidate ensured \"100% accuracy\" in a data migration) and \"now ship it\" (a December 2025 task grew from cleaning a dataset to an API, a Dockerfile, then a GitHub Actions workflow) (as of 2025-03-30 and 2025-12-20) [candidate reports only].",
  "**Biggest gap and the answer:** the posting requires 2+ years of Java with Spring Boot, REST APIs and event-driven design such as Kafka (as of 2026-12-18). Say you have none in production, that your typed language is C# (.NET) and your services are Python (FastAPI), map the API and microservice ideas across, and say how you are learning Spring Boot. Do not claim Java.",
  "**Best \"why us\" fact:** UnitedHealth plans $3.6 billion of AI spending across 2026 and 2027, with about $8 billion of returns expected through 2028 (as of 2026-12-16), and more than 80% of its 22,000 software engineers already use AI to write code or build agents (as of 2026-04-06). This team, Optum Health Financial Tech, builds \"GenAI, Agentic AI, LLM, and RAG-based solutions\" (as of 2026-12-18)."
 ],
 "steps": {
  "lead": "Typical: 2 to about 5 rounds in AI and ML reports (as of 2025 to 2026) [candidate reports only]. An Optum-tagged reply on Blind says \"There is no standardized interview process\" (as of 2025-11-13) [candidate reports only]. Time to offer: not published; one December 2025 loop took four days from recruiter contact to rejection [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Online assessment (some positions)",
    "Before recruiter review; platform not printed. Reported: HackerRank (2019, 2020), a coding quiz (2025), a feature-building round in India (2026)",
    "Nobody",
    "\"skills and competencies\""
   ],
   [
    "Application review",
    "\"several days or weeks depending on applicant volume\"",
    "Recruiter",
    "Qualifications"
   ],
   [
    "Recorded video (if used)",
    "Preset questions, up to 3 minutes each, in most cases up to 3 takes, a practice question; a person reviews it; HireVue in an earlier page version",
    "Nobody live",
    "You, your projects, why Optum"
   ],
   [
    "Recruiter screen",
    "Phone; a prep blog says 15 to 30 minutes for US roles",
    "Recruiter",
    "Fit, interest"
   ],
   [
    "Technical interviews, 1 or 2",
    "Live video; about 1.5 hours, then 1 hour, in a December 2025 Mumbai report",
    "Engineers, or a panel of three",
    "Resume deep dive, basic coding, ML and LLM concepts, an AI design, some behavioral questions"
   ],
   [
    "Manager or HR round",
    "Live video",
    "Manager or HR",
    "Fit, agent tooling"
   ],
   [
    "Offer, then drug test",
    "The recruiter guides onboarding",
    "Recruiter",
    "Not a test"
   ]
  ],
  "notes": []
 },
 "ask": [
  "\"How much of the daily work is Java and Spring Boot versus Python, and which service would I touch first?\"",
  "\"Which Optum Financial or Optum Health products use this team's GenAI work: member support, call centers, or payments?\"",
  "\"When data includes PHI, how does the team reach models, and what does the AI governance review check before launch?\" (\"AI governance standards\" in)",
  "\"How do you decide a RAG or agent feature is good enough to ship: a test set, human review, or business numbers after launch?\"",
  "\"With the AI investment expected to pay back through 2028, how is this team's impact measured: hours saved or cost per case?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rag"
   ],
   "why": "a 2026 associate loop asked for a design that ingests internal documents."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "agentic design reported; a manager round screened on agent tooling."
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ],
   "why": "resume grilling in every detailed report."
  },
  {
   "tier": "more",
   "ids": [
    "ml",
    "ml-basics"
   ],
   "why": "probability, bias and variance, LoRA and QLoRA reported."
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "code-build",
    "code-puzzle"
   ],
   "why": "Python and pandas coding, the clean-then-serve task, and easy array and stack problems under time."
  },
  {
   "tier": "more",
   "ids": [
    "tests",
    "oa-video"
   ],
   "why": "an assessment for some positions and recorded interviews; the video topic cites UHG's rules."
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ],
   "why": "the honest answer to \"do you know Java?\" and Java's core ideas."
  },
  {
   "tier": "more",
   "ids": [
    "frontend"
   ],
   "why": "React, Angular and Node.js are named in the posting; Angular's building blocks next to React."
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more",
    "health",
    "stories"
   ],
   "why": "SQL coding reported; PHI rules at a health company; six values and preset video questions."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "pipeline"
   ],
   "why": "REST APIs and CI/CD are named in the posting, and both were steps of the December 2025 data engineering loop."
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ],
   "why": "it names Optum throughout: claims and the medical loss ratio, the January 2027 FHIR API deadline, the rule that a licensed clinician makes the medical call when AI assists a coverage decision, and a ready Optum sentence for \"why us\"."
  },
  {
   "tier": "more",
   "ids": [
    "azure",
    "stream"
   ],
   "why": "Azure and Kafka are named in the posting; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "docker",
    "k8s"
   ],
   "why": "also steps of that December 2025 loop; the posting does not name them."
  },
  {
   "tier": "less",
   "ids": [
    "recruiter",
    "oa-code",
    "oa-code-other",
    "ai-tools",
    "hire-leaving"
   ],
   "why": "(the March 2026 question)."
  },
  {
   "tier": "less",
   "ids": [
    "design-how",
    "aieval",
    "design-access",
    "aicost"
   ],
   "why": "building secure, monitored AI apps is the job, but the posting names none of these by name; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "hc-plans"
   ],
   "why": "health savings accounts and how Optum Financial earns from its accounts; no round is known to test them."
  }
 ],
 "missing": [
  "Spring Boot basics (dependency injection, REST controllers, exception handlers) and Java streams. A 2025 Optum loop asked about each, then asked for code. The site covers Java's core ideas but not Spring."
 ]
};
