// Written by tools/card-digest.js from career-data/interview-prep/elevenlabs-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["elevenlabs-forward-deployed-engineer"] = {
 "first": [
  "code-puzzle",
  "code-data",
  "vague"
 ],
 "short": [
  "The loop: recruiter, a 60-minute CodeSignal test, live Python in a shared Google Doc, a customer case drawn on Excalidraw, then the CTO or a founder (as of 2026-11). The order rests on one guide and one detailed report. One prep site names CoderPad or Codility for the test instead, and says partial scores have not been enough to pass (as of 2026-06) [candidate reports only, unnamed quotes], so ask the recruiter which platform it is.",
  "What decides it: the live coding and the case. Practice one Python task where a tree of objects passes a setting down and changes arrive over time, and one 45-minute customer case that starts with questions, not a design (as of 2025) [candidate reports only, 1 of 1 detailed].",
  "Biggest gap: no voice or audio work in the CV (report 079). Honest answer: say so, then show the closest work (the multi-agent support chatbot at Volvo Cars, the tool-calling agent at Proptimal) and what carries over: tools, guardrails, evaluation [inferred from JD].",
  "Location risk: in the one detailed report, a verbal yes fell through because the team wanted the person in San Francisco; the writer was based in the UK (as of 2025) [candidate reports only]. The posting is remote US with a preference for New York or San Francisco (as of 2026-12-23). Ask early.",
  "Why ElevenLabs: enterprise is 55% of revenue and its agents handle more than 15 million conversations a week, so forward deployed work is where the company grows (as of 2026-09)."
 ],
 "steps": {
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
  ]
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
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-data",
    "code-build"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vague"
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
    "tests"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "oa-code"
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
    "agents"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ind-voice"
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
    "rounds-fde"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "project",
    "leader"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "oa-code-other"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "design-how"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "aieval"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "aicost"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "ai-tools"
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
    "ind-saas"
   ]
  }
 ]
};
