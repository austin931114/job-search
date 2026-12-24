// Written by tools/card-digest.js from career-data/interview-prep/oddball-integration-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["oddball-integration-engineer"] = {
 "first": [
  "rounds-similar",
  "api",
  "code-data"
 ],
 "short": [
  "The work: build REST APIs and data integrations that map and load CMS data files, write tested code, build pipelines on AWS, and troubleshoot data and interoperability issues during testing, to help replace legacy Medicare claims processing (as of 2026-12-23).",
  "Expect four steps within a few weeks (as of 2026-12-23). Other Oddball roles reported hands-on questions and fault cases (an AWS server, an app in Docker) and, for a software engineer, a skills test (dates not shown) [candidate reports only, 2 of 4]. Dated reports for other roles: a DevOps loop went from an HR screen to a Zoom interview with developers to the direct manager, over about 2 months, and a 2023 loop had a phone technical screen, pair programming and a final talk with a VP (as of 2023 to 2025-06) [candidate reports only, 2 of 4].",
  "Practice: a small Python job that reads a claims-like file, checks and maps each field, loads it, and reports rejected rows with reasons; then expose the result through a small REST API with tests [inferred from JD].",
  "Biggest gaps: no health care or claims data, and no Java, COBOL or mainframe work (report 130). Honest answer: \"I have not worked with claims data. I have mapped messy files into clean tables and accounted for every row, which is the core of this job.\"",
  "Why Oddball: it holds the CWF task orders, including a new one that started on 2026-12-01 (as of 2026-11-25). Other postings for this team mention a separate prime contractor, so ask how the work is split (as of 2026-12-23) and what follows when that task order ends in March 2027."
 ],
 "steps": {
  "rows": [
   [
    "Four interview steps (names not published)",
    "Within weeks; remote-first company",
    "Not stated",
    "Not stated"
   ],
   [
    "HR screen (seen in a DevOps role)",
    "Length not reported",
    "HR",
    "Background, fit"
   ],
   [
    "Technical questions and fault cases (seen in DevOps roles)",
    "Not stated in the older reports; a Zoom interview with developers (2025-06); a live task chaining Docker, AWS CLI and Terraform commands to deploy AWS resources (2022)",
    "Engineers",
    "Ansible, Kubernetes, Linux; a fault on an AWS server; an app in Docker"
   ],
   [
    "Phone technical screen and pair programming (seen in one 2023 loop)",
    "Coding on two frameworks the candidate would use every day; not tricky",
    "Engineers",
    "Practical coding"
   ],
   [
    "Skills test (seen in a software engineer role)",
    "Platform and length not reported",
    "None",
    "Not reported"
   ],
   [
    "Manager or leader round",
    "The direct manager (DevOps, 2025-06); a VP (2023)",
    "Manager or VP",
    "Culture fit, and whether your goals match the role"
   ],
   [
    "Offer and early feedback",
    "Structured feedback in the first two weeks of the job",
    "Manager",
    "Not applicable"
   ]
  ]
 },
 "ask": [
  "What are the four interview steps, and who runs each one?",
  "Oddball's CWF task order runs to March 2027, with options to June 2027, and other postings for this team mention a separate prime contractor. How is the work split, and what comes after March 2027?",
  "Which CMS data files will I map first, and in what formats?",
  "How do you prove that a new integration gives the same results as the legacy claims checks?",
  "How does the team use Claude Code or Copilot today, and what review rules apply to AI-written code?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-similar"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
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
    "pipes"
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
    "reconcile"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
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
    "aws-core",
    "pm-agile"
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
    "hc-payment"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "legacy-move"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "git"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "docker"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-gov"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "pm-implement"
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
    "hire-checks",
    "hire-auth"
   ]
  }
 ]
};
