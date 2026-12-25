// Written by tools/card-digest.js from career-data/interview-prep/productsup-delivery-consultant.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["productsup-delivery-consultant"] = {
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
    "Data skills, care, escalation",
    "Not reported for this job"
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-commerce"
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
    "quality"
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
    "model"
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
    "recruiter",
    "stories",
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "why",
    "hire-pay"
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
    "ind-ad"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ipaas"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-retail"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "rounds-similar"
   ]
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
    "tam-account",
    "takehome",
    "http",
    "dns",
    "questions"
   ]
  }
 ]
};
