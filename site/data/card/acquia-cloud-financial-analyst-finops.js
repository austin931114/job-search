// Written by tools/card-digest.js from career-data/interview-prep/acquia-cloud-financial-analyst-finops.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["acquia-cloud-financial-analyst-finops"] = {
 "first": [
  "cloud-cost",
  "bizcase",
  "pm-budget"
 ],
 "short": [
  "Acquia publishes its steps: recruiter conversations, a hiring manager meeting, role and culture meetings (a coding assessment, case studies or presentations, depending on the role), a final check-in with leadership, then the offer (undated page read 2026-12-23). For a finance role, expect the role step to be a case study or a presentation [inferred from source 17]. No candidate report covers a finance role; the nearest, a customer success loop in September 2025 (HR, the hiring manager, then a VP), was behavioral and scenario based [candidate reports only].",
  "What decides it: can you explain why the cloud bill moved and turn that into a recommendation. The posting names three tenets: diligence (accurate, on-time numbers traceable to one source of truth), curiosity (follow a cost through the architecture to its cause) and synthesis (a clear recommendation for executives) (as of 2026-12-21).",
  "The case to practice: the AWS bill rose 20 percent this month; find out why. Split the change by service, account, tag and usage type, find the part that moved, size it, and recommend one action, on one page that you could present [inferred from JD and source 17].",
  "The biggest gap: no GAAP accrual work (GAAP: the US accounting rules) or other finance work, and no CloudZero, Domo or AWS Cost Explorer (as of 2026-12-22). Honest answer: say so, explain an accrual in one sentence (book the cost in the month the usage happened, before the bill arrives), and lead with the cloud side you know: Azure architecture, Kubernetes autoscaling, and a 69 percent cut in uncached LLM prompt tokens.",
  "For \"why us\": Acquia launched Acquia AI in April 2026, so model and inference costs will likely join cost to serve, and its Cloud Next platform runs on Amazon EKS, where a shared cluster's cost has to be split across customers (as of 2026-04-28 and 2021-07-28) [inferred from JD and source 4]."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter conversations",
    "About 30 minutes in other roles' reports; platform not reported",
    "Recruiter or HR",
    "Past experience; likely also why FinOps, the pay band and timing [inferred from JD]"
   ],
   [
    "Hiring manager meeting",
    "About 30 minutes in other roles' reports; platform not reported",
    "The Senior Director, FP&A, the manager named in the posting",
    "Accruals, allocation, forecast, variance, one source of truth [inferred from JD]"
   ],
   [
    "Role and culture meetings",
    "Vary by role; Acquia's examples are a coding assessment, case studies or presentations; for finance, most likely a case or a presentation [inferred from source 17]; one candidate (October 2022, role not shown) studied the company's documentation, then role played with five people",
    "Peers or partners, perhaps the Financial Strategy Product Manager, Accounting or Engineering [inferred from JD]",
    "A recommendation from cost data; scenarios such as a bill that moved [inferred from JD]"
   ],
   [
    "Final check-in with leadership",
    "Leadership conversations; in a September 2025 customer success loop a VP came last, behavioral and scenario based",
    "A leader, such as a VP",
    "Judgment, scenarios, fit"
   ],
   [
    "Identity check",
    "The form says Acquia may use CLEAR ID verification during the hiring process, and its consent box covered it; Greenhouse lets each employer pick the stage, so timing not known",
    "none",
    "Identity only"
   ]
  ]
 },
 "ask": [
  "Usage costs are allocated to divisions on the first business day of the month. Which parts of that close are still manual, and what would you automate first?",
  "Cloud Next runs on EKS with autoscaling, and Enterprise applications span two availability zones. How is a shared cluster's cost split across customers today, and how complete is tagging?",
  "Acquia AI launched in April 2026. Are model and inference costs tracked yet, and will they flow into cost to serve by customer?",
  "Domo and CloudZero both appear in the posting. Which one is the single source of truth today, and where does Snowflake cost data land?",
  "Since the CEO change in August 2025, what has leadership asked FP&A for most: margin by customer, forecast accuracy, or cost cuts?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "bizcase"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-budget"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "cloud-cost"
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
    "looker"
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
    "metrics"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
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
    "excel"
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
    "risk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "leader"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aws-core"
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
    "warehouse"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "gcp"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aicost"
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
    "roleplay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "survive"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "design-cloud"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-dc"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "k8s"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-speed"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  }
 ]
};
