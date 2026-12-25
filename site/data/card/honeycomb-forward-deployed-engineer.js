// Written by tools/card-digest.js from career-data/interview-prep/honeycomb-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["honeycomb-forward-deployed-engineer"] = {
 "first": [
  "monitoring",
  "otel",
  "incident",
  "agents"
 ],
 "short": [
  "No one has reported this loop yet. Expect Honeycomb's engineering pattern: recruiter, hiring manager, a time-boxed exercise or a pull request review, then a debrief with two engineers on your approach and on what you left unfinished (as of 2025-04 and 2026-07).",
  "What decides it: how you work on a problem that is not clear, which Honeycomb's SRE manager calls the strongest predictor (as of 2026-07), and the posting's core skills: distributed tracing, SLOs and sampling (as of 2026-12-23).",
  "Build this before the loop: a small Python service instrumented with OpenTelemetry, traces sent to Honeycomb's free tier, one SLO with a burn-rate alert, and a sampling rule that keeps every error (report 009). Describe it as practice, not job experience.",
  "Biggest gap: no formal on-call rotation (report 009). Honest answer: say so, then walk through how you would triage, mitigate and run a blameless review, and where an AI SRE agent takes work off the on-call engineer [inferred from JD].",
  "Why Honeycomb: this role is the field side of its AI SRE push; Goal Agents and Personal Agents became generally available on 2026-12-01 (as of 2026-12), and Honeycomb applies AI to its own engineering at scale (as of 2026-09)."
 ],
 "steps": {
  "rows": [
   [
    "Recruiter screen",
    "Not reported for this title",
    "Recruiter",
    "Fit, motivation, pay",
    "Not reported for this title"
   ],
   [
    "Hiring manager talk",
    "One report: talks with managers before the exercise",
    "FDE manager",
    "Experience, customer work"
   ],
   [
    "Exercise",
    "A coding challenge in a fixed time window from a GitHub repo, returned as a zip or private pull request; the SRE team uses a pull request review instead; one report: about 1.5 hours; a prep site: a 48-hour window with AI allowed",
    "None",
    "Time management, steady progress, judgment"
   ],
   [
    "Debrief of the exercise",
    "Live, about 60 minutes (prep site)",
    "Two team members",
    "Your approach and the unfinished parts"
   ],
   [
    "Cross-functional interviews",
    "Not reported for this title; one New York software engineer report describes a final panel of about four one-hour interviews: a review of the take-home, architecture and design, and two on people and culture (as of 2024-04) [candidate reports only, read as a search summary]; the 2021 loop was cross-functional, with time kept for your questions",
    "People from other teams, leaders",
    "Values, customer judgment"
   ]
  ]
 },
 "ask": [
  "How many customers does one FDE carry, and how does a pod split time between data strategy work and AI SRE rollouts?",
  "When you replay incidents to prove an agent, what bar must it clear before it moves from read-only to recommendations?",
  "Since Goal Agents became generally available on December 1, which customer workflows are FDEs starting with?",
  "How much of an engagement is sampling and Refinery work, compared with instrumentation?",
  "What will the exercise be for FDE candidates: a take-home, a pull request review or a customer scenario, and may I use AI tools?"
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "monitoring"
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
    "takehome"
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
    "postmortem"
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
    "k8s",
    "terraform",
    "pipeline"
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
    "explain",
    "reply"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "project"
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
    "oa-ai"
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
    "rounds-fde"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ]
  }
 ]
};
