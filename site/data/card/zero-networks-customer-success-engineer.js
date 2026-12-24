// Written by tools/card-digest.js from career-data/interview-prep/zero-networks-customer-success-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["zero-networks-customer-success-engineer"] = {
 "id": "zero-networks-customer-success-engineer",
 "employer": "Zero Networks",
 "title": "Customer Success Engineer",
 "tracker": 198,
 "score": "3.6",
 "status": "Applied",
 "job": "support",
 "line": "likely an HR or recruiter screen, a Customer Engineering manager with firewall and Windows questions, a senior director, the CEO, then HR; about 4 to 5 conversations over 2 to 4 weeks (company average 13 days).",
 "risk": "Active Directory, PowerShell and Windows are listed under \"Must have\" and your CV shows none of them; Comeet also tags the job Senior (Built In says Mid level), and Charlotte is preferred.",
 "first": [
  "net-short",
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
  "lead": "Typical: 4 to 5 conversations. Glassdoor's company average is 13 days from 24 interviews, 37.5% positive; stages: skills test 30%, phone 28%, one on one 28%, personality test 8% (as of 2026-09-28); the 2 Customer Engineer interviews average 16 days, split evenly between phone, skills test and one on one (as of 2026-12-23) [candidate reports only].",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": [
   "Reported loops [candidate reports only]: the June 2024 Customer Engineer loop took 4 weeks with good communication, and the candidate declined the offer (as of 2024-06-26); a 2026 sales loop went up to the founder and CEO and ended with a pitch to a panel that tested pressure and objections (as of 2026-08-18).",
   "A training or presentation exercise: no reports either way; training is a core duty.",
   "Zero Networks prints no hiring process (as of 2026-12-23). R&D candidates in 2025 and 2026 report no answer after final rounds [candidate reports only]."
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
    "net-short",
    "ip",
    "tcp"
   ],
   "why": "the OSI question, twice; a drop gives a timeout, a closed port \"refused\"."
  },
  {
   "tier": "more",
   "ids": [
    "firewalls"
   ],
   "why": "written for AWS; stateful filtering and proving a block carry over."
  },
  {
   "tier": "more",
   "ids": [
    "it-desk",
    "os",
    "worktools"
   ],
   "why": "for the honest answer."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "scripts"
   ],
   "why": "the REST API and scripting must-haves."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "from purchase to protected assets."
  },
  {
   "tier": "more",
   "ids": [
    "patterns",
    "incident"
   ],
   "why": "a block rule that stops a business system."
  },
  {
   "tier": "more",
   "ids": [
    "roleplay",
    "explain"
   ],
   "why": "training and calming an admin."
  },
  {
   "tier": "more",
   "ids": [
    "leader",
    "limit"
   ],
   "why": "(Active Directory depth)."
  },
  {
   "tier": "more",
   "ids": [
    "recruiter",
    "hire-manager",
    "why",
    "stories",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "signin",
    "websec",
    "net-tools",
    "linux-net",
    "demo"
   ],
   "why": "(presales overlap in 2024)."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no customer-facing report mentions one, but Customer Engineer stages include a skills test [candidate reports only]."
  },
  {
   "tier": "less",
   "ids": [
    "ind-sec"
   ],
   "why": "how security companies earn renewals (NRR, GRR, customer health) and what changed in 2025 and 2026 (platform deals, stolen app tokens), for \"What do you know about our industry?\"; it does not name Zero Networks (added to the site 2026-12-23)."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "why move from engineering into post-sale customer success, with no CSM title yet."
  }
 ],
 "missing": [
  "Microsegmentation and zero trust: east-west traffic, lateral movement and the admin protocols it rides (RDP, SMB, WinRM, WMI, RPC, SSH, PsExec), allow lists, learning then enforcement. A site search finds no \"microsegmentation\" or \"PsExec\" (2026-12-23).",
  "Windows Defender Firewall in depth: profiles, rule order, Group Policy and local rules, the firewall log, PowerShell firewall commands. The site mentions it only in passing (a term, one sentence, an AWS remote desktop case).",
  "Active Directory for segmentation: domain controllers and their traffic, service accounts, Kerberos and NTLM. `it-desk` now explains domain controllers, Kerberos tickets and NTLM for sign-in (the part \"Under the domain sign-in: DNS, domain controllers and Kerberos\" in \"User accounts: sign-in problems, password resets and groups\"), but not service accounts or the traffic that segmentation rules must allow.",
  "PowerShell for admins: modules, Invoke-RestMethod with a token, CSV in and out, loops over assets. `scripts` uses shell and Python.",
  "OT segmentation, and customer success for a security rollout: milestones, break-glass plans, change windows, progress reports. Change windows are now in `it-desk` (\"Tickets, priorities and changes\"), but for IT desk changes, not a rollout."
 ]
};
