// Written by tools/card-digest.js from career-data/interview-prep/optum-associate-ai-ml-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["optum-associate-ai-ml-engineer"] = {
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "project"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ml",
    "ml-basics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "code-build",
    "code-puzzle"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tests",
    "oa-video"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "langs"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "frontend"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql",
    "sql-more",
    "health",
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "pipeline"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "azure",
    "stream"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "docker",
    "k8s"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "recruiter",
    "oa-code",
    "oa-code-other",
    "ai-tools",
    "hire-leaving"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "design-how",
    "aieval",
    "design-access",
    "aicost"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hc-plans"
   ]
  }
 ]
};
