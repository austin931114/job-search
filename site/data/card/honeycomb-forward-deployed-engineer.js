// Written by tools/card-digest.js from career-data/interview-prep/honeycomb-forward-deployed-engineer.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["honeycomb-forward-deployed-engineer"] = {
 "id": "honeycomb-forward-deployed-engineer",
 "employer": "Honeycomb",
 "title": "Forward Deployed Engineer",
 "tracker": 9,
 "score": "4.3",
 "status": "Applied",
 "job": "fde",
 "line": "no report for this title yet; Honeycomb's engineering pattern is recruiter, hiring manager, a time-boxed take-home or a pull request review, a debrief with two engineers, then a panel or cross-functional round (employer statements, 2025-04 and 2026-07); 4 to 6 steps and about 4 weeks for other roles [candidate reports only].",
 "risk": "observability depth (tracing, SLOs and sampling) is the core of the posting and only partly in your background, and you have not carried a formal on-call rotation (report 009).",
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
  "lead": "Typical: 4 to 6 steps; about 4 weeks in one New York report (date not shown) [candidate reports only, 1 of 3]; a prep site says 5 to 6 stages (as of 2026); a New York software engineer loop ended in an accepted offer, but only its title line could be read (as of 2025-04) [candidate reports only]. No source covers this title, so the steps below come from Honeycomb's software engineering and SRE hiring.",
  "head": [
   "Step",
   "Format, length, platform",
   "Who you meet",
   "What it tests"
  ],
  "rows": [
   [
    "Recruiter screen",
    "Call; format and length not reported",
    "Recruiter",
    "Fit, motivation, pay"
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
  ],
  "notes": []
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
   ],
   "why": "SLOs, error budgets and burn rate, the center of the posting."
  },
  {
   "tier": "more",
   "ids": [
    "incident"
   ],
   "why": "on-call and triage, named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "agents"
   ],
   "why": "AI SRE agents, permissions, read-only first."
  },
  {
   "tier": "more",
   "ids": [
    "aieval"
   ],
   "why": "proving agents on replayed incidents."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "the time-boxed exercise and its debrief."
  },
  {
   "tier": "more",
   "ids": [
    "code-read"
   ],
   "why": "the pull request review screen and older code in the exercise."
  },
  {
   "tier": "more",
   "ids": [
    "postmortem"
   ],
   "why": "post-incident review, named in the posting."
  },
  {
   "tier": "more",
   "ids": [
    "discovery"
   ],
   "why": "agreeing the outcome and success criteria with each customer."
  },
  {
   "tier": "more",
   "ids": [
    "k8s",
    "terraform",
    "pipeline"
   ],
   "why": "Kubernetes, Terraform, Helm and CI/CD are named in the requirements; no reports either way."
  },
  {
   "tier": "more",
   "ids": [
    "otel"
   ],
   "why": "hands-on spans and semantic conventions, Refinery and dynamic sampling, and Honeycomb's boards, triggers and SLOs; the posting names all of it."
  },
  {
   "tier": "more",
   "ids": [
    "explain",
    "writing"
   ],
   "why": "working sessions and training for customer teams, and clear documentation and handovers, are named in the posting."
  },
  {
   "tier": "less",
   "ids": [
    "project"
   ],
   "why": "the hiring manager talk."
  },
  {
   "tier": "less",
   "ids": [
    "hire-manager"
   ],
   "why": "one report has talks with managers before the exercise."
  },
  {
   "tier": "less",
   "ids": [
    "oa-ai"
   ],
   "why": "a prep site says AI is allowed in the exercise; ask."
  },
  {
   "tier": "less",
   "ids": [
    "ind-saas"
   ],
   "why": "for \"why Honeycomb\": pricing by events, and why vendors hire forward deployed engineers."
  },
  {
   "tier": "less",
   "ids": [
    "rounds-fde"
   ],
   "why": "how forward deployed loops usually run elsewhere; Honeycomb's loop for this title is not reported."
  },
  {
   "tier": "less",
   "ids": [
    "hire-pay"
   ],
   "why": "the form did not ask, and pay is base plus commission, so expect the question in the recruiter call."
  }
 ],
 "missing": []
};
