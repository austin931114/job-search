# Map of the SUP family: support craft, TAM and behavior (2026-12-23)

Scored against the study site on 2026-12-23. Rows: `bank-SUP.tsv` (161 questions, 2024 to 2026). Method: `01-map-and-fill-brief.md`. Working score sheet: every row below, before and after.

## 1. Summary

- Rows scored: 161 (TSE 75, TAM 32, IT 21, SRE 19, DevOps and platform 14).
- Before: 98 Covered, 46 Shallow, 17 Missing.
- After: 147 Covered, 5 Shallow, 9 Missing.
- Follow-up chains: 8 new chains (one per new topic, 28 `next` rows), and 15 existing chains made longer (28 more `next` rows). 56 `next` rows in all.
- Interview topics added: 8 in the support guide (`r-method`, `y-reflect`, `a-role`, `a-churn`, `a-book`, `a-plan`, `a-review`, `a-present`), with one new topic group, "Technical account manager rounds".
- Other items added: 1 model ticket reply (`ex` on `r-tickets`), 9 practice questions, 6 quiz items (`sp-22` to `sp-27`), 3 term cards (`star-r`, `growth-mindset`, `presentation-round`), 16 sources in the support guide and 4 in the incident guide.
- Tags: 5 changed (all Less important to More important: `r-tickets`, `u-unsure`, `u-queue`, `g-how`, `g-day`). New items tagged: 8 topics (7 More, 1 Less), 9 practice (8 More, 1 Less), 6 quiz (4 More, 2 Less), 3 terms (2 More, 1 Less). Every changed topic now has a `why` field that gives the evidence on the page.

What was missing before: the account side of TAM work (risk, many accounts, account plans), the review and presentation rounds, a spoken answer to "How do you troubleshoot?", the Reflection step and growth mindset stories, conflict with a colleague, VIP users, and the follow-ups that reports show after the opening question. The behavioral part was mostly there as frames, but without the chains.

