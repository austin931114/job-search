# Behavioral prep check: employer facts, common questions, and story coverage (2026-12-23)

Checked on 2026-12-23. Files checked: [site/data/behavioral.js](../../site/data/behavioral.js) (data dated 2026-12-16), [site/data/workstyles.js](../../site/data/workstyles.js), the page copy in `site/behavioral.html` and `site/workstyles.html`, and [career-data/interview-prep/story-bank.md](../../career-data/interview-prep/story-bank.md). Employer pages were read directly with curl (pages that build their text with scripts were decoded from the page data) or with a web fetch. Two private story files outside the repository were read too. Their content is not copied here: stories are named only by neutral labels, and the private findings are in a private file outside the repository.

## 1. Counts: how many claims were checked, and how many held up

### Takeaway
227 claims were checked against the employers' own pages: 182 are correct, 10 are wrong or out of date, and 35 could not be checked because the page blocked automated reads or no source is given. All 16 Amazon Leadership Principles are quoted with their current names, and the summaries match Amazon's current text. The work styles facts match Amazon's own pages. The errors are small: a stale count, a misquote, an omitted Microsoft culture item, a wrong "only Microsoft publishes" line, and a Capital One page that was redesigned after 2026-12-16.

### Cited Findings
| Group | Checked | Correct | Wrong or out of date | Could not check |
|---|---|---|---|---|
| Amazon: 16 principle entries in behavioral.js, 16 in workstyles.js, interview, assessment and page copy claims | 56 | 52 | 2 | 2 |
| Google: re:Work guide, how we hire, interview tips | 18 | 17 | 0 | 1 |
| Microsoft: values, interview tips, how we hire | 18 | 14 | 2 | 2 |
| Other 27 employers: 124 value entries (name found on the cited page) | 124 | 90 | 6 | 28 |
| Other employers: claims about how they interview | 11 | 9 | 0 | 2 |
| **Total** | **227** | **182** | **10** | **35** |

