// Written by tools/card-digest.js from career-data/interview-prep/oddball-integration-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["oddball-integration-engineer"] = {
 "id": "oddball-integration-engineer",
 "employer": "Oddball",
 "title": "Integration Engineer",
 "tracker": 130,
 "score": "3.7",
 "status": "Applied",
 "job": "implementation",
 "line": "four interview steps that Oddball does not name, \"measured in weeks, not months\", with about 21 days to fill a seat on average (employer); for other Oddball roles, an HR screen, a technical or pair programming round with engineers, and a manager or VP round, over 2 weeks to 2 months [candidate reports only, other roles, 2022 to 2025-06].",
 "risk": "the posting does not say whether this role needs a CMS background investigation or at what risk level, and no candidate has reported this title; settle the questions in the block below at the first call.",
 "first": [
  "rounds-similar",
  "api",
  "code-data"
 ],
 "short": [
  "Settle the citizenship and background investigation question above at the recruiter call, before preparing further.",
  "The work: build REST APIs and data integrations that map and load CMS data files, write tested code, build pipelines on AWS, and troubleshoot data and interoperability issues during testing, to help replace legacy Medicare claims processing (as of 2026-12-23).",
  "Expect four steps within a few weeks (as of 2026-12-23). Other Oddball roles reported hands-on questions and fault cases (an AWS server, an app in Docker) and, for a software engineer, a skills test (dates not shown) [candidate reports only, 2 of 4]. Dated reports for other roles: a DevOps loop went from an HR screen to a Zoom interview with developers to the direct manager, over about 2 months, and a 2023 loop had a phone technical screen, pair programming and a final talk with a VP (as of 2023 to 2025-06) [candidate reports only, 2 of 4].",
  "Practice: a small Python job that reads a claims-like file, checks and maps each field, loads it, and reports rejected rows with reasons; then expose the result through a small REST API with tests [inferred from JD].",
  "Biggest gaps: no health care or claims data, and no Java, COBOL or mainframe work (report 130). Honest answer: \"I have not worked with claims data. I have mapped messy files into clean tables and accounted for every row, which is the core of this job.\"",
  "Why Oddball: it holds the CWF task orders, including a new one that started on 2026-12-01 (as of 2026-11-25). Other postings for this team mention a separate prime contractor, so ask how the work is split (as of 2026-12-23)."
 ],
 "steps": {
  "lead": "Typical: four interview steps, \"measured in weeks, not months\" (as of 2026-12-23); Oddball fills a seat in about 21 days on average (as of 2026-12-23); Glassdoor reports usually say about 2 weeks (dates not shown) [candidate reports only], but a June 2025 DevOps process took about 2 months (as of 2025-06) [candidate reports only, 1 of 4]. Oddball does not name the four steps, and no report covers this title, so the table lists only what sources show.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
 },
 "ask": [
  "Does this role need a CMS background investigation, and at what risk level? Does it need US citizenship or a minimum period of US residency?",
  "Which contract is this role on: Oddball's CWF task order, which runs to March 2027 with options to June 2027, or work for the prime contractor that other postings for this team mention? How is the work split, and what comes after March 2027?",
  "Which CMS data files will I map first, and in what formats?",
  "How do you prove that a new integration gives the same results as the legacy claims checks?",
  "How does the team use Claude Code or Copilot today, and what review rules apply to AI-written code?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "rounds-similar"
   ],
   "why": "start with the topic \"Integration engineer\"."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "REST API design, named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "reading and mapping data files."
  },
  {
   "tier": "more",
   "ids": [
    "design-connect"
   ],
   "why": "integrations that keep the new system and the old one in step."
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
   ],
   "why": "ingestion and pipelines on AWS, named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "troubleshooting data issues during testing."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "proving the new claims flow agrees with the legacy one."
  },
  {
   "tier": "more",
   "ids": [
    "api-fault"
   ],
   "why": "interoperability problems, named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "Copilot and Claude Code, named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "aws-core",
    "pm-agile"
   ],
   "why": "AWS and Agile ceremonies, named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ],
   "why": "the job maps and loads CMS claims files, and health care data is a plus in the posting; HIPAA, the 837 and 835 claim files, HL7 and FHIR."
  },
  {
   "tier": "more",
   "ids": [
    "hire-auth"
   ],
   "why": "the posting says certain roles may require US citizenship and a federal background investigation; settle it at the first call."
  },
  {
   "tier": "less",
   "ids": [
    "git",
    "code-read"
   ],
   "why": "code reviews."
  },
  {
   "tier": "less",
   "ids": [
    "sql"
   ],
   "why": "ETL work; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "docker"
   ],
   "why": "fault cases reported for other Oddball roles."
  },
  {
   "tier": "less",
   "ids": [
    "ind-gov"
   ],
   "why": "Oddball is in its table; where federal money comes from, and what a continuing resolution or a shutdown does to the work."
  },
  {
   "tier": "less",
   "ids": [
    "pm-implement"
   ],
   "why": "a parallel run compares old and new outputs, for proving the new claims flow matches the legacy one."
  },
  {
   "tier": "less",
   "ids": [
    "ind-health"
   ],
   "why": "how a claim moves from provider to payer, what one claim line holds, and common denial reasons; the nearest page to the claims checks this team rebuilds."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ],
   "why": "one Oddball software engineer report mentions a skills test, platform not known; ask which test it is."
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ],
   "why": "the background check and Form I-9 after an offer; the federal investigation itself is not on the site."
  }
 ],
 "missing": [
  "Medicare claims data and the CWF (Part A and B claims, the checks run before payment); COBOL and mainframe data files and how their records map into modern formats; what each federal background investigation and public trust level means. Now on the site: health care data standards such as HL7 and FHIR, with the 837 and 835 claim files, in Healthcare data and privacy rules; which kinds of federal work really require citizenship, and how to ask early, in Work authorization and citizenship."
 ]
};
