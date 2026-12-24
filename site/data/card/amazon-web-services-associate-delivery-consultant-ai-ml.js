// Written by tools/card-digest.js from career-data/interview-prep/amazon-web-services-associate-delivery-consultant-ai-ml.md. Do not edit by hand: change the card, then
// run node tools/card-digest.js. What a page shows of the card: the subjects to study first, the employer's market subject when
// the site has one (market), the 15-minute version (short), the rows of the interview steps, the questions to ask, and the study
// list (study: tier and subject ids, in the card's order). Citation numbers are left out; the card has the sources.
window.CARD = window.CARD || {};
window.CARD["amazon-web-services-associate-delivery-consultant-ai-ml"] = {
 "first": [
  "stories",
  "rounds-similar",
  "aws-core"
 ],
 "short": [
  "What decides it: the Leadership Principles, which Amazon says every interview assesses, at any role or level, usually without telling you which one (read 2026-12-23). The loop is 4 to 6 interviews of 45 to 60 minutes with a Bar Raiser from outside the team, and technical roles spend about half of it on technical work (as of 2025-04-08). This posting is filed under Software Development, so expect a technical half [inferred from JD]. For AWS Professional Services (ProServe) consultants, a 2020 report gives a technical fundamentals phone screen, then 4 or 5 one-on-one interviews with one whiteboard session and no LeetCode-style questions; a 2025 associate report had a medium LeetCode-style problem and three principle questions with follow-ups in the first phone interview, and the recruiter said the loop ahead would take 5 to 7 hours with no LeetCode-type questions [candidate reports only, 2 read in full].",
  "The tests to practice: if invited, a work style assessment on the principles (10 to 20 minutes) and a work sample simulation of job tasks (20 to 60 minutes), some with a deadline (read 2026-12-23). The site's Amazon's work style survey and work simulation and the work styles drill cover both. Also warm up on easy to medium Python problems: one 2025 phone screen had a medium one, and the site's ProServe topic cites a Glassdoor summary, updated November 2025, of loops with 2 coding rounds [candidate reports only].",
  "The site already covers ProServe: start with the topic Delivery consultant, built on 9 ProServe reports, then the study sheet's round AWS Professional Services. For the AWS technical part, use the guides the site already has instead of new notes: the ones the support role uses for the Support Engineer II interviews, networking, web apps on AWS, databases and DevOps, and the solutions role's design guide for the whiteboard.",
  "Biggest gap, and an honest answer: your cloud architecture is mostly Azure (Terraform, Kubernetes and Helm); the CV lists S3, EC2, Lambda and SageMaker among its skills and one model deployed as an API on AWS, but not RDS, IAM, VPC or CloudFormation, and has no migration project, though migration is a stated duty (as of 2026-12-22). Say: \"I designed an enterprise Spark platform's architecture on Azure with Terraform, and I deployed a cancer-detection model as an API on AWS. Here is that platform drawn in AWS services, and here is how I would plan a move to AWS.\" Prepare that drawing before the loop.",
  "For \"why AWS\": A2C Delivery, the early-career team behind this seat, says its consultants use generative and agentic AI on customer work (2026-10-21); ProServe's Delivery Agent now works beside consultants on engagements worldwide, and AWS says \"This is not a pilot\" (2026-06-12); and AWS sales grew 39% in Q3 2026, to $46.0 billion.",
  "Before the recruiter call: decide on five office days a week, the Amazon rule since 2025-01-02, which the A2C manager posting of 2026-09-17 repeats as at least 5 days a week in an AWS office or at customer sites, and on travel. This posting lists only on-site locations and says nothing about travel, while the A2C intern postings say the full-time role has up to 75% travel (2026-10-21). Ask."
 ],
 "steps": {
  "rows": [
   [
    "Online assessments (some roles)",
    "Work style assessment, 10 to 20 minutes; work sample simulation, 20 to 60 minutes; some must be done within a set time",
    "No one",
    "How you work, against the principles; job tasks such as answering a customer, choosing how to resolve an issue, finding information in several sources"
   ],
   [
    "Phone screen, one or two",
    "30 to 45 minutes (Amazon, 2025); 1 hour in three ProServe reports (2021 and 2022); some Amazon interviews run on Zoom",
    "A recruiter or the hiring manager; a ProServe consultant in one 2021 report",
    "Basic qualifications, technical questions from your resume, principle questions, pay; a medium LeetCode-style problem in one 2025 associate screen"
   ],
   [
    "Loop",
    "4 to 6 interviews of 45 to 60 minutes (Amazon); 5 to 7 hours expected in a 2025 report; 4 or 5 one-on-ones with one whiteboard session in a 2020 report; in person or by video",
    "2 to 7 people: the hiring manager, team members, stakeholders and a Bar Raiser",
    "The principles in every interview; technical work about half the loop for technical roles; architecture and application design in a 2021 report"
   ],
   [
    "Debrief and decision",
    "A decision within 5 business days after the loop",
    "The panel",
    "The principles and the role's needs"
   ],
   [
    "Offer",
    "Pay talks take a few days to a week and a half; Candid Chats with employee groups at the final stage",
    "Recruiter; employee groups",
    "Not an interview"
   ]
  ]
 },
 "ask": [
  "\"The A2C intern postings say the full-time role can travel up to 75%. How much does this Arlington seat travel today, and how much work is on customer sites?\"",
  "\"How does the Shared Delivery Team bring an associate up to speed, and when do associates join their first customer engagement?\"",
  "\"ProServe now delivers with the Delivery Agent and AI-DLC. On an engagement like that, what does an associate do, and which decisions stay with people?\"",
  "\"Are this team's AI/ML engagements mostly Bedrock assistants and agents, SageMaker models, or data platforms first?\"",
  "\"How is an associate judged in the first year: utilization, customer feedback, certifications?\""
 ],
 "study": [
  {
   "tier": "more",
   "ids": [
    "stories",
    "lp"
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
    "aws-core"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "project"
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
    "iam"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "vpc"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "cfn"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "lambda",
    "lambda-ship"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "ml",
    "ml-basics",
    "ml-live"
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
    "agents"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "pipes"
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
    "explain"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-how"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "design-cloud"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-change"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "angry"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "code-puzzle"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "sql"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "db-choose"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "dynamo"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "stream",
    "hadoop"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "warehouse"
   ]
  },
  {
   "tier": "more",
   "ids": [
    "open",
    "dns",
    "tcp"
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
    "survive"
   ]
  },
  {
   "tier": "less",
   "ids": [
    "terraform"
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
    "ai-tools"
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