- Amazon's old URL www.amazon.jobs/content/en/our-workplace/leadership-principles answers with a 301 redirect to the A to Z page, which lists the 16 principles in the usual order, from Customer Obsession to Success and Scale Bring Broad Responsibility, with "Have Backbone; Disagree and Commit" as one principle. [Amazon A to Z: Leadership Principles](https://atoz.amazon/en-us/discover/leadership-principles); the same 16 names and texts are on [About Amazon](https://www.aboutamazon.com/about-us/leadership-principles).
- "Strive to be Earth's Best Employer" still says "more diverse, and more just work environment" on both pages, so the workstyles.js summary of it is current. [Amazon A to Z](https://atoz.amazon/en-us/discover/leadership-principles)
- Work style assessments: Amazon says they are centered on its culture and Leadership Principles, typically take 10 to 20 minutes, and ask you to choose the extent to which a statement represents your work style, for instance which of two statements best describes you. Work sample simulations typically take 20 minutes to one hour and may ask for decisions based on the principles. [Amazon: Assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- The site's two Amazon quotes on the work styles page are word for word: the tip not to overthink is on the [assessments page](https://atoz.amazon/en-us/jobs/hiring-process/assessments), and the stated purpose (people who are engaged, positive, and have a sense of ownership) is in the [assessment FAQ](https://atoz.amazon/en-us/faq/assessment), which also calls it an Amazon-custom assessment derived from the Leadership Principles.
- Amazon says all assessments must be completed solely by the applicant, which supports the work styles page footer. [Amazon: Assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- Amazon's program manager and technical program manager prep pages say each interviewer will typically ask two or three behavioral questions tied to the principles, recommend STAR, ask for "I" not "we", and ask for metrics or data where applicable. [Amazon: Program Manager prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager); [Amazon: TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager)
- Amazon's general interview loop page now describes a full answer as context, task, actions and outcome, and says STAR is one way to structure it but not the only way. [Amazon: Interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)
- Amazon's BI engineer page says the loop has five 55-minute interviews, which supports the BI page's "five interviews" line. [Amazon: BIE prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer)
- Google: the re:Work guide shows "Updated March 2026", names three attributes (role-related knowledge, problem solving, leadership), describes "emergent leadership" for individual contributors, and says Google often documents poor, borderline, solid and outstanding answers. It does not mention STAR. [Google re:Work](https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices)
- Google's interview tips page recommends STAR with "Activity" as the A, and says Google Search and AI are not permitted during interviews. [Google: Interview tips](https://www.google.com/about/careers/applications/interview-tips/). The how we hire page says every candidate is assessed with the same clear rubrics and that questions are role-related and open-ended. [Google: How we hire](https://www.google.com/about/careers/applications/how-we-hire/)
- Neither Google page uses the word "Googleyness" (0 matches in either page's HTML, 2026-12-23), so the site's existing warning in `site/data/guide/pm.js` not to treat it as official is right. [Google: Interview tips](https://www.google.com/about/careers/applications/interview-tips/); [Google: How we hire](https://www.google.com/about/careers/applications/how-we-hire/)
- Microsoft: the interview tips page (last modified 2026-09-10) recommends the STAR(R) model, with Reflection as the last R, and lists six culture aspects it focuses on in interviews: Growth mindset, Diverse and inclusive, One Microsoft, Customer obsession, Values (respect, integrity, accountability) and Manager expectations. [Microsoft: Interview tips](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips)
- Microsoft's how we hire page (last modified 2026-11-12) says most interviews include 2 to 4 conversations, each lasting up to an hour; it names structured interviews, the four things it looks for (respect, integrity, accountability, growth mindset) and the rule that candidates show their own skills without outside help unless told otherwise. [Microsoft: How we hire](https://careers.microsoft.com/v2/global/en/hiring-tips)
- Other employers' interview claims that held up: Twilio recommends STAR and says interviews last 45 minutes to 1 hour ([Twilio](https://www.twilio.com/en-us/careers/candidate-resources)); Micron's university page says to expect "Tell me about a time" questions ([Micron](https://www.micron.com/about/careers/university-recruiting)); Capital One's behavioral interviews assess problem solving, influence or results focus ([Capital One](https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101)); Freddie Mac says STAR is not formally used there ([Freddie Mac](https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing)); GitLab's interviewer guide asks for STAR answers and scores on a Strong Yes to Strong No scale ([GitLab handbook](https://handbook.gitlab.com/handbook/hiring/conducting-a-gitlab-interview/)); Fairfax County's Referred List of 10 to 15 and its "half plus one" rule are on [its HR page](https://www.fairfaxcounty.gov/hr/hiring-process-overview).
- The 28 value entries that could not be checked: Eaton, Cisco's purpose page and Coinbase answered HTTP 403; Schneider Electric's careers site, Hines and EZSVS did not answer; two Navy Federal entries sit on job pages that build their text with scripts. The site already says the Coinbase text came from an archived copy. (Reads of the cited URLs on 2026-12-23.)

### Inferences
- The behavioral material is in good shape. Almost every error is a detail that changed after it was written, not a wrong fact about how an employer hires.
- The automated check on the 124 value entries confirms that each value name is on the cited page today. It does not prove that each one-line summary matches the employer's description; the Amazon, Google and Microsoft summaries were compared by hand.

### Gaps
- Not rechecked: the dc-tech posting details that the site already marks "read on a job mirror; no link was kept", the Microsoft Site Procurement Manager posting, and the US Office of Personnel Management line on the analyst page.
- Verizon's interviewing page and Eaton's interview tips answered HTTP 403 on 2026-12-23, so the claims "structured behavioral interviews" (Verizon) and "STAR with what you learned" (Eaton) rest on the 2026-12-16 reads.

## 2. Fixes table

### Takeaway
Thirteen changes are proposed: nine fix a fact or a source, four make text clearer. No practice prompt copies an employer's published question, and the four site files have no em dashes or en dashes. The story bank has two em dashes.

### Cited Findings
| # | File | Item id or key | Current text (short, exact) | Corrected text | Primary source | Why |
|---|---|---|---|---|---|---|
| 1 | site/data/behavioral.js (line 7655) | byRole.support.how[1] | "The prompts below are mapped to 10 of the principles." | "The prompts below are mapped to all 16 principles." | the file itself: its 36 support prompts reference all 16 `amzn-` values | Out of date: prompts sup-b10 to sup-b15 cover the other six principles (Are Right A Lot, Hire and Develop the Best, Strive to be Earth's Best Employer, Frugality, Success and Scale, Think Big). |
| 2 | site/data/behavioral.js (line 2283) | employers[microsoft].about, role dc-capacity, "What the employer says" | "Microsoft is the one employer in this family that publishes how it interviews." | "Microsoft and Google both publish how they interview." (rest unchanged) | [Microsoft](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips); [Google](https://www.google.com/about/careers/applications/interview-tips/) | Wrong: Google is in the same family on the site, and [research/14](../../research/14-datacenter-capacity-procurement-hiring.md) already says only Microsoft and Google publish. |
| 3 | site/data/behavioral.js | employers[microsoft].values | Six entries: Respect, Integrity, Accountability, Growth mindset, Customer obsession, One Microsoft | Add `microsoft-inclusive`, name "Diverse and inclusive", text: "Named on the interview tips page as a focus of the interview process: be open to learning about your own biases, and value differences." | [Microsoft: Interview tips](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips) | Incomplete: one of the culture aspects Microsoft says it focuses on is missing. |
| 4 | site/data/behavioral.js (line 788 and the six Capital One values) | employers[capitalone].values[*].src and about "How solid this is" | src "https://www.capitalonecareers.com/how-we-work"; "Values from Capital One's careers site." | Cite https://www.capitalonecareers.com/culture for the two values. Text: "Capital One's culture page names two values, Excellence and Do the right thing. The six values under them were read on its How We Work page on 2026-12-16. That page no longer shows them (checked 2026-12-23)." | [Capital One: Culture](https://www.capitalonecareers.com/culture) | Out of date: How We Work was redesigned. One fetch redirected to an error page; the other showed no values section. |
| 5 | site/data/behavioral.js (line 283) | amzn-ownership.text | 'Never say "that is not my job".' | 'Never say "that's not my job."' | [Amazon A to Z](https://atoz.amazon/en-us/discover/leadership-principles) | Misquote: the words in quotation marks are not Amazon's exact words. |
| 6 | site/data/behavioral.js (line 406) | employers[amazon].about, role pm | "Each loop interviewer asks two or three." | "Each loop interviewer typically asks two or three." | [Amazon: PgM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager) | Amazon says "typically". |
| 7 | site/data/behavioral.js (line 406) | employers[amazon].about, role pm | 'Amazon recommends the STAR structure, "I" rather than "we", and metrics.' | Keep, then add: "Its interview loop page adds that STAR is one way to structure an answer, not the only way." | [Amazon: Interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop) | Current nuance on Amazon's general page. |
| 8 | site/data/behavioral.js | employers[amazon].about, role support, "Online assessment" | "The Work Styles Survey (about 10 minutes in your invitation; Amazon's assessments page says..." (94 words, one sentence) | "The Work Styles Survey is built on the Leadership Principles. You pick which of two statements describes you, or say how well a statement fits you. Amazon's assessments page says these take 10 to 20 minutes; your invitation said about 10. The Work Simulation asks for decisions based on the same principles. Amazon's page says 20 minutes to one hour; your invitation said about 20. Amazon publishes no scoring method or pass mark." Add the FAQ to src. | [Amazon: Assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments); [Amazon: Assessment FAQ](https://atoz.amazon/en-us/faq/assessment) | Clarity: the longest text in the file. Facts unchanged. |
| 9 | site/data/behavioral.js | employers[google].values, google-leadership.src | src is the interview tips page only | Add the re:Work URL as a second source. | [Google re:Work](https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices) | "Emergent leadership" is re:Work's term; the tips page does not use it. |
| 10 | site/data/behavioral.js (line 584) | verizon-excellence | 'The AI Connect postings also open with a "Be BOLD Standard"' | Keep, and add the posting URL already used in Verizon's about entry to this value's src. | [Verizon culture page](https://www.verizon.com/about/our-company/our-culture) (does not contain the phrase) | Source: the quoted phrase is from the posting, not the cited page. |
| 11 | site/data/behavioral.js (line 2757) | employers[google].about, role pm | "allows no AI tools during interviews." | "allows no AI tools and no Google Search during interviews." | [Google: Interview tips](https://www.google.com/about/careers/applications/interview-tips/) | Complete: Google bans both. |
| 12 | site/workstyles.html (line 33) | principles note | "The one-line notes are short summaries in plain words, not Amazon's wording." | "The one-line notes are short summaries in plain words. Some keep Amazon's own phrases." | [Amazon A to Z](https://atoz.amazon/en-us/discover/leadership-principles) | Accuracy: several notes, such as the one for Highest Standards, keep Amazon's words. Less important. |
| 13 | career-data/interview-prep/story-bank.md (lines 1 and 19) | title line and the `**Source:**` line of the format example | Both lines contain an em dash (U+2014). | Title: "# Story Bank: Master STAR+R Stories". Example: "**Source:** Report #NNN, Company, Role". Check first that `npm run star` and `story-provenance-check.mjs` do not parse these two lines. | [AGENTS.md](../../AGENTS.md), "Writing for the owner" | House style: no em dashes. The file comes from the career-ops template, so a change may conflict with the tool's updates. Less important. |

Smaller wording points, all Less important:
- sef-p06 "Tell me about something that you took from a first talk to daily use." "A first talk" is unclear. Suggested: "Tell me about something you took from the first conversation with a user to daily use."
- sef-p03 "...told a customer something that hurt your own side." Suggested: "...told a customer something that cost your own company, such as a sale."
- byRole.bi-ae.scoring "Amazon asks two or three behavioral questions in each of its five interviews." Suggested: "Amazon's BI engineer page says the loop has five 55-minute interviews, and each interviewer typically asks two or three behavioral questions." ([Amazon: BIE prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer))
- Word targets differ between roles: the support, DevOps and program manager checks use 150 to 350 words, the solutions and capacity checks 200 to 350, and the analyst check under 250. At the 140 words a minute the capacity page assumes, 2 minutes is about 280 words. One shared range would be simpler.

Checks that passed:
- Em dashes and en dashes: 0 in behavioral.js, workstyles.js, behavioral.html and workstyles.html (counted with grep, including escaped forms).
- Copied questions: the 128 prompts and 14 "pick" questions were compared, word by word, with the 17 sample questions that Amazon, Google, re:Work and Freddie Mac publish on the pages cited here. None is a copy. The closest is pm-s05, a question about using data to change a decision, which overlaps in topic and in 38% of its content words with Amazon's published sample on using data to develop a strategy or make a decision ([Amazon: Interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)). Amazon publishes that sample, so the overlap is no problem.

### Inferences
- Fixes 1 to 7 and 9 to 11 are one-line edits. Fix 4 also needs the Capital One "How solid this is" text updated, and a decision on whether to keep six values that Capital One no longer shows.
- After any edit to behavioral.js, AGENTS.md asks for `node tools/subject-picks.js` and then `node check-data.js`.

### Gaps
- Capital One's How We Work page may come back, or may hide the values behind a script. A check in a normal browser is worth doing before fix 4.

## 3. The behavioral questions non-Amazon employers ask most, ranked

### Takeaway
Across nine university career center lists, seven employer pages, one analysis of Glassdoor reviews, and the candidate reports already counted in this repository, the most common questions outside Amazon are: why this role and this company, a failure or mistake, teamwork, a conflict with a coworker, leading something, and influencing people without authority. A tight deadline or pressure is on all nine lists but on only one employer page. Strengths and weaknesses rank high in the Glassdoor analysis. No public source gives an exact frequency for each type in experienced-hire interviews, so the ranking below rests on how many independent sources name each type.

### Cited Findings
How the count was made: each list or page counts once per question type if it asks at least one question of that type. Matches were found with broad keyword patterns over the full text of each list, and every match was read by hand. Advice text, sample answers and page code were not counted.
- University lists (9): [Northeastern](https://careers.northeastern.edu/resources/interview-type-behavioral-and-situational/), [Georgia](https://career.uga.edu/alumni/interview_questions), [Boston University SPH](https://www.bu.edu/sph/careers/for-students/the-search-process/interview-strategies/behavioral-interviews), [Washington State VCEA](https://vcea.wsu.edu/student-success/internships-careers/resources/behavioral-interview-questions-how-to-answer-them/), [Pepperdine Seaver](https://seaver.pepperdine.edu/career-services/content/students/interviewing/behavioral-interview-questions.pdf), [Houston-Downtown](https://uhd.edu/documents/sssl/career/common-behavioral-interview-questions.pdf), [Northern Iowa](https://careerservices.uni.edu/sites/default/files/docs/interview_questions.pdf), [Ohio State Vet Med](https://vet.osu.edu/sites/default/files/documents/interview-guide_behavioral-questions.pdf), [Louisiana Monroe](https://www.ulm.edu/careerdevelopment/sampleinterviewquestions.pdf).
- Employer pages that name question themes: Amazon ([phone screening](https://atoz.amazon/en-us/jobs/hiring-process/phone-screening), [interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop), [PgM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager), [TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager), [assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)), [Google interview tips](https://www.google.com/about/careers/applications/interview-tips/), [Google re:Work](https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices), [Microsoft interview tips](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips), [Capital One](https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101), [Freddie Mac](https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing). Amazon is in the "employer pages" column only for the questions named on its own pages.
- Glassdoor analysis: Final Round AI read about 200,000 Glassdoor interview reviews at 179 US companies with more than 10,000 employees. The three most reported questions were "Why do you want to work here?", "Tell me about yourself" and strengths and weaknesses. No counts were published. [CNBC via NBC Bay Area, 2025-01-06](https://www.nbcbayarea.com/news/business/money-report/these-are-the-3-most-common-job-interview-questions-how-to-ace-them-according-to-experts/3752376)
- Candidate reports already counted in this repository: support, 14 of 15 accounts had a round about the person and 9 of 15 asked why this role or why support ([research/29](../../research/29-support-interview-experiences-2026-12-22.md)); DevOps, 11 of 12 accounts had behavior, resume and "why this job?" questions ([research/30](../../research/30-devops-interview-experiences-2026-12-22.md)); solutions and forward deployed, behavioral questions were a real part of 21 of 76 reports, "why this company or this job?" was pressed hard in 6, and 5 of the 16 rejections that gave a reason named weak answers about the candidate, including a gap in the CV or why this company ([research/31](../../research/31-solutions-and-forward-deployed-interviews-2026-12-22.md)).

Strength: **Strong** means at least 6 of the 9 lists and at least two employer pages or the Glassdoor analysis. **Medium** means at least 5 lists, or at least one employer page or the Glassdoor analysis. **Weak** means less than that. Counts from candidate reports for one family are noted but do not change the level.

| Rank | Question type | University lists (of 9) | Employer pages that name it | Other evidence | Strength |
|---|---|---|---|---|---|
| 1 | Why this role, why this company | 6 | Amazon says "Why Amazon?" is a common question ([loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)) | Top question in the Glassdoor analysis; support 9 of 15 accounts; solutions 6 of 76 reports pressed hard | Strong |
| 2 | A failure or a mistake | 9 | Amazon's sample on a risk, a mistake or a failure; its program manager page asks for times you learned from your mistakes, and its TPM page for times you took responsibility for shortfalls or mistakes; Freddie Mac suggests sharing what you learned even if a project failed | | Strong |
| 3 | Working on a team (context row) | 8 (5 ask about working in a team; 3 more about a difficult team member) | Amazon, Google, re:Work, Microsoft, Freddie Mac | | Strong |
| 4 | A conflict with a coworker | 9 | Google asks how you would address a conflict with someone you work with; Freddie Mac's sample is a challenging situation with a colleague | | Strong |
| 5 | Leading something, or leading without the title | 9 | Amazon's sample on taking the lead on a project; Google on helping a team succeed when you were not officially the leader; re:Work "emergent leadership" | | Strong |
| 6 | Influence without authority, persuading | 6 | Amazon's program manager and TPM pages ask how you exercised influence without formal authority; Google on strategies to influence teammates; Capital One names influence | | Strong |
| 7 | A tight deadline or pressure | 9 | Freddie Mac's sample on solving a complex problem under pressure | | Medium (on every list, one employer) |
| 8 | Disagreeing with a decision or a manager | 7 (2 of them in one question with a coworker or a customer) | Amazon's Have Backbone; Disagree and Commit principle, and Amazon says every candidate is evaluated through the principles ([loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)) | | Medium |
| 9 | Strengths and weaknesses | 5 | none | Third in the Glassdoor analysis | Medium |
| 10 | Prioritizing competing work | 6 | Amazon says its work simulations test prioritization ([assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)) | | Medium |
| 11 | Going above and beyond | 7 | none (Amazon's Ownership principle is related) | The lists are written for students | Medium |
| 12 | A difficult or angry customer | 5 | none name the question (Microsoft and Capital One name customer focus) | Support: customer handling in 6 of 15 accounts, the interviewer played the customer in 4 | Medium; strong for support and solutions |
| 13 | A decision based on data | 2 | Amazon's sample on using data for a strategy or a decision; its program manager page on using data and analytics to make decisions; Google "Focus on data" | | Medium; strong for analyst, BI and program roles |
| 14 | Learning something fast | 1 | Microsoft: true learners who acquire new skills rapidly, and learning potential; Google: how you push yourself to grow outside your comfort zone; Amazon's program manager page: skills learned outside your comfort zone | | Medium |
| 15 | Handling ambiguity or missing information | 3 | Google: how you navigate complexity and ambiguity; re:Work suggests hypothetical questions to see how people handle new, ambiguous challenges | | Medium |
| 16 | Adapting to change | 4 | Microsoft: how you adapted your approach | | Medium |
| 17 | A change you led | 2 | Amazon's program manager page: ways you improved processes | | Medium (the thinnest evidence) |
| 18 | Why the career change, or the gap after a layoff | 0 (student lists) | none | Solutions rejections above; LinkedIn's hiring manager survey below | Weak as a count; see Inferences |

Note: "Tell me about yourself" is not behavioral, but it opens most interviews. It is second in the Glassdoor analysis and on 5 of the 9 lists. [CNBC via NBC Bay Area](https://www.nbcbayarea.com/news/business/money-report/these-are-the-3-most-common-job-interview-questions-how-to-ace-them-according-to-experts/3752376)

#### The layoff and career-change answer: what hiring guides say
- SHRM's chief executive, answering a reader in 2020: if asked, be candid. Say you were laid off, that it was not your performance, and that you are ready to work. A short note on the resume is optional, and you should not dwell on the past. [SHRM: Ask HR, 2020-05-29](https://www.shrm.org/resourcesandtools/hr-topics/organizational-and-employee-development/pages/ask-hr-explaining-a-layoff-caused-by-covid-19.aspx)
- WGU Career and Professional Development: be honest, brief and forward-focused. Use 2 to 3 sentences: what happened, that it was not about performance if that is true, and what you want next. A gap of a few months usually needs no explanation. For a longer one, say what you did in it, such as training or projects. [WGU, 2026-01-24](https://careers.wgu.edu/blog/2026/01/24/how-to-talk-about-a-layoff-in-job-applications-and-interviews/)
- University of Denver career center (a reposted article from The Muse): keep it high level, do not blame the old employer, acknowledge the layoff briefly, then move to what you achieved, what you learned since, and the role in front of you. Raise it yourself if the gap is visible on the resume. [University of Denver, 2025-05-20](https://career.du.edu/blog/2025/05/20/how-to-talk-about-a-layoff-in-an-interview-with-examples/)
- University of Central Florida career center (a reposted Ivy Exec article): explain why the new field suits you rather than why you left the old one; tie transferable skills to the job description; show you are learning; mention people you have talked to in the field; and if a skill is missing, say so and name the course you are taking. [UCF, 2024-08-21](https://career.ucf.edu/blog/2024/08/21/how-to-address-concerns-about-a-career-change-during-an-interview/)
- LinkedIn's global survey: 52% of hiring managers say candidates should bring up a career break themselves during the interview; 50% think people returning from a break often gained valuable soft skills, and 46% think candidates undersell them; 51% of hirers are more likely to contact a candidate who gives context for the break. [LinkedIn News, 2022-03-01](https://news.linkedin.com/2022/march/new-way-to-represent-career-breaks-on-linkedin)
- Amazon: "Why Amazon?" helps the interviewer learn what motivates you; think about what excites you about the role and the team. [Amazon: Interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)

### Inferences
- Most of the highest-ranked types ask how you handled people or pressure: a failure, a conflict, influence, a deadline, a disagreement, competing work, an unhappy customer. Technical results come up mainly as "a decision based on data" and "a change you led", which rank lower.
- For someone changing job families after a layoff, rank 18 understates the risk. Every interviewer sees the CV, and the solutions reports show weak answers about a gap or "why us" among the stated reasons for rejection. Treat it as More important even though its frequency is unknown.
- The guides agree on one pattern: short, honest, not defensive, and ending on the new role. They disagree only on whether to raise the layoff first; the LinkedIn survey leans toward raising it.

### Gaps
- Glassdoor's own list of 50 common questions and its review pages answered HTTP 403, and Reddit's search answered HTTP 403, so candidate-report frequency rests on the analysis reported by CNBC and on the repository's earlier counts. Final Round AI's method is not published in the article.
- The nine university lists are written mostly for students and several are undated. A type's share of lists is not its share of real interviews.
- No source counted behavioral questions for procurement, supply chain or data center capacity roles. CIPS's article on interview questions is for members only.
- SHRM's sample interview questions are for members only and may not be reproduced.

## 4. Coverage matrix: the owner's stories against the common questions and the 16 principles

### Takeaway
The 14 stories in the public story bank are strong on technical results and weak on situations with other people. None is written around a conflict, a mistake, a disagreement, a deadline under pressure, competing priorities or an unhappy customer. Four of these are among the eight most common question types, and the other two are in the top 12. Against Amazon's principles, Dive Deep, Highest Standards, Deliver Results, Invent and Simplify and Frugality are covered. Have Backbone, Earn Trust, Bias for Action, Think Big and Strive to be Earth's Best Employer have no story yet. One core set can serve every job family once four people stories are added, plus two or three stories for specific families.

### Cited Findings
Story labels. Public stories, in the order of [story-bank.md](../../career-data/interview-prep/story-bank.md): B1 data validation automation; B2 KPI dashboards; B3 missing rows in an extraction pipeline; B4 support ticket classifier; B5 leading a small engineering team; B6 cloud platform capacity; B7 faster data warehouse; B8 one standard format for vulnerability data; B9 a spreadsheet export users can check; B10 an AI agent where a person approves each edit; B11 lower AI cost per turn; B12 better classification accuracy for a research client; B13 reviewing outside contributors' work; B14 a model deployed as an API.

Private outlines (outside the repository): 10 outlines, one per principle. Five reuse public stories (B1, B3, B4, B11, B12). Four are empty templates: P1a a disagreement where the decision changed, P1b a disagreement you lost and then committed to, P5 a mistake of your own, P6 acting before all the facts were in. P4, ownership while leading the team, has its setting but no situation yet. P8, self-service infrastructure for other teams, is an outline that is not in the public bank.

- Every story in the public bank was written from report #001 (a capacity analyst role) or report #004 (a sales engineer role), and the bank's own format asks for 5 to 10 deep stories that bend to most questions. [story-bank.md](../../career-data/interview-prep/story-bank.md)
- Amazon asks candidates to have a few examples that show different strengths, including risks, successes and failures, and says not every story has to be a success. [Amazon: Interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)
- Amazon asks you to reference recent situations whenever possible ([phone screening](https://atoz.amazon/en-us/jobs/hiring-process/phone-screening)) and to prepare examples from recent projects without confidential information ([PgM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager)). B8 comes from an internship; if it is several years old, a recent story makes the same point better.

### Inferences
Matrix A: common questions. S = answers it as written. P = could answer it once you add facts only you know (who, what was said, what it cost). Blank = no.

| Question type (rank) | B1 | B2 | B3 | B4 | B5 | B6 | B7 | B8 | B9 | B10 | B11 | B12 | B13 | B14 | Planned private outline |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 Why this role and company | | | | | | | | | | | | | | | prepared answer, not a story |
| 2 Failure or mistake | | | P | | | | | | | | | | | | P5 |
| 3 Teamwork | | | | P | P | | | | | | | | P | | |
| 4 Conflict with a coworker | | | | | P | | | | | | | | P | | P1a, P1b |
| 5 Leading, or leading without the title | | | | | P | | | | | | | | P | | P4 |
| 6 Influence without authority | | | | P | | | | | | | | | P | | P8, P1a |
| 7 Tight deadline or pressure | | | | | | | | | | | | | | | P6 could be written as one |
| 8 Disagreeing with a decision or a manager | | | | | | | | | | P | | | | | P1a, P1b |
| 9 Strengths and weaknesses | | | | | | | | | | | | | | | prepared answer |
| 10 Prioritizing competing work | | | | | P | | | | | | | | | | |
| 11 Above and beyond | P | | P | | | | | | | | | | | | |
| 12 Difficult or angry customer | | | | | | | | | | | | | | | none |
| 13 Decision based on data | | P | P | | | | P | | | | P | P | | | |
| 14 Learning something fast | | | | | | | | P | | P | | P | | P | |
| 15 Handling ambiguity | | | | | P | | | | | P | | | | | P6 |
| 16 Adapting to change | | | | | P | | | | | | | | | | |
| 17 A change you led | S | | | S | | | | | | | | | P | | P8 |
| 18 Career change or layoff gap | | | | | | | | | | | | | | | prepared answer |
| Family extra: explain technical work plainly | | P | | | | | | | | P | | P | | P | |
| Family extra: stopped work for safety or risk | | | | | | | | | | P | | | | | |
| Family extra: cost, vendor or negotiation | | | | | | | | | P | | S (cost only) | | | | |

Matrix B: the 16 Leadership Principles.

| Principle | Strong story now | Possible after you add facts | Status |
|---|---|---|---|
| Customer Obsession | | B4, B10 | needs how you learned the real need |
| Ownership | | B3, B5 | P4 outline started |
| Invent and Simplify | B4, B1 | P8 | covered |
| Are Right, A Lot | | B10, B12 | weak |
| Learn and Be Curious | | B12, B8 | weak |
| Hire and Develop the Best | | B5, B13 | weak: no coaching detail yet |
| Insist on the Highest Standards | B3, B1, B9 | | covered |
| Think Big | | B13, B6 | gap |
| Bias for Action | | | gap (P6 empty) |
| Frugality | B11 | | covered |
| Earn Trust | | | gap (P5 empty) |
| Dive Deep | B3 | | covered |
| Have Backbone; Disagree and Commit | | | gap (P1a and P1b empty); the weakest principle in practice runs, per [AGENTS.md](../../AGENTS.md) |
| Deliver Results | B1, B3, B4, B7 | | covered |
| Strive to be Earth's Best Employer | | B5, B13 | gap |
| Success and Scale Bring Broad Responsibility | | B10 | weak |

Matrix C: which stories to lead with in each job family.

| Job family | Lead with | Tell them as | Add first |
|---|---|---|---|
| Support engineer | B3, B4, B10 | B3 as finding the real cause; B4 as a customer need; B10 as judgment about risk | an angry customer; a mistake; an incident under pressure; a trade-off explained to someone senior |
| Program and project manager | B5, B1, B4 | B5 as planning and tracking; B1 and B4 as process changes | a missed date and when you told people; influence without authority; a disagreement; a vendor |
| Data and AI engineer | B3, B10, B11, B12 | B11 as a cost trade-off; B12 as learning fast | a mistake; a disagreement about a design |
| Analyst | B3, B2, B9, B7 | B3 as an error caught in data; B2 as something people used | analysis that changed a decision; explaining to a non-technical person; an error found after sharing |
| Solutions engineer | B10, B4, B11, B13 | B10 as earning a buyer's trust in AI; B13 as guiding engineers outside your team | a frustrated customer; telling a customer no; why a customer-facing role |
| Procurement and supply chain | B11, B9, B1 | B11 as a cost saving; B9 as numbers people can check | a vendor or contractor problem; a negotiation; an improper request you refused |
| Data center capacity and technician | B6, B3, B1 | B6 as capacity planning; B3 as attention to detail; B1 as checks on every load | a safety stop; a procedure followed exactly; a handover; several urgent requests at once |
| BI and analytics engineer | B2, B7, B3, B9 | B2 as a dashboard in use; B7 as performance work | two teams with different numbers; a "not yet" to a request; a report nobody used |

- Can one story set serve every job family? Yes, with additions. A core of eight stories (the six in section 5, plus B10 and B11) answers 14 of the 18 common question types. Three prepared answers (why this role, a weakness, the layoff and the move) cover three more. The last type, an angry customer, matters most for support and solutions. The rest come from family-specific add-ons: vendor and negotiation for procurement; safety, procedure and handover for the data center technician; a frustrated customer for support and solutions.
- Amazon needs more stories than other employers. Its BI engineer loop is five interviews, each with typically two or three behavioral questions, so 10 to 15 behavioral questions in one loop ([Amazon: BIE prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer)). Amazon also assigns different principles to different interviewers and has them take notes for the rest of the team ([PgM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager); [loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)). That supports the BI page's advice to prepare about ten stories for Amazon.
- Several public stories rest on one product (B3, B5, B9, B10, B11). Interviewers in one loop will hear the same setting more than once. Telling different events from that setting is fine; telling the same event twice is the risk.

### Gaps
- The matrix is built from what the stories say. Only the owner knows which "P" cells are true, for example whether B3's defect was in the owner's own code (that would make it a mistake story) or whether a real disagreement happened in B10's design.
- The private outlines may already hold more stories on another computer. AGENTS.md says some work stories sit in `private/`, which was not read for this check.

## 5. The 6 stories to prepare first

### Takeaway
Prepare two new people stories first (a disagreement and a mistake of your own), then sharpen three existing ones (B3, B4, B5), then write one new pressure story. Together they cover 13 of the 18 common question types, all eight job families, and 12 of the 16 principles (all but Frugality, Think Big, Strive to be Earth's Best Employer, and Success and Scale). Three common questions need prepared answers instead of stories: why this role and company, the layoff and career change, and a weakness.

### Cited Findings
- Have Backbone was the weakest principle in the owner's practice runs. [AGENTS.md](../../AGENTS.md)
- A failure or a mistake is on all 9 university lists, and Amazon publishes it as a sample question. [Ohio State](https://vet.osu.edu/sites/default/files/documents/interview-guide_behavioral-questions.pdf); [Amazon: Phone screening](https://atoz.amazon/en-us/jobs/hiring-process/phone-screening)
- Google and Freddie Mac both name conflict with a colleague. [Google: Interview tips](https://www.google.com/about/careers/applications/interview-tips/); [Freddie Mac](https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing)

### Inferences
| Order | Story (neutral label) | New or existing | Common questions it covers (rank numbers from section 3) | Principles | Families |
|---|---|---|---|---|---|
| 1 | A disagreement (P1a, or better P1b: you lost and made the other plan work) | New, from a real event | 4 conflict, 8 disagreeing, 6 influence, 3 teamwork | Have Backbone, Earn Trust, Are Right A Lot | all eight |
| 2 | A mistake of your own (P5) | New, from a real event | 2 failure or mistake; also the analyst's "error found after sharing", the solutions "failure after go-live" and the technician's "mistake, how you found it"; a source for a real weakness (9) | Earn Trust, Ownership, Learn and Be Curious | all eight |
| 3 | B3, missing rows | Existing; add how you found the cause | 13 data, 11 above and beyond; 2 mistake if the defect was yours | Dive Deep, Highest Standards, Deliver Results, Ownership | support, data and AI, analyst, BI, both data center families |
| 4 | B4, support ticket classifier | Existing; add how you learned the need and how the result was measured | 17 a change you led, 13 data, 6 influence if people had to adopt it | Customer Obsession, Invent and Simplify, Deliver Results | support, solutions, program, data and AI, analyst |
| 5 | B5, leading a small team, joined with P4 ownership | Existing; add a situation, a result, and one coaching moment | 5 leading, 10 prioritizing, 15 ambiguity, 16 adapting to change, 4 conflict inside the team if one happened | Ownership, Hire and Develop the Best, Deliver Results | program, solutions, support, data and AI, BI |
| 6 | Under pressure: an incident, a launch or a deadline where you acted before all the facts were in (P6) | New, from a real event | 7 deadline, 10 prioritizing, 15 ambiguity, and the "bad news" prompts (a missed date, a risky design) | Bias for Action, Deliver Results, Earn Trust | support, program, both data center families, solutions |

Next after these six: B11 for cost and Frugality (procurement); B10 for judgment, risk and Success and Scale (solutions, data and AI); an angry customer story (support, solutions); B12 for learning fast; a vendor story (procurement, program).

### Gaps
- Stories 1, 2 and 6 cannot be drafted here. They need real events that only the owner knows. Do not invent them: Amazon says it is the interviewer's job to get the details they need ([Amazon: Interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)), Google says to expect follow-up questions ([Google: Interview tips](https://www.google.com/about/careers/applications/interview-tips/)), and the site's own advice says a true story you can defend in follow-up questions is worth more than a polished one you cannot.

## 6. Proposed additions to the site

### Takeaway
Six additions are More important: a layoff and career change prompt with an answer frame, a "Tell me about yourself" frame, a weakness prompt, a "why this employer" frame, a story coverage checklist, and Amazon's own answer guidance on the support page. Three are Less important and one can be skipped. Each needs a subject in `site/data/subjects.js`, as AGENTS.md requires.

### Cited Findings
- The layoff frame follows SHRM (be candid, not your performance, ready to work), WGU (2 to 3 sentences, forward-focused), the University of Denver (brief, then your value, then the role) and UCF (why the new field, transferable skills, learning, honest about gaps). [SHRM](https://www.shrm.org/resourcesandtools/hr-topics/organizational-and-employee-development/pages/ask-hr-explaining-a-layoff-caused-by-covid-19.aspx); [WGU](https://careers.wgu.edu/blog/2026/01/24/how-to-talk-about-a-layoff-in-job-applications-and-interviews/); [Denver](https://career.du.edu/blog/2025/05/20/how-to-talk-about-a-layoff-in-an-interview-with-examples/); [UCF](https://career.ucf.edu/blog/2024/08/21/how-to-address-concerns-about-a-career-change-during-an-interview/)
- Amazon's guidance in item 5 is from its own pages: context, task, actions and outcome; STAR as one way; pausing to ask if the interviewer wants more context; using real examples ([loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)); recent situations ([phone screening](https://atoz.amazon/en-us/jobs/hiring-process/phone-screening)); no confidential information, and principles assigned to different interviewers ([PgM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager)).
- Google's interview tips suggest stating an achievement as "Accomplished [X], as measured by [Y], by doing [Z]." [Google: Interview tips](https://www.google.com/about/careers/applications/interview-tips/)
- Today the site has no prompt for a weakness and none for "Tell me about yourself". Its only career-change prompt is p12, for solutions and support. [site/data/behavioral.js](../../site/data/behavioral.js)

### Inferences
Drafted text, ready to paste. Plain English, no dashes.

**1. More important. New shared prompt for all roles: the layoff and the move to a new kind of job.**
- Prompt: "You were laid off, and now you are applying for a different kind of job. Tell me about that."
- What a strong answer shows: "One sentence on what happened. Say it was not about your performance only if that is true." / "One sentence on what you did since: a course, a certificate, a project." / "Why this kind of job, tied to work you have already done." / "One past result that this job needs." / "It ends on this role and this employer, not on the layoff."
- Common weak patterns: "Blaming the old employer or the people there." / "Apologizing, or a long story about the layoff." / "Saying you would take any job." / "Calling the new field a backup plan."
- Answer frame (about 45 seconds): "Say five short things, in this order. 1. What happened: 'My role was cut in a layoff in [month and year].' 2. What you did since: 'Since then I have [studied, finished, built] [what].' 3. Why this kind of job: 'In my last jobs the part I liked most was [part], and that is most of this job.' 4. Proof: 'For example, [one result from past work that this job needs].' 5. Why here: 'That is why I applied for this role at [employer].' Then stop and let them ask."
- Gap note: "If the gap is a few months, one sentence is enough. If it is longer, say what you did in it, such as study, projects or family."

**2. More important. New shared prompt: "Tell me about yourself."** (Our frame; no source sets one.)
- Frame (60 to 90 seconds): "Now: what you do and what you are best at, in one sentence. Before: two jobs or projects that led here, each with one result. Next: why this job, in one sentence. Do not retell the whole resume."

**3. More important. New shared prompt: "What is a weakness you are working on?"** (Our advice; the evidence in section 3 is only that the question is common.)
- What a strong answer shows: "A real weakness that matters a little for this job but is not its main skill." / "What you do about it, every week." / "One sign that it is getting better."
- Common weak patterns: "A strength in disguise, such as working too hard." / "A weakness in the main skill of the job." / "No plan to fix it."

**4. More important. A "why this employer" frame for the employer filter.**
- Text: "Answer in three sentences. 1. One thing this employer does that you care about, in its own words from its site. 2. One part of the posting that matches your work, with a result. 3. What you want to learn or build there."

**5. More important. Amazon's own guidance, added to the support page "how" list.**
- Text: "Amazon's interview loop page lists four parts of a full answer: the context, the task, your actions and the outcome. It says STAR is one way to tell it, not the only way. After an answer, you can pause and ask if the interviewer wants more detail. Use recent examples, and leave out confidential information. Each interviewer is assigned some of the principles and takes notes for the rest of the team, so tell a different story to each interviewer where you can."

**6. More important. A story coverage checklist at the top of the behavioral page.**
- Text: "For each question type below, write the label of the story you would tell. Leave it empty if you have none. An empty row is the next story to write." Rows: the 18 types in section 3, plus the family extras for the selected role (for example safety and procedure for the technician role).

**7. Less important. A support prompt for an angry customer** (support has only the shared p05 today).
- Prompt: "Tell me about a time a customer was angry about something you did not cause. What did you do first, and what did you do after the problem was fixed?"
- What a strong answer shows: "You listened before you explained." / "You said what you knew, what you did not know yet, and when they would hear from you." / "You fixed the cause, or made sure someone did." Common weak pattern: "Blaming another team in front of the customer."

**8. Less important. Add Google's data formula to Google's entry:** "Google suggests stating a result as: accomplished X, as measured by Y, by doing Z."

**9. Less important. Make p12 a shared career-change prompt for every role:** "Why do you want to move from building data systems to this kind of job?" with the frame from item 1, steps 3 to 5.

**10. Can skip. A Googleyness note on the Google entry:** "Google's current hiring pages do not use the word Googleyness. Prepare for what they do name: rubrics, open questions, ambiguity, working with people, and leadership." The same warning is already in the program manager guide.

### Gaps
- Items 2 and 3 follow common career advice. No primary source in this check prescribes a frame for them, so they are labeled as our advice.
- Placement on the pages (top of page, per prompt, or the subject pages) is a site design choice. It was not tested here.
