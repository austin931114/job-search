// Written by tools/card-digest.js from career-data/interview-prep/keeper-security-technical-implementation-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["keeper-security-technical-implementation-specialist"] = {
 "first": [
  "oa-speed",
  "oa-start",
  "signin"
 ],
 "short": [
  "What decides this loop: whether you can run an enterprise rollout of Keeper yourself: discovery, identity setup (SSO, SCIM, directory sync), configuration, troubleshooting with the command line, Docker and APIs, then training and a clean handoff (as of 2026-12-22).",
  "Expect a gate early. A March 2025 report (Senior Software Engineer) describes an HR screen, then a personality list of adjectives and a timed cognitive test of about 50 questions, and says failing it removes you from every Keeper opening [candidate reports only, 1 of 6]. Keeper's posting says it uses assessment providers (as of 2026-12-22), but no Keeper page names a test, and no newer report says the same or the opposite (search 2026-12-23). Practice a 50-question, 12-minute reasoning test; see \"Personality and cognitive tests\" below.",
  "The one case to practice: \"A 2,000-person company on on-premises Active Directory wants Keeper with single sign-on.\" Say the plan: discovery, AD Bridge or SCIM for provisioning, SSO Connect Cloud for sign-in, roles and policies in the Admin Console, a pilot group, vault and browser extension rollout, Group Policy to switch off the browser's own password manager, then usage monitoring [inferred from JD].",
  "Biggest gap: Active Directory, LDAP, PowerShell and a vendor-side implementation title (report 162). Honest answer: \"I have not administered Active Directory. I have built and run enterprise integrations on Azure and AWS, I read Python every day, and I run and debug containers. I have already studied how Keeper provisions from AD and from Entra ID.\"",
  "A required screening question asked whether you have personally led an enterprise SaaS implementation (report 162). Expect it again in the recruiter screen: answer it the way you did on the form (see the application draft), then name the closest work you have done.",
  "Why Keeper: it passed $225 million in annual recurring revenue in July 2026, is profitable, and its newer privileged access product (KeeperPAM, launched February 2025) showed 10x year-over-year revenue growth (as of 2026-07-09). Implementations now reach past the password vault into infrastructure access."
 ],
 "steps": {
  "rows": [
   [
    "Application screener",
    "Required question on the Greenhouse form about leading an enterprise SaaS implementation",
    "No one (form)",
    "A knockout on implementation experience"
   ],
   [
    "Recruiter screen",
    "Phone or video; length not reported",
    "Recruiter (HR)",
    "Background, motivation, pay, location"
   ],
   [
    "Personality and cognitive tests",
    "Online: an adjective list, then a timed test of about 50 questions; vendor not confirmed",
    "No live person",
    "Reasoning speed; work style"
   ],
   [
    "Team or hiring manager interview(s)",
    "Video; length not reported",
    "Hiring manager, team members",
    "Technical depth and customer handling"
   ],
   [
    "Senior leader or panel",
    "Engineering reports: developers, then \"higher-ups\" or the CTO",
    "Not reported for this role",
    "Fit and judgment"
   ],
   [
    "References and checks",
    "References with your consent before the final offer; background check after the offer; E-Verify",
    "",
    "Verification"
   ]
  ]
 },
 "ask": [
  "With Self-Managed Keeper for air-gapped sites, do implementation specialists also run on-premises rollouts now, or mostly cloud tenants?",
  "For customers on on-premises Active Directory, how often do you use the AD Bridge versus SCIM from Entra ID or Okta, and which one causes more rollout issues?",
  "KeeperPAM revenue grew 10x year over year after its February 2025 launch. What share of new implementations include PAM (gateway, secrets, sessions), and who on the team handles that part?",
  "Your rollout guide ends with monitoring usage and requiring Keeper by policy. How do you measure a successful implementation, and when is it handed to Customer Success?",
  "Which code do you read most with customers: Commander, PowerCommander and the.NET SDK, or customer scripts?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "oa-speed"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "access-life"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-self"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rounds-similar"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "it-desk"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "os"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "windows"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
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
    "docker"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "api-fault"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dns",
    "firewalls"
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
    "pm-implement"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pm-people",
    "pm-risk",
    "plan"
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
    "k8s",
    "terraform"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "websec",
    "iam"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "net-tools",
    "tls"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "roleplay",
    "stories",
    "why",
    "questions"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-sec"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ]
  }
 ]
};
