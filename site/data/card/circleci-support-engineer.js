// Written by tools/card-digest.js from career-data/interview-prep/circleci-support-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["circleci-support-engineer"] = {
 "first": [
  "agents",
  "aieval",
  "ci"
 ],
 "short": [
  "The evidence is thin. No 2025 or 2026 report exists for any support role, in English or Mandarin. The newest support report is a 2023 Glassdoor snippet with one question; the rest date from about 2019 to 2021 (marked [2021 source] below). CircleCI's only published guide is for engineers, updated 2023 (marked [2023 source]). Read every step below as a best guess.",
  "What decides it: the posting splits the job between building and testing AI support agents and solving the hard cases the agents cannot, and it names Kubernetes, Helm, self-hosted installs, iOS code signing and SSO (as of 2026-12-17). Expect questions on both halves [inferred from JD].",
  "Engineers in 2026, per a prep site's retelling of 6 reports: a 45-minute behavioral hiring manager screen, then either live coding with tests alongside two engineers or a 90-minute round building a small product with AI tools [candidate reports only]. No source reports either for support, but the posting requires hands-on AI tool use, so be ready to build and check work with AI tools out loud, and ask what each round allows [inferred from JD].",
  "The one exercise to practice: older reports describe a practical exercise with a walkthrough of each step: a take-home and a live challenge for a customer engineer, a Docker troubleshooting take-home for a solutions engineer [candidate reports only] [2021 source]. Practice report 022's case: take one public CircleCI build failure, write the customer reply and the help article an AI agent would use, and list three test questions that check the agent's answer.",
  "The biggest gap: iOS code signing is missing from your CV, and SSO troubleshooting is thin. Honest answer: \"I have not debugged iOS signing. I would start from the exact error, then check the certificate, the provisioning profile and the keychain on the build machine.\" That fits the principle Learn fast.",
  "For \"why us\": CircleCI's support already answers customers with Kapa-based AI agents in the docs, in the app, on the support form and through an MCP server (vendor page, as of 2026-12-21), and you built a multi-agent LangGraph chatbot that answers support requests at Volvo Cars.",
  "Ask early about time: the posting's header asks for Mountain or Central time (as of 2026-12-23), and the form asked whether you are located in, and willing to work in, the posted location. Ask whether the header means where you live or the hours you work. If the recruiter asks, give the same answer you gave on the form (see `private/career-profile/pay-answers-by-employer.md`, which is not in git). Corrected on 2026-12-23 (review): this card no longer repeats the form answer, which a public repository must not hold."
 ],
 "steps": {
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "rag"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ai-tools"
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
    "scripts"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "linux-inside"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s-bad"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "k8s-self"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipeline"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ci"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "otel"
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
    "reply"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "incident"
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
    "git"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dns"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "tls"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-sec"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vuln"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "why"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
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
    "oa-code-other"
   ]
  }
 ]
};