How the TAM loop differs by employer is now a table in `support#a-role`: Microsoft CSAM (service review role play and delivery review demo, from candidate reports; STAR(R) from Microsoft's own page), Google TAM (case or presentation with the prompt sent ahead, from a prep vendor), Datadog (its page names screens, panels, a take-home for some roles and an executive interview; no presentation named), Elastic (panel presentation of 45 to 90 minutes with role plays and demos), MongoDB (use case "as if you had inherited the account", mock onboarding with a prep call, mock accounts to prioritize), GitLab (written questionnaire, then a 60-minute panel with a live demonstration).

## 2. Topic table, by row count

Tag columns give the tag of the main site item. "n/a" means the items are in files this family does not own.

| Topic | Rows | IDs | Role groups | Before C/S/M | After C/S/M | Site items | Tag before | Tag after |
|---|---|---|---|---|---|---|---|---|
| Other technical and product questions | 22 | DEV-54 IT-14 SRE-97 TAM-35 TSEA-07 TSEA-13 TSEA-23 TSEA-24 TSEA-28 TSEA-29 TSEA-44 TSEA-46 TSEC-14 TSEC-15 TSEC-44 TSEC-60 TSEC-61 TSED-17 TSED-19 TSED-23 TSED-37 TSED-50 | TSE 18, DevOps-platform 1, IT 1, SRE 1, TAM 1 | 12/3/7 | 12/3/7 | various guides (not this family's files) | n/a | n/a |
| Current role, resume and day-to-day work | 17 | DEV-01 DEV-60 DEV-74 DEV-76 IT-19 IT-20 IT-30 IT-10 IT-28 TSEC-10 TSED-09 TSED-11 TSED-21 TSED-49 TSED-54 SRE-66 TAM-34 | TSE 6, IT 5, DevOps-platform 4, SRE 1, TAM 1 | 14/2/1 | 17/0/0 | support#y-resume (more) + 2 next rows; support#a-role next | more | more |
| Angry or unhappy customer | 14 | IT-04 IT-05 IT-29 TAM-03 TAM-15 TAM-21 TAM-27 TSEA-01 TSEA-31 TSEA-37 TSEA-49 TSEA-50 TSED-07 TSED-38 | TSE 7, TAM 4, IT 3 | 14/0/0 | 14/0/0 | support#u-angry (more), incident#adv-hard, support#p-line | more | more |
| Why this job, this company, this field | 12 | DEV-29 DEV-56 DEV-71 IT-15 IT-26 IT-23 SRE-65 TAM-17 TAM-19 TAM-20 TAM-45 TSEC-65 | TAM 4, DevOps-platform 3, IT 3, SRE 1, TSE 1 | 9/3/0 | 12/0/0 | support#y-why (more) + 1 next row; support#a-role | more | more |
| Troubleshooting method, out loud | 11 | ZH-10 TSEA-14 TSEA-15 TSEA-22 TSEC-24 TSED-08 TSED-12 TSED-26 TSED-42 SRE-83 TSEC-17 | TSE 9, SRE 2 | 7/3/1 | 11/0/0 | new support#r-method (more); support#r-broken; scenarios | more (r-broken) | more |
| Behavioral stories: hard project, values, working alone | 10 | TSEC-09 TSED-15 TSED-24 TSED-58 TSEC-19 SRE-81 IT-13 TSED-06 TAM-28 DEV-93 | TSE 6, SRE 1, IT 1, TAM 1, DevOps-platform 1 | 7/3/0 | 10/0/0 | support#y-stories (more) + 3 next rows | more | more |
| Introduce yourself | 9 | DEV-73 DEV-47 TSEA-10 TSEC-11 TSEC-63 TSEC-64 TSEC-16 TSEC-62 SRE-08 | TSE 6, DevOps-platform 2, SRE 1 | 8/1/0 | 9/0/0 | support#y-resume (more), support#p-why | more | more |
| TAM: account risk, many accounts, account plan | 9 | TAM-08 TAM-13 TAM-14 TAM-31 TAM-39 TAM-40 TAM-42 TAM-46 TAM-12 | TAM 9 | 2/5/2 | 9/0/0 | new support#a-churn (more), a-book (more), a-plan (less); se#tam, se#objections | none in support | more / less |
| Priorities, pressure, two emergencies, escalation | 7 | TSEA-16 TSEA-30 TSEA-36 TSEA-47 TSEC-26 TAM-24 TAM-10 | TSE 5, TAM 2 | 4/2/1 | 7/0/0 | support#u-queue (less to more) + 2 next; incident#inc-escalate + 1 next; support#a-book | less | more |
| Project deep dive | 5 | DEV-38 SRE-75 SRE-80 TAM-26 SRE-11 | SRE 3, DevOps-platform 1, TAM 1 | 5/0/0 | 5/0/0 | support#y-resume, design#ownproject, devops#post | more | more |
| Conflict and collaboration | 5 | IT-07 IT-24 SRE-07 SRE-30 SRE-77 | SRE 3, IT 2 | 0/5/0 | 5/0/0 | support#y-stories next "conflict" | more | more |
| Mistakes, feedback and growth (STAR(R)) | 5 | SRE-38 TAM-23 TAM-43 IT-25 DEV-53 | TAM 2, SRE 1, IT 1, DevOps-platform 1 | 0/4/1 | 5/0/0 | new support#y-reflect (more) | none | more |
| Explain to a non-technical person | 5 | TSEA-20 TAM-37 SRE-76 TAM-38 IT-34 | TAM 2, TSE 1, SRE 1, IT 1 | 4/1/0 | 5/0/0 | support#p-plain, network#explain, incident#adv-leaders | more | more |
| Live role play and written ticket reply | 5 | TSEA-32 TSEA-35 TSED-04 TSED-05 TSED-60 | TSE 5 | 5/0/0 | 5/0/0 | support#r-role (more) + 1 next; support#r-tickets (less to more) + model reply + 2 next | more / less | more / more |
| When you don't know the answer | 4 | TSEA-39 TSEC-30 TSEC-21 TSEC-35 | TSE 4 | 2/2/0 | 4/0/0 | support#u-unsure (less to more) + 2 next | less | more |
| TAM: business or service review, presentation round | 4 | TAM-04 TAM-09 TAM-29 TAM-30 | TAM 4 | 0/4/0 | 4/0/0 | new support#a-review (more), a-present (more), a-role (more) | none in support | more |
| Onboarding, shifts, travel, typical day | 4 | IT-31 TSEA-17 TSEA-43 SRE-09 | TSE 2, IT 1, SRE 1 | 1/2/1 | 3/0/1 | support#g-day (less to more) + 3 next | less | more |
| Customer advocacy; customer or product first | 3 | TSED-25 TSEC-36 TSEC-38 | TSE 3 | 1/1/1 | 3/0/0 | support#u-hand (less) + 1 next; support#u-angry next | less / more | less / more |
| Incident leadership chain | 3 | SRE-71 SRE-72 SRE-96 | SRE 3 | 1/2/0 | 3/0/0 | incident#inc-lead + 4 next; incident#inc-review + 1 next; incident#inc-sev + 1 next | more | more |
| Strengths and weaknesses | 2 | DEV-72 TSEC-08 | DevOps-platform 1, TSE 1 | 2/0/0 | 2/0/0 | support#p-why, behavioral all-b03 | more | more |
| VIP or executive user | 2 | IT-06 IT-46 | IT 2 | 0/2/0 | 2/0/0 | support#u-angry next "VIP" | more | more |
| Learning and industry trends | 2 | IT-12 TAM-47 | IT 1, TAM 1 | 0/0/2 | 1/1/0 | support#g-how (less to more) + 2 next | less | more |
| AI and ML knowledge | 1 | TSEC-56 | TSE 1 | 0/1/0 | 0/1/0 | sup-ml (not in this family's files) | n/a | n/a |

## 3. Row table

| ID | Question (short) | Topic | Site item before | Before | Site item after | After |
|---|---|---|---|---|---|---|
| DEV-73 | Please tell me about yourself. | Introduce yourself | support#p-why w-self | C | support#p-why w-self | C |
| DEV-47 | Tell me about yourself. Why do you want to join this company? | Introduce yourself | support#p-why w-self, w-company | C | support#p-why w-self, w-company | C |
| TSEA-10 | Introduce yourself in under one minute | Introduce yourself | support#p-why w-self (1 to 2 minutes only) | S | support#t-y-resume next "under one minute" | C |
| TSEC-11 | Tell me about yourself | Introduce yourself | support#p-why w-self | C | support#p-why w-self | C |
| TSEC-63 | Introduce yourself | Introduce yourself | support#p-why w-self | C | support#p-why w-self | C |
| TSEC-64 | What are your skills? | Introduce yourself | support#p-why w-self | C | support#p-why w-self | C |
| TSEC-16 | Introduce yourself and walk through your resume, then technical questions, then HR questions | Introduce yourself | support#p-why w-self, support#t-y-resume | C | support#p-why w-self, support#t-y-resume | C |
| TSEC-62 | Tell me about your projects and college life | Introduce yourself | support#t-y-resume | C | support#t-y-resume | C |
| SRE-08 | Walk through your current role and duties, and say why you want Google SRE. | Introduce yourself | support#p-why w-self, w-company | C | support#p-why w-self, w-company | C |
| DEV-01 | What do you do on your current project? | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| DEV-60 | Explain the tools on your current project; then scenario questions on Kubernetes, AWS, Pytho... | Current role, resume and day-to-day work | support#t-y-resume; devops guide | C | support#t-y-resume; devops guide | C |
| DEV-74 | First round: your experience, then Kubernetes, Docker and security questions. | Current role, resume and day-to-day work | support#t-y-resume; devops guide | C | support#t-y-resume; devops guide | C |
| DEV-76 | First technical round on your project experience, with in-depth follow-ups. | Current role, resume and day-to-day work | support#t-y-resume (deep: one level down) | C | support#t-y-resume | C |
| IT-19 | Tell us about your past help desk work. | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| IT-20 | Describe your experience that fits this position. | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| IT-30 | A couple of questions about your current role (the candidate was unsure if the job was help... | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| IT-10 | Describe your customer service experience. | Current role, resume and day-to-day work | support#p-why w-never | C | support#p-why w-never | C |
| IT-28 | Tell us about your customer service experience. | Current role, resume and day-to-day work | support#p-why w-never | C | support#p-why w-never | C |
| TSEC-10 | What are your day-to-day activities in your current job? | Current role, resume and day-to-day work | support#t-y-resume (no day-to-day opener) | S | support#t-y-resume next "day to day" | C |
| TSED-09 | Tell me about your project | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| TSED-11 | Walk through your Linux and Oracle DBA experience | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| TSED-21 | Hiring manager questions drawn from your resume | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| TSED-49 | Questions on your projects and role | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| TSED-54 | Questions based on your resume | Current role, resume and day-to-day work | support#t-y-resume | C | support#t-y-resume | C |
| SRE-66 | Hiring manager: your incident management experience, working with little support, deep dive... | Current role, resume and day-to-day work | support#t-y-resume; devops#t-post | S | support#t-y-stories next "little help"; incident#t-inc-review next "decision by decision" | C |
| TAM-34 | What project management tools have you used? | Current role, resume and day-to-day work | none | M | support#t-a-role next "project tools" | C |
| DEV-38 | Director round: project ownership, design decisions, and the business impact of your automat... | Project deep dive | se#t-present, design#t-ownproject | C | se#t-present, design#t-ownproject | C |
| SRE-75 | Pick your favorite automation project and walk through how you built it. | Project deep dive | design#t-ownproject | C | design#t-ownproject | C |
| SRE-80 | Deep dive on a past project: key decisions, why you made them, what you would change. | Project deep dive | design#t-ownproject | C | design#t-ownproject | C |
| TAM-26 | Describe a successful project you managed and what you could have done better. | Project deep dive | se#t-manager | C | se#t-manager; support#t-y-reflect | C |
| SRE-11 | What are you most proud of in your career? Walk me through your last year of work. | Project deep dive | se#t-manager | C | se#t-manager | C |
| DEV-29 | Why did you choose DevOps? What are your strengths and weaknesses? | Why this job, this company, this field | support#t-y-why (support only); w-boss | S | support#t-y-why next "why DevOps or cloud" | C |
| DEV-56 | What interests you most about cloud engineering? | Why this job, this company, this field | support#t-y-why (support only) | S | support#t-y-why next "why DevOps or cloud" | C |
| DEV-71 | Why do you want to work for Veeva? (After a timed CodinGame test.) | Why this job, this company, this field | support#p-why w-company | C | support#p-why w-company | C |
| IT-15 | Why are you looking for a new job? | Why this job, this company, this field | support#p-why w-now | C | support#p-why w-now | C |
| IT-26 | Why did you leave your previous job? | Why this job, this company, this field | support#p-why w-now | C | support#p-why w-now | C |
| IT-23 | Why did you apply, what are your skills, and how do you manage your time? (no technical ques... | Why this job, this company, this field | support#p-why w-company, w-self; support#t-u-queue | C | same | C |
| SRE-65 | Senior manager call: your motivations and the team's challenges. | Why this job, this company, this field | support#p-why w-now; support#t-g-ask | C | same | C |
| TAM-17 | Why do you want to work in tech, and in databases in particular? | Why this job, this company, this field | support#p-why w-company | C | support#p-why w-company | C |
| TAM-19 | Hiring manager round on customer engagement, technical storytelling, problem solving and why... | Why this job, this company, this field | support#p-why w-company; support#p-plain | C | same | C |
| TAM-20 | Why Microsoft, and why the CSAM role? | Why this job, this company, this field | se#t-why (customer-facing, not CSAM) | S | support#t-a-role next "why a TAM job" | C |
| TAM-45 | Why are you interested in this position at Elastic? | Why this job, this company, this field | support#p-why w-company | C | support#p-why w-company | C |
| TSEC-65 | What can you contribute to the company? | Why this job, this company, this field | support#p-why w-never | C | support#p-why w-never | C |
| DEV-72 | What is your biggest weakness? | Strengths and weaknesses | support#p-why w-boss; behavioral all-b03 | C | same | C |
| TSEC-08 | What are your strengths and weaknesses? | Strengths and weaknesses | support#p-why w-boss, w-self | C | same | C |
| TSEC-09 | Describe a challenge you faced and how you overcame it | Behavioral stories: hard project, values, working alone | support#t-y-stories; behavioral sup-b02 | C | same; support#t-y-reflect | C |
| TSED-15 | Describe a difficult moment in your last support job and how you handled it | Behavioral stories: hard project, values, working alone | support#t-y-stories | C | support#t-y-stories | C |
| TSED-24 | Explain a difficult situation or issue you handled at a past job | Behavioral stories: hard project, values, working alone | support#t-y-stories | C | support#t-y-stories | C |
| TSED-58 | Describe a complex technical issue you resolved and how you approached it | Behavioral stories: hard project, values, working alone | support#t-y-stories; behavioral sup-b02 | C | same | C |
| TSEC-19 | A time when standard troubleshooting failed and you had to be inventive | Behavioral stories: hard project, values, working alone | support#t-y-stories; behavioral sup-b02 | C | same; support#t-r-method next | C |
| SRE-81 | Behavioral questions tied to the company's core values. | Behavioral stories: hard project, values, working alone | support#t-y-stories (no values frame); sol-values | S | support#t-y-stories next "our values" | C |
| IT-13 | Tell us about a time you completed an assignment on your own. | Behavioral stories: hard project, values, working alone | support#t-y-stories (no theme) | S | support#t-y-stories next "on your own" | C |
| TSED-06 | Tell me about a hard project you got through with little support | Behavioral stories: hard project, values, working alone | support#t-y-stories (no theme) | S | support#t-y-stories next "on your own" | C |
| TAM-28 | Describe working with people outside your own team to resolve a critical issue. | Behavioral stories: hard project, values, working alone | behavioral sup-b09; incident#t-inc-escalate | C | same | C |
| DEV-93 | Tell me about persuading a team to adopt a DevOps tool or practice; how do you build securit... | Behavioral stories: hard project, values, working alone | behavioral sup-b15; devops#t-cisecret | C | same | C |
| IT-07 | Walk through solving a technical problem; then, how did you work with a difficult colleague? | Conflict and collaboration | support#r-broken (method); no conflict frame | S | support#t-y-stories next "conflict" | C |
| IT-24 | How do you work with others on a shared project? (teamwork focus, few technical questions) | Conflict and collaboration | support#t-y-stories (theme listed only) | S | support#t-y-stories next "conflict" | C |
| SRE-07 | Googleyness and Leadership: about 10 questions on conflict, ownership, ambiguity, hard decis... | Conflict and collaboration | support#t-y-stories (theme listed only) | S | support#t-y-stories next "conflict"; support#t-y-reflect next "goal changed halfway" | C |
| SRE-30 | Behavioral: collaboration, conflict resolution and technical leadership in past work. | Conflict and collaboration | support#t-y-stories (theme listed only) | S | support#t-y-stories next "conflict" | C |
| SRE-77 | Working in distributed teams, handling conflict, and how you collaborate. | Conflict and collaboration | support#t-y-stories (theme listed only) | S | support#t-y-stories next "conflict" | C |
| SRE-38 | Tell me about convincing someone to change their mind, then finding out you were wrong. | Mistakes, feedback and growth (STAR(R)) | behavioral sup-b16 | S | support#t-y-reflect | C |
| TAM-23 | What would you do if you were not meeting your targets? | Mistakes, feedback and growth (STAR(R)) | none | M | support#t-y-reflect next; support#t-a-book next | C |
| TAM-43 | Tell me about a time you persuaded a client to change their view. | Mistakes, feedback and growth (STAR(R)) | behavioral sup-b15; support#t-u-idea | S | support#t-y-reflect next | C |
| IT-25 | How do you handle feedback on your work? | Mistakes, feedback and growth (STAR(R)) | support#p-why w-boss | S | support#t-y-reflect next "feedback" | C |
| DEV-53 | Tell us about a time you had to navigate changing requirements. | Mistakes, feedback and growth (STAR(R)) | se#t-change (skip, a case); no story frame | S | support#t-y-reflect next "changed requirements" | C |
| IT-04 | Tell us how you handled a difficult customer situation. | Angry or unhappy customer | support#t-u-angry; behavioral sup-b17 | C | same | C |
| IT-05 | Describe a time you dealt with a troubled customer. | Angry or unhappy customer | support#t-u-angry; behavioral sup-b17 | C | same | C |
| IT-29 | What do you do when a client is upset? | Angry or unhappy customer | support#t-u-angry | C | support#t-u-angry | C |
| TAM-03 | A customer is annoyed at the turnaround time on a new implementation or issue. How do you ha... | Angry or unhappy customer | support#t-u-hand; support#p-line l-top | C | same | C |
| TAM-15 | How do you handle a tough customer? | Angry or unhappy customer | support#t-u-angry; incident#t-adv-hard | C | same | C |
| TAM-21 | Tell me about a time you dealt with a difficult customer. | Angry or unhappy customer | support#t-u-angry; behavioral sup-b17 | C | same | C |
| TAM-27 | How would you approach a customer who reacted badly to support? | Angry or unhappy customer | support#t-u-angry; support#p-line l-top | C | same | C |
| TSEA-01 | Describe difficult cases or difficult customers you have handled before | Angry or unhappy customer | support#t-u-angry; behavioral sup-b17 | C | same | C |
| TSEA-31 | How do you handle a difficult customer? | Angry or unhappy customer | support#t-u-angry | C | support#t-u-angry | C |
| TSEA-37 | How do you calm a frustrated customer while still working their issue? | Angry or unhappy customer | support#t-u-angry | C | support#t-u-angry | C |
| TSEA-49 | What steps help an upset customer feel heard? | Angry or unhappy customer | support#t-u-angry | C | support#t-u-angry | C |
| TSEA-50 | How do you reassure a customer whose fix is taking longer than expected? | Angry or unhappy customer | support#t-u-hand | C | support#t-u-hand | C |
| TSED-07 | How would you handle a frustrated customer on a live call? | Angry or unhappy customer | support#t-u-angry; support#t-r-role | C | same | C |
| TSED-38 | How do you handle a difficult customer? | Angry or unhappy customer | support#t-u-angry | C | support#t-u-angry | C |
| TSED-25 | Customer advocacy: how you speak up for the customer | Customer advocacy; customer or product first | support#p-why w-tenth (one line) | S | support#t-u-hand next "speak up for the customer" | C |
| TSEC-36 | In a hard situation, do you put the customer or the product first? | Customer advocacy; customer or product first | none | M | support#t-u-angry next "customer or product first" | C |
| TSEC-38 | Customer handling questions | Customer advocacy; customer or product first | support#t-u-angry, support#p-line | C | same | C |
| IT-06 | How would you reach out to executives who need IT help? (reported answer: book time through... | VIP or executive user | support#p-line l-boss (a call, not an executive user) | S | support#t-u-angry next "VIP" | C |
| IT-46 | A VIP calls in a panic saying everything is down. How do you respond while still moving towa... | VIP or executive user | support#t-u-angry; incident#t-inc-lead | S | support#t-u-angry next "VIP" | C |
| TSEA-20 | Explain a technical issue to someone with little technical knowledge | Explain to a non-technical person | support#p-plain | C | support#p-plain | C |
| TAM-37 | Explain a Google product to a non-technical client. | Explain to a non-technical person | support#p-plain | C | support#p-plain | C |
| SRE-76 | How do you explain technical ideas to others, and what is your working style? | Explain to a non-technical person | support#p-plain (no working style) | S | support#p-plain; support#t-g-day next "working style" | C |
| TAM-38 | During a system failure, how do you keep communication smooth between engineers and the client? | Explain to a non-technical person | incident#t-inc-update | C | incident#t-inc-update | C |
| IT-34 | A clinician is locked out while another user may be losing data. Which first, and what do yo... | Explain to a non-technical person | incident#t-inc-sev | C | incident#t-inc-sev | C |
| TSEA-16 | Follow-up: how you get it fixed while keeping internal teams and the customer informed | Priorities, pressure, two emergencies, escalation | incident#t-inc-escalate; support#t-u-hand | C | same; support#t-r-method next | C |
| TSEA-30 | How do you handle pressure and competing priorities? | Priorities, pressure, two emergencies, escalation | support#t-u-queue (no pressure answer) | S | support#t-u-queue next "pressure" | C |
| TSEA-36 | How do you decide which of several tasks needs attention first? | Priorities, pressure, two emergencies, escalation | support#t-u-queue | C | support#t-u-queue | C |
| TSEA-47 | When should a highly technical customer issue be escalated? | Priorities, pressure, two emergencies, escalation | incident#t-inc-escalate | C | incident#t-inc-escalate next "very technical customer" | C |
| TSEC-26 | Several problems at once: which do you fix first? | Priorities, pressure, two emergencies, escalation | support#t-u-queue; incident#t-inc-sev | C | same | C |
| TAM-24 | Describe how you would support a customer with critical issues, and how you handle stress an... | Priorities, pressure, two emergencies, escalation | support#t-u-queue (no stress answer) | S | support#t-u-queue next "pressure"; support#t-a-book | C |
| TAM-10 | How would you handle two or more critical incident bridges at the same time? | Priorities, pressure, two emergencies, escalation | none | M | incident#t-inc-lead next "two bridges"; support#t-a-book next | C |
| TSEA-32 | Written assessment: answer customer scenarios and technical questions; written English is ch... | Live role play and written ticket reply | support#t-r-tickets | C | support#t-r-tickets | C |
| TSEA-35 | Customer scenario inside the technical interview | Live role play and written ticket reply | support#t-r-role; support#t-r-broken | C | same | C |
| TSED-04 | Live role play: interviewer acts as a customer with a problem now; ask questions and use the... | Live role play and written ticket reply | support#t-r-role; support#s-agent | C | support#t-r-role next "docs open" | C |
| TSED-05 | How would you write a reply to a support ticket? | Live role play and written ticket reply | incident#t-adv-write; support#t-r-tickets | C | same; support#t-r-tickets ex (model reply) | C |
| TSED-60 | Live troubleshooting: an engineer plays the client while another scores your questions, debu... | Live role play and written ticket reply | support#t-r-role | C | support#t-r-role | C |
| TSEA-39 | What tools or resources do you use when you meet an unfamiliar technical problem? | When you don't know the answer | support#p-why w-stuck | C | support#p-why w-stuck | C |
| TSEC-30 | How do you handle a customer question you cannot answer? | When you don't know the answer | support#t-u-unsure | C | support#t-u-unsure | C |
| TSEC-21 | Where do you start on an issue you know nothing about? | When you don't know the answer | support#t-r-learn; support method | S | support#t-u-unsure next "know nothing about it" | C |
| TSEC-35 | A customer calls in 5 minutes about a technology you do not know: what do you do? | When you don't know the answer | support#t-r-learn (ten minutes with a page) | S | support#t-u-unsure next "call in five minutes" | C |
| ZH-10 | Tech phone screen: after the coding part, an open-ended systems troubleshooting scenario. | Troubleshooting method, out loud | support#t-r-broken; support method | C | same | C |
| TSEA-14 | Technical knowledge assessment built on troubleshooting scenarios | Troubleshooting method, out loud | support#t-r-tickets; support scenarios | C | same | C |
| TSEA-15 | Explain your method for finding the cause of a bug | Troubleshooting method, out loud | support method steps (no spoken answer) | S | support#t-r-method | C |
| TSEA-22 | Scenario-based support questions | Troubleshooting method, out loud | support scenarios | C | support scenarios | C |
| TSEC-24 | What information do you collect for an intermittent issue? | Troubleshooting method, out loud | network#p-sometimes | C | network#p-sometimes; support#t-r-method next | C |
| TSED-08 | How do you troubleshoot? Describe your method | Troubleshooting method, out loud | support method steps (no spoken answer) | S | support#t-r-method | C |
| TSED-12 | Questions on your troubleshooting method | Troubleshooting method, out loud | support method steps (no spoken answer) | S | support#t-r-method | C |
| TSED-26 | Technical knowledge and troubleshooting skills tied to the job description | Troubleshooting method, out loud | support#t-y-resume; support method | C | same | C |
| TSED-42 | Scenario-based troubleshooting questions | Troubleshooting method, out loud | support scenarios | C | support scenarios | C |
| SRE-83 | Scenarios on service readiness checks, troubleshooting method, incident management and chang... | Troubleshooting method, out loud | incident#t-pre-launch; it-tickets changes; support method | C | same | C |
| TSEC-17 | Common causes of slow macOS performance, and how to fix them | Troubleshooting method, out loud | none (no macOS) | M | it-pc h3 "A Mac that is slow" (added later, see map-HANDED) | C |
| SRE-71 | A website is down after a deployment, on a system you do not know. Troubleshoot. | Incident leadership chain | incident#t-inc-lead; incident#s-p-down | C | same | C |
| SRE-72 | Follow-up: confirm it is down for everyone, not just you; inform stakeholders; alerting; who... | Incident leadership chain | incident#t-inc-lead (chain not there) | S | incident#t-inc-lead next (4 rows) | C |
| SRE-96 | On-call round: walk through a real past incident and name each decision point. | Incident leadership chain | devops#t-post; incident#t-inc-review | S | incident#t-inc-review next "decision by decision" | C |
| TAM-08 | How would you drive adoption and consumption for a customer who has gone quiet or disengaged? | TAM: account risk, many accounts, account plan | se#t-tam | C | se#t-tam; support#t-a-churn next | C |
| TAM-13 | How do you derisk churn in your accounts? | TAM: account risk, many accounts, account plan | sol-cs (health signals); se#t-tam | S | support#t-a-churn | C |
| TAM-14 | Tell me about a joint account plan with your account team that drove a good customer outcome. | TAM: account risk, many accounts, account plan | none | M | support#t-a-plan | C |
| TAM-31 | How do you work with a risk-averse customer? (topic only) | TAM: account risk, many accounts, account plan | incident#t-adv-leaders | S | support#t-a-churn next "risk-averse" | C |
| TAM-39 | How do you handle objections in the sales process? | TAM: account risk, many accounts, account plan | se#t-objections | C | se#t-objections; support#t-a-plan next | C |
| TAM-40 | Give an example of a successful upsell or cross-sell. | TAM: account risk, many accounts, account plan | sol-cs (expansion signals only) | M | support#t-a-plan next "upsell" | C |
| TAM-42 | How do you keep revenue growing in key accounts over the long term? | TAM: account risk, many accounts, account plan | sol-cs (NRR math only) | S | support#t-a-plan next "grow revenue" | C |
| TAM-46 | How do you handle a client who resists change? | TAM: account risk, many accounts, account plan | support#t-u-idea (opposite case) | S | support#t-a-churn next "resists change" | C |
| TAM-12 | How do you prioritize a set of customers and manage your time? | TAM: account risk, many accounts, account plan | se#t-tam (one check line) | S | support#t-a-book | C |
| TAM-04 | Pitch to a panel of sales and customer leaders who play the client, then answer their busine... | TAM: business or service review, presentation round | se#t-present, se#t-demo (sales engineer) | S | support#t-a-present | C |
| TAM-09 | After basic questions, give a mock presentation built on stated assumptions. | TAM: business or service review, presentation round | se#t-present | S | support#t-a-present next "assumptions" | C |
| TAM-29 | Role play: run a service review with a customer, then discuss it. | TAM: business or service review, presentation round | incident#t-adv-leaders (one next row) | S | support#t-a-review | C |
| TAM-30 | Demo or present a Customer Success delivery review. | TAM: business or service review, presentation round | incident#t-adv-leaders (one next row) | S | support#t-a-review; support#t-a-present | C |
| IT-12 | What do you think of the VMware market changes after the Broadcom purchase? | Learning and industry trends | none | M | support#t-g-how next "industry change" (frame only) | S |
| TAM-47 | How do you see customer expectations changing over the next few years? | Learning and industry trends | none | M | support#t-g-how next "industry change" | C |
| IT-31 | Can you do the job, are you able to travel, and do you want onsite work? | Onboarding, shifts, travel, typical day | support#p-why w-hours (hours only) | S | support#t-g-day next "onsite, travel" | C |
| TSEA-17 | Situational: how would you help your team? | Onboarding, shifts, travel, typical day | behavioral sup-b11 | S | support#t-g-day next "help your team" | C |
| TSEA-43 | What does a support engineer's typical day look like? | Onboarding, shifts, travel, typical day | support#t-g-day | C | support#t-g-day | C |
| SRE-09 | Software engineering or systems engineering SRE track? Linux or networking for the domain ro... | Onboarding, shifts, travel, typical day | none | M | none | M |
| TSEC-56 | AI and ML theory, basic to medium, then an NLP question | AI and ML knowledge | sup-ml (model basics; no NLP) | S | sup-ml | S |
| DEV-54 | What are RPO and RTO? (In a loop the candidate says leaned on SRE topics and past experience.) | Other technical and product questions | incident#t-res-dr | C | incident#t-res-dr | C |
| IT-14 | If you found part of the hospital's Epic configuration was not optimized, what steps would y... | Other technical and product questions | it-tickets changes h3 (no Epic) | S | same | S |
| SRE-97 | Questions about a specific low-latency network card brand (Solarflare). | Other technical and product questions | none | M | none | M |
| TAM-35 | How do you keep data intact and correct during a data migration? | Other technical and product questions | db#t-migrate | C | db#t-migrate | C |
| TSEA-07 | Take-home or skills test sent before the screening interview (content not recorded) | Other technical and product questions | se#t-takehome; support#t-r-tickets | C | same | C |
| TSEA-13 | Take-home technical tests between the video interviews (content not recorded) | Other technical and product questions | se#t-takehome; support#t-r-tickets | C | same | C |
| TSEA-23 | Explain inheritance and polymorphism | Other technical and product questions | none | M | none | M |
| TSEA-24 | Overloading versus overriding | Other technical and product questions | none | M | none | M |
| TSEA-28 | Lightning Web Components lifecycle hooks | Other technical and product questions | none | M | none | M |
| TSEA-29 | Apex triggers: what they are and how they run | Other technical and product questions | none | M | none | M |
| TSEA-44 | Server-side versus client-side rendering: the differences and when to use each | Other technical and product questions | web#t-web-render | C | web#t-web-render | C |
| TSEA-46 | What is virtualization, and what are its main types? | Other technical and product questions | sup-osbasics (VMs and containers, hypervisor types) | C | same | C |
| TSEC-14 | What types of backup strategy are there? | Other technical and product questions | db#t-backup (full, differential, incremental named once) | S | same | S |
| TSEC-15 | Follow-up: explain incremental, differential, synthetic full and active full backups | Other technical and product questions | db#t-backup (no synthetic or active full) | S | same | S |
| TSEC-44 | What is Java? | Other technical and product questions | none | M | none | M |
| TSEC-60 | Questions on the CX sales process | Other technical and product questions | none | M | none | M |
| TSEC-61 | A round that checks communication skills | Other technical and product questions | support patterns | C | support patterns | C |
| TSED-17 | OLAP versus OLTP | Other technical and product questions | db practice; terms oltp, olap | C | same | C |
| TSED-19 | Snowflake ETL and ELT processes, and how strong your SQL is | Other technical and product questions | design#t-pipeline; term pipe-elt | C | same | C |
| TSED-23 | Cloud services questions | Other technical and product questions | sup-core | C | sup-core | C |
| TSED-37 | Basic features of the JavaScript language | Other technical and product questions | web#t-code-js | C | web#t-code-js | C |
| TSED-50 | Basic DevOps questions, asked in two rounds | Other technical and product questions | devops guide | C | devops guide | C |

## 4. Every edit

All in `site/data/`. Source keys in brackets are the `[[key]]` citations used.

### interview/support-sources.js
- New source group "This site's question bank: reports from 2024 to 2026, counted".
- 16 new sources: `e_mstips` (Microsoft Careers interview tips), `e_glcsm` (GitLab CSM job family and hiring steps), `e_ddcand` (Datadog candidate experience), `e_mdbcs` (MongoDB customer success interview, 2021), `e_mdbcs22` (MongoDB customer success role, 2022), `b_csinsider` (CS Insider guide to presentation-style interviews), `v_pfgtam` (Prepfully Google TAM guide, vendor), and the bank files on GitHub: `r_bank`, `r_depth`, `r_qtam`, `r_qtsea`, `r_qtsec`, `r_qtsed`, `r_qsre`, `r_qit`, `r_qdev`. Each employer page was opened on 2026-12-23. All 16 are cited.

### interview/support-topics-1.js
- `topicGroups`: added `{ id: "account", title: "Technical account manager rounds" }` after "The customer".
- New topic `r-method` ("How do you troubleshoot?" Your method, out loud), group rounds, More important, basis know. Spoken method in eight steps, 4 `next` rows (keep engineering and the customer informed; intermittent faults; "what else?" until you run out; when your usual steps fail), 3 `deep` points (live versions at GitLab and Datadog; a product you don't know; the 30-second version). [r_bank r_depth r_qtsea r_qtsec e_gl r_qtsed e_mstips]
- `r-role`: 1 `next` row, using the docs during a role play without losing the customer. [r_qtsed]
- `r-tickets`: tag Less to More, with `why` [r_qtsea r_qtsed r_depth]; new `ex`, one ticket and a model reply that needs no second one (made up); 2 `next` rows (write this one reply in ten minutes; written English) [r_qtsea].

### interview/support-topics-2.js
- `y-why`: 1 `next` row, "Why DevOps or cloud work, then?"
- `y-resume`: 2 `next` rows, introduce yourself in under a minute; day-to-day work as the door to a technical chain. [r_qtsec]
- `y-stories`: 3 `next` rows, conflict with a colleague [r_qsre r_qit], little help or working alone [r_qtsed r_qsre r_qit], the company's values [r_qsre].
- New topic `y-reflect` (Stories that end in what you learned: mistakes, feedback, growth mindset), group you, More important, basis frame, with `own`. Model answer frame for "convinced others, then found out you were wrong"; 5 `next` rows (what you learned; hard feedback; missed target; requirements changed [r_qdev]; changed a customer's mind); 3 `deep` points (Microsoft's advice on scenarios; reuse Amazon stories with a second ending; the extra R). [e_mstips r_qsre r_qtam r_qdev r_qit]

### interview/support-topics-3.js
- `u-angry`: 2 `next` rows, a VIP or executive in a panic [r_qit]; "Is the customer always right?" and customer or product first [r_qtsec].
- `u-hand`: 1 `next` row, speaking up for a customer inside the company. [r_qtsed]
- `u-unsure`: tag Less to More with `why` [r_qtsea r_qtsec]; 2 `next` rows, a call in five minutes about a product you've never used [r_qtsec]; where to start on an issue you know nothing about.
- `u-queue`: tag Less to More with `why` [r_qtsea r_qtsec r_qtam r_depth]; 2 `next` rows, how you handle the pressure; rank six tickets out loud [r_qtsea].
- `g-how`: tag Less to More with `why` [r_qtsea r_qtam r_qit r_depth]; 2 `next` rows, how you keep up; what you think of a recent industry change [r_qit r_qtam].
- `g-day`: tag Less to More with `why` [r_qtsea r_qsre r_qit r_depth]; 3 `next` rows, onsite or travel [r_qit]; how you'd help your team [r_qtsea]; working style [r_qsre].
- New topics, group account:
  - `a-role` (What a technical account manager does, and how the loops differ), More, basis frame, see `se#t-tam`. Table of six employers; model answer to "Why TAM, and how is it different from support?"; 3 `next` rows (account tools; measuring success; CSM versus account executive). [e_glcsm r_qtam e_mstips v_pfgtam e_ddcand e_elhire e_mdbcs e_mdbcs22]
  - `a-churn` (An account at risk: low adoption, a quiet customer, a lost champion), More, basis frame, see `se#t-tam`. Model answer for low use four months before renewal; 4 `next` rows (won't take meetings; risk-averse; champion left; outage and a competitor). [r_qtam e_glcsm]
  - `a-book` (Many accounts at once: where your week goes), More, basis frame. Model answer for 30 accounts; 3 `next` rows (two critical incidents at once; missing targets; five mock accounts). [e_mdbcs r_qtam]
  - `a-plan` (A joint account plan with sales, and saying no), Less, basis frame, see `se#t-objections`. Model answer for building the plan with the account executive; 3 `next` rows (upsell or cross-sell; a feature or date you can't give; growing an inherited account). [r_qtam e_glcsm e_mdbcs]
  - `a-review` (The service or business review role play), More, basis frame. A short spoken review as the model answer; 3 `next` rows (so what; we're thinking of leaving; interruptions). [r_qtam b_csinsider e_glcsm]
  - `a-present` (The presentation round: a mock review, onboarding or demo), More, basis frame, see `se#t-present`. Model answer on preparing a mock onboarding; 3 `next` rows (assumptions; too technical; teach us something). [e_elhire e_mdbcs22 e_glcsm b_csinsider]

### interview/support-practice.js
- 9 practice questions at the end: STAR(R); a three-sentence introduction; signs an account may not renew; talk time in a 30-minute presentation; the shape of a method answer; the first two lines of a ticket reply; two critical incidents at once; "Why should I care about this number?"; a feature by a date you can't meet. 8 More, 1 Less.

### interview/incident-sources.js
- 4 new sources: `sre_mi` (Google SRE book, Managing incidents, opened 2026-12-23), `r_qsre`, `r_qtam`, `r_qtsea` (bank files on GitHub). All cited.

### interview/incident-topics.js
- `inc-lead`: 4 `next` rows, the reported chain after "down after a deploy": down for everyone or only you; whom to tell and whom to bring in (incident roles); what the alerts should have caught; two critical incidents at once (explicit handoff). [r_qsre sre_mi r_qtam]
- `inc-sev`: 1 `next` row, a priority 1 and a priority 2 case. [r_qtsea]
- `inc-escalate`: 1 `next` row, when to escalate a deep case for a very technical customer. [r_qtsea]
- `inc-review`: 1 `next` row, walk through a real incident one decision at a time. [r_qsre]

### q/customers.js
- 6 quiz items, `from` "sup-bank-2026-12-23:<id>": `sp-22` the R in STAR(R) (Microsoft tips, More); `sp-23` a scenario you've never done (Microsoft tips, More); `sp-24` outline of a mock business review (CS Insider guide, More); `sp-25` the prep call before a mock onboarding (MongoDB 2022, Less); `sp-26` a clean incident handoff (Google SRE book, More); `sp-27` who changes the system during an incident (Google SRE book, Less). Every wrong option has a reason.

### t/support-rounds.js
- 3 term cards, `from` "sup-bank-2026-12-23:<id>": `star-r` (More), `growth-mindset` (Less), `presentation-round` (More).

Not changed: `support-review.js`, `support-patterns.js`, `support-scenarios.js`, `incident-review.js`, `incident-cases.js`, `guide/support.js` section sup-sup, `guide/support-interviews.js` section sup-aitools, `q/support.js`, `q/aitools.js`, `t/support.js`, `t/incident.js`. The explain-to-a-non-technical-person rows were already Covered by the pattern "Explain it simply" (worked examples with model answers) and by `network#explain`, and live role play by `r-role` and the "Role plays" in the incident guide, so no second text was written.

## 5. Tag changes, with evidence

| Item | Old | New | Rows and evidence |
|---|---|---|---|
| support#r-tickets (The written ticket exercise) | Less | More | TSEA-32 (GitLab written assessment, employer page), TSED-05 (Datadog, review site), TSEA-14 (Zendesk assessment built on troubleshooting scenarios); depth file: cust-roleplay named in 11 of 17 saved support engineer postings. |
| support#u-unsure (When you don't know yet) | Less | More | TSEA-39, TSEC-21, TSEC-30, TSEC-35: 4 rows on two prep vendor pages (Atlassian support engineer, Microsoft support engineer). Depth file: cust-unknown in 2 postings. Caveat: both pages come from one vendor, so a second reader could keep Less. Kept More because the related "questions get harder until you stop" pattern is in candidate reports (Google 2021 chain, r-ladder). |
| support#u-queue (Several tickets at once) | Less | More | TSEA-16 (Zendesk), TSEA-30 (Salesforce), TSEA-36 (Atlassian, vendor), TSEA-47 (Cloudflare, vendor), TSEC-26 (Microsoft, vendor), TAM-24 (Microsoft CSAM), TAM-10 (ServiceNow), IT-46 (vendor list): 8 rows, review sites and two vendors. Depth file: cust-priority in 14 of 32 postings. |
| support#g-how (How people who were hired prepared) | Less | More | For its question on learning and keeping up: TSEA-39 (Atlassian, vendor), IT-25 (Chick-fil-A, review site), IT-12 (sysadmin, review site), TAM-47 (Elastic, vendor). Depth file: beh-learn in 9 of 32 postings. The table of how people prepared stays background; the `why` field says so. |
| support#g-day (What the day looks like) | Less | More | TSEA-43 (Atlassian, vendor), TSEA-17 (Zendesk, review site), IT-31 (help desk, review site), SRE-76 (Bloomberg, blog). Depth file: beh-onboard (shifts, weekends, on-call, time-zone handoffs) in 12 of 32 postings. |

No tag was lowered and nothing was tagged Can skip.

## 6. Top 5 for the owner to study first in this area

1. **"How do you troubleshoot?" Your method, out loud** (`interview.html?guide=support`, topic `r-method`). The most asked kind in the bank: 65 of 481 questions, and 28 of 32 saved postings. Learn the eight steps and one real case.
2. **The written ticket exercise** and **The customer role play** (`r-tickets`, `r-role`). GitLab, Datadog and Zendesk test writing or a live customer; 11 of 17 support engineer postings name it. Write the model reply's shape from memory once.
3. **Several tickets at once** (`u-queue`), with the new two-incident row in **Lead an incident: the first 15 minutes** (Incidents guide). 14 of 32 postings, and the follow-up about pressure comes every time.
4. **Stories that end in what you learned: mistakes, feedback, growth mindset** (`y-reflect`) and the conflict row in **Stories about people** (`y-stories`). Microsoft asks for STAR(R) on its own careers page; Meta, Google and Bloomberg ask for the wrong-after-convincing and conflict stories.
5. For a TAM or customer success job: **An account at risk** (`a-churn`) and **The presentation round** (`a-present`). Account questions are the most frequent TAM kind (12 rows), and Elastic, MongoDB, GitLab and Microsoft all run a presentation, review or role play round.

## Shared file changes for the coordinator

No new files, so no `files.js` entry is needed. After applying these, run `node tools/subject-picks.js` (it reports `picks.js` out of date now, because of the new quiz items and terms) and then `node check-data.js`.

### site/data/subjects.js

1. Subject `method` (How to search for a fault, out loud), field `read`: put `support#r-method` first.
   - Now: `read: 'web#no-tool support#t-proof'`
   - New: `read: 'support#r-method web#no-tool support#t-proof'`
2. Subject `stories` (Stories: mistakes, conflict, bad news):
   - field `read`: add `support#y-reflect` after `support#y-stories`, giving `read: 'support#y-stories support#y-reflect se#stories network#stories se#p-story'`
   - field `q`: `'sp-15 sp-18'` becomes `'sp-15 sp-18 sp-22'`
   - field `term`: `'star-method'` becomes `'star-method star-r growth-mindset'`
3. Subject `limit` (When the questions go deeper than you know), field `q`: `'sp-05 sp-16'` becomes `'sp-05 sp-16 sp-23'`.
4. Subject `incident` (Lead an incident), field `q`: `'sp-07 sp-08 sp-19 supq-18 supq-21 supq-22'` becomes `'sp-07 sp-08 sp-19 sp-26 sp-27 supq-18 supq-21 supq-22'`.
5. New subject in the list `customer` (Working with customers), right after `onboarding`:

```js
    { id: 'tam-account', name: 'Technical account manager rounds: accounts, reviews and presentations', can: 'Say how the job differs from support, rescue an account that may not renew, split your week across many accounts, and run a mock business review or onboarding.',
      read: 'support#a-role support#a-churn support#a-book support#a-review support#a-present support#a-plan', also: 'se#tam', q: 'sp-24 sp-25', term: 'presentation-round' },
```

(Without explicit `q` and `term`, the new items would still be placed by the `rest: 'customers'` rule of `roleplay`, which is why check-data does not flag them. The explicit ids above put them on the right pages.)

### site/data/paths.js

6. Job family `implementation` (Implementation, technical account and customer success), round `customer` (Customer case, mock call or presentation), field `more`: add `'tam-account'` right after `'onboarding'`, giving `more: ['onboarding', 'tam-account', 'roleplay', 'explain', 'discovery']`. Reason: 5 of 7 customer success jobs in that family's notes have a presentation, and the bank's TAM rows ask the account questions this subject covers.
7. Same family, round `takehome`, field `less`: add `'tam-account'` (MongoDB's mock accounts exercise and use case sent ahead are take-home shaped).

### site/data/behavioral.js (proposed prompts, role support)

Written as the file's fields. Cluster ids are from its `clusters` list. All are new themes for the support role; none repeats a `sup-b` or `all-b` prompt.

| Proposed id | cluster | q | look (3 points) | avoid |
|---|---|---|---|---|
| sup-b18 | mistake | Tell me about a time you were sure you were right, convinced others, and then found out you were wrong. What did you do, and what do you do differently now? | You said so quickly and plainly. You fixed what it had cost. You name one habit you use since, and a later time it helped. | A mistake that was really someone else's. |
| sup-b19 | diff-style | Tell me about a disagreement with a colleague about the work. How was it settled, and how do you work together now? | You described their view fairly. Data, a test or the person who decides settled it. The relationship is fine now. | A story about a person's character instead of the work. |
| sup-b20 | bad-news | Tell me about a goal or target you missed. When did you see it coming, and whom did you tell? | You told people early, with a new date or plan. You cut or changed something on purpose. You changed how you set targets afterwards. | Finding out at the deadline. |
| sup-b21 | learn-fast | Tell me about feedback on your work that was hard to hear. What did you do with it? | You checked whether it was right before you reacted. You changed something specific. You asked again later whether it worked. | Agreeing only to look good. |
| sup-b22 | not-my-job | Tell me about a time you had little help and had to get unstuck on your own. When did you ask for help? | You tried, read and tested first. You asked at the right moment, with what you had ruled out. The work got done. | Never asking, or asking at once. |

Suggested `tip` for all five: "**More important.** Asked in support, SRE and IT loops in 2024 to 2026 (question bank, map-SUP.md). End with the Reflection: one habit and one later time you used it." Suggested `emp`: none (they are not one employer's), or `microsoft` if the file has it, for sup-b18 and sup-b21 (STAR(R) and growth mindset on Microsoft's careers page).

## 8. check-data.js output, and what is left open

`node check-data.js`, run from the repository on 2026-12-23 after the last edit: 25 problems in all. The 8 in this family's files are the new topics waiting for the subjects proposed above:

```
  subjects: support#r-method belongs to no subject
  subjects: support#y-reflect belongs to no subject
  subjects: support#a-role belongs to no subject
  subjects: support#a-churn belongs to no subject
  subjects: support#a-book belongs to no subject
  subjects: support#a-plan belongs to no subject
  subjects: support#a-review belongs to no subject
  subjects: support#a-present belongs to no subject
```

The other 17 are in files other sessions are editing (devops, linux, network and db guides: files not in `files.js`, missing term cards, topics with no subject). Its notes for these guides: support 36 topics, 66 model answers, 30 scenarios, 57 practice questions, 171 sources; incident 20 topics, 20 model answers, 8 scenarios, 21 practice questions, 66 sources. No source is unused, no table is too wide, every model answer is 75 to 225 words, and the page draws without errors.

`node tools/subject-picks.js --check`: "site/data/picks.js is out of date. Run: node tools/subject-picks.js". Expected after new quiz items and terms; the coordinator runs it after the shared changes.

Left open (rows still Shallow or Missing):

- TSEC-17 (Microsoft, slow macOS): Missing when this map was written. Later closed: the it-pc section of the IT guide now has "A Mac that is slow" (see map-HANDED), so it is Covered.
- SRE-09 (Google SRE track choice, systems or software; Linux or networking for the domain round): Missing. An SRE recruiter question; fits the SRE or DevOps rounds pages.
- SRE-97 (a specific low-latency network card brand), TSEA-28 and TSEA-29 (Salesforce Lightning Web Components and Apex), TSEC-60 (Oracle CX sales process): Missing. Each is one employer's own product. Left out on purpose; an interview for those jobs needs that product's docs.
- TSEA-23, TSEA-24 (inheritance and polymorphism), TSEC-44 ("What is Java?"): Missing. Programming basics; belong to the coding family.
- IT-14 (Epic configuration not optimized), TSEC-14, TSEC-15 (backup types): Shallow. In the IT and database guides, not this family's files.
- TSEC-56 (AI and ML theory, then an NLP question): Shallow. `sup-ml` has the model basics but no NLP; not this family's files.
- IT-12 (VMware market after the Broadcom purchase): Shallow. `g-how` now has the frame for "What do you think of a recent change?", but no facts about that change, which would need a checked source.
- Proposed behavioral prompts sup-b18 to sup-b22 wait for the coordinator.
