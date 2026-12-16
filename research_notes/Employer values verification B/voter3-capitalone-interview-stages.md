# Voter 3: Capital One interview stages (checked 2026-12-16)

Claim: "Capital One's interview process has initial steps (Recruiter Screen, Virtual Test, Hiring Manager Pre-Screen, and a Data Science Challenge for data science roles only) and then a Power Day made up of Job Fit, Behavioral and Case interviews."

Cited source: https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101

Result: refuted. The stage names and their order match the page's headings, but the claim turns a list the page hedges ("may include", "depending on the position") into a fixed process for everyone. It also leaves out a step, and Capital One's own pages for other roles describe different processes, including the business analyst role this file is about.

## What the cited page says

Fetched today: HTTP 200, footer "Copyright 2026", and the sidebar lists current requisitions (R1007732, R1007778). The page is live and current. The old one-way-video article now redirects to it.

- It has two sections, "Initial conversations and tasks" and "Power Day interviews". The four initial headings and the three Power Day headings match the claim's names.
- The first step is left out of the claim: "Once you apply, you may be asked to complete an automated assessment that evaluates job-related skills like communication, customer focus, leadership and problem solving."
- The Virtual Test depends on the role, but the claim treats it as a standard step: "Depending on the position, you may have to take an hour-long virtual exam that tests your knowledge of the position."
- The Power Day is a menu, not a fixed set: "Depending on the position, the interviews may include:". Only Job Fit is universal ("All candidates will complete one or two job fit interviews"). Behavioral: "Behavioral interviews are used for most positions." Case: "Campus, business analyst, product manager and finance positions typically require a case or mini-case interview."
- The Data Science Challenge part is fine: "If you're a candidate applying for a data science role, you will have to take a Data Science Challenge."
- The page calls itself a "general process, which usually includes several key milestones".
- The claim's "supporting quote" does not appear on the page. It is a summary of the headings; a grep for each of its fragments finds 0 matches.

## Other Capital One pages that disagree (all fetched today, HTTP 200)

- Business analyst roles. https://www.capitalonecareers.com/cracking-the-business-analyst-interview-students-101-cdev says: "Interviews typically start with a mini case interview to assess initial problem-solving skills, followed by a virtual Power Day with two to three additional case interviews and a product strategy conversation." It also says business analysts interview "for the job family as a whole, meeting with hiring managers later in the process to find the best team fit". So for this file's role (Sr. Business Analyst R1007646) there is no hiring manager pre-screen before the Power Day, the first step is a mini case, and the Power Day includes a product strategy conversation.
- AI and ML roles. https://www.capitalonecareers.com/insider-tips-for-ai-and-machine-learning-interviews-tech-101-cdev says the steps are a recruiter screen, then a 70-minute coding assessment, then "a resume review and a 30-minute interview with the hiring manager before reaching what the team calls Power Day: four hour-long interviews covering technical coding, system design, behavioral interviews and a case study." It does not mention a job fit interview.
- Case interviews. https://www.capitalonecareers.com/4-tips-to-ace-your-capital-one-case-interview-101-students says: "not all positions require case interviews."
- FAQ. https://www.capitalonecareers.com/faq says "If your interview process requires a case interview" and names the online assessment as the "Virtual Job Tryout (VJT)".
- Strategy Consulting. https://www.capitalonecareers.com/strategy-interviewing names two interview types only: "the case interview and the behavioral interview."

Web search: this turn's search budget was already used up, so no outside sources were checked. The verdict rests on Capital One's own pages, which are the primary sources anyway.

## Side note on the employers-B.json entry (outside this claim)

The file's "Interview format" text says business analyst candidates get "a mini case, then a virtual Power Day with two or three more cases, a product strategy conversation". That is correct, but it comes from the business analyst article (cracking-the-business-analyst-interview-students-101-cdev), not the students-101 page it cites. The students-101 page never mentions "product strategy" or "two to three" cases. The "one or two job fit or behavioral interviews" part comes from students-101, which applies "one or two" to job fit interviews only. Better to cite both pages, or the business analyst page for the business analyst part.
