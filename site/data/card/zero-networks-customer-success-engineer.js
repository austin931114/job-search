// Written by tools/card-digest.js from career-data/interview-prep/zero-networks-customer-success-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["zero-networks-customer-success-engineer"] = {
 "first": [
  "open",
  "dns",
  "tcp",
  "it-desk"
 ],
 "short": [
  "What decides it: post-sale technical ownership of a security rollout: drive segmentation of the customer's assets and users, train their admins, hold regular check-ins, and lead technical issues to resolution with support and R&D (as of 2026-12-22). Must-haves: Active Directory, REST APIs, Python or PowerShell, and Windows, Linux and Mac.",
  "The one question reported, twice: at which OSI layer firewalls, or Windows Firewall, work (Customer Engineer, 2 reports, 2024) [candidate reports only]. Follow-ups were not reported; prepare the ladder: layers 3 and 4, stateful; Windows Firewall's domain, private and public profiles; why a block rule beats an allow rule; Group Policy rules versus local rules; proving a drop (a timeout rather than \"refused\", the firewall log, Test-NetConnection); what a layer 7 control adds.",
  "The product: it manages the firewalls built into Windows and Linux machines from one place, learns every connection for about 30 days, then writes and enforces rules, keeping admin ports closed until a just-in-time check (as of 2026-12-23).",
  "The one exercise: \"A customer enforced last week, and a nightly backup job now fails.\" Find the blocked connection, add a rule or move the asset back to learning, prevent a repeat, and tell the customer; the public scripts show the real moves, such as extending learning and listing simulated blocks (as of 2026-12-23).",
  "Biggest gap: Active Directory, PowerShell and Windows administration are missing from your CV; REST APIs, Python and Linux fit (as of 2026-12-23). Answer: \"I have not run Active Directory or written PowerShell at work. I use REST APIs and Python every day, and your PowerShell module wraps the same REST API, so I am learning PowerShell through it.\"",
  "Ask about level and location at the first call. Comeet's experience-level field says Senior while Built In says Mid level; the posting asks 3+ years, its Ramat Gan twin asks 5+ years, and base pay is $130,000 to $160,000, two thirds of it under your $150,000 ceiling; \"Ideal candidate is based in Charlotte, but we are open to other remote locations\" (as of 2026-12-23). Ask whether this is a senior role (you skip those) and whether remote from Virginia is fine.",
  "Why us, and the CEO: two of three customer-facing reports went up to the CEO (as of 2026-12-23) [candidate reports only]. Revenue rose 100% in a year, net dollar retention is above 120%, and the median time to a segmented asset is 45 days (company figures; as of 2026-09-04)."
 ],
 "steps": {
  "rows": [
   [
    "HR or recruiter screen (likely)",
    "Phone or video",
    "HR",
    "Background, level, location, pay"
   ],
   [
    "Hiring manager",
    "Call",
    "A technical lead or manager in Customer Engineering",
    "Firewall and OSI basics; the job's scope"
   ],
   [
    "Technical or scenario round (possible)",
    "Not reported",
    "Not reported",
    "Troubleshooting after enforcement, scripting"
   ],
   [
    "Senior director",
    "Not reported",
    "A senior director",
    "Not reported"
   ],
   [
    "CEO",
    "Not reported",
    "Co-Founder and CEO Benny Lakunishok",
    "Fit, pressure, motivation [inferred]"
   ],
   [
    "HR",
    "Not reported",
    "HR",
    "Offer details"
   ]
  ]
 },
 "ask": [
  "\"How many accounts does a CSE carry, and where does work pass from presales and to Technical Support?\"",
  "\"Your September release cited a 45-day median to a segmented asset. What does a good first 90 days look like, and what slows the slow ones?\"",
  "\"Which problems reach R&D most often, and how do CSEs work with R&D across the time difference?\"",
  "\"Do CSEs write scripts for customers with the PowerShell module, the Python SDK (not yet production-ready) or the Terraform provider?\"",
  "\"Is the CSE team in Charlotte, and how often would a remote CSE travel to the office, to customers or to trade shows?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "open",
    "dns",
    "ip",
    "tcp"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "firewalls"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "it-desk",
    "os",
    "worktools"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "scripts"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tam-account"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "patterns",
    "incident"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "roleplay",
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "leader",
    "limit"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "recruiter",
    "why",
    "stories",
    "questions"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "windows"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "signin",
    "websec",
    "net-tools",
    "linux-net",
    "discovery"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-sec"
   ]
  }
 ]
};
