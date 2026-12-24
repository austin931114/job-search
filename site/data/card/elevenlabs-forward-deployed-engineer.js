// Written by tools/card-digest.js from career-data/interview-prep/elevenlabs-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["elevenlabs-forward-deployed-engineer"] = {
 "id": "elevenlabs-forward-deployed-engineer",
 "employer": "ElevenLabs",
 "title": "Forward Deployed Engineer - Software Engineer - USA",
 "tracker": 79,
 "score": "3.5",
 "status": "Applied",
 "job": "fde",
 "line": "a recruiter call of about 30 minutes, a 60-minute online test (CodeSignal in one guide; CoderPad or Codility on one prep site), live Python in a Google Doc, a customer case on Excalidraw, then the CTO or a founder; about 4 to 5 weeks to an offer, about 2 with a referral (as of 2026-11) [prep guides and candidate reports].",
 "risk": "the timed online test right after the recruiter call, where one prep site says partial scores have not been enough to pass, and then the live coding, where a 2025 candidate was told more autonomy was expected [candidate reports only].",
 "first": [
  "code-puzzle",
  "code-data",
  "vague"
 ],
 "short": [
  "The loop: recruiter, a 60-minute CodeSignal test, live Python in a shared Google Doc, a customer case drawn on Excalidraw, then the CTO or a founder (as of 2026-11). The order rests on one guide and one detailed report. One prep site names CoderPad or Codility for the test instead, and says partial scores have not been enough to pass (as of 2026-06) [candidate reports only, unnamed quotes], so ask the recruiter which platform it is.",
  "What decides it: the live coding and the case. Practice one Python task where a tree of objects passes a setting down and changes arrive over time, and one 45-minute customer case that starts with questions, not a design (as of 2025) [candidate reports only, 1 of 1 detailed].",
  "Biggest gap: no voice or audio work in the CV (report 079). Honest answer: say so, then show the closest work (the multi-agent support chatbot at Volvo Cars, the tool-calling agent at Proptimal) and what carries over: tools, guardrails, evaluation [inferred from JD].",
  "Location risk: in the one detailed report, a verbal yes fell through because the team wanted the person in San Francisco; the writer was based in the UK, and the company also cited immigration risk (as of 2025) [candidate reports only]. The posting is remote US with a preference for New York or San Francisco (as of 2026-12-23). Ask early.",
  "Why ElevenLabs: enterprise is 55% of revenue and its agents handle more than 15 million conversations a week, so forward deployed work is where the company grows (as of 2026-09)."
 ],
 "steps": {
  "lead": "Typical: 5 rounds after the application; about 4 to 5 weeks from application to offer, about 2 weeks with a referral, some loops about 6 weeks (as of 2026-11); prep-site quotes say 3 to 6 weeks, with some slow gaps between rounds (as of 2026-06). On Glassdoor, a Madrid referral took 2 weeks (as of 2025-10), and two 2026 reviews were negative, one calling the process unprofessional (as of 2026-01 to 2026-04) [candidate reports only, 3 of 3, read as search summaries]. The order of steps rests on one prep guide and one detailed candidate report.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "AI recruiter agent (may come first)",
    "A voice agent that answers questions about the process before the first human call",
    "ElevenLabs' own agent",
    "Nothing scored; ask it about the steps"
   ],
   [
    "Recruiter screen",
    "About 30 minutes, call",
    "Recruiter",
    "Background, projects, motivation, autonomy; your own part in team work"
   ],
   [
    "Online test",
    "CodeSignal, 60 minutes, timed, a small set of medium tasks with runnable tests; the 2025 report called it CodeSignal-style; one prep site: CoderPad or Codility, 60 to 90 minutes, 3 Python tasks",
    "None",
    "Fluency, correctness, clarity, use of time"
   ],
   [
    "Live coding",
    "About 60 minutes, shared Google Doc, Python",
    "Engineer",
    "A task with several rules that interact; short behavioral start"
   ],
   [
    "Customer case study",
    "About 60 minutes, mostly talk, diagram on Excalidraw",
    "Engineer or FDE playing the customer",
    "Discovery, a practical solution, technical judgment, product trade-offs"
   ],
   [
    "CTO or founder round",
    "About 45 minutes",
    "CTO, a founder or a senior technical leader",
    "Past projects, depth, fit"
   ]
  ],
  "notes": []
 },
 "ask": [
  "Is this seat open to someone remote in the US, or does the team want New York or San Francisco?",
  "How much customer travel does a typical quarter hold?",
  "In an ElevenAgents rollout, which part takes the most FDE time: integrations, testing or monitoring?",
  "How do FDEs feed what they see in the field into the new custom models and the partner program?",
  "With enterprise at 55% of revenue, how does the team split time between large strategic accounts and repeatable deployments?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ],
   "why": "the test reportedly has grid, tree and graph tasks."
  },
  {
   "tier": "more",
   "ids": [
    "code-data"
   ],
   "why": "the live round is a Python task with rules that interact."
  },
  {
   "tier": "more",
   "ids": [
    "vague"
   ],
   "why": "the case starts from one vague customer pain."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "the case is graded on discovery first."
  },
  {
   "tier": "more",
   "ids": [
    "tests"
   ],
   "why": "the 60-minute online test (CodeSignal, or CoderPad or Codility on one prep site)."
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
   ],
   "why": "the 60-minute CodeSignal test, medium tasks with runnable tests."
  },
  {
   "tier": "more",
   "ids": [
    "oa-start"
   ],
   "why": "the sources disagree on the test platform, so ask which test it is and its rules, and set up the day before."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "ElevenAgents is the product you would deploy."
  },
  {
   "tier": "more",
   "ids": [
    "api"
   ],
   "why": "the posting asks for a deep understanding of API integration."
  },
  {
   "tier": "more",
   "ids": [
    "rounds-fde"
   ],
   "why": "how the job differs from a solutions engineer (asked in the CTO round)."
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "leader"
   ],
   "why": "the final round."
  },
  {
   "tier": "less",
   "ids": [
    "oa-code-other"
   ],
   "why": "one prep site names CoderPad or Codility for the test (as of 2026-06)."
  },
  {
   "tier": "less",
   "ids": [
    "design-how"
   ],
   "why": "the Excalidraw sketch in the case."
  },
  {
   "tier": "less",
   "ids": [
    "aieval"
   ],
   "why": "testing agents is part of the product; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "aicost"
   ],
   "why": "speed matters for voice; no reports either way."
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools"
   ],
   "why": "an AI-first company; rules not stated."
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ],
   "why": "the AI rules for the test and the live rounds are not stated; ask before each round."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "for \"why ElevenLabs\": priced in credits per character of speech, and the EU AI Act rule for AI voice agents."
  }
 ],
 "missing": [
  "voice agents (speech to text, text to speech, turn-taking, interruptions and the time budget of a spoken reply), which is the core of ElevenAgents; no subject covers voice, and the nearest item is one Less important practice question on streaming speech to text [inferred from JD]."
 ]
};
