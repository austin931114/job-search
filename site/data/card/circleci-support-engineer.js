// Written by tools/card-digest.js from career-data/interview-prep/circleci-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["circleci-support-engineer"] = {
 "id": "circleci-support-engineer",
 "employer": "CircleCI",
 "title": "Support Engineer",
 "tracker": 22,
 "score": "4.2",
 "status": "Applied",
 "job": "support",
 "line": "pieced together from 2019 to 2023 support and nearby-role reports and CircleCI's 2023 engineer guide [candidate reports only]: a recruiter screen, a hiring manager screen, a practical troubleshooting exercise (take-home or live, then a walkthrough), possibly a presentation, team interviews and a wrap-up; about 1 week for support (2019), 2 to 6 weeks for other roles (2024 and 2025).",
 "risk": "the posting's header asks for Mountain or Central time and the job names iOS code signing and SSO troubleshooting, which your CV lacks: settle the time question in the first call, and learn the signing and sign-in basics before any technical round.",
 "first": [
  "agents",
  "aieval",
  "rag"
 ],
 "short": [
  "The evidence is thin. No 2025 or 2026 report exists for any support role, in English or Mandarin. The newest support report is a 2023 Glassdoor snippet with one question; the rest date from about 2019 to 2021 (marked [2021 source] below). CircleCI's only published guide is for engineers, updated 2023 (marked [2023 source]). Read every step below as a best guess.",
  "What decides it: the posting splits the job between building and testing AI support agents and solving the hard cases the agents cannot, and it names Kubernetes, Helm, self-hosted installs, iOS code signing and SSO (as of 2026-12-17). Expect questions on both halves [inferred from JD].",
  "Engineers in 2026, per a prep site's retelling of 6 reports: a 45-minute behavioral hiring manager screen, then either live coding with tests alongside two engineers or a 90-minute round building a small product with AI tools [candidate reports only]. No source reports either for support, but the posting requires hands-on AI tool use, so be ready to build and check work with AI tools out loud, and ask what each round allows [inferred from JD].",
  "The one exercise to practice: older reports describe a practical exercise with a walkthrough of each step: a take-home and a live challenge for a customer engineer, a Docker troubleshooting take-home for a solutions engineer [candidate reports only] [2021 source]. Practice report 022's case: take one public CircleCI build failure, write the customer reply and the help article an AI agent would use, and list three test questions that check the agent's answer.",
  "The biggest gap: iOS code signing is missing from your CV, and SSO troubleshooting is thin. Honest answer: \"I have not debugged iOS signing. I would start from the exact error, then check the certificate, the provisioning profile and the keychain on the build machine.\" That fits the principle Learn fast.",
  "For \"why us\": CircleCI's support already answers customers with Kapa-based AI agents in the docs, in the app, on the support form and through an MCP server (vendor page, as of 2026-12-21), and you built a multi-agent LangGraph chatbot that answers support requests at Volvo Cars.",
  "Ask early about time: the posting's header asks for Mountain or Central time (as of 2026-12-23), and the form asked whether you are located in, and willing to work in, the posted location. Ask whether the header means where you live or the hours you work. If the recruiter asks, give the same answer you gave on the form (see `private/status-cleanup-2026-12-23/pay-answers-by-employer.md`, which is not in git). Corrected on 2026-12-23 (review): this card no longer repeats the form answer, which a public repository must not hold."
 ],
 "steps": {
  "lead": "Typical: about 4 to 6 steps after the application. For support, Glassdoor's Support Engineer page gave 7 days on average to hire (from 2 interviews), against 20 days for CircleCI overall, and a customer engineer applicant in January 2021 said three weeks [candidate reports only] [2021 source]. 2024 reviews for other roles give a recruiter intro of about 30 minutes and a hiring manager screen of about 60 minutes (an engineering manager, June 2024), then deep-dive interviews [candidate reports only]. Process lengths in 2024 and 2025 reviews for other roles: 2 weeks (Toronto, December 2024), 3 weeks (June 2024), 5 weeks (Seattle, May 2025) and 6 weeks (a 2025 review), and one review gave about two months [candidate reports only, read as search summaries]. Changed on 2026-12-23: this card said 1 to 3 weeks; allow up to 6. Corrected on 2026-12-23 (review): the longer times come from 2024 and 2025 reviews for other roles, not support; the only support figures are still 1 week (2019) and the 7-day average. No support source is newer than 2023, so the steps are pieced together from CircleCI's engineer guide and from support, customer engineer, solutions engineer and engineer reports.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "A call; for support its content is not described. An engineering manager (2024): about 30 minutes",
    "Recruiter",
    "Not reported; for this seat expect time zone, on-call and pay [inferred from JD]"
   ],
   [
    "Hiring manager screen",
    "A call; length not reported for support. An engineering manager: about 60 minutes (2024); engineers: 45 minutes of behavioral questions (2026)",
    "Hiring manager",
    "Engineers: experience, communication, running your own code in production. Customer engineer: background and support experience"
   ],
   [
    "Practical exercise",
    "Customer engineer: a take-home, then a demo and a live challenge with the team lead. Solutions engineer: a Docker troubleshooting take-home with one week, then a walkthrough of each step. Engineers: pairing on CircleCI code in a language you choose, no whiteboard (2023); live coding with tests alongside two engineers, or a 90-minute build with AI tools (2026)",
    "Team lead or engineers",
    "How you troubleshoot, and how you explain each step"
   ],
   [
    "Presentation or demo, possible",
    "Weak evidence. Glassdoor's Support Engineer page bases its stage figures on 2 interviews: one-on-one 50%, presentation 50%, so one of two old support reports had a presentation. A solutions engineer ended with a pitch to a panel",
    "A panel",
    "Clear explanation to a group"
   ],
   [
    "Team interviews",
    "Engineers: a team screen with several members. Customer engineer: three final interviews with the team and sister teams",
    "Team members and sister teams",
    "Fit, and how you would adapt"
   ],
   [
    "Wrap-up",
    "Engineers: a talk about growth, career path and team structure",
    "Hiring manager or department director",
    "Two-way fit"
   ]
  ],
  "notes": [
   "Changed on 2026-12-23: row 4 used to give the presentation as a common support stage. Two summaries of the same Glassdoor page now disagree, and both rest on one or two old reviews, so plan for it as possible, not expected. Corrected on 2026-12-23 (review): a new summary of the page gives its stage figures from 2 interviews, one-on-one 50% and presentation 50%; the earlier \"1 interview, a phone interview\" reading could not be found again. The conclusion stands: possible, not expected.",
   "How decisions are made (engineers, November 2019): each interviewer rates you privately within 24 hours, then the group discusses [2019 source]. Engineering managers (2020): an applicant review, a hiring manager phone screen, a product thinking and work breakdown talk, then a final round [2020 source]. Corrected on 2026-12-23 (review): the card listed a pairing exercise here; the post's August 2020 update removed that collaborative exercise to shorten the process.",
   "Online test: not reported for any support role. A 2025 Senior Software Engineer had a first screen run by Karat with an easy LeetCode-style problem [candidate reports only].",
   "AI in hiring: an AI tool may score applications for recruiters, but no one is rejected on an AI score alone. With advance notice an AI note-taker may join interviews; you may opt out at any stage and it does not affect you (as of 2026-12-17)."
  ]
 },
 "ask": [
  "Kapa answers in the docs, in the app, on the support form and through an MCP server. Which of those agents would I own first, and how do you decide that an agent's answer is correct?",
  "The February 2025 ticket-form beta passed unanswered tickets to Support Engineering. What share of tickets do the agents close now, and what kinds still need a person?",
  "Chunk is GitHub only and becomes paid at general availability. Are Chunk questions a growing part of the queue, and how does support learn a feature like Sidecars before customers see it?",
  "How much of the escalation work is CircleCI server installs, and what does a typical support bundle review look like?",
  "The header asks for Mountain or Central time. Does that mean where I live or the hours I work, how do handoffs to Asia Pacific and Europe work, and how often does on-call come round?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "half the job is building and fixing support agents."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "testing agent answers for accuracy is a listed duty."
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ],
   "why": "agents answer from sources and help articles that you keep current, a named duty."
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
   ],
   "why": "the posting requires hands-on use of AI tools at work, and a 2026 prep site reports a 90-minute round building with AI tools for engineers."
  },
  {
   "tier": "more",
   "ids": [
    "method"
   ],
   "why": "the old reports describe a walkthrough of each troubleshooting step."
  },
  {
   "tier": "more",
   "ids": [
    "scripts"
   ],
   "why": "reading logs and writing scripts to reproduce problems are required."
  },
  {
   "tier": "more",
   "ids": [
    "linux-inside"
   ],
   "why": "the posting requires the Linux command line; a build killed by a signal or stuck on open files is read with these tools [inferred from JD]."
  },
  {
   "tier": "more",
   "ids": [
    "k8s-bad"
   ],
   "why": "kubectl and failing installs are named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ],
   "why": "Helm and self-hosted installs are required; Helm is covered here."
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ],
   "why": "the product is CI/CD, and a build that turns red with no code change is a typical ticket."
  },
  {
   "tier": "more",
   "ids": [
    "signin"
   ],
   "why": "SSO and OAuth troubleshooting is named, and it is a gap."
  },
  {
   "tier": "more",
   "ids": [
    "reply"
   ],
   "why": "incident updates and handoffs across time zones."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "incident updates and the on-call rotation are named."
  },
  {
   "tier": "more",
   "ids": [
    "docker"
   ],
   "why": "named in the posting and in the old take-home."
  },
  {
   "tier": "more",
   "ids": [
    "git"
   ],
   "why": "Git and code hosting sign-in are required."
  },
  {
   "tier": "more",
   "ids": [
    "dns"
   ],
   "why": "networking basics are required and a gap; builds that fail on name lookups."
  },
  {
   "tier": "more",
   "ids": [
    "tls"
   ],
   "why": "certificate problems are a nice to have, and security basics are required."
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ],
   "why": "the posting names vulnerability (CVE) triage as a nice to have and security basics as required; this subject explains the CVE and KEV lists and which flaws to fix first."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "the posting names iOS code signing, support bundles and identity providers, which are gaps for you."
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ],
   "why": "\"why support\" after engineering work."
  },
  {
   "tier": "less",
   "ids": [
    "hire-fit"
   ],
   "why": "a gap is that your CV has no support title, and the posted band is below your usual target (report 022)."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "it uses CircleCI's price in credits a minute as its example of usage pricing; the posting names no pricing, and there are no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ],
   "why": "the AI-tools round is reported for engineers only; no reports either way for support, so ask for each round's AI rule in writing."
  },
  {
   "tier": "less",
   "ids": [
    "code-puzzle"
   ],
   "why": "no support reports either way; the posting names no algorithms; a 2025 Senior Software Engineer screen had an easy one, and a 2026 prep site says CircleCI asks fewer of them than many companies."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code-other"
   ],
   "why": "a 2025 Senior Software Engineer's first screen ran on Karat; no reports either way for support. Added on 2026-12-23 (review)."
  }
 ],
 "missing": [
  "Supporting a customer's self-hosted install: what a support bundle collects, and how to read it for a CircleCI server install that fails on Kubernetes: no subject; no match for support bundle. `boot` has one case on a self-managed GitLab server, but on one Linux server, not Kubernetes, and `k8s` covers running a cluster, not a vendor's self-hosted install.",
  "iOS builds and code signing: certificates, provisioning profiles, keychains on a CI machine and Fastlane match: no subject; no match for code signing, provisioning profile or Fastlane (`mobile` covers push messages, not signing).",
  "CircleCI's own concepts: config.yml, orbs, executors (Docker, machine, macOS, Windows, Arm), contexts, workflows and self-hosted runners: no match for orb, and runners appear only for GitLab CI. CircleCI appears only in the online test guide, a career-move topic and `ind-saas`, which gives its price in credits a minute (`pipeline` teaches GitHub Actions and Jenkins, and its terms cover GitLab CI).",
  "CVE triage, a nice to have in the posting, narrowed on 2026-12-23: `ind-sec` now explains what a CVE (a public vulnerability record) and the KEV list are, and which flaws to fix first. Still missing: deciding whether a customer's build image is affected by a CVE. No subject teaches that; `docker` covers what an image scan finds and what a clean scan does not prove, but not how to match a CVE to a customer's image."
 ]
};
