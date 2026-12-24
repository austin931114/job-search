// Written by tools/card-digest.js from career-data/interview-prep/machinify-migration-discovery-analyst.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["machinify-migration-discovery-analyst"] = {
 "id": "machinify-migration-discovery-analyst",
 "employer": "Machinify",
 "title": "Migration Discovery Analyst",
 "tracker": 128,
 "score": "3.8",
 "status": "Applied",
 "job": "implementation",
 "line": "application questions, a recruiter screen by video, a hiring manager interview, possibly a work sample or assessment, then a final round [steps 3 to 5 inferred from JD and Machinify's candidate notice; no report for this title or any analyst role]; time to offer not reported.",
 "risk": "the job data lists the office as Dallas, TX and the work arrangement as On-site, which means withdrawing unless the recruiter confirms remote work (as of 2026-12-23).",
 "first": [
  "recruiter",
  "discovery",
  "writing"
 ],
 "short": [
  "First, settle the location in the recruiter call (see above). Everything else depends on it.",
  "What decides this loop [inferred from JD]: careful discovery for client migrations after the mergers. The analyst works with the Director, Value Creation and Integration, reads questionnaires, contracts, playbooks, legacy system data and meeting notes, catches what is missing or contradicts another source, and writes the Client, Data Engineering and Configuration Requirements and a Customer Service template, plus feature requirements for Product with the client's volumes as evidence (as of 2026-12-18). No reports either way on how this is tested.",
  "The one thing to practice [inferred from JD]: take two sources that disagree (a contract says one thing, the legacy data shows another) and turn them into a requirement, an open question with an owner and a date, and a Jira ticket linked to the requirement. Machinify may use work samples, and you may not use AI tools in an interview unless the interviewer allows it (as of 2026-12-01).",
  "Biggest gap: no payment integrity or claims work (DRG, APC), no Jira, Notion, Smartsheet or Miro in your CV, and engineering titles rather than analyst ones (report 128). Honest answer: say so, then show requirements turned into specs, gaps you caught, and AI skills you built.",
  "Why us: Machinify combined The Rawlings Group, Apixio's payment integrity business and VARIS under one name in 2025 (as of 2025-01-10), then bought Performant for about $670 million (as of 2025-08-01), closing on 2025-10-21. This job moves those clients from the legacy platforms onto the Machinify Platform (as of 2026-12-18)."
 ],
 "steps": {
  "lead": "Typical: not reported for this title; no candidate report was found for any analyst or implementation role at Machinify. Machinify's \"How we hire\" page, read only as a search summary, says it aims for interviews that feel close to real work, so it can see how you would work on the team (as of 2026-12-23, date read). Reports for other roles [candidate reports only]: a Machinify software engineer process took about 2 months, with a behavioral round and technical screens, and another took one day, starting with an intro call on background and favorite projects (as of 2022-11) [2 of 7]; a reply on a Blind thread started 2025-12-24 mentions a product manager interview where an interviewer arrived 10 minutes late (as of 2025-12-24) [1 of 7]; at Performant, before the merger, a 2025 billing recovery role had a group interview of about five candidates with cameras off and took about 1 week, a 2025 collector role had a one-on-one with a manager, and older reports (2011 to 2019) describe a phone screen, a group session, then individual interviews (as of 2025) [4 of 7]; Comparably's Performant summary rates the interview experience A+ (88 out of 100) on a small sample (as of 2026-12-23, date read). Machinify's candidate notice says interviews run by video conference, it may ask you to keep your camera on with your background visible, to show identification or to interview in person, recordings or transcripts may be kept, online assessments, coding exercises and work samples may be used, and AI may help prepare questions and evaluate answers while a person makes the decision (as of 2026-12-01). Time to offer: not reported for this title. After an offer is accepted: background checks, drug tests where lawful, credit history for some roles, and screening against regulatory and exclusion lists (as of 2026-12-01).",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Application questions",
    "Referral, US work authorization, sponsorship, US residence; no salary question",
    "None",
    "Eligibility"
   ],
   [
    "Recruiter screen",
    "Video (Machinify may ask for the camera on with the background visible); length not reported; in a 2022 software engineer loop, an intro call on background and favorite projects",
    "Recruiter",
    "Fit and location"
   ],
   [
    "Hiring manager interview",
    "Video; content not reported",
    "Likely the Director, Value Creation and Integration [inferred from JD]",
    "Not reported"
   ],
   [
    "Work sample or assessment",
    "Possible; kind and length not reported; interviews are meant to feel close to real work",
    "Not reported",
    "Not reported"
   ],
   [
    "Panel or final round",
    "Not reported",
    "",
    ""
   ]
  ],
  "notes": []
 },
 "ask": [
  "The job data lists Dallas and on-site, while the page says US. Is the role remote, and if not, how many days a week in the office?",
  "Which legacy platform moves first: Rawlings, VARIS, Apixio or Performant, and how many clients are in the current wave?",
  "How do the discovery documents hand off to the Core Migrations engineers who check output row by row?",
  "Where does the mail room sit, and how are letters checked after go-live?",
  "Which reusable AI skills has the team built in Claude or Copilot so far, and how are they reviewed?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "recruiter"
   ],
   "why": "the location question comes first."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "discovery is in the job title."
  },
  {
   "tier": "more",
   "ids": [
    "writing"
   ],
   "why": "structured requirements and templates."
  },
  {
   "tier": "more",
   "ids": [
    "reconcile"
   ],
   "why": "sources that contradict each other; old and new outputs compared."
  },
  {
   "tier": "more",
   "ids": [
    "pm-agile"
   ],
   "why": "requirements that can be tested, and Jira tickets."
  },
  {
   "tier": "more",
   "ids": [
    "pm-risk"
   ],
   "why": "open items, workarounds and changes."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "data readiness and letter checks."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "training and go-live."
  },
  {
   "tier": "more",
   "ids": [
    "advise"
   ],
   "why": "feature requests to Product with evidence."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "plain-language explanations are named."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "Claude and Copilot daily, and the rule against AI in interviews unless allowed."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Jira; Notion, Smartsheet and Miro."
  },
  {
   "tier": "more",
   "ids": [
    "health"
   ],
   "why": "HIPAA and claims data basics."
  },
  {
   "tier": "more",
   "ids": [
    "ind-health"
   ],
   "why": "a 2025 Performant interview asked about claim denials; Machinify is in its table, and it explains why payment integrity is a business."
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
   ],
   "why": "the posting names data readiness, testing and go-live."
  },
  {
   "tier": "more",
   "ids": [
    "oa-ai"
   ],
   "why": "a gate that can end the application: Machinify may stop considering an applicant who uses AI tools in an interview or assessment without the interviewer's permission (as of 2026-12-01)."
  },
  {
   "tier": "less",
   "ids": [
    "db-change"
   ],
   "why": "migration plans with a way back."
  },
  {
   "tier": "less",
   "ids": [
    "plan",
    "pm-people"
   ],
   "why": "go-live dates and updates."
  },
  {
   "tier": "less",
   "ids": [
    "sql",
    "excel"
   ],
   "why": "not named in the posting; this site's implementation sheet counts SQL tests in 6 of 8 and Excel tests in 4 of 8 implementation analyst loops at other employers (as of 2026-12-23)."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-similar",
    "rounds-analyst"
   ],
   "why": "how such loops run elsewhere."
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ],
   "why": "background, drug, credit and exclusion list checks after an offer."
  },
  {
   "tier": "less",
   "ids": [
    "stories",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "your titles were in engineering, not analyst roles."
  },
  {
   "tier": "less",
   "ids": [
    "oa-start"
   ],
   "why": "Machinify runs technical assessments and coding exercises on online platforms (as of 2026-12-01); none is known for this role."
  }
 ],
 "missing": [
  "Payment integrity basics: DRG and APC audits, coordination of benefits and subrogation, and reading an EOB (asked at Performant in 2025). No site text explains them. Now on the site: common claim denial reasons and why payment integrity is a business for a health plan, in Healthcare: who pays whom, health data and the 2027 deadlines.",
  "Letters and the mail room: letter templates, print and mail readiness, and checking letters after go-live. No site text covers correspondence checks.",
  "Discovery for a client migration after a merger: an inventory of how each client works on the legacy platform, mapped to the new one. `discovery` is about a first sales or customer talk, not a migration."
 ]
};
