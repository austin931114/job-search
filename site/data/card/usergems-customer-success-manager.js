// Written by tools/card-digest.js from career-data/interview-prep/usergems-customer-success-manager.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. The process in one line, the biggest risk, the subjects to study first, the employer's market
// subject when the site has one (market), the 15-minute version
// (short), the interview steps (steps: lead, head, rows, notes), the questions to ask, the study list (study: tier and subject
// ids, in the card's order) and what the site is missing for this job. Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["usergems-customer-success-manager"] = {
 "id": "usergems-customer-success-manager",
 "employer": "UserGems",
 "title": "Customer Success Manager",
 "tracker": 141,
 "score": "3.5",
 "status": "Applied",
 "job": "implementation",
 "line": "recruiter or agency screen (possibly a recorded video), hiring manager, one or two team conversations, a presentation or mock account review, then the head of Customer Success with a team lead; about 4 to 5 rounds over 4 to 8 weeks.",
 "risk": "a commercial CSM job (renewals, finding upsell and a net retention target from day 60, while an expansion account manager closes the upsells) that requires customer success years and Salesforce, which you do not have.",
 "first": [
  "tam-account",
  "metrics",
  "gtm-build"
 ],
 "short": [
  "What decides it: commercial ownership. This CSM owns adoption, retention and renewals for mid-market and enterprise customers, finds upsell and whitespace, and carries a net retention target from day 60 (as of 2026-12-22). An expansion account manager owns the expansion pipeline and closes the upsells (as of 2026-12-23). Talk about renewals as yours and upsell as something you find and hand over.",
  "The one exercise: a mock account review. CSM loops had a presentation (2024) and a \"mock account review\" that one candidate called too much work for the pay (as of 2026-01-15) [candidate reports only]. Build 10 minutes on a made-up customer: goals, adoption of signals and plays, pipeline and meetings sourced, ROI against cost, risks before renewal, one expansion idea, and a mutual action plan with dates [inferred from JD].",
  "The rounds: recruiter or agency screen, hiring manager, one or two team conversations, the work sample, then the head of CS with another team lead; a 2024 loop ended with the CEO. CSM loops average 31 days on Glassdoor, and the 2026 one took 2 months (as of 2026-12-23) [candidate reports only]. A recorded screen is possible: in 2025, one Account Executive candidate recorded a 3 to 5 minute Loom video instead of a phone screen (as of 2025-09-03), and in 2024 a CSM candidate's recruiter asked to record the first screening call (as of 2024-08-10) [candidate reports only].",
  "Biggest gap: 2 to 4 years in customer success hitting metrics, and at least 1 year of Salesforce, are required; you have neither (as of 2026-12-22). Answer: \"I have not carried a retention number. I have built what customer teams use and measured it: KPI dashboards for Aden, and a support classifier that cut processing time 90% at Volvo Cars. I would learn Salesforce and your renewal motion in the first 30 days, as your ramp plan sets out.\"",
  "The ROI language: customers are B2B sales and marketing teams, so value means pipeline sourced, meetings booked, win rate and cost. UserGems cites a median pipeline ROI of 47x and 3 to 4 weeks to value (as of 2026-12-23). Prepare the follow-up: how you would credit pipeline to UserGems when other tools touched the same deal [inferred].",
  "Why us: UserGems is moving from signals to AI agents: an MCP server that works inside Claude and ChatGPT (2026-09) and Gem-E for ABM with A to D account and contact grades (2026-11-23) (as of 2026-12-23). Your LLM agent and chatbot work lets you explain these to customers.",
  "Pay: $100,000 to $125,000 posted (as of 2026-12-23). Ask whether part is variable and tied to retention; the posting does not say. Location and travel: remote, with employees across the Americas and Europe and in-person company and team off-sites around the world (as of 2026-12-23); ask how often."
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
    "Screen",
    "Call, which a 2024 CSM recruiter asked to record; an AE candidate in 2025 recorded a 3 to 5 minute Loom video instead",
    "Recruiter, or an agency hired by UserGems",
    "Your customer success experience; why you are looking"
   ],
   [
    "Hiring manager",
    "Call; an AE's sales leader call was 30 minutes, about 10 for questions",
    "Hiring manager",
    "How you would improve a CS team"
   ],
   [
    "Team conversations",
    "1 or 2 calls",
    "CS team members",
    "Experience and fit"
   ],
   [
    "Work sample",
    "A presentation (2024) or a mock account review (2026); brief and length not reported",
    "Not reported",
    "Running an account: value, risk, plan"
   ],
   [
    "Final",
    "Video",
    "Head of CS and another team lead (2026); the CEO (2024)",
    "Judgment and fit"
   ]
  ],
  "notes": []
 },
 "ask": [
  "\"What net retention target does a new CSM carry by day 60, and how is it measured?\"",
  "\"How many accounts and how much ARR are in a typical book, and how does it split between mid-market and enterprise?\"",
  "\"How does an upsell a CSM finds pass to the expansion account manager, and does it count toward the CSM's net retention target?\"",
  "\"How are customers adopting Gem-E for ABM and the MCP, and how does that change the ROI story at renewal?\"",
  "For the recruiter: \"For the mock account review, what data do you give me, how long should I spend, and who is in the room?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "tam-account"
   ],
   "why": "the closest practice for the mock account review: a renewal at risk, finding upsell, a mock business review."
  },
  {
   "tier": "more",
   "ids": [
    "onboarding"
   ],
   "why": "health scores, success plans, EBRs, churn. The site's CSM card puts renewal strategy \"in support of the AE or Renewals Manager, not as a salesperson\"; at UserGems the CSM owns renewals and a net retention target and finds upsell, which an expansion account manager closes, so practice the commercial version."
  },
  {
   "tier": "more",
   "ids": [
    "metrics"
   ],
   "why": "NRR, GRR, churn and expansion, for the day-60 target."
  },
  {
   "tier": "more",
   "ids": [
    "takehome"
   ],
   "why": "the presentation and the mock account review."
  },
  {
   "tier": "more",
   "ids": [
    "gtm-build",
    "salesops"
   ],
   "why": "the product is signals, scoring and pipeline, so its ROI is pipeline math."
  },
  {
   "tier": "more",
   "ids": [
    "objections"
   ],
   "why": "renewal and upsell pushback."
  },
  {
   "tier": "more",
   "ids": [
    "worktools"
   ],
   "why": "Salesforce is required and Catalyst is used; the page covers HubSpot and Gainsight."
  },
  {
   "tier": "more",
   "ids": [
    "hire-intro",
    "recruiter"
   ],
   "why": "a recorded video screen is on record for a 2025 sales candidate, and a recorded recruiter call for a 2024 CSM candidate."
  },
  {
   "tier": "more",
   "ids": [
    "stories",
    "why",
    "questions"
   ],
   "why": "."
  },
  {
   "tier": "more",
   "ids": [
    "ind-saas"
   ],
   "why": "it names UserGems among go-to-market tools and as the only employer in its group whose posting sets a net retention target, with NRR and GRR medians and why AI agents cut seat counts at renewal (added to the site 2026-12-23)."
  },
  {
   "tier": "less",
   "ids": [
    "demo",
    "discovery",
    "pilot",
    "leader",
    "crm-data",
    "bizcase",
    "dash",
    "ai-tools",
    "hire-follow",
    "offer",
    "oa-video"
   ],
   "why": "(the 2025 Loom video screen for a sales job; no reports either way for this job)."
  }
 ],
 "missing": [
  "An account review for a pipeline product: pipeline and meetings sourced, ROI against cost, and crediting pipeline when several tools touched a deal: the likely work sample.",
  "Account-based marketing (ABM) and buying signals: job changes and website visits. The site defines intent signals (`gtm-build`) and the roles in a buying group (`discovery`), not these.",
  "Mutual action plans: named in the posting.",
  "Salesforce for a CSM: renewal opportunities and the views a CSM works from. \"Leads, contacts, accounts and opportunities\" (`crm-data`) defines Salesforce's records, but not a CSM's use of them.",
  "Renewal and expansion talks against a net retention target, as the owner of the number. `ind-saas` now gives NRR and GRR medians, and the industry guide's practice questions include a renewal where the customer cuts seats by 30%; planning a book of accounts against the target is not covered."
 ]
};
