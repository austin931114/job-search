// Written by tools/card-digest.js from career-data/interview-prep/productsup-delivery-consultant.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["productsup-delivery-consultant"] = {
 "id": "productsup-delivery-consultant",
 "employer": "Productsup",
 "title": "Delivery Consultant",
 "tracker": 81,
 "score": "4.0",
 "status": "Applied",
 "job": "implementation",
 "line": "a 30-minute talent acquisition screen with behavioral questions (the pay range is shared there), then a Professional Services hiring manager, likely a practical data task, then team or cross-functional conversations; about 3 to 4 rounds over 2 to 8 weeks.",
 "risk": "XSLT, the job's core tool, is not on your CV (the posting accepts the aptitude to pick it up quickly), and pay for this entry-level (IC1) job is not posted until the first interview.",
 "first": [
  "ind-xslt",
  "ind-commerce",
  "code-data",
  "quality"
 ],
 "short": [
  "What decides it: careful, hands-on data transformation. The IC1 Delivery Consultant handles managed-service and channel tickets, builds mappings and XSLT transformations, sets up and maintains channels, keeps internal tools and documentation current, and escalates anything outside the defined scope at once; CSMs own the accounts and revenue (as of 2026-12-22).",
  "The first screen is fast and scored. In April 2026 a 30-minute talent acquisition call opened with an elevator pitch and two behavioral questions (team communication, managing pushback, how peers see you), then asked for strengths; it ended at about 15 minutes with an automated rejection, and the candidate felt a strict scorecard was used (as of 2026-05-29) [candidate reports only]. Have a 60-second pitch and 2-minute stories ready.",
  "The one exercise: take a messy product file (CSV or XML), map it to Google Merchant Center's required attributes (id, title, description, link, image_link, availability, price) (as of 2026-12-23), fix bad values, and say how you checked every row. A practical task is likely but not reported for this job [inferred from JD]; a 2025 sales loop had a practical exercise or presentation tied to daily work (as of 2026-04-09) [candidate reports only].",
  "Learn XSLT basics before the hiring manager round: template rules that match patterns, and XPath to select nodes (as of 2026-12-23). The site's topic \"XSLT and XPath: turn one product feed into another\" has a worked feed and an exercise you can run on a Mac. The posting accepts familiarity with XSLT or the aptitude to pick it up quickly (as of 2026-12-22).",
  "Biggest gap: XSLT and e-commerce feed tools are not on your CV (as of 2026-12-22). Answer: \"I have not written XSLT in production. I transform messy structured data all the time: in the Proptimal pipeline, rows read from a rent roll went from 40 to all 301 because I checked counts against the source. I have started on XSLT and XPath; here is a small transform I wrote.\" Say the last part only once it is true.",
  "Why us: Productsup sends product data for more than 1,000 companies to more than 2,500 channels, over two trillion products a month (as of 2026-12-23). In 2026 it shipped tools for AI shopping: AI Enrich, AI Visibility, Productsup Kai and Productsup Studio (as of 2026-12-23). Your data quality and LLM work fits where feeds are going.",
  "Confirm early: the IC1 pay range comes in the first interview, says the application form (as of 2026-12-23); the evaluation report estimates $60,000 to $85,000 for entry implementation jobs, which is not a sourced figure. The job is remote on the US East Coast, still open (as of 2026-12-23).",
  "Frame the level: a planned step into delivery, using the posting's path to independent delivery or technical implementation roles (as of 2026-12-22)."
 ],
 "steps": {
  "lead": "Typical: 3 to 4 rounds. The 2025 and 2026 reports took 2 weeks (sales) to 2 months (infrastructure, three interviews); Glassdoor's company average is 21 days over 79 interviews, and one-on-one (27%), phone (19%), group panel (15%), presentation (14%) and skills test (11%) lead the named stages (as of 2026-12-23) [candidate reports only]. Glassdoor's customer-side pages (3 Implementation Consultant and 3 Client Success Manager reports) were last updated in 2022 and could not be read (as of 2026-12-23). An older Berlin developer loop, kept only for its shape, had a phone screen, a team lead, a code challenge and team members over 2 weeks (as of August 2019) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Talent acquisition screen",
    "30-minute video call, after AI-assisted resume matching with human review",
    "Talent acquisition",
    "Pitch, behavioral answers, pay"
   ],
   [
    "Hiring manager",
    "Not reported for this job",
    "Likely a Professional Services manager",
    "Data skills, care, escalation"
   ],
   [
    "Practical task (likely)",
    "Not reported for this job; a 2025 sales loop had a practical exercise or presentation",
    "Not reported",
    "Mapping, transforming and checking data"
   ],
   [
    "Team or cross-functional conversations",
    "Not reported for this job; a 2025 sales loop met cross-functional stakeholders",
    "Likely a senior consultant or a CSM",
    "Fit, communication"
   ]
  ],
  "notes": []
 },
 "ask": [
  "For the first screen: \"What is the pay range for IC1, and what does the step to the next level or to Implementation Consultant take?\"",
  "\"How does a typical week split between managed-service tickets, channel maintenance and new channel setups?\"",
  "\"Which channels do most US clients send to: Google, Walmart Marketplace, Amazon, TikTok Shop?\"",
  "\"How are Productsup Kai and AI Enrich changing mapping and XSLT work for Delivery Consultants?\"",
  "\"How much overlap does an East Coast Delivery Consultant have with the rest of the globally distributed team, and who assigns and reviews my tasks?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "ind-xslt"
   ],
   "why": "the posting's core task: templates, paths, loops, conditions and variables, with a worked product feed."
  },
  {
   "tier": "more",
   "ids": [
    "ind-commerce"
   ],
   "why": "the daily work: mapping a client's data to a channel's feed rules, and why items are rejected; also marketplace listings, and AI shopping in plain words."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "mapping and transforming structured files."
  },
  {
   "tier": "more",
   "ids": [
    "quality"
   ],
   "why": "double-checking details, and counts against the source."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "APIs and feeds are named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "model"
   ],
   "why": "the posting names data models twice."
  },
  {
   "tier": "more",
   "ids": [
    "writing",
    "reply"
   ],
   "why": "ticket work, escalation and internal documentation."
  },
  {
   "tier": "more",
   "ids": [
    "hire-intro",
    "stories",
    "explain"
   ],
   "why": "(Productsup for an 80-year-old)."
  },
  {
   "tier": "more",
   "ids": [
    "hire-fit",
    "hire-pay"
   ],
   "why": "an IC1 job whose pay comes in the first call."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Jira or Zendesk is a plus, and the page has cards for both."
  },
  {
   "tier": "more",
   "ids": [
    "ind-ad"
   ],
   "why": "the guide's Productsup line (the product feed is the ad: a price that does not match the landing page, or an invalid GTIN, breaks the channel's rules) and the dates of AI channels and AI Enrich, for \"What do you know about our industry?\" (added to the site 2026-12-23)."
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ],
   "why": "ERP and PIM are named as a strong plus; what each holds, and how a web store syncs with an ERP."
  },
  {
   "tier": "more",
   "ids": [
    "ind-retail"
   ],
   "why": "its EDI part: the messages that stores and suppliers exchange; the posting counts EDI exposure as a plus."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-similar"
   ],
   "why": "its \"Delivery consultant\" topic is built on AWS Professional Services and says 3 of 4 similar delivery jobs at software companies have a case study you present. For this IC1 ticket and mapping job there are no reports either way, so do not count on one."
  },
  {
   "tier": "less",
   "ids": [
    "design-connect",
    "pipes",
    "scripts",
    "sql",
    "excel",
    "api-fault",
    "onboarding",
    "takehome",
    "http",
    "dns",
    "recruiter",
    "why",
    "questions",
    "offer"
   ],
   "why": "."
  }
 ],
 "missing": []
};
