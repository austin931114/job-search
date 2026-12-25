# Fact check and missing topics: talks, recruiter and offer, online tests, interview rounds, employer cards (2026-12-24)

This report covers the areas talk, hire and screens, the interview rounds of all 22 jobs, and the 125 employer cards. Part 1 lists what is wrong. Part 2 lists what is missing. The texts were read at commit `1059107c`, and the line numbers were checked again at `3e676efe`. Paths start at `site/data/` unless they name another folder.

**Status, December 24, 2026:** the 33 errors of Part 1 are corrected (commit `6c58e64a`), and all 13 topics and the five small additions of Part 2 are on the site. "Done" at each gap says where. The two sentences without a source at the end of "Not confirmed" were corrected later that day. Everything else there stays open, because the pages refuse scripts. "Now", "On the site now" and "missing" show the state from before.

## Result

- **The facts hold up well.** 1,602 claims were compared with a source: 1,534 are right, 29 are not, and 39 could not be confirmed.
- **One piece of advice can cost an interview.** The site says to share no documents at the interview stage, and it calls a request for pictures of your ID a sign of a scam. Some employers now check a photo ID on camera when a video interview starts.
- **33 errors in all: 1 high, 8 medium, 24 low.** Two of the medium ones are commands and code that don't do what the text says.
- **No published interview step on an employer card is wrong in substance.** The cards have one wrong order, one wrong count and a few facts that have aged.
- **Three topics are missing that many candidates now need:** the interview in person, identity and camera checks in a video interview, and tools that store your whole AI session. Ten more would be useful.
- **The reported questions are covered.** Of 7,757 questions in the bank, all but 121 lead to an answer. 104 of the 121 are for software engineers: single design and coding tasks, single facts, or lines too vague to answer. The gaps are steps and rounds, not questions.

## Part 1: facts to correct

"Serious" says what happens if you use the text in a real process. High: it can end the process. Medium: you prepare for the wrong thing, or an interviewer notices. Low: a detail, a label or a link.

### High

**1. Showing ID before an offer** (`interview/hire-topics-4.js:249`, topic `hire#pii`)

