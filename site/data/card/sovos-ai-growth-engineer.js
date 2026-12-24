// Written by tools/card-digest.js from career-data/interview-prep/sovos-ai-growth-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["sovos-ai-growth-engineer"] = {
 "id": "sovos-ai-growth-engineer",
 "employer": "Sovos",
 "title": "AI Growth Engineer",
 "tracker": 82,
 "score": "4.3",
 "status": "Applied",
 "job": "ai-eng",
 "line": "a timed Criteria assessment (aptitude plus personality, about 30 minutes, no pause), a one-way video, a recruiter call, then live interviews with the hiring team; a background check and drug test on hire; about one to two weeks in reports.",
 "risk": "two automated screens come before any person: a timed aptitude test that cannot be paused, then a one-way video [candidate reports only for the timing].",
 "first": [
  "oa-speed",
  "agents",
  "oa-video"
 ],
 "short": [
  "**Two screens before any person.** Sovos prints four steps: \"Pre-Employment Assessment\", \"Video Interview\", \"Meeting with a Recruiter\", then \"Live Interviews with the Hiring Team\" (as of 2026-12-22). The application's privacy consent names Criteria Corp as a recipient of your data (as of 2026-12-22), and an April 2026 applicant describes a 30-minute personality questionnaire plus aptitude test that cannot be paused, then a self-paced video (as of 2026-04); a January 2026 applicant got the assessment, then a pre-recorded interview a couple of days later (as of 2026-01-07) [candidate reports only]. Sovos's own 2020 outline also describes a 30-minute online assessment with a personality questionnaire and an aptitude test, then an HR interview (older source, 2020).",
  "**Timed test flag.** It is a speed test, not LeetCode. Criteria's best-known aptitude test, the CCAT, has 50 questions in 15 minutes (verbal, math and logic, spatial), no calculator; the average taker gets 24 right, fewer than 1% finish, and wrong answers cost nothing (as of 2026-12-23). Sovos does not print which Criteria test it uses. Practice timed mixed sets and guess on every blank.",
  "**Do it alone.** One candidate was asked to retake the logic test on a video call while sharing the screen (year not visible) [candidate reports only]. Take it in a quiet room, with no outside help.",
  "**Keep a coding warm-up.** The site's AI rounds guide guesses \"Probably an aptitude test, not code\", and the April 2026 report supports that, but older Sovos engineering reports had \"2 logic tests and 1 coding test\", and a January 2025 senior developer had to solve a problem on the spot in a live round (older, and as of 2025-01) [candidate reports only].",
  "**What the job is:** internal AI tools for Sovos's deployment, support, sales and account teams: diagnostic agents that read run logs, ERP files and invoice payloads \"to locate where an invoice stopped and why\", MCP servers on Sovos APIs, and adoption and time-saved numbers for every tool (as of 2026-12-22). Your Proptimal agent with human approval and your MCP server are the closest match.",
  "**Owner flags:** pay is not posted (for the band given on the form, check the tracker note); the posting says US-Remote; a background check and drug test come \"upon hire\" because of client contracts; no level, years or travel are stated (as of 2026-12-23).",
  "**Biggest gap and the answer:** French and the e-invoicing formats (UBL, CII, Factur-X, Peppol) are nice-to-haves you lack. Say so, show you know that France's mandate went live on 2026-09-01 (as of 2026-12-23), and say how you would learn the formats from real support cases.",
  "**Best \"why us\" fact:** Sovos is building agents into its own product. Sovi AI \"diagnoses root causes, proposes specific fixes, and executes corrections once approved\", supports MCP and Agent-to-Agent, and logs every action for audit; a Sovos MCP Gateway is in development (as of 2026-03-24). Your internal agents would sit next to that work."
 ],
 "steps": {
  "lead": "Typical: 4 to 6 steps over about one to two weeks (as of 2025-01 and 2026-12-23) [candidate reports only]. Several reviews describe silence after the test, video or final steps, including one in January 2026 (as of 2026-01-07), and a recruiter reply said more than 20,000 people applied to Sovos roles in one year (undated) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Pre-Employment Assessment",
    "Criteria Corp, named in the consent; about 30 minutes, personality plus aptitude, cannot be paused (April 2026; Sovos's 2020 outline also says 30 minutes)",
    "Nobody",
    "Reasoning speed, work style"
   ],
   [
    "Video Interview",
    "One-way and self-paced (April 2026), \"pre-recorded\" (January 2026); platform and number of questions not printed",
    "Nobody live",
    "You \"beyond your resume\""
   ],
   [
    "Meeting with a Recruiter",
    "A call; length not printed",
    "Recruiter",
    "\"the role, your experience, and your goals\""
   ],
   [
    "Live Interviews with the Hiring Team",
    "Four interviews in about a week (January 2025); older reports had a four-person onsite",
    "The people you would work with",
    "Problem solving, design, the day-to-day"
   ],
   [
    "Background check and drug test",
    "\"upon hire\", \"Due to client contractual obligations\"",
    "Not stated",
    "Not a test"
   ]
  ],
  "notes": []
 },
 "ask": [
  "\"Which team gets the first tools, Forward Deployed Engineers, Support, Account Managers or Sales, and which manual task costs them the most hours today?\"",
  "\"Will internal agents go through the Sovos MCP Gateway that Sovi AI uses, or through separate MCP servers?\"",
  "\"What do approved models, data classification and human review look like for an internal tool, and who signs off before it goes live?\"",
  "\"Since France went live on September 1, what are the most common reasons an invoice gets stuck, and how long does diagnosis take today?\"",
  "\"How do you measure adoption and time saved, and has a tool been retired because nobody used it?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "oa-speed"
   ],
   "why": "its CCAT topic already names Sovos's Criteria consent."
  },
  {
   "tier": "more",
   "ids": [
    "oa-self"
   ],
   "why": "the personality part; its topic notes that Criteria sells a personality test."
  },
  {
   "tier": "more",
   "ids": [
    "oa-video",
    "tests"
   ],
   "why": "the one-way video and the rules of a test taken alone."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "diagnostic and internal agents with human review are the job."
  },
  {
   "tier": "more",
   "ids": [
    "ind-tax"
   ],
   "why": "what Sovos sells: nexus, VAT and e-invoices. The posting names UBL, CII and Factur-X files, and an agent that finds where an invoice stopped."
  },
  {
   "tier": "more",
   "ids": [
    "aieval",
    "ai-live",
    "ai-biz"
   ],
   "why": "evaluation and guardrails, measured rollouts and the reviews a risky use needs; its \"Governance and data risk: who may use what, and what must be reviewed\" maps data classes to approved tools and gives each launch named owners."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "daily Claude Code with tests and human review."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "code-data",
    "code-build"
   ],
   "why": "REST, webhooks, files and error handling; code that reads logs and payload files; the small bank class in the third subject is the OOP refresher."
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "rag",
    "sql"
   ],
   "why": "shipped LLM apps; retrieval and RFP drafts \"from approved sources\"; \"a working command of SQL\"."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "it names Sovos as vertical software, where AI features must be accurate and easy to audit, and among the employers where AI laws matter more; it also explains seat, usage and outcome pricing and net revenue retention (added to the site 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "mcp-build"
   ],
   "why": "a named duty: internal agents and MCP servers on top of Sovos APIs."
  },
  {
   "tier": "more",
   "ids": [
    "design-live",
    "discovery",
    "metrics"
   ],
   "why": "turning pilots into reliable products, gathering needs from internal teams, and measuring adoption and time saved are named duties."
  },
  {
   "tier": "more",
   "ids": [
    "iam",
    "design-access"
   ],
   "why": "least-privilege access is one of the rules the posting names for each tool."
  },
  {
   "tier": "more",
   "ids": [
    "gcp",
    "k8s",
    "pipeline"
   ],
   "why": "Google Cloud, Kubernetes and GitHub Actions are nice-to-haves in the posting; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "the coding warm-up; older engineering loops had a coding test."
  },
  {
   "tier": "less",
   "ids": [
    "pilot"
   ],
   "why": "its part on security questionnaires; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "why",
    "stories",
    "questions"
   ],
   "why": "."
  }
 ],
 "missing": []
};
