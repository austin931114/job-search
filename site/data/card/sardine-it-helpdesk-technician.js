// Written by tools/card-digest.js from career-data/interview-prep/sardine-it-helpdesk-technician.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["sardine-it-helpdesk-technician"] = {
 "id": "sardine-it-helpdesk-technician",
 "employer": "Sardine",
 "title": "IT Helpdesk Technician",
 "tracker": 168,
 "score": "3.0",
 "status": "Applied",
 "job": "it-gov",
 "line": "likely a recruiter call, the hiring manager (probably the IT Operations Lead), a practical troubleshooting talk, maybe on a shared screen with AI allowed, then a final talk; about 3 to 4 rounds; time to offer not reported.",
 "risk": "fit: the core asks (Jamf, Okta and Google Workspace administration, 2 to 4 years of Mac helpdesk work) are not in your CV, and the application form asked about two of them.",
 "first": [
  "worktools",
  "it-desk",
  "method"
 ],
 "short": [
  "What decides it: owning the employee IT queue in US hours after a teammate in Germany hands over: remote Mac fixes in Jamf, Okta and YubiKey sign-in help with an identity check before any recovery, access and Google Workspace requests, onboarding and offboarding, and AI to cut repeat tickets (as of 2026-12-22).",
  "Pay, hours and level: the US tier is $82,400 to $107,000 plus equity, above your $80,000 floor (as of 2026-12-23). You must live in Eastern or Central time; no on-call, shifts, travel, clearance or citizenship rule is named. It asks 2 to 4 years of helpdesk, below your level: read A new kind of job, less pay, or \"overqualified\" (as of 2026-12-23).",
  "Terms: MDM (mobile device management) enrolls, configures and updates company devices remotely; Jamf is the usual one for Macs. Okta is the sign-in service; Okta Verify is its app, and FastPass its passwordless sign-in on a managed device. A passkey or a YubiKey (a hardware key) is a FIDO sign-in that resists phishing (as of 2025-07-29).",
  "The one exercise: on Slack, \"Lost my phone, locked out of Okta, board deck due in an hour.\" Verify first with a factor that is left, such as FastPass on the managed Mac or a registered YubiKey (Okta calls this Caller Verify); then a short-lived Temporary Access Code, not a temporary password; then a new phishing-resistant factor and the ticket note (as of 2025-12-10). Why: attackers pose as employees to get help desks to reset passwords and move MFA (CISA, as of 2025-07-29).",
  "Second drill: \"A Mac failed its update and is out of compliance in Jamf.\" macOS 27 removed the old MDM update commands; updates now use declarative device management (DDM: the Mac gets the plan and applies it itself), which in Jamf needs macOS 14 or later, plus an escrowed Bootstrap Token on Apple silicon (stored with Jamf so updates install without the user's password) (as of 2026-12-23).",
  "Evidence is thin: no Sardine IT report exists; Glassdoor's interview ratings are very negative, with complaints about recruiter follow-up (snippets, as of 2026-12-23; to) [candidate reports only]. Ask whether the IT round, like the engineer one, allows AI on a shared screen (as of 2025-06-11).",
  "Biggest gap: no helpdesk title and no Jamf, Okta or Google Workspace administration in your CV (as of 2026-12-23); two required yes or no form questions (MDM for macOS; Google Workspace with an identity provider) may screen applications out [inferred]. Answer: \"I have not run a Mac fleet or an Okta tenant. Much of my work is finding faults in Linux, Kubernetes and data pipelines, and my GPT support classifier cut support processing time 90% at Volvo Cars. I have studied enrollment, update plans, factor resets and Temporary Access Codes.\" Say the last part only once it is true.",
  "Why us: Sardine sells fraud, AML and KYC software to FIS, GoDaddy, Intuit and others; after its 2025 Series C, customers doubled and ARR grew 130%, and National Bank of Canada led a $25M extension in May 2026 (as of 2026-12-22). \"Our customers audit us closely\" (as of 2026-12-23): a careful IT desk is part of the product."
 ],
 "steps": {
  "lead": "",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Application screen",
    "Ashby form; two required yes or no questions (MDM on macOS; Google Workspace administration with an identity provider)",
    "None",
    "The core tools"
   ],
   [
    "Recruiter call",
    "Phone or video; length not reported",
    "Recruiter",
    "Background, time zone, pay"
   ],
   [
    "Hiring manager",
    "Video; not reported",
    "Probably the IT Operations Lead",
    "Queue judgment, Mac and identity basics"
   ],
   [
    "Practical troubleshooting",
    "Not reported for IT; engineers get a full screen share, their own tools and AI, and a change halfway",
    "IT and Security staff",
    "Fault finding out loud"
   ],
   [
    "Final talk",
    "Not reported",
    "Security or People",
    "Ownership, remote work"
   ],
   [
    "Offer",
    "Not reported",
    "Recruiter",
    "Pay tier, equity"
   ]
  ],
  "notes": [
   "The only Sardine reports with rounds in search snippets are older engineering ones: coding, then system design and coding (2023;; 2022); an earlier read of Glassdoor also listed a five-step Software Engineer report from July 2026 (not re-read: blocked) [candidate reports only]."
  ]
 },
 "ask": [
  "\"How does the handover with the teammate in Germany work, and who owns a ticket that spans both days?\"",
  "\"What identity check comes before an account recovery, and can the helpdesk role reset factors or only issue Temporary Access Codes?\"",
  "\"Are the Macs all on DDM update plans in Jamf now that macOS 27 dropped the old commands? What breaks most often?\"",
  "\"Which AI tools are approved, and how are ticket summaries anonymized?\"",
  "\"What does the helpdesk own in the SOC 2, PCI DSS and FedRAMP evidence, such as offboarding times? Would this job touch any system inside the FedRAMP boundary?\" Ask the recruiter first whether there is a hands-on round and whether AI tools are allowed in it."
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "worktools",
    "it-desk"
   ],
   "why": "(ticket order and the identity check before a reset; Windows, but the logic carries over)."
  },
  {
   "tier": "more",
   "ids": [
    "method",
    "net-short",
    "dns",
    "net-tools"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "signin",
    "ai-tools",
    "ai-biz"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "reply",
    "writing",
    "explain",
    "roleplay"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "hire-fit",
    "hire-pay",
    "recruiter",
    "hire-intro",
    "stories",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "ind-fin",
    "ind-sec",
    "scripts",
    "hire-follow"
   ],
   "why": "."
  },
  {
   "tier": "skip",
   "ids": [
    "code-puzzle"
   ],
   "why": ". Evidence: Sardine dropped LeetCode-style puzzles even for engineers in June 2025; the posting names no coding; the only puzzle reports are 2022 and 2023 engineering jobs."
  }
 ],
 "missing": [
  "Site searches on 2026-12-23:",
  "Mac fleet work in Jamf: enrollment, smart groups, configuration profiles, Self Service, FileVault keys, the Bootstrap Token, DDM updates. No \"Jamf\" on the site; MDM appears only for Microsoft Intune.",
  "Okta for a help desk: Okta Verify, FastPass, YubiKeys, factor resets, Temporary Access Codes, group rules. No \"YubiKey\" on the site.",
  "Google Workspace administration: groups, shared drive roles, licenses, moving Calendar and Drive data at departure. No \"shared drive\" on the site.",
  "Onboarding and offboarding runbooks, and their audit record. No \"offboarding\" on the site.",
  "Mac network tools (Wireless Diagnostics, `networkQuality`, `scutil --dns`); `net-tools` covers curl, dig and traceroute.",
  "Device intelligence, Sardine's core product: `ind-fin` covers identity fraud and account takeover, not device data."
 ]
};
