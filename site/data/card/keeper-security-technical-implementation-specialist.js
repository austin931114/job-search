// Written by tools/card-digest.js from career-data/interview-prep/keeper-security-technical-implementation-specialist.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["keeper-security-technical-implementation-specialist"] = {
 "id": "keeper-security-technical-implementation-specialist",
 "employer": "Keeper Security",
 "title": "Technical Implementation Specialist",
 "tracker": 162,
 "score": "3.6",
 "status": "Applied",
 "job": "implementation",
 "line": "Keeper's careers page gives a recruiter call, then the team or hiring manager (engineering candidates also meet the CTO); engineering reports add a personality list and a timed cognitive test of about 50 questions right after the HR screen (one report, March 2025) and take 1 to 2 weeks in all [candidate reports only]; no report covers this title, so expect about 4 to 5 steps (inferred), with references before the final offer and a background check after it.",
 "risk": "the timed cognitive test that a March 2025 report places right after the HR screen, and says removes a failing candidate from every Keeper opening [candidate reports only, 1 of 6], coming after a required form question on having personally led an enterprise SaaS implementation (answered on the form; see report 162).",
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
  "lead": "Typical: a recruiter call, then the team or hiring manager, with some teams adding an assessment (as of 2026-12-23). Engineering reports from 2022 and 2025, and one undated, describe 1 to 2 weeks in all [candidate reports only, 3 of 6]. No report covers this title; the steps below come from Keeper's careers page and from engineering and design reports.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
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
  ],
  "notes": []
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
   ],
   "why": "the timed cognitive test of about 50 questions reported in 2025, which may be PI's; that report says a fail ends every Keeper application."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ],
   "why": "ask the recruiter which test comes, its rules and its time limit, and set up before you open the link."
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ],
   "why": "SAML SSO, SCIM and the SAML versus OIDC question."
  },
  {
   "tier": "more",
   "ids": [
    "access-life"
   ],
   "why": "provisioning is a named duty: how a hire, a job change and a departure reach every app."
  },
  {
   "tier": "more",
   "ids": [
    "oa-self"
   ],
   "why": "the personality list of adjectives reported in 2025."
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ],
   "why": "the other kinds of test, in case the recruiter names a different one."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-similar"
   ],
   "why": "what changes in an implementation loop."
  },
  {
   "tier": "more",
   "ids": [
    "it-desk"
   ],
   "why": "Active Directory, Entra ID, Group Policy and device management."
  },
  {
   "tier": "more",
   "ids": [
    "os"
   ],
   "why": "Windows and PowerShell for a Linux person; macOS differences."
  },
  {
   "tier": "more",
   "ids": [
    "windows"
   ],
   "why": "PowerShell and Windows troubleshooting are named in the posting, and Active Directory is a required concept."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "technical discovery is the first named duty."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "from contract to daily use, and the handoff."
  },
  {
   "tier": "more",
   "ids": [
    "docker"
   ],
   "why": "run and troubleshoot containers and their logs."
  },
  {
   "tier": "more",
   "ids": [
    "api",
    "api-fault"
   ],
   "why": "inspect requests, responses and JSON."
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "the likely shape of the technical round."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "read Python on GitHub."
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ],
   "why": "Bash for diagnosis."
  },
  {
   "tier": "more",
   "ids": [
    "dns",
    "firewalls"
   ],
   "why": "DNS and firewalls are named requirements."
  },
  {
   "tier": "more",
   "ids": [
    "explain"
   ],
   "why": "training admins and end users."
  },
  {
   "tier": "more",
   "ids": [
    "pm-implement"
   ],
   "why": "the job runs the rollout through training and a clean handoff."
  },
  {
   "tier": "more",
   "ids": [
    "pm-people",
    "pm-risk",
    "plan"
   ],
   "why": "tracking milestones, owners, risks and decisions across several projects is a named duty; no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "writing"
   ],
   "why": "writing runbooks and handoff notes is a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "k8s",
    "terraform"
   ],
   "why": "experience with Kubernetes or Terraform is preferred in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "websec",
    "iam"
   ],
   "why": "encryption and secrets ideas behind the product."
  },
  {
   "tier": "less",
   "ids": [
    "net-tools",
    "tls"
   ],
   "why": "for a connection or a certificate that fails; not named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "roleplay",
    "stories",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "less",
   "ids": [
    "ind-sec"
   ],
   "why": "for \"why security software\": how security companies earn renewals."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "Keeper posts no range, and the form asked for your expectations."
  },
  {
   "tier": "less",
   "ids": [
    "hire-checks"
   ],
   "why": "references with your consent before the final offer, then a vendor background check (as of 2026-12-22)."
  }
 ],
 "missing": [
  "Password managers and privileged access management: zero-knowledge encryption, vaults and shared folders, just-in-time access and session recording.",
  "Directory sync: how a sync tool reads organizational units and groups.",
  "Rolling out an endpoint app at scale: pushing a browser extension or a desktop app to every PC by Group Policy or device management.",
  "Keeper's automation tools: the PowerCommander module for PowerShell and the C#/.NET SDK, a plus in the posting, and Commander, Keeper's command line tool."
 ]
};