- **Now, line 249:** in the row "Interview", the column "Don't share yet" says "Documents".
- **Now, line 258:** "**A copy of your passport or other ID before an offer.** An agency should not ask for one."
- **Now, `interview/hire-practice.js:75`:** "A request for ID images before an offer is also a scam warning sign."
- **Correct, line 249:** share "Your face on camera, and a photo ID held up to it if the employer's own page or address asks for that. Ask if you may cover everything except your name and photo, as Equinix allows." Don't share yet: "Pictures or copies of documents, and your Social Security number".
- **Correct, line 258:** keep the rule about copies, and add: "Showing an ID is something else. Some employers check it on camera when a video interview starts, or through a checking service such as CLEAR. That is normal when the request comes from the employer's own page or address."
- **Correct, quiz:** "A request to send a picture of your ID by email or chat before an offer is also a scam warning sign. Holding it up to the camera in a video interview is not."
- **Sources, postings (2026-12-24):** [BILL](https://www.bill.com/job?6284061004&gh_jid=6284061004), in all 41: "we may ask candidates to verify their identity at any stage", through CLEAR "or by showing a valid government-issued photo ID to a recruiter". [HubSpot](https://careers.hubspot.com/en/jobs/5990250?gh_jid=5990250), in all 33: CLEAR "during the hiring process". [Asana](https://www.asana.com/jobs/apply/8092044?gh_jid=8092044), in 112 of 118: "finalists for remote roles may be asked". They are 3 of 26 public job boards that I searched.
- **Sources, other:** [Equinix](https://careers.equinix.com/equinix-ai-guidance-for-candidates): "At the start of the interview, candidates will be asked to present a valid government-issued photo identification", and "Candidates may mask all information on the ID except for the name and photo". [Greenhouse on CLEAR](https://support.greenhouse.io/hc/en-us/articles/40497797083419-CLEAR-FAQ-for-candidates) (2026-10-30). [Staffing Industry Analysts](https://www.staffingindustry.com/news/global-daily-news/ai-job-scams-push-employers-into-digital-identity-checks) (2026-07-30): more than 40% of employers that hire temporary workers use identity checking software on applicants.
- **Serious:** high. Someone who follows the table refuses a normal step, and the interview can stop there. The site already disagrees with itself: `interview/hire-topics-1.js:117` and `interview/bi-topics-4.js:273` tell you to have your ID ready.
- **Leave as they are:** the lines that speak only of sending copies (`interview/hire-topics-2.js:256` and `:269`, `interview/hire-review.js:17`, `subjects.js:88`). They are right.

### Medium

**2. The sample loader lets bad rows in and names the wrong line** (`interview/dataeng-topics-4.js:347`, topic `dataeng#thload`)

- **Now, line 347:** `for line_no, row in enumerate(csv.DictReader(io.StringIO(text)), start=2):` and `amount = float(row["amount"])`
- **Now, line 342:** "I number the lines from 2, because line 1 is the header". Line 344 says "number lines from 2".
- **What happens:** after a blank line, or a line break inside quotes, the reject names line 3 when the bad row is on line 4. "nan" and "inf" pass as numbers and are loaded as clean rows.
- **Correct code:** `reader = csv.DictReader(io.StringIO(text))`, then `for row in reader:`, and store `reader.line_num`. After `float()`, add `if not math.isfinite(amount): return None, "amount is not a number"`, and import `math`.
- **Correct, line 342:** "and I take the line number from the reader (`line_num`), because a blank line or a line break inside quotes would throw off my own count". Line 344: "take the line from `reader.line_num`".
- **Checked:** both versions were run. The corrected one gives the same result for the test that the site prints. Sources: [csv](https://docs.python.org/3/library/csv.html), [float](https://docs.python.org/3/library/functions.html#float).
- **Serious:** medium. This is a model take-home about bad rows, and a reviewer will try exactly such rows.

**3. The command that takes secrets out of a log leaves some in** (`interview/incident-topics.js:604`, topic `incident#ai-work`, and the word Redaction in `t/aitools.js:108` and `:110`)

- **Now, line 604:** "Take out secrets with `sed -E 's/(authorization"?: ?"?(bearer|basic) )[^" ]+/\1[removed]/I' app.log`, then look for the rest with `grep -n -i -E 'token=|cookie|password|@'`."
- **Now, `t/aitools.js:110`:** "Search the result for `token=`, `cookie`, `password` and `@` before you pass it on."
- **What happens:** the command changes only the first match on a line, and skips `Authorization: Token`. The search doesn't show `"access_token"`, `x-api-key` or `aws_secret_access_key`. On 11 made-up lines, five secrets stayed without a warning.
- **Correct, line 604:** `sed -E 's/(authorization"?: ?"?(bearer|basic|token) )[^" ]+/\1[removed]/gI' app.log`, then `grep -n -i -E 'token|secret|api[-_]?key|authorization|cookie|passw|@'`, and read every line that it shows.
- **Correct, `t/aitools.js:110`:** "Search the result for `token`, `secret`, `key`, `authorization`, `cookie`, `passw` and `@`". Line 108 needs the same `sed` command.
- **Checked:** run with the `sed` and `grep` of macOS. With the corrected pair, every secret was removed or shown. Source for the `g`: [sed](https://pubs.opengroup.org/onlinepubs/9799919799/utilities/sed.html).
- **Serious:** medium. The topic is about not leaking customer data, and the reader would believe that the log is clean.

**4. HackerRank: an improvement that you don't submit again is lost** (`interview/oa-topics-1.js:453` and `:473`, topic `oa#hackerrank`)

- **Now, line 453:** "Code that was never run or submitted is not scored, and code that was run but not submitted is graded on its last run"
- **Now, line 473:** "Submit a plain, correct version early, then improve it. Each passed case counts on its own."
- **What is missing:** the rule changes after your first submission. From then on, HackerRank grades the last version that you submitted, even if you ran a better one later. The newest submission counts, not the best one. For CodeSignal the site teaches the opposite, so a reader will expect the same here.
- **Correct, line 453, add:** "Once you have submitted, the last submitted version is graded. A later edit counts only if you run it and submit it again."
- **Correct, line 473:** "Submit a plain, correct version early. Submit again after each improvement, but only when the sample cases pass, because the newest submission counts and not the best."
- **The same gap:** `interview/oa-review.js:8`, `q/oatests.js:794`, `research/39-online-assessments-and-screening-tests-2026-12-23.md:61`.
- **Sources:** HackerRank on [time-outs](https://candidatesupport.hackerrank.com/articles/3576626591-evaluation-of-a-question-during-test-time-out): "The last submitted code will be considered for evaluation", and on [changing an answer](https://candidatesupport.hackerrank.com/articles/5994519354-modifying-the-code-submissions-in-a-test): "the modified answer will not be considered". The two pages disagree about code that was only typed, so don't count on it.
- **Serious:** medium. A reader who follows the advice can improve the code, let the time run out, and be graded on the old version.

**5. An even pace in CodeSignal's general test** (`interview/oa-topics-1.js:422`, topic `oa#codesignal`)

- **Now, line 422:** "Hold to about 17 minutes a task, and move on when stuck." The same number stands in lines 260, 287 and 393, in `interview/oa-review.js:39` and in `q/oatests.js:542`.
- **Correct:** "Plan about 10 minutes for the first task, 15 for the second, and the rest for the two harder ones. Move on when stuck." In the table of line 260: "About 10, 15, 20 and 25 minutes".
- **Source:** [CodeSignal's paper on this test](https://discover.codesignal.com/rs/659-AFH-023/images/General-Coding-Framework-Technical-Research-Paper-CodeSignal.pdf) (2019, updated April 2023) expects 10, 15, 20 and 30 minutes, more than the 70 that you get.
- **Worth adding:** in the same paper, the first two tasks give about 396 of 600 points, the first three about 496, and all four 600.
- **Serious:** medium. With 17 minutes for each easy task, 36 are left for the two that need 50.

**6. Boomi's SQL test: two reports are mixed** (`interview/oa-topics-1.js:368`, topic `oa#others`)

- **Now, line 368:** "Boomi's card has older reports of a SQL test with 3 questions in 30 to 45 minutes", then "three SQL questions in 40 minutes". The second part stands again in lines 369 and 370.
- **Correct:** "Boomi's card has two older reports: a SQL test with 3 questions, with no time given (2024), and 30 to 45 minutes for 3 SQL and 3 easy programming questions (June 2023)." Then: "three SQL questions and three small Python tasks in 45 minutes".
- **Source:** candidate reports only, 2 reports, [June 2023](https://www.glassdoor.co.uk/Interview/Boomi-Interview-E2977934-RVW77791881.htm) and [2024](https://www.glassdoor.ca/Interview/Boomi-Interview-E2977934-RVW85258258.htm), read as search summaries. `career-data/interview-prep/boomi-data-engineer-i.md:33` keeps them apart.
- **Serious:** medium. The practice leaves out half of the longer test.

**7. Hilton's recorded video: the shorter deadline is missing** (`interview/oa-topics-1.js:353`, `:361` and `:374`, topic `oa#others`)

- **Now, line 353:** "Hilton: the video due within 7 days, in one report"
- **Now, line 361:** "Missing a deadline that starts when the link is sent: one Hilton report gave 7 days for the video." Line 374 says the same.
- **Correct:** "Hilton: a video due in about 3 days in several older reports, and in 7 days in one. Go by the date in your email, and record it within 3 days."
- **Source:** candidate reports only: several for other Hilton jobs, mostly from 2016, and 1 with 7 days (2023 to 2025). Hilton publishes no deadline that I could find. The cards and `guide/analyst.js:390` already say it this way.
- **Serious:** medium. A missed deadline ends the application before anybody speaks to you.

**8. Meta's AI rounds are no longer a trial** (`guide/ai-rounds.js:12`, row Meta, topic `ai-rnd`)

- **Now:** "A coding round with a built-in AI assistant, tried out since October 2025 in place of one of the two coding rounds on site: 60 minutes on a project with several files"
- **Correct:** "Many of Meta's interviews now have an AI assistant built into CoderPad, and you are expected to use it. Other AI tools are not allowed. For software engineers it takes the place of one of the two coding rounds on site (reported). Design interviews run in CoderPad too: you type the diagram as text, in Mermaid, with the same assistant."
- **Also:** nothing on the site shows a diagram typed as text ("Mermaid": no hits). Ten lines of practice are enough: `graph TD`, some boxes, the arrows between them, and a label on an arrow.
- **Source:** [Meta](https://www.metacareers.com/hiring-process/): "Candidates are expected to use this AI assistant", and "Design interviews will be conducted in CoderPad with Mermaid Markdown". No prep guide that I found mentions Mermaid yet.
- **Serious:** medium for software jobs. You would prepare a whiteboard drawing for a round in which you type. `guide/posting-skills.js:705` already has the coding part right.

**9. What Power Apps can hand over to a SharePoint list** (`guide/posting-skills.js:1042`, topic `psk-power`)

- **Now:** the column "Can be delegated, on sources that support it" lists "Filter, Search, LookUp, Sort, SortByColumns, First", "Simple comparisons, And, Or, Not, StartsWith, IsBlank" and "Sum, Average, Min, Max, CountRows".
- **What is wrong:** the question on this page is about a SharePoint list, and there the list is shorter.
- **Correct, add below the table:** "With a SharePoint list, only Filter, LookUp, Sort, SortByColumns, StartsWith, comparisons, And and Or are handed over. Not, IsBlank, Search, Sum, Average, Min, Max and CountRows are not. On a text column only 'equals' works."
- **Source:** [Microsoft](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-sharepoint-online), updated 2026-10-16: "Not won't delegate."
- **Serious:** medium. Someone who builds Power Apps on SharePoint will notice it. The short answer in line 996 is right.

### Low

An interviewer will hardly notice these. They are quick to correct.

**Online tests**

**10. Who disqualifies for AI use** (`interview/oa-topics-3.js:30` and `:64`, topic `oa#airules`)

- **Now, line 30:** "Twilio, Bold Orange and Micron disqualify people who break the rule."
- **Now, line 64:** "Where employers print a penalty it's disqualification, as at Twilio, Bold Orange and Micron"
- **Correct:** "Bold Orange removes people for any suspected AI use in an interview. Twilio says that help it did not allow may lead to disqualification. Micron disqualifies people who use AI to make up or misrepresent qualifications."
- **Sources:** [Twilio's policy](https://www.twilio.com/content/dam/twilio-com/global/en/company/jobs/candidate-assets/candidate-ai-responsible-use-policy.pdf), [Bold Orange](https://jobs.lever.co/bold-orange/187d856b-a86c-4cb9-9763-cefe867dc87c), [Micron](https://careers.micron.com/careers/job/44541908).

**11. HackerRank's replay** (`interview/oa-topics-1.js:454`, topic `oa#hackerrank`)

- **Now:** "Since April 2026 a replay records the whole screen"
- **Correct:** "Since April 2026 a replay records the full browser screen, not only one tab". `interview/oa-topics-3.js:78` has it right.
- **Source:** [HackerRank, April 2026](https://support.hackerrank.com/articles/4368819843-april-2026-release-notes).

**12. HackerRank's choice of AI models** (`interview/oa-topics-1.js:460`, topic `oa#hackerrank`)

- **Now:** "Since October 2026 they also choose which AI models are allowed."
- **Correct:** "Since October 2026 they can also choose, for live interviews, which AI models are allowed."
- **Source:** [HackerRank, October 2026](https://support.hackerrank.com/articles/9093711123-october-2026-release-notes).

**13. The wait before a pymetrics retake** (`interview/oa-topics-2.js:354`, topic `oa#games`; also `interview/oa-review.js:18`, `t/oatests.js:483` and `:772`)

- **Now:** "Prep sites report a wait of about 330 days before a pymetrics retake"
- **Correct:** "You can take the pymetrics games once in 330 days, and the same results are used when you apply to another employer that uses them in that time."
- **Source:** the [study](https://arxiv.org/html/2605.27371) that the site already links in this topic, instead of a prep site.

**14. Retaking a personality test** (`interview/oa-topics-2.js:308`, topic `oa#personality`)

- **Now:** "Real applicants who retook a personality test after a rejection barely changed: at most 5.2% improved on any scale [[hogan2007]]."
- **Correct, add after the second study:** "In that second study, people who took the test again raised their scores a lot, with many more extreme answers."
- **Source:** the abstract of [Landers and others, 2011](https://pubmed.ncbi.nlm.nih.gov/20718510/): "substantial increases in both test scores and rate of BER" (blatant extreme responding).

**15. The PI word list has no points** (`interview/oa-topics-2.js:332`, topic `oa#personality`)

- **Now:** "Picking too few, or nearly all of them, is how people lose points here."
- **Correct:** "There are no points to lose. You may pick 6 to 79 of the 86 words for each question. With very few or nearly all of them, the result says little about you."
- **Source:** [Predictive Index](https://docs.predictiveindex.com/en/articles/10579921-what-is-the-pi-behavioral-assessment).

**16. Fairfax County's exercise** (`interview/oa-topics-3.js:223`, topic `oa#countytest`)

- **Now:** "No candidate report on these exercises could be collected"
- **Correct:** "Reports on these exercises are rare: one from 2025 tells of a small data task before a Fairfax panel."
- **Source:** the site itself, `interview/bi-topics-4.js:373` and `interview/analytics-topics-4.js:224`. Candidate reports only, 1 report.

**17. Three test details without a base** (`interview/oa-topics-1.js:350` and `:354`, topic `oa#others`)

- **Now, line 350:** "Codility at Inovalon and Shift5". **Correct:** no report ties a platform to Shift5 (1 report, February 2020), and Inovalon's was for an internship, without a date.
- **Now, line 354:** "2 hours at Socure". **Correct:** "a project billed at 2 hours at Socure, for a data engineer in 2021 (1 report)".
- **Source:** the site's own notes, `research_notes/Employer cards Onebrief to vCluster review/shift5-revenue-operations-specialist.md:33` and `career-data/interview-prep/socure-data-scientist-ii-client-analysis.md:59`.

**Interview rounds**

**18. Capital One's Power Day** (`interview/se-topics-1.js:184` and `guide/analyst.js:390`)

- **Now:** "Capital One's Power Day has one or two behavioral interviews"
- **Correct:** "Capital One's Power Day has one or two job fit interviews for everybody, and for most jobs behavioral interviews as well." `interview/analytics-topics-4.js:193` has it right.
- **Source:** [Capital One](https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101). Job fit asks why this work, behavioral asks for stories.

**19. Freddie Mac's order** (`guide/analyst.js:390`)

- **Now:** "selection, offer and references. It says STAR is not formally used there but can help."
- **Correct:** "a reference check of the finalist, then the offer." The sentence about STAR is right, but it stands on [another page](https://careers.freddiemac.com/us/en/blogarticle/ask-the-talent-team-what-is-competency-based-interviewing).
- **Source:** [Freddie Mac](https://careers.freddiemac.com/us/en/blogarticle/understanding-freddie-macs-recruitment-process), changed 2026-03-09.

**20. Google's trial with Gemini** (`guide/ai-rounds.js:12`, row Google)

- **Now:** "A 2026 trial of a round with Gemini, for junior and mid-level jobs on some US teams"
- **Correct:** "Since 2026 Google tests a round with Gemini. It began with junior and mid-level jobs on some US teams, and had reached more parts of the company by October 2026. Ask whether your loop has it."
- **Source:** press, not Google: [letsdatascience.com](https://letsdatascience.com/news/google-tests-ai-fluency-in-engineering-interviews-ddacf941), 2026-10-20.

**21. The practical test in project controls** (`paths.js:665`, job `controls`)

- **Now:** "No candidate report of one was found; this comes from a recruiter guide and from test vendors."
- **Correct:** "Candidates describe a critical path network drawn by hand, a timed computer test of about 1.5 hours, a live Excel or cost sheet task, and a spoken case. A hands-on P6 test is known only from a recruiter guide and from test vendors." In this round, `plan` (critical path) should move from Less to More.
- **Source:** the repository's later note, `research_notes/Program and supply question bank/controls-dc-questions.md`, section 2. Candidate reports only, about 6, most without a date.

**22. Databricks' round lengths** (`guide/solutions-rounds.js:107`)

- **Now:** "**Recruiter:** 30 minutes at GitLab and Databricks."
- **Correct:** add "(Databricks: its guide of April 2025)" here and in the lines on the hiring manager and the demo. Its [page of today](https://www.databricks.com/company/careers/interview-prep) prints no lengths.

**23. Legrand does publish its interview steps** (`behavioral.js:2690`)

- **Now:** "It publishes no interview stages."
- **Correct:** "The page of the Legrand group names an HR interview, then an interview with the manager."
- **Source:** [Legrand](https://www.legrand.com/en/working-legrand/join-us/prepare-your-interview).

**Calls, offers and talks**

**24. Illinois is missing among the AI hiring laws** (`interview/hire-topics-1.js:36`, topic `hire#aiscreen`)

- **Now:** "**The rules depend on the place.** New York City requires a bias audit", then California, Colorado and Virginia.
- **Correct, add:** "Illinois: since January 1, 2026, an employer may not use AI that discriminates in hiring, and must give notice when it uses AI for such decisions. The law speaks of notice to employees. Rules proposed on December 18, 2026 would put a notice for applicants into the job posting, and they are not final. For a recorded video that AI analyzes, the employer needs your consent first, if the job is based in Illinois." `guide/gaps-health-risk.js:7635` has the 2026 law right.
- **Sources:** [Public Act 103-0804](https://www.ilga.gov/Documents/legislation/publicacts/103/103-0804.htm), [Duane Morris on the rules](https://www.duanemorris.com/alerts/illinois_proposes_rules_implementing_ai_notice_requirements_employers_1226.html), [Video Interview Act](https://www.ilga.gov/Legislation/ILCS/Articles?ActID=4015&ChapterID=68).

**25. The EEOC's guidance needs another source** (`interview/hire-topics-1.js:36`)

- **Now:** "But the EEOC took down its AI guidance in 2025 and says it will not bring disparate impact cases"
- **Correct:** the text is right. The link proves only the second half. Add [Cooley, February 21, 2025](https://www.cooley.com/news/insight/2025/2025-02-21-gone-but-not-forgotten-federal-laws-still-apply-despite-guidance-disappearance-act).

**26. "Tell me about yourself" has no fixed order** (`interview/hire-topics-1.js:85`, topic `hire#intro`)

- **Now:** "**Three parts, in this order.** Now: your most recent role and one result with its number."
- **Correct:** "**Three parts.** Now, before, next is one good order. Past, present, future works as well."
- **Source:** the page that it links, [Penn](https://careerservices.upenn.edu/blog/2026/04/02/how-to-answer-tell-me-about-yourself/): "Either way works."

**27. "Most candidates get vague"** (`interview/aieng-topics-5.js:67`; also `research/57-more-questions-ai-engineer-2026-12-23.md:107`)

- **Now:** "An interviewer writes that most candidates get vague by the second question [[n_redflags]]."
- **Correct:** "An interviewer writes that a candidate who only collected keywords gets vague by the second question."
- **Source:** [the same author's other article](https://alpeshnakrani.com/blog/ai-engineer-red-flags/), 2026-04-27. The linked one does not say it.

**28. The head of data who asks about the resume** (`interview/se-topics-1.js:112`, topic `se#manager`)

- **Now:** "It makes one head of data suspicious, and they ask about the resume line by line."
- **Correct:** "It makes one head of data suspicious. They mark points on it beforehand and ask for details about those."
- **Source:** an interview of August 10, 2026 in the newsletter that the site links ([list of posts](https://getthedataoffer.substack.com/archive)): "I'll highlight various things that I want to ask about beforehand".

**29. Four labels and links**

- `interview/support-topics-1.js:53`: "about 15 technical questions in 40 to 45 minutes" is right, but it stands in [part 3 of that series](https://newsletter.bigtechcareers.com/p/the-aws-technical-phone-interview-tam-role), not in the linked part 4. One candidate, 2025.
- `interview/bi-patterns.js:27`: the quote "define KPIs" should be "define key performance indicators (KPIs)", as [Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer) writes it.
- `q/tests-tools.js:620`: "In a thread about an AWS support interview" needs its date, 2021. `interview/support-sources.js:83` has it.
- `sites.js:133`: `"www.governmentjobs.com": "Fairfax County job site"` also labels links to Loudoun and Prince William County. Better: "GovernmentJobs.com (county and city jobs)".

**Employer cards.** Correct the card in `career-data/interview-prep/`, then run `node tools/card-digest.js`.

**30. Shopify's order** (`career-data/interview-prep/shopify-partner-solutions-architect.md:11`, `card/shopify-partner-solutions-architect.js:15`)

- **Now:** "an online assessment (a cognitive and personality test in 2025 and 2026 reports), a Life Story conversation about your career, a craft assessment, then craft interviews"
- **Correct:** "a Life Story conversation about your career, then an online assessment (a cognitive and personality test in 2025 and 2026 reports) and a craft assessment, then craft interviews". Only 1 candidate report, of January 2026, puts the assessment first.
- **Source:** [Shopify's posting](https://www.shopify.com/careers/partner-solutions-architect_f02c8627-ec22-4151-bc8c-6edb6b886539).

**31. Clipboard's other postings** (`career-data/interview-prep/clipboard-sales-operations-analyst.md:39`, `card/clipboard-sales-operations-analyst.js:80`)

- **Now:** "all 7 other postings with printed steps (Account Manager, Customer Success Manager, SDR Manager, Field SDR, Strategic WFM Analyst, Strategic Fixer and Counsel) start with a case study and end with a culture or executive talk"
- **Correct:** "at least 13 other postings print their steps. Nearly all start with a case study or an assessment, and most end with a culture or executive talk (2026-12-24)".
- **Source:** [Clipboard's job board](https://jobs.ashbyhq.com/clipboard), 31 postings.

**32. Microsoft's datacenters** (`career-data/interview-prep/microsoft-site-procurement-manager.md:82`)

- **Now:** "Microsoft manages cloud hardware in more than 300 datacenters (as of 2025-04; [5])"
- **Correct:** "Microsoft names more than 600 datacenters in 34 countries (2026-12-24)".
- **Source:** [Microsoft](https://datacenters.microsoft.com/).

**33. Two postings are gone**

- `career-data/interview-prep/affirm-analyst-risk-analytics.md:173` says "Still open on 2026-12-23", and `guide/analyst.js:390` describes the posting as open. On 2026-12-24 it was no longer on [Affirm's board](https://boards-api.greenhouse.io/v1/boards/affirm/jobs).
- `career-data/interview-prep/solera-health-client-success-manager.md` gives no status. [Solera's board](https://boards-api.greenhouse.io/v1/boards/solera/jobs) has no open job.

### Optional

- **Amazon's loop** (`interview/support-topics-1.js:52`, `guide/support.js:89`, `t/support-rounds.js:409`, `guide/dc-capacity.js:638`): "four to six interviews" is right by Amazon's guide of April 2025. Its [loop page](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop) says "two to seven people". Give both numbers.
- **Amazon's BI test** (`interview/bi-topics-4.js:278`): add from [Amazon's page](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer) that you have seven days, and that after a no you may apply again in six months.
- **LangChain's `create_agent`** (`interview/aieng-topics-6.js:71`, `interview/aieng-topics-8.js:462`): the linked overview does not name it. The key `lc_agents` does.
- **CodeSignal's customers** (`interview/oa-topics-1.js:400`): the key `cs_customers` leads to a [page](https://codesignal.com/customers/) that names neither Coinbase nor ElevenLabs. The keys `cb_blog` and `eleven_aced` are enough.
- **Federal contractors and disability** (`guide/gaps-data-biz.js:8680`): Section 503 does remain in effect, but [a rule of August 21, 2026](https://www.federalregister.gov/documents/2026/08/21/2026-17115/modifications-to-the-regulations-implementing-section-503-of-the-rehabilitation-act-of-1973-as) ended the question about disability and the target share of employees. It has applied since September 21, 2026.
- **Dead links on cards** (404 on 2026-12-24): Vervoe's hiring FAQ, Machinify "How we hire", an OVHcloud article, Honeycomb's blog, Hologram's "value of ownership", a Databento help page and Vantage's Ashburn page.

## Part 2: missing topics

How I looked: the plans of all 22 jobs were read against interview reports and postings of 2025 and 2026. For all 7,757 reported questions I checked whether they lead to an answer. Each gap below was searched on the site under several other names first.

### Must have

**Gap 1. The interview in person** (area hire, next to `hire#ask` and `support#r-path`)

- **Done:** the new question `hire#inperson`, in the new topic "The interview day: in person, or on camera" (`interview-day`), with two quiz questions. The questions for the recruiter now ask if a round is in person. In most plans for a recruiter call it stands in set 7 to 12. The evidence is in note 42.
- **On the site now:** "in person" appears as a format, and `interview/oa-topics-3.js:33` says that such rounds are back. Nothing says what to do there. Searched: in person, on site, whiteboard, what to wear, travel, arrive, lunch, photo ID.
- **Evidence, employers:** [Amazon](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop) ("Your interview may be remote or in person"), [Salesforce](https://www.salesforce.com/company/careers/culture/how-we-hire/) (one at an office before any offer), [Datadog](https://careers.datadoghq.com/candidate-experience/) (one step), [Snowflake](https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview) (one coding interview), [Palantir](https://www.palantir.com/careers/getting-hired/) and [Booz Allen](https://www.boozallen.com/careers/candidate-resources.html) ("you'll need to bring a valid photo I.D.").
- **Evidence, surveys:** 39% of US hiring managers hold more interviews in person ([Greenhouse, 2025](https://www.greenhouse.com/newsroom/an-ai-trust-crisis-70-of-hiring-managers-trust-ai-to-make-faster-and-better-hiring-decisions-only-8-of-job-seekers-call-it-fair)). [Checkr](https://checkr.com/resources/articles/hiring-hoax-manager-survey-2026) (October 2026, 3,000 managers) sees "a broader shift toward in-person rounds". The question bank records questions and not places, so it says little: 8 of 7,757 rows name an on-site round, and 6 a whiteboard.
- **Text:** "Ask early whether a round is in person, and what happens in it. Amazon's can be either, and you may ask for a remote one. Come 15 minutes early, with a government photo ID and your own copy of your resume. Comfortable clothes are fine at Amazon and at Palantir. Plan a full day: the sessions can follow each other without a break, and lunch may be part of it. The questions are the same as on video, but there is no second screen, no AI and no page to read from. You may work at a whiteboard or on the company's laptop, so practice by hand while you talk: the path of a request, a small system, a 20-line script. If the employer pays for the trip, ask before you book. Microsoft, for example, wants the receipts within 30 days."
- **Checked:** Amazon's page on the loop, linked above, for the 15 minutes, the photo ID, the clothes and the lunch; Amazon on [asking for a remote interview](https://atoz.amazon/en-us/jobs/hiring-process/remote-interview), AWS recruiters on [the full day](https://aws.amazon.com/careers/life-at-aws-recruiters-share-7-logistical-preparation-tips-for-your-in-person-interview) and on [the whiteboard](https://aws.amazon.com/careers/life-at-aws-recruiters-share-10-ways-to-excel-in-your-aws-in-person-interview), [Microsoft's travel rules](https://careers.microsoft.com/us/en/travel-and-expense-policy), and [Allwork.Space](https://allwork.space/2026/09/employers-are-changing-job-interviews-to-catch-ai-cheating-from-camera-pans-to-hand-wave-tests/) on company laptops (press). AWS's page [How we hire](https://aws.amazon.com/careers/how-we-hire/) still says that these interviews are virtual, so ask.

**Gap 2. Identity and camera checks in a video interview** (area hire, next to `hire#pii` and `hire#intro`)

- **Done:** the new question `hire#idcheck`, in the same topic, with two quiz questions. The FBI's two notices for employers are a new source. The evidence is in note 42. This does not correct error 1.
- **On the site now:** ID checks are named for proctored tests, for one AI interviewer (`interview/oa-topics-2.js:510`) and for Booz Allen. For a normal video interview, the rule says the opposite (error 1). Searched: photo ID, camera on, virtual or blurred background, wave a hand, pan the camera, identity verification.
- **Evidence:** BILL, HubSpot, Asana, Equinix, Greenhouse with CLEAR, and the 40% figure, all linked at error 1. [Entrepreneur](https://www.entrepreneur.com/business-news/hiring-managers-are-going-to-extremes-to-weed-out-fake-ai-applicants-wave-your-hand-in-front-of-your-face) (2026-09-01) on the hand and the camera. [KORE1](https://www.kore1.com/wp-content/uploads/2026/11/contractor-identity-verification-checklist-kore1.pdf), a staffing firm, prints a checklist for clients (November 2026).
- **Text:** "Expect to keep the camera on for the whole call, without a virtual or blurred background. At the start they may ask you to hold a photo ID to the camera, to wave a hand in front of your face, or to turn the camera around the room. This is a check against fake applicants, and not a sign that they doubt you. Ask if you may cover everything on the ID except your name and photo. Equinix allows that. Some employers send a link to a checking service instead, such as CLEAR. In Greenhouse you have 14 days for it, and you may decline and ask the recruiter what happens then. First make sure that the request is real: it comes from the employer's own address, and the careers page or the recruiter confirms it. Never send a picture of your ID by email, text or chat, and never give your Social Security number at this stage."
- **Checked:** Equinix's and Greenhouse's own pages. The hand and the camera come from the press and from KORE1.

**Gap 3. Your AI session and your screen are part of what they grade** (area screens, `coding#airound`, with a line in `oa#disclose` and `se#takehome`)

- **Done:** the new question `coding#aisession`, in the topic "Coding rounds that allow an AI assistant", with two quiz questions, and one line each in `oa#disclose` and `se#takehome`. Six reported questions lead to it. The evidence is in note 46.
- **On the site now:** `coding#airound` says how to work with the tool. That the session is stored stands only at CoderPad (`interview/oa-topics-1.js:548`). Searched: transcript, keystroke, prompt log, entire desktop, own setup, empty repo.
- **Evidence, test vendors:** [Codility](https://www.codility.com/candidates/) ("When AI is allowed, every prompt and response is saved for the hiring team to review"), [HackerRank](https://support.hackerrank.com/articles/9093711123-october-2026-release-notes) (October 2026: grades how you use the AI, and lets a live interviewer see the "entire desktop"), [Coderbyte](https://help.coderbyte.com/knowledge/ai-fluency).
- **Evidence, employers:** [AngelList](https://blog.angellist.com/the-interview-that-ships-to-production) ("We record the ai chat alongside every keystroke"), [Rootly](https://rootly.com/blog/re-thinking-candidates-take-homes-in-the-ai-era-transcripts-over-code) ("Include your AI session transcripts in the repo"), [WorkOS](https://github.com/workos/se-live-interview) (60 minutes in your own editor), and Shopify, as [a prep site](https://www.hellointerview.com/blog/shopify-ai-enabled-coding) tells it. Candidate reports, one each: Coinbase and Intuit (2026) grade how you work with the AI, and Ramp (2026) has you code on your own computer.
- **Text:** "Where AI is allowed, your conversation with it is often part of what you hand in. So write each prompt as if a colleague will read it. Break the task into steps, say what you reject and why, and run a check after each change. Don't paste the whole task in one prompt. In a take-home, save the log from the first minute. If nobody mentions it, ask. In a live round you may work in your own editor, with your screen shared. The day before, open an empty project in your main language, run one test, and sign in to your AI tool. Close mail, chat and every file with a password, turn notifications off, and make the font bigger."
- **Checked:** each page above. WorkOS wants the setup done before the call, in at most 15 minutes, and does not score a failed setup.

### Useful

**Gap 4. An AI interviewer that also gives you a task** (area screens, `oa#aiint`)

- **Done:** the new question `oa#aitask`, with one quiz question. It is in the topic "CodeSignal and HackerRank" and not beside `oa#aiint`: one report would have pulled it into the short plans of jobs without code. "Recorded video and AI interviewers" links to it. The evidence is in note 39.
- **On the site now:** `oa#aiint` covers the talk with HackerRank's Chakra, and no task.
- **Text:** "Chakra can ask about your experience, give you a task, and then talk with you about your solution. In a coding question you get no AI help. Ask first about anything unclear, because Start Solving starts the clock, and after you submit you can't change the code. In a repository question you work in a small project with an AI assistant: ask for a plan, check it, then change one part at a time. Your microphone is off while the editor is open, so switch it on to ask."
- **Sources:** [TechCrunch](https://techcrunch.com/2026/10/05/hackerranks-ai-interviewer-offers-a-glimpse-into-what-job-interviews-could-become/) (2026-10-05), HackerRank on [coding](https://candidatesupport.hackerrank.com/articles/1957896999-attempt-a-coding-question-in-chakra), [repository questions](https://candidatesupport.hackerrank.com/articles/1747930083-attempt-a-code-repository-question-in-chakra) and [the microphone](https://candidatesupport.hackerrank.com/articles/1458381865-frequently-asked-questions). It offers [practice interviews](https://www.hackerrank.com/chakra). Candidate reports: 1 with a task, on another platform (2026).

**Gap 5. AI skills tests for jobs without code** (area screens, `oa#airules` or `support#y-ai`)

- **Done:** the new question `oa#aiskills`, in the topic "Work style surveys, simulations and games", with one quiz question. The evidence is in note 39.
- **On the site now:** the spoken question "How do you use AI?" is covered. A timed task with a built-in assistant is not. Searched: AI literacy, AI fluency, AI skills test.
- **Text:** "Some tests check how you work with an AI assistant, also for sales, customer success, support and operations. You get a work task, files with the facts, and an assistant. They look at the result and at how you got there. Read the files yourself first. Write down what the answer must contain, ask for a draft, then compare every number, name and promise with the files. CodeSignal's tests take 20 to 30 minutes. SHL has a free one to practice with, up to an hour."
- **Sources:** [CodeSignal](https://codesignal.com/newsroom/press-releases/codesignals-ai-literacy-assessments-measure-effectiveness-of-ai-skills-across-the-workforce/) (2026-07-14) and its [test lengths](https://codesignal.com/agentic-assessments/), [Codility](https://www.codility.com/platform/business/screen/), [Zapier](https://zapier.com/blog/raising-ai-fluency-bar-in-hiring/) (measures it at four points of its process), [SHL's practice test](https://www.shl.com/shldirect/en/practice-tests/). No report from a candidate for such a job was found.

**Gap 6. Applying again, and to several jobs at one employer** (area hire, `hire#follow`)

- **Done:** the new question `hire#again`, in the topic "Your questions at the end, and the follow-up", with one quiz question. Amazon's six months are new there. The evidence is in note 42.
- **On the site now:** only the waiting times of test vendors.
- **Text:** "Rules differ, and some employers print them. Google takes up to three applications in any 30 days, and you wait 90 days before you apply for the same job again. Capital One takes up to 5 active applications in the US. GitLab waits six months for the same position, or less if you have gained the skill that was missing. So choose your best two or three matches first. After a no, ask the recruiter when you may apply again, and whether that holds for other teams. When you come back, say in one sentence what has changed."
- **Sources:** [Google](https://support.google.com/googlecareers/answer/6095391?hl=en), [Capital One](https://www.capitalonecareers.com/faq/), [GitLab](https://handbook.gitlab.com/handbook/hiring/candidate-faq/). For Meta and Microsoft I found only forum posts.

**Gap 7. After the last round: who decides, which team, which level** (area hire, `hire#timeline`)

- **Done:** the new question `hire#decide`, in the topic "From the offer to your first day", with one quiz question. The evidence is in note 42.
- **On the site now:** nothing on a hiring committee. Team matching stands on one employer card, and a lower level in one deep note (`interview/support-topics-3.js:428`).
- **Text:** "At some large employers, a yes in the interviews is not yet an offer. At Google, prep guides say, senior people from other teams read the ratings, and then you are matched with a team. That often takes four to six weeks. At Meta the match comes before the offer: short talks with managers, and both sides must agree. The level can change too. Ask the recruiter who decides, whether the job is tied to one team, and which level you are considered for. Keep your other applications going until you have the offer in writing."
- **Sources:** prep guides and candidate reports only. [Prepfully on Google](https://prepfully.com/interview-guides/google-site-reliability-engineer.md), [interviewing.io on Meta](https://interviewing.io/guides/hiring-process/meta-facebook), and 2 reports of 2025: [Google](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4), and [Meta](https://reliabilitywhisperer.substack.com/p/2025-meta-from-prep-to-offer-my-meta), where the level dropped by one after the phone screen. No page of Google or Meta on this could be read.

**Gap 8. An offer that depends on a contract award** (area hire, `hire#timeline`, word `contingent-offer`)

- **Done:** the new question `hire#award`, in the same topic, with one quiz question and a sentence at the word "Contingent offer". The evidence is in note 42.
- **On the site now:** "contingent" always means a background check or a clearance.
- **Text:** "At federal contractors an offer can also depend on a contract. Contingent on award means that the company has bid for the work, and the job exists only if it wins. Ask in writing what makes the offer firm, whether the contract is already held and funded, and what happens if the date moves. If they want your name in a proposal, look for a clause that keeps you out of a competitor's bid. Keep applying, and resign only when you have a firm offer with a start date."
- **Sources:** a [Leidos posting](https://leidos.wd5.myworkdayjobs.com/External/job/Huntsville-AL/Missile-Systems-Engineer-Intern_R-00199701) of 2026-12-21 ("contingent upon award"), [USFCR](https://blogs.usfcr.com/contingent-job-offers-government-contracting) (2026-08-03: "Do not resign on a contingent offer alone"), [CyberSecJobs](https://cybersecjobs.com/spotting-contingent-and-funded-roles-in-cyber-job-ads/) (2026-10-26), [Military Transition Toolkit](https://www.militarytransitiontoolkit.com/blog/contingent-offers-government-contracting-guide) (2026-09-10).

**Gap 9. A pay range that depends on where you live** (area hire, `hire#expect` or `hire#paylaw`)

- **Done:** the new question `hire#payzone`, in the topic "The pay question, Virginia's pay law and market pay", with one quiz question. The evidence is in note 42.
- **On the site now:** nothing. Searched: pay zone, geographic pay, location-based pay, cost of living, where you live.
- **Text:** "A remote job can print one wide range, or one range for each zone. Your home address decides which one is yours, so the top may belong to San Francisco or New York. Databricks puts Virginia in the second of its four zones. Toast goes by your zip code. Before you name a number, ask: 'Which range applies to where I live?' Ask also what happens to your pay if you move. In Virginia, a posting for several places must show the range for each of them. And look for a line that the job is not open in some zones."
- **Sources:** [Databricks' map](https://www.databricks.com/sites/default/files/2024-08/us-pay-zone-mapping.pdf) (2024), [Toast](https://careers.toasttab.com/us-pay-zones), [Samsara](https://www.samsara.com/company/careers/roles/8162034?gh_jid=8162034) ("may be narrower than the full range displayed"), [Dropbox](https://jobs.dropbox.com/listing/8487913?gh_jid=8487913) ("This role is not available in Zone 1"), [Virginia's fact sheet](https://doli.virginia.gov/fact-sheet-pay-transparency-salary-history-ban/). I counted 12 public job boards on 2026-12-24: 5 of them tie pay to the place. They are not a fair sample.

**Gap 10. The voluntary questions at the end of an application** (area hire, `hire#illegal`)

- **Done:** two paragraphs and a follow-up question at the end of `hire#illegal`, with one quiz question. The evidence is in note 42.
- **On the site now:** nothing for candidates. Searched: self-identification, veteran, disability form, race, voluntary question.
- **Text:** "Many applications end with questions about race, gender, veteran status and sometimes disability. They are voluntary, and one of the choices is not to answer. The federal rule for government contractors says that refusing must not lead to worse treatment. The government's own disability form ended on September 21, 2026, but some employers still ask in a survey of their own. If you need an accommodation, this is not the place for it: write to the recruiter."
- **Sources:** [Labor Department](https://www.dol.gov/agencies/ofccp/self-id-forms) ("the self-identification form is discontinued, effective September 21, 2026"), [41 CFR 60-300.42](https://www.law.cornell.edu/cfr/text/41/60-300.42), [EEOC](https://www.eeoc.gov/pre-employment-inquiries-and-race). I counted the forms of 28 employers on 2026-12-24: 26 ask about race or gender, 25 about veteran status and 6 about a disability. All 164 questions offer a choice not to answer.

**Gap 11. Situational judgment tests, by their name** (area screens, `se#assessment` or `oa#hirevue`)

- **Done:** the new question `oa#sjt`, in the topic "Work style surveys, simulations and games", with two quiz questions, and a row in `se#assessment`. The evidence is in note 39.
- **On the site now:** the kind of task is there, the name is not. "Situational judgment" and "SJT": no hits.
- **Text:** "A situational judgment test shows you a moment at work and a list of reactions. Read the question before the story, because it changes: what you would do, which reaction is best, or which you are most and least likely to choose. Job experts have rated the reactions. Look for the one that solves the problem and keeps the right people informed. In HireVue's simulations you act the answer out. Don't say 'I would tell her that I understand.' Say the words themselves."
- **Sources:** [OPM](https://www.opm.gov/policy-data-oversight/assessment-and-selection/other-assessment-methods/situational-judgment-tests/), [HireVue](https://www.hirevue.com/candidates/faq) ("you'll act out your response, rather than explain it"), [SHL's practice test](https://www.shl.com/shldirect/en/practice-tests/). No candidate report uses the name.

**Gap 12. References by online survey** (area hire, `hire#checks`)

- **Done:** two paragraphs, a step and a follow-up question at the end of `hire#checks`, with one quiz question. The evidence is in note 42.
- **On the site now:** references are people who get a call. SkillSurvey and Crosschq: no hits.
- **Text:** "Some employers send your references an online form instead of calling. You enter three to five people with their email addresses, among them one or two former managers. The employer sees a summary and not each person's answers. Tell your references that an email from SkillSurvey or Crosschq is coming, and ask them to look in the spam folder."
- **Sources:** [State of Wisconsin](https://dpm.wi.gov/Documents/BMRS/Selection%20Tools/SkillSurvey%20-%20Recruiter%20FAQs.pdf) (three references, two of them supervisors), [University of Missouri-St. Louis](https://www.umsl.edu/services/hrs/managers/reference-checking.html) (five), [Crosschq](https://www.crosschq.com/press/advanced-fraud-prevention-ai-fluency-modules-in-360-reference-checking) (2026-04-22). No page says how common it is.

**Gap 13. A short video about your take-home** (area screens, `se#takehome`)

- **Done:** the new question `oa#thvideo`, in the topic "Take-home work and trial days", with one quiz question. Three reported questions lead to it. The evidence is in note 39.
- **On the site now:** Loom is named for one job, and nothing says how to make such a video.
- **Text:** "Some take-homes end with a video of about 5 minutes. Show the app working in the first half minute. Then open the one or two files that matter, and explain one choice in each. Name one thing that is still missing. Write down five points and not a script. Before you record, close other windows and check that no key and no customer name is on the screen."
- **Sources:** [Rootly](https://rootly.com/blog/re-thinking-candidates-take-homes-in-the-ai-era-transcripts-over-code) (under 5 minutes), and 2 candidate reports of 2026.

### Small additions, one or two sentences each

- **`oa#hackerrank`:** logging out ends the attempt at once. After a lost connection you can come back, but [the clock goes on](https://candidatesupport.hackerrank.com/articles/2859650598-frequently-asked-questions-during-the-test). **Done,** under "They ask next".
- **`oa#pace`:** which version counts. HackerRank takes the latest submission, and Chakra the first. CodeSignal takes the best one, as the site says (seen in search summaries only). **Done,** under "They ask next".
- **`oa#airules`:** some postings hide a line for machines. Tines does so in white letters ([Business Insider Japan](https://www.businessinsider.jp/article/2612-ai-job-application-hidden-message/), 2026-12-08). Read the posting yourself before you paste it into an AI tool. **Done,** at the end of "More detail".
- **Job `ie`:** engineers at chip makers report a talk of 15 to 25 minutes about their own work. Link `se#present` in the plan. Candidate reports only, seen as search summaries. **Done:** the plan has the round "A talk about your own work". **Corrected:** a second search found talks from 15 minutes to an hour, and reports from 2026.
- **`dct-hire`:** one report (January 2026, seen as a search summary) tells of 1.5 hours at the data center, with a short tour. Ask which ID you need at the gate and what to wear. **Done:** a row for DataBank, and the follow-up "What if the interview is at the data center itself?"

The evidence for the first three is in `39-online-assessments-and-screening-tests-2026-12-23.md`. For the last two, read on December 24, 2026 (Glassdoor only as search summaries):

| What the site says | Evidence |
|---|---|
| Micron: industrial engineers name a presentation too | [Glassdoor](https://www.glassdoor.com/Interview/Micron-Technology-Industrial-Engineer-Interview-Questions-EI_IE1648.0,17_KO18,37.htm), 13 interviews: 15.38% of the steps |
| Most reports are from process engineers | Lam Research: 25 minutes; [30 minutes, then 15 to 20 of questions](https://www.glassdoor.com/Interview/Lam-Research-Process-Engineer-Interview-Questions-EI_IE1582.0,12_KO13,29.htm) in each of two panels; 30 minutes about a PhD; one hour with the questions. Micron: 15 minutes, asked for a day ahead; [45 minutes](https://www.glassdoor.com/Interview/Micron-Technology-Process-Development-Engineer-Interview-Questions-EI_IE1648.0,17_KO18,46.htm), older; one hour. IBM: 50 minutes. [Intel](https://www.glassdoor.com/Interview/Intel-Corporation-Process-Engineer-Portland-Interview-Questions-EI_IE1519.0,17_KO18,34_IL.35,43_IM700.htm): 14% of the steps in 468 interviews |
| Other engineers report it too | [Lam Research, a software engineer, July 2026](https://prachub.com/interview-experiences/lam-research-software-engineer-interview-code-analysis-project-presentation-and-a-director-round-341af46ffb) (read): "included a presentation about my projects" |
| So ask if there is one | [Intel, an industrial engineer in Phoenix, September 2025](https://www.glassdoor.com/Interview/Intel-Corporation-Industrial-Engineer-Interview-Questions-EI_IE1519.0,17_KO18,37.htm): no presentation |
| DataBank: 1.5 hours with the site manager and a lead technician, the resume, technical questions, a short tour | [Glassdoor](https://www.glassdoor.com/Interview/DataBank-Holdings-Interview-Questions-E863987.htm): Eagan, Minnesota, January 2026, with an offer. Of the 2026 reports that we found, only this one describes a tour |
| Equinix: a photo ID, and permission for photos | [Data center tours](https://docs.equinix.com/visiting-an-ibx/ecp-data-center-tours) (read): "All attendees must show a government-issued photo ID to enter an IBX", "If you plan to take photos or videos during the tour, you must request permission first" |
| C Spire: no shorts, no open sandals | [Rules for visitors, October 2025 (PDF)](https://www.cspire.com/content/dam/final/documents/terms-and-conditions/CSB_DataCenterRulesandRegulationsDocumentation_202510.pdf) (read): "shorts and open-toe sandals are not allowed" |

### Skip

- **"What would you do if...?" as a kind of question.** `hire#honest` has four steps for any made-up case.
- **Your own notes in an interview.** `support#r-path` already tells you to ask. Printed rules are rare: California's state exams forbid them.
- **Amazon's Candid Chat.** [Amazon](https://atoz.amazon/en-us/jobs/hiring-process/candid-chats) says that it has no effect on the decision.
- **A silent second interviewer, an NDA before the interview, ghost jobs, a counteroffer.** 0 to 2 reports each, and nothing changes for you.
- **An interview with the client after a staffing agency, group interviews, hiring events.** `hire#agencycall` and `hire#split` cover them, and no recent reports were found.
- **Reviewing a design document.** 2 reports of 2026, both for software engineers.
- **More test names** (Byteboard, Coderbyte, TestDome, Wonscore, Caliper, Berke, Plum, DISC), **typing tests, tests of spoken English.** 0 reports in the bank. The site covers the formats.

### Looked like gaps, but the site has them

AI-assisted coding, debugging code that you did not write, reviewing AI code, the trial day, the panel talk, the spreadsheet case, written exercises, references before the offer, calls behind your back, the mock customer call, live SQL, shifts, AI interviewers and note takers, recording, accommodations, exploding offers, relocation, credit and drug checks, and fake recruiters.

I also asked the site's own plan engine. The talk about your own project is in set 1 of the technical round for data scientists. The critical path is in set 1 for project controls, and Amazon's work style survey is in set 2 of the test plan for data center technicians.

## Not confirmed

None of these is shown to be wrong. The page is blocked, gone, or needs a login. A second try on December 24, 2026 opened two of them. The help centers of CodeSignal, Karat, TestGorilla and Vervoe, Coinbase's blog and Eaton's page refused again.

| What | Where | What I could see |
|---|---|---|
| CodeSignal: 3 attempts in 180 days, score bands, best submission counts, data tests, face photo and ID | `oa#codesignal`, quiz oat-11 to oat-13, words `proctoring` and `suspicion-score` | Its help center blocks readers. Search summaries agree on the attempts and on the top and low bands |
| Karat: languages, 50 minutes on the project, how it scores | `oa#karat`, quiz oat-19 | Help center blocked. A search summary agrees on the languages |
| TestGorilla: 0% for code that times out, a picture every 15 seconds, one screen, a skip counts as wrong | `oa#testgorilla`, quiz oat-18 | Help center blocked. Search summaries agree on the first three |
| Vervoe: 4 days to finish, 180 days before a new try, one try per email address | `oa#vervoe`, quiz oat-37 and oat-38 | Help center blocked. A search summary agrees |
| Coinbase: 30 minutes of cognitive and culture tests, AI at every stage since March 2026 | `oa#likely`, `ai-rnd` | Its blog blocks readers. Search summaries agree |
| Arlington County: a person reads every application | `oa#county` | **Confirmed** in a second try: "every application is reviewed by a member of our team, not an algorithm" ([county page](https://www.arlingtonva.us/Government/Careers)) |
| Eaton's five steps and six attributes, Navy Federal's STAR and FAQ pages | `pm-hiring`, `se#stories` | Blocked, or empty without scripts |
| Appian's page on interviews | `ai-rnd` | **Confirmed** in a second try: the [page](https://careers.appian.com/blog/talent-acquisition/experienced-hire-interviewing-at-appian-what-to-expect-and-how-to-succeed) opens and says what the site says |
| Test lengths from prep sites: Honeycomb, Dataiku, the 45 minutes of the Excel 2010 test | `oa#worktask`, `oa#excel` | Not on a page that opens |
| Candidate reports on Glassdoor, PracHub, Taro and similar sites (Mistral 4, Palantir's 105-minute test 1, Capital One's AI round 1, Hilton's video times 1) | `coding#airound`, `se#assessment`, `one-way-video` | Blocked. The site labels them as candidate reports |
| 25 of 153 names of company values: Coinbase 10, Schneider Electric 6, Hines 3, Google 2, Navy Federal 2, Cisco 1, Eaton 1 | `behavioral.js` | Page blocked, or the name is no longer on it |

Two of CodeSignal's rules matter most: the best submission counts, and 3 attempts in 180 days. Anyone can check them in a normal browser.

Two sentences have no source. `interview/hire-topics-1.js:147`: "by recruiters' accounts the manager's view often carries the most weight". `interview/hire-topics-1.js:71`: "No study measures the best length" (better: "I found no study").

## What was checked

- **1,602 claims** on the site, compared by three researchers with a page, a posting or a research note on 2026-12-24. 1,534 are right, 29 are not, and 39 could not be confirmed. The 29 are among the errors and optional points above. The other errors come from the check of the employer cards, which this count leaves out.
- **All 153 texts** of the three areas, the interview rounds of all 22 jobs, and more than 200 quiz questions. No marked quiz answer is wrong. For 8 of them the source page is blocked.
- **Texts changed after `research/62-answer-review-2026-12-23.md`** came first, then the facts that change.
- **125 employer cards.** 113 of the 125 postings could be read: pay and closing dates agree with all of them. The published steps of about 40 employers were read again. Of 1,898 cited links, 1,436 opened. For 3,378 of 7,033 cited sentences all sources could be read, and a script compared their numbers and quotes. It flagged 125 sentences, nearly all of them false alarms.
- **153 names of company values** of 30 employers: 122 stand on the employer's page, and 6 are marked on the site as taken down.
- **Code:** the loader, the redaction command, and one of the four log exercises in `sup-labs` were run. All numbers that this exercise prints are right.
- **Missing topics:** all 7,757 reported questions. 121 lead to no answer: 102 technical, 13 from final rounds and 6 from recruiter calls. Two scenarios come up twice: many wrong deliveries while your manager is away, and a design document to review.
- I opened the sources of every high and medium error and of every gap myself. The exceptions are the Glassdoor reports on Boomi and Hilton, which I saw only as search summaries.

## What was not checked

- **The cards, sentence by sentence.** The script compares numbers and quotes, not the meaning. 3,655 cited sentences have at least one source that did not open.
- **12 postings:** 7 are no longer listed, and 5 pages could not be read.
- **Glassdoor, Blind, PracHub and Taro.** They block readers, so I saw their reports only as search summaries.
- **Test questions.** I looked at rules, formats and timing only, and collected no questions of a real test.
- **Counts of candidate reports** in the guide for data center technicians. They come from search summaries, and nobody can repeat them.
- **Whether each reported question leads to the best answer.** I checked that a link exists, not each pair.
- **Two counts of Fairfax postings** ("67 of 71" and "21 of", `interview/oa-topics-3.js:213`), and the open points at the end of `research/39-online-assessments-and-screening-tests-2026-12-23.md`.
- **The other areas of the site.** Reports 63, 64 and 66 cover some of them.

## The 10 most important fixes

All ten are done since December 24, 2026. Numbers 1, 3 to 5 and 7 to 9 are in commit `6c58e64a`.

1. **`interview/hire-topics-4.js:249` and `:258`, `interview/hire-practice.js:75`:** allow a photo ID on camera, and keep the rule against sending copies. Done: the text on identity and camera checks (gap 2).
2. Done: **new text in the area hire: the interview in person** (gap 1).
3. **`interview/oa-topics-1.js:453` and `:473`:** on HackerRank, submit again after each improvement.
4. **`interview/oa-topics-1.js:353`, `:361`, `:368` and `:374`:** record Hilton's video within 3 days, and add three Python tasks to the practice for Boomi.
5. **`interview/oa-topics-1.js:260`, `:287`, `:393` and `:422`:** 10, 15 and then the rest, instead of 17 minutes for each CodeSignal task.
6. Done: **new text beside `coding#airound`: your AI session and your screen are part of what they grade** (gap 3).
7. **`guide/ai-rounds.js:12`:** Meta's AI assistant is standard, and design interviews use typed diagrams.
8. **`interview/incident-topics.js:604` and `t/aitools.js:108` and `:110`:** the corrected command and search words for secrets in a log.
9. **`interview/dataeng-topics-4.js:342`, `:344` and `:347`:** the reader's line number, and a check for "nan" and "inf".
10. Done: **three new texts in the area hire:** applying again, team and level after the last round, and an offer that depends on a contract (gaps 6 to 8).

## Added 2026-12-24: interview steps that no source names

98 of the 695 steps on the employer cards have no source: no candidate and no page of the employer names them. They are on 48 of the 125 cards. My plan listed them like all the others, because it leaves out the words "not reported". Now it shows "Not reported" at each of them, and a line below the list says that such a step may not exist.

- **How a step gets the mark:** its Evidence cell is empty, begins with "none", "no" or "not reported", or only says "[inferred from JD]". The rule is `unreported` in `tools/card-digest.js`, and `tools/card-template.md` tells writers how to use it. 65 steps had such a cell.
- **35 cells were corrected first.** 34 of them named a source that doesn't have the step: a posting without a word about it, reports that don't mention it, or the interviews of another company. The other one is the opposite case: a report on another job at the same employer names the step, so it has no mark.
- **Checked:** every step that has no candidate report as its source, and every cell with a word of doubt, such as "inferred" or "other roles". The doubtful ones were compared with the rest of the card, the saved posting in `career-data/jds/` and the question banks.
- **Not checked:** the other steps that cite a candidate report. There was no new search on the web, so "Not reported" means that the sources of the cards, read by December 23, 2026, don't have the step.
