// Written by tools/card-digest.js from career-data/interview-prep/ellkay-epmo-ai-business-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["ellkay-epmo-ai-business-analyst"] = {
 "first": [
  "pm-agile",
  "ai-biz",
  "agents"
 ],
 "short": [
  "The evidence is thin. No report exists for this role or for any business analyst role at ELLKAY. About six Glassdoor search summaries (project manager candidates, a 2021 Data Migration Engineer, and reports with no role shown) suggest 2 or 3 steps: a recruiter screen or a first round on your work history, the hiring manager, then a director (dates mostly not shown; the review search on 2026-12-23 did not show the director step again) ( [candidate reports only]). Here the hiring manager is most likely the Senior Director, ePMO, to whom the role reports (as of 2026-12-17) [inferred from JD].",
  "A technical round is possible. A Data Migration Engineer (Dec 2021) had a technical round with technical query questions after a first round on work history, and a SQL Developer (date not shown) was asked scenario questions and how much data they had handled [candidate reports only; different roles]. Corrected on 2026-12-23 (review): this bullet said the 2021 Data Migration Engineer took a technical written test and was asked the scenario and data volume questions; the search summaries describe an interview round with query questions, and the other questions come from the SQL Developer page. Neither shows the analyst loop has a test, so ask the recruiter whether an exercise (an Asana workflow, an Excel task or a requirements write-up) comes before the director round, and have a scale number ready for each example: data volume, users, time saved.",
  "What likely decides it [inferred from JD]: a scenario such as \"here is our project intake process: how would you automate it in Asana and measure the result?\" The researcher expects the answer to be rules, custom fields and review steps, not code.",
  "The one thing to practice: one intake workflow on paper: the form fields, the rules (trigger, condition, action), where an AI step sorts or drafts, where a person reviews the exceptions, and the baseline you measure before and after. It covers the evaluation's three predicted questions: automating intake with human review of exceptions, proving time saved against a baseline, and a dashboard you built and who used it (as of 2026-12-21).",
  "Biggest gap: the posting requires workflows built on a no-code or low-code platform and prefers advanced Asana; neither is in your CV. Honest answer, as the evaluation suggests: \"Asana AI Studio is new to me. I build the same logic in code: a tool-calling agent in which a person approves each proposed edit, and a multi-agent chatbot that validates internal processes.\"",
  "\"Why us\" fact: ELLKAY, a healthcare data company in business since 2002, is building up AI. Its homepage sells \"AI-ready\" data infrastructure, and its open roles on 2026-12-23 include a Senior AI Engineer for LLM and agentic workflows and a Director of AIML Engineering. This role partners with the enterprise AI and engineering teams. For the industry around it (TEFCA, the QHINs and the FHIR API rules of January 1, 2027), study `ind-health`.",
  "Expect a quick pace and weak follow-up: one candidate said the process felt rushed and the recruiter stopped replying (date not shown; [candidate reports only, 1 of about 6]). Send a short recap after each round. The posting had 824 applicants by 2026-12-21 and 884 on 2026-12-23, when it was still open."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen or first round",
    "Not reported",
    "A recruiter",
    "For the 2021 Data Migration Engineer: work history and the job's basics"
   ],
   [
    "Technical round",
    "Not reported for this role; a Data Migration Engineer (Dec 2021) had a technical round with technical query questions after round 1 (corrected on 2026-12-23 (review) from \"written test\")",
    "Not reported",
    "Not reported for this role"
   ],
   [
    "Hiring manager",
    "Not reported",
    "The hiring manager; for this role most likely the Senior Director, ePMO [inferred from JD]",
    "For project managers: how you handled a general work situation (Sep 2024), and which project method you use (Sep 2024 and Jan 2026)"
   ],
   [
    "Take-home or case",
    "Not reported",
    "Not reported",
    "Possibly a working session on an Asana workflow or a dashboard [inferred from JD]",
    "Not reported"
   ],
   [
    "Director",
    "Not reported",
    "A director",
    "Not reported"
   ],
   [
    "Checks",
    "Timing not reported",
    "HR",
    "The application asked for an attestation covering background verification, credit and criminal records included, and consent to a monthly healthcare sanctions check"
   ]
  ]
 },
 "ask": [
  "Of the four automation targets in the posting (intake, risk identification, executive reporting, compliance), which comes first, and what is its baseline today?",
  "Which Asana plan and AI Studio tier (Basic, Plus or Pro) does the ePMO use, and are AI Teammates turned on?",
  "How will the ePMO work with the new AI engineering team, with several AI roles open now, on integrations and data readiness?",
  "With a new CTO since May 2026, which delivery metrics does leadership watch most closely?",
  "How are access and human review handled for AI workflows that touch healthcare project data?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "pm-agile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-biz"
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
    "design-connect"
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
    "pm-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aieval",
    "ai-live"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dash"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-people"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-risk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pilot"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "bizcase"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vague"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "program-sense"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "health"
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
    "powerbi"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "excel"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stories"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-pm"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why"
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
    "legacy-move"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-techbasics"
   ]
  }
 ]
};
