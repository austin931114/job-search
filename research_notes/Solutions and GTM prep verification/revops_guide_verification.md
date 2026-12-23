# Verification of the sales, revenue and GTM operations interview guide (draft)

Checked on 2026-12-23. This note checks the five draft files of the guide before it goes on the study site: revops-sources.js (64 sources), revops-topics-1.js and revops-topics-2.js (27 topics), revops-review.js (19 ideas and the method) and revops-practice.js (43 practice questions). It checks each cited claim against its source, the counts against our two count notes (coverage_sales_revops.md and section 6 of coverage_se_presales.md, both in this folder), the Salesforce, HubSpot and metric facts against Part 1 of the fact bank (revops_facts_and_salesops_check.md), the arithmetic, and every link.

How the pages were read. Employer postings on Ashby were read through Ashby's public posting API, and the other postings and pages (Y Combinator, Clipboard, Leidos, ClearanceJobs, the hiring vendor, Clay, Blind, Google, Shipley, the FAR, SAM.gov, USAspending.gov, Deltek, LeanData, RevenueHero, the GTM sites, Varicent and Forrester) with plain page fetches. developer.salesforce.com and Salesforce Help pages refuse automated fetches, so they were read in a browser. Where a claim matches Part 1 of the fact bank, it was checked for consistency with the fact bank only, and its source page was opened only to check the link. The three Glassdoor pages refused automated reads (HTTP 403); that was not worked around, and the claims behind them are marked Cannot verify. Only public pages were read. No take-home submission, assessment link or other candidate's work was searched for or opened.

Names used below. sources, review, topics-1, topics-2 and practice are the five files. "more 2" is the second item of a topic's more list, and the same for breaks and checks. Review ideas are numbered 1 to 19 in file order. Practice questions are numbered in file order within each level: E1 to E13, M1 to M21 and H1 to H9. S1 to S21, G1 to G8 and L1 to L4 are the IDs in the count note. Fact bank IDs such as PM-1 or DH-4 are in Part 1 of the fact bank.

## 1. Verification table

One row per claim or group of claims. Rows marked Correct need no change. Every other row has a fix in section 2.

| ID | File and topic id | Claim | Verdict | What the source says | Source link | Date checked |
|---|---|---|---|---|---|---|
| R-1 | review idea 1; topics-1 loop (what, table rows 1, 2 and 4, why) | 16 of 21 descriptions include a case, 9 of them take-homes; walkthrough 7 of 21; panel 4 of 21; senior leader 2 of 21; a timed test is rare; most descriptions come from search summaries of review sites | Correct | The count note gives the same numbers (case 16, take-home 9, walkthrough 7, panel 4, senior leader 2, timed test 1, all of 21). It marks 18 of the 21 as search summaries, because the Glassdoor pages could not be opened. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-2 | review ideas 2 and 3; review method table (walkthrough row); topics-1 loop (table row 3, more 1), walkthrough (what), ownership (what, why) | Clipboard prints its steps: application review for things you built, automated or owned; a take-home of about 2 hours with 48 hours to hand it in, on a fictional company with a mock website and a CRM, AI encouraged; a 30-minute walkthrough with a demo, your decisions and a small live change; 30 minutes with the manager on communication, ownership, judgment and ambiguity; for some, an executive talk, then references; the posting asks for someone comfortable being the last line of defense before changes reach production | Correct | The posting (published 2026-08-20, still live on 2026-12-23) prints these five steps with these lengths and contents, and its requirements carry the last-line-of-defense sentence the guide quotes. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| R-3 | review idea 4; topics-1 loop (more 4); topics-2 bottleneck (what) | Clipboard says people, not AI, read every case; it looks for ownership, clarity and judgment; there is rarely one right answer; show your work, explain trade-offs, state assumptions and note your questions | Correct | The blog post (5 February 2026) says all of this. The old URL now redirects to a new address and title (see Links). | https://www.clipboard.com/blog/our-philosophy-on-hiring | 2026-12-23 |
| R-4 | topics-1 loop (breaks 3) and walkthrough (why) | At Clipboard the manager round is "a scored round of its own", and the live change "is a scored step there" | Partly right | The posting lists both as published steps and says what each covers. It does not say how, or whether, either step is scored. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| R-5 | topics-1 loop (table row 5) | Timed SQL or Excel test: "1 of 21 [[g_linkedin]]" | Cannot verify | The number is ours: the count note gives 1 of 21 (S11, a LinkedIn report known only from a search summary: an SQL and Excel test with a one-hour window cut to 45 minutes). The cited Glassdoor page refuses automated reads (HTTP 403) and was not opened. Cite the count as well. | https://www.glassdoor.com/Interview/LinkedIn-Sales-Operations-Analyst-Interview-Questions-EI_IE34865.0,8_KO9,33.htm coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-6 | topics-1 loop (more 3) | Leidos reports, all for other jobs, describe panels of two to four people with questions about your resume, and none mentions a take-home [[g_leidos]] | Cannot verify | This matches the count note (L1 to L4: panels of two to four people, resume questions, no take-home). But the note says the search summary did not say which Glassdoor page held which report, and the cited page refuses automated reads (HTTP 403). Cite the count as well. | https://www.glassdoor.com/Interview/Leidos-Interview-E730545-RVW74547314.htm coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-7 | topics-1 loop (more 2) | Kin names interviews with recruiters, hiring managers and team members, and a skills assessment "if applicable", without saying what kind | Correct | The posting (published 2026-12-18) lists exactly these steps and gives no detail on the assessment. | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| R-8 | topics-1 kinds (what) | Most take-homes are an analysis: a file and a business question, answered in a few hours and then presented | Correct | The count note sums up the common take-home the same way: a small business data set plus a question, answered in a few hours and then defended in a call. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-9 | topics-1 kinds (table, row "What they grade") | Analysis: "One clear recommendation, backed by the data [[b_linkedin]]". Build: "Judgment and care with data, and how you checked the AI's work [[clip_hire]]" | Partly right | The Blind thread (September 2021) advises structure, thought process and a data mindset; it says nothing about one recommendation. The Clipboard blog names ownership, clarity and judgment; care with data and checking the AI's work come from the posting, not the blog. The count note words the analysis grade as a clear thesis backed by the data. | https://www.teamblind.com/post/linkedin-sales-strategy-and-operations-case-study-interview-7v3rarpn https://www.clipboard.com/blog/our-philosophy-on-hiring https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-10 | topics-1 kinds (why) | The build take-home is the one at Clipboard, "where it is published as the main step" | Partly right | The take-home is step 2 of the 5 published steps. The posting does not call it the main step. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| R-11 | topics-1 kinds (more 1) | "Other reports name about 6 hours, and one says 8 to 12 hours for thorough work" | Partly right | Only one report names about 6 hours (S19, an Excel and PowerPoint take-home). One other (S5) says 8 to 12 hours for thorough work. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-12 | topics-1 kinds (more 2); topics-2 dupes (why), bulk (why) | A hiring vendor publishes a small fictional CRM file with planted problems (a possible duplicate, a missing lead status, an owner change without a note, a routing case with no rule, an activity date before the created date, one approved exception) and asks for a dry-run change list, a test plan, a staged rollout and recovery limits | Correct | The Opus page (14 September 2026, updated 15 September) has an 11-record file with these planted issues, plus a missing company and a customer marked Open, and asks for exactly these four outputs and a short note to a sales VP. | https://hireopus.com/blog/revops-crm-change-control-work-sample/ | 2026-12-23 |
| R-13 | topics-1 kinds (more 3) | "No employer publishes a score sheet in what we read. The vendor above grades four things..." | Partly right | No employer rubric was found: right. The vendor rates the four points named at Strong, Adequate or Weak, but says the rubric is there to structure a conversation, not to produce a numeric score. | https://hireopus.com/blog/revops-crm-change-control-work-sample/ coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-14 | topics-1 walkthrough (why) | A walkthrough is in 7 of 21 descriptions; only Clipboard prints a live change; the minutes in the table are a suggestion, because Clipboard publishes no plan for the call | Correct | Count note: walkthrough 7 of 21, live change 1 of 21 (Clipboard). The posting gives 30 minutes and no split of the time. | coverage_sales_revops.md (this folder) https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| R-15 | topics-1 walkthrough (more 3) | A GTM recruiter's guide suggests asking which parts you wrote, which tools you used and why you designed it that way, and says that in live exercises an interviewer may change a fact partway | Correct | The guide (updated 27 August 2026) is written for employers by a firm that runs searches for GTM engineers. It says to hold a follow-up session on authorship, tool use and design choices after a take-home, and one of its live exercises has the interviewer stop the candidate and change one fact. | https://gtmengineersearch.com/gtm-engineer-case-study-interview/ | 2026-12-23 |
| R-16 | topics-1 ownership (why) | "A manager round is named in 3 of 21 descriptions, which under-counts it, because the reports focus on the case" | Partly right | The count note gives 3 of 21 for the hiring manager round with no remark on under-counting. It makes that remark only for the recruiter screen. The guide's reading is reasonable, but it is an inference. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-17 | topics-1 ownership (why, more 1) | Kin's values include acting like an owner; Clipboard asks for evidence of building, strong attention to detail, and an AI-native way of working where you know where AI can fail and how to check it | Correct | Kin lists acting like an owner among its values. Clipboard's requirements name evidence of building, strong attention to detail, and an AI-native working style that knows where AI can fail and how to verify its work. | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| R-18 | topics-1 ownership (more 2) | The site has a guide topic called Behavioral questions | Correct | The Solutions guide has a topic with that title (id stories), and this topic already links to se#t-stories. | site/data/interview/se-topics-1.js | 2026-12-23 |
| R-19 | review idea 11; topics-1 aiwork (what) | All three postings make AI part of the job: Clipboard (specs, prompts, supervising agents, checking output before production data), Kin (QA of AI agents, A/B tests of models, prompts or workflows), Leidos (ChatGPT and Claude among required skills) | Correct | Each posting says this. Leidos lists advanced proficiency in ChatGPT, Claude, Excel and PowerPoint as required. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| R-20 | topics-1 aiwork (why) | "in none of the 21 older candidate reports, which are mostly from before these postings" | Partly right | The 21 descriptions include the 3 postings (S1 to S3), so there are 18 candidate reports. The note's tool table gives AI as 0 in the report column. The dated reports are from June 2026 or earlier; the Clipboard and Kin postings are from August and December 2026. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-21 | topics-1 aiwork (more 1) | A guide on GTM case interviews rewards separating what the source says from what the model added, and marks down accuracy claims without labeled data | Correct | One live exercise is judged on whether the candidate keeps what the website showed apart from what the model filled in. Several exercises fault accuracy figures computed without labels, or against labels written after reading the output. | https://gtmengineersearch.com/gtm-engineer-case-study-interview/ | 2026-12-23 |
| R-22 | topics-1 aiwork (more 2) | "A/B tests of prompts need a clean test group and a control group, as Kin's posting says" | Partly right | Kin's posting asks for A/B tests with clean test and control "environments", not groups. (The count note also says groups.) | https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc | 2026-12-23 |
| R-23 | topics-1 aiwork (more 3), update (what, more 2) | Leidos speaks of "approved AI tools" and "responsible AI adoption"; it asks for weekly leadership updates, executive briefings and dashboards, and automated reporting; it calls them "5-15" updates without defining the term | Correct | The posting says all of this. It does not define "5-15". | https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| R-24 | review idea 16; topics-1 gtmloop (what, why) | In 8 printed GTM engineer loops: 7 have a take-home, a timed task or a multi-day trial, 6 include a founder, none has a mock discovery call or a product demo | Correct | The GTM count note gives the same numbers, and the eight postings, read again, agree: take-homes at Bluejay, lemlist, Lumana and Secfix; work trials at HUD, Weave and the post listed as Folsom AI (now Reason); Harper has neither. A founder or CEO is in the loop at Bluejay, Harper, lemlist, Reason, Secfix and Weave. | coverage_se_presales.md (this folder) | 2026-12-23 |
| R-25 | topics-1 gtmloop (table, founder row) | "Founder or senior leader: 6 [[gtmcount]]" and "15 to 60 minutes, often first: why this, and how fast you learn" | Partly right | The count note has 6 founder or CEO calls plus a VP at Lumana, so "senior leader" would make 7. The postings ask why you will succeed and why you should join (Bluejay) and check alignment with the mission and pace (Harper); none describes the founder call as a test of how fast you learn. "Often first" holds: first at Bluejay, Harper and Reason, second at Weave, fourth at lemlist, last at Secfix. | coverage_se_presales.md (this folder) https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer | 2026-12-23 |
| R-26 | topics-1 gtmloop (table, take-home row) | "From a few hours to 8 to 10 hours within a week [[secfix_job lemlist_job]]" | Partly right | The range is right, but "a few hours" is Bluejay's (paid, with a bounded prompt), which is not cited. Secfix gives about 8 to 10 hours with 7 days to hand in; lemlist a 48-hour use case; Lumana 3 business days. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76 https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c | 2026-12-23 |
| R-27 | topics-1 gtmloop (table, work trial and live build rows) | Work trial of 1 to 5 days, paid at two of them; live build: a live session on a systems problem, thinking out loud | Correct | HUD: a 5-day work trial (pay not stated). Weave: a paid trial of 3 to 5 days. Reason: a paid in-person trial of 1 to 3 days. Bluejay: a live jam on a different systems problem, to see how you think out loud and reason through trade-offs. | https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer https://www.ycombinator.com/companies/folsom-ai/jobs/Sd6rTgj-gtm-engineer https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer | 2026-12-23 |
| R-28 | topics-1 gtmloop (table, debrief row) | "Debrief of the take-home: About 30 minutes on your choices [[bluejay_job]]" | Partly right | Bluejay's round 3 is a take-home review plus a live jam, 30 minutes for both: what you built, why those tools, where it breaks and how it would scale, then a live problem. lemlist has a debrief with no length given. | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer https://jobs.ashbyhq.com/lemlist/4780f8ba-41be-42c7-9981-35938d12cc76 | 2026-12-23 |
| R-29 | topics-1 gtmloop (more 1) | "At most startups it is an internal builder"; Adaption asks for Clay enrichment across providers, SQL with Python or TypeScript, APIs and webhooks, daily building with an AI coding tool, and work measured in meetings, pipeline and hours saved; at Clay the title is also a customer-facing technical seller | Partly right | The Adaption details match its posting. The GTM count note says only that the title means two jobs, an internal builder (Adaption) and, at Clay, a customer-facing technical seller (from a Clay posting); it gives no count for "most startups". The Clay sentence has no citation in the guide. | https://jobs.ashbyhq.com/adaption/86d5de09-a990-4bbf-90df-ae8243d650a3 coverage_se_presales.md (this folder) | 2026-12-23 |
| R-30 | topics-1 gtmloop (more 2, checks 1) | Clay's hiring guide: four sample take-homes (reply rate drivers, a campaign in 60 minutes, a target-account hypothesis, inbound lead conversion) and its red flags (tunnel vision, chasing new tools, ignoring deliverability or data quality, over-building, no sense of the business) | Correct | Clay's guide (14 April 2026) lists these four sample tasks and these five red flags. Its deliverability flag also names targeting fatigue. | https://www.clay.com/blog/how-to-hire-a-gtm-engineer | 2026-12-23 |
| R-31 | topics-1 gtmloop (more 3) | Lumana forbids real-time AI help without permission; "A recruiter's guide lets candidates use their usual AI tools in take-homes. [[gtmsearch]]" | Partly right | Lumana: right. On the cited page, the instruction to use whatever AI the candidate normally uses appears in live exercises, not take-homes; for take-homes it only asks the employer to discuss tool use afterwards. The same site's AI policy page (updated 27 August 2026) tells employers to assume candidates use AI in take-homes, say whether that is allowed, and ask for a short account of the tools used. The GTM count note repeats the guide's wording. | https://jobs.ashbyhq.com/lumana/4a239c10-63e0-4fb7-8587-dbf13081d59c https://gtmengineersearch.com/gtm-engineer-case-study-interview/ https://gtmengineersearch.com/gtm-engineer-interview-ai-policy/ | 2026-12-23 |
| R-32 | topics-1 enrich (why) | Of 20 employers, 18 name enrichment, 17 APIs, 16 signals and 14 scoring or routing; Adaption asks for enrichment across several providers | Correct | The GTM count note gives the same four numbers, and Adaption's posting asks for waterfall enrichment across several data providers. | coverage_se_presales.md (this folder) https://jobs.ashbyhq.com/adaption/86d5de09-a990-4bbf-90df-ae8243d650a3 | 2026-12-23 |
| R-33 | review idea 17; topics-1 gtmmeasure (what) | "One careless campaign can send all of a company's email to spam" | Partly right | Google says that when a domain's email is often reported as spam, its future email is more likely to be marked as spam, that user reports can lower the domain's reputation over time, and that a brand tied to marketing spam may see its other messages marked as spam. It does not say that one campaign sends all of a company's email to spam. | https://support.google.com/a/answer/81126 | 2026-12-23 |
| R-34 | review idea 17; topics-1 gtmmeasure (more 2); practice E12 | Google's rules for senders of 5,000 or more messages a day to Gmail: SPF, DKIM and DMARC, one-click unsubscribe, and a low spam rate | Correct | Google's section for 5,000 or more messages a day requires SPF and DKIM, DMARC, alignment, one-click unsubscribe for marketing and subscribed messages, and a spam rate below 0.30%. | https://support.google.com/a/answer/81126 | 2026-12-23 |
| R-35 | topics-1 gtmmeasure (table, spam rate row) | "Spam complaints divided by delivered email. Google asks senders to stay below 0.3%, and advises below 0.1%" | Partly right | The limits are right: Google says to keep the spam rate below 0.10% and never reach 0.30%. But Postmaster Tools counts the spam rate as the share of messages delivered to the inbox that recipients then mark as spam, so the base is email delivered to the inbox, not all delivered email. | https://support.google.com/a/answer/81126 https://support.google.com/mail/answer/14668346 | 2026-12-23 |
| R-36 | topics-1 gtmmeasure (why) | Adaption measures the job in meetings, pipeline and hours saved; Clay lists ignoring deliverability or data quality as a red flag; a GTM career site names not tying the work to revenue as a common reason for a no | Correct | All three match. GTME Pulse (March 2026) gives, as the most common reason for rejection, candidates who cannot explain their work in business terms, and says interviewers want technical work tied to revenue. | https://jobs.ashbyhq.com/adaption/86d5de09-a990-4bbf-90df-ae8243d650a3 https://www.clay.com/blog/how-to-hire-a-gtm-engineer https://gtmepulse.com/insights/interview-questions-2026/ | 2026-12-23 |
| R-37 | topics-1 govpipe (what) | Leidos asks for monthly sector pipeline reviews and "a yearly review for the chief growth officer", with pipeline health, awards, bookings, submissions, forecasts and the growth plan, and for reconciling awards with Finance | Partly right | All right except the name: the posting says "annual CGO Pipeline Reviews" and never spells out CGO. The count note says CGO most likely means chief growth officer, from a search summary. | https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-38 | topics-1 govpipe (why); topics-2 winrate (why) | Pipeline reporting is named in 6 of 8 growth or business development operations analyst postings, and it is the first duty in the Leidos posting | Correct | Count note: 6 of 8 (G1 to G4, G6, G8). Pipeline and performance management is the first duty line in the Leidos posting. | coverage_sales_revops.md (this folder) https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| R-39 | topics-1 govpipe (more 1, a); practice M20 | An IDIQ sets limits and the government places orders under it, so a large IDIQ award may bring little money until orders come | Correct | FAR 16.504(a) (text as amended through FAC 2026-01, effective 03/13/2026): an indefinite-quantity contract provides for an indefinite quantity, within stated limits, during a fixed period, and the government places orders for individual requirements. The guaranteed minimum must be more than nominal but need not exceed what the government is fairly certain to order. | https://www.acquisition.gov/far/16.504 | 2026-12-23 |
| R-40 | topics-1 govpipe (more 2) | "Awards lag submissions by months." | Cannot verify | No source is cited, and none of the pages read gives a typical time from submission to award. It is plausible, but it is stated as a rule. | none cited | 2026-12-23 |
| R-41 | topics-1 govpipe (checks 3) | "Learn what a recompete is: a bid to keep a contract you already hold." | Partly right | A recompete is a new competition for work done under a contract that is ending (GovCon glossaries in search results; not opened). The incumbent bids to keep it and others bid to take it. The feddata model answer already uses the word in this wider sense, for competitions that are coming up. | none cited | 2026-12-23 |
| R-42 | topics-1 govpipe (checks 1); practice H4 | 10 decided bids, 4 won worth $20M, $5M, $5M and $2M, 6 lost worth $40M: 40% by count, 44.4% by value | Correct | Arithmetic: 4 / 10 = 40%; 32 / (32 + 40) = 44.4%. | arithmetic | 2026-12-23 |
| R-43 | topics-1 capture (what, why second half) | The steps of Leidos's Win Plan are not public; Leidos asks the analyst to coordinate sector gate reviews; a Leesburg capture analyst posting asks for capture briefings, gate review materials and PWin assessments | Correct | The count note says the Win Plan's steps are not public. The Leidos posting asks the analyst to coordinate Sector Gate Reviews. The capture posting lists capture briefings, gate review materials, PWin assessments and pursuit recommendations. | coverage_sales_revops.md (this folder) https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 https://www.clearancejobs.com/jobs/9348109/capture-analyst | 2026-12-23 |
| R-44 | topics-1 capture (why) | "Gate reviews or the Win Plan are named in 4 of 8 growth operations postings, and PWin in 2 of 8" | Partly right | 4 of 8 is right. The 2 of 8 row in the count note is "PWin and competitive assessment": G6 names PWin and G8 names competitive intelligence, so PWin by name is in 1 of 8. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-45 | topics-1 capture (table gate row, more 1); topics-1 colors (a) | Shipley puts color team reviews between the gates; gates decide whether a pursuit goes on, and color team reviews "are more tactical and improve the bid" | Partly right | Shipley: decision gates decide whether to advance an opportunity or end the pursuit, while color teams strengthen capture planning and proposal development between the gates, and are "often more tactical than strategic". The table cell and the model answer are right; more 1 drops "often". | https://www.shipleywins.com/blogs/color-team-reviews | 2026-12-23 |
| R-46 | topics-1 capture (checks 3) | "Learn the stages of a federal pursuit in order: identify, qualify, capture, proposal, submit, award." | Cannot verify | No source is cited, and none of the pages read gives this list. Companies name and split the stages in their own way (Leidos has its own Win Plan). Present it as one common naming. | none cited | 2026-12-23 |
| R-47 | topics-1 colors (table: Blue, Black Hat, Red, Green, Gold, White Hat) | What each color checks, in Shipley's words, simplified | Correct | Shipley's page gives the same seven colors in the same order, and these six rows match its descriptions: the capture plan and strategy; competitors' likely solutions and strategies; how the proposal will be scored and how to improve it; pricing review and approval; that the Red and Green changes are in before the submit decision; lessons learned and process changes. | https://www.shipleywins.com/blogs/color-team-reviews | 2026-12-23 |
| R-48 | topics-1 colors (table, Pink row); practice M21 | Pink checks "whether the early draft follows the win strategy" | Partly right | Shipley's Pink team verifies compliance and the execution of the win strategy. "Early draft" is not on Shipley's page; other vendors place Pink at an early draft (GovDash: about 20 to 25 percent complete). The table says it is in Shipley's words. | https://www.shipleywins.com/blogs/color-team-reviews | 2026-12-23 |
| R-49 | topics-1 colors (what, a) | "The colors and their meanings vary between companies" | Cannot verify | No source is cited. The count note took this from a search summary of vendor guides (GovDash, GovEagle); neither page, opened today, says it in those words, and Shipley does not say it. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-50 | topics-1 colors (why, first sentence) | Color teams are named in 2 of 8 growth operations postings, where the analyst schedules the reviews and tracks the actions | Correct | Count note: 2 of 8 (G6, G7). G7 schedules Pink, Red and Gold reviews and tracks the action items; G6 supports color team reviews. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-51 | topics-1 colors (why) | "Writers and capture managers run them." | Cannot verify | No source is cited. The count note records a posting at another firm (search summary) where a VP of growth operations leads the Pink, Red and Gold reviews, so who leads them differs. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-52 | topics-1 feddata (table, SAM.gov row) | SAM.gov has the contract opportunities that agencies post and the registration of companies [[sam_opps]] | Partly right | The cited page covers only opportunities: procurement notices from federal contracting offices. Registration is on SAM.gov's Entity Registration page, where you register to bid and apply for awards or ask only for a Unique Entity ID. The award data that was in FPDS is now in SAM.gov too. | https://sam.gov/content/opportunities https://sam.gov/entity-registration | 2026-12-23 |
| R-53 | topics-1 feddata (table FPDS row, a); sources fpds | FPDS holds the record of federal contract awards and changes [[fpds]]; "FPDS holds the underlying contract records" | Outdated | The data is right, but its home moved. SAM.gov says all public FPDS functions have moved to SAM.gov, all award data from FPDS.gov is now in SAM.gov, and visitors to FPDS.gov are sent to SAM.gov. ezSearch was retired on February 24, 2026, and the award search results are for anyone with a SAM.gov account. www.fpds.gov now redirects to sam.gov/contracting. | https://sam.gov/fpds | 2026-12-23 |
| R-54 | topics-1 feddata (table USAspending row, checks 1, a) | USAspending.gov has federal spending, including contracts and grants, searchable by agency and company | Correct | The home page calls it the official open data source of federal spending, including contracts, grants and loans, with an award search, agency profiles and recipient profiles. | https://www.usaspending.gov/ | 2026-12-23 |
| R-55 | topics-1 feddata (table, GovWin row) | GovWin IQ is a paid service from Deltek that tracks opportunities and the market | Correct | Deltek describes GovWin IQ as market intelligence to find, track and win government opportunities, sold as federal, state and local, and Canada packages. The page gives no price. | https://www.deltek.com/en/government-contracting/govwin | 2026-12-23 |
| R-56 | topics-1 feddata (why) | Federal market research is named in 3 of 8 growth operations postings, mostly for capture analysts and interns; a capture analyst posting names SAM.gov, GovWin IQ and USAspending.gov | Correct | Count note: 3 of 8 (G5 an intern, G6 a capture analyst, G8 a growth operations and business development analyst). The capture posting names GovWin IQ, DACIS, SAM.gov and USAspending.gov. | coverage_sales_revops.md (this folder) https://www.clearancejobs.com/jobs/9348109/capture-analyst | 2026-12-23 |
| R-57 | topics-1 update (why) | Executive reporting is named in 2 of 8 postings, and at Leidos it is a main duty, together with automating it | Correct | Count note: executive reporting 2 of 8 (G1, G4); automating with AI 2 of 8 (G1, G6). | coverage_sales_revops.md (this folder) https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| R-58 | review idea 19; topics-1 leaveout (table rows 1 to 3 and 6) | Commission math is in 0 of 21 descriptions and only in tests for commission analysts; Clay, LeanData, Gong, Clari and Tableau are in none of the postings or descriptions; no report asks Salesforce trivia; the Leidos posting needs no clearance | Correct | The count note gives commission 0 of 21 (found only in commission analyst tests) and 0 for those five tools. The Leidos posting says no clearance is needed. | coverage_sales_revops.md (this folder) https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| R-59 | topics-1 leaveout (table row 4) | "A take-home for Leidos: 0 of 4 reports and 0 of 8 postings mention one" | Correct | Matches the count note. The row has no citation; adding [[count]] is optional (O-1). | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-60 | topics-1 leaveout (table row 5) | "Writing or pricing proposals: Proposal writers and capture managers do it, not growth operations analysts" | Partly right | No source is cited. The Leidos posting lists no proposal duty. The capture analyst posting names Pricing and Proposals as separate teams the analyst coordinates with, and has the analyst support the move to the proposal, the proposal strategy and the color team reviews. | https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 https://www.clearancejobs.com/jobs/9348109/capture-analyst | 2026-12-23 |
| R-61 | topics-1 leaveout (checks 1, a); practice E13 | OTE is pay at 100% of quota, base plus variable; an accelerator pays a higher rate above quota; "A clawback takes back commission when a customer leaves early" | Partly right | OTE and accelerators are right. Varicent defines a clawback as the reversal of a commission payout, usually after a failure to collect, an unplanned change to a signed contract, or a broken rule. An early cancellation is one example, not the definition. | https://www.varicent.com/blog/sales-comp-terms | 2026-12-23 |
| R-62 | topics-2 funnel (table); practice M2 | 80 of 200 = 40%; 30 of 80 = 37.5%; 30 of 200 = 15% = 40% x 37.5% | Correct | Arithmetic checked; the same example as fact bank PM-6. | arithmetic | 2026-12-23 |
| R-63 | topics-2 funnel (why) | The most common kind of case content: "5 of 21 descriptions ask you to find a bottleneck or say where sales should focus" | Partly right | 5 of 21 is right, and it is the largest of the case content rows (capacity is 2, a forecast 1). But that row is "analyze a sales or go-to-market data set and recommend": a bottleneck (S4), insights (S15), where sales should focus (S8), a data analysis case (S6) and an Excel case (S12). | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-64 | review idea 7; topics-2 funnel (more 1, 2), coverage (more 1, 2) | Count by cohort; the win rate depends on the starting stage; coverage is a floor, not a forecast; deals created too late cannot close; HubSpot gives no fixed 3x rule; 3x fits a win rate near 33% | Correct | Fact bank PM-2 and PM-6 say the same, from HubSpot for Startups; 1 / 3 = 33%. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage | 2026-12-23 |
| R-65 | review idea 6; topics-2 winrate (what, table, why); practice E1, M1, M17 | Win rate = won / (won + lost), open deals left out; 12 / 23 = 52.2%; 4 / 5 = 80% by count and $200K / $1.2M = 16.7% by value; Salesforce calls 20% to 30% a good baseline but gives no source | Correct | Fact bank PM-1 (Salesforce's win rate page). Arithmetic checked. | https://www.salesforce.com/sales/win-rate/ | 2026-12-23 |
| R-66 | topics-2 coverage (what, table, a); practice M3, M4 | Coverage = open pipeline / (target minus closed): $1,050,000 / $300,000 = 3.5x; about 1 / win rate needed: 4x, or $1.2M, so $150K short; velocity 150 x $1,000 x 25% / 30 = $1,250 a day; a $2M gap at 25% needs about $8M | Correct | Fact bank PM-2 and PM-3. Arithmetic checked. Salesforce's post prints the win rate as 0.25%, a typo for 25%; the guide uses 25%. | https://www.hubspot.com/startups/resources/know-your-numbers/what-is-pipeline-coverage https://www.salesforce.com/blog/sales/sales-velocity/ | 2026-12-23 |
| R-67 | topics-2 coverage (why), forecast (why) | A forecast is the case in only 1 of 21 descriptions; Leidos includes forecasts in its pipeline reviews | Correct | Count note: a forecast 1 of 21 (S20). The Leidos duty line lists forecasts. | coverage_sales_revops.md (this folder) https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 | 2026-12-23 |
| R-68 | topics-2 forecast (what, table, more 1 to 3 and 5); practice E6, M6, M7, H2 | Categories Pipeline, Best Case, Commit, Closed and Omitted; cumulative Commit $700K, Best Case $900K, open pipeline $1.0M; weighted pipeline $140K against $350K; history-weighted forecast $735K; an adjustment changes the forecast, never the deals; the feature is now Salesforce Forecasting, once Collaborative Forecasts | Correct | Fact bank FM-1 to FM-3, FM-5, FM-7, FM-8 and FM-10. Arithmetic checked. | https://help.salesforce.com/s/articleView?id=sales.faq_forecasts_category_mapping.htm&type=5 https://trailhead.salesforce.com/content/learn/modules/sales-forecasting/configure-sales-forecasting-in-salesforce https://knowledge.hubspot.com/forecast/set-up-the-forecast-tool | 2026-12-23 |
| R-69 | review idea 13; topics-2 forecast (what, more 4 first sentence); practice M5 (first two sentences) | Forecast error is actual minus forecast: minus $300K, or minus 17.6% of the actual | Correct | Forecasting: Principles and Practice 5.8 defines the error as the actual minus the forecast and the percentage error with the actual as its base. -300 / 1,700 = -17.6%. | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| R-70 | topics-2 forecast (more 4); practice M5 | "With the forecast as the base it would be 15.0%" | Partly right | With the guide's own sign (actual minus forecast), the figure on the forecast base is -300 / 2,000 = minus 15.0%. Without the sign it reads as a different kind of number from the minus 17.6% beside it. (Fact bank PM-9 drops the sign the same way.) | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| R-71 | practice H3 | MAPE of 17.6% and 5.0% is 11.3% | Correct | (17.6 + 5.0) / 2 = 11.3. FPP defines MAPE as the mean of the absolute percentage errors. | https://otexts.com/fpp3/accuracy.html | 2026-12-23 |
| R-72 | topics-2 objects (what, more 2); practice E5 | Converting a lead creates or matches an account and a contact, and also an opportunity unless the seller says not to; convert into an account that already exists; skip the opportunity when there is no deal | Correct | The Apex LeadConvert page: conversion makes an account and contact (or a person account) and, optionally, an opportunity; the do-not-create-opportunity flag defaults to false, so an opportunity is created unless it is set; setAccountId and setContactId convert into existing records. | https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-dml-convertlead.html https://trailhead.salesforce.com/content/learn/modules/leads_opportunities_lightning_experience/create-and-convert-leads-lightning | 2026-12-23 |
| R-73 | topics-2 objects (why) | "only 1 of 21 candidate reports describes an interview built around a CRM" | Partly right | The count note's CRM row is 2 of 21 descriptions: a CRM-heavy interview at Kempower (S10, a candidate report) and the mock CRM in Clipboard's take-home (S1, a posting). So it is 1 of the 18 candidate reports. Salesforce in 2 of 3 postings and the nice-to-have are right. | coverage_sales_revops.md (this folder) https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| R-74 | topics-2 objects (more 3) | "Median time with the current employer was 4.1 years in January 2026, so contact data goes out of date every year" | Partly right | BLS (November 23, 2026) gives median tenure of 4.1 years in January 2026: right. That means some contacts change jobs every year, not that the data as a whole goes out of date every year. | https://www.bls.gov/opub/ted/2026/median-tenure-with-current-employer-was-4-1-years-in-january-2026.htm | 2026-12-23 |
| R-75 | review idea 8; topics-2 dupes (table, more 1 and 4); practice M10, M12, M14 | A matching rule does nothing without a duplicate rule; duplicate rules block, allow with an alert, or report; through the API an alert rule blocks the save; the standard rule never matches on the website alone; one Salesforce merge takes a main record and up to two others, and the main record's values win, even blank ones; 7 copies take 3 merges in Salesforce and 6 in HubSpot; HubSpot matches contacts by email and companies by domain, merges two at a time and cannot undo a merge | Correct | Fact bank DH-1 to DH-3, DH-5, DH-8 and DH-18 to DH-20. The duplicate rules page, opened again today, says that records added through the data import tools or the APIs show no alert and cannot be saved. (7 - 1) / 2 = 3 and 7 - 1 = 6. | https://trailhead.salesforce.com/content/learn/modules/sales_admin_duplicate_management/sales_admin_duplicate_management_unit_2 https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 https://help.salesforce.com/s/articleView?id=sales.matching_rules_standard_account_rule.htm&type=5 https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/langcon-apex-dml-examples-merge.html https://knowledge.hubspot.com/records/deduplication-of-records https://knowledge.hubspot.com/records/merge-records | 2026-12-23 |
| R-76 | topics-2 dupes (why) | "No candidate report names cleanup as the task (0 of 21)" | Partly right | The 0 of 21 covers all 21 descriptions, 3 of which are postings, so it should say no description. The Clipboard duties and the vendor's planted duplicate are right. | coverage_sales_revops.md (this folder) https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 https://hireopus.com/blog/revops-crm-change-control-work-sample/ | 2026-12-23 |
| R-77 | topics-2 dupes (more 2); practice M15 | "Rules miss records saved together": records saved at the same time are compared only with records already saved | Partly right | The duplicate rules page says that when several records are saved at once and the rule is set to block or alert, they are compared only with records already in Salesforce. It adds that this does not affect the Report option: duplicate record sets do include records that match others saved at the same time. Both rows are still created, so the practice answer's outcome is right. | https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 | 2026-12-23 |
| R-78 | topics-2 dupes (more 3); practice H6 | A merged-away record keeps the survivor's ID in MasterRecordId, and the query must include deleted records | Correct | Fact bank DH-9 (Object Reference, Account). | https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-account.html | 2026-12-23 |
| R-79 | topics-2 hygiene (table, more 1 and 2); practice M16 | A field required on every save applies to the API; one required only on the page layout works only on screen; a validation rule stops the save when its formula is true | Correct | Fact bank DH-11 and DH-12. | https://help.salesforce.com/s/articleView?id=platform.fields_about_universally_required_fields.htm&type=5 https://trailhead.salesforce.com/content/learn/modules/point_click_business_logic/validation_rules | 2026-12-23 |
| R-80 | topics-2 hygiene (why) | Clipboard wants someone who guards data quality before production; Leidos asks the analyst to improve CRM data quality and user adoption; CRM data quality is in 5 of 8 postings | Correct | The Leidos posting makes the analyst the sector's CRM focal point for data quality and user adoption. Count note: 5 of 8. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 https://careers.leidos.com/job/reston/growth-operations-analyst/46819/104691829824 coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-81 | topics-2 bulk (table, Rehearse row) | "Run it in a Partial Copy or Full sandbox, which hold data. A Developer sandbox has none" | Partly right | Fact bank DH-17: Developer and Developer Pro sandboxes copy only the configuration; Partial Copy adds a sample of data; Full copies all of it. A Developer sandbox can hold data you add, but none is copied from production. Practice E7 already says this correctly. | https://help.salesforce.com/s/articleView?id=platform.create_test_instance.htm&type=5 | 2026-12-23 |
| R-82 | review ideas 9 and 10; topics-2 bulk (why, more 1 to 3 and 5, a); practice E4, M11, M13 | Upsert on an External ID creates, updates, or returns 300 and writes nothing when several records match; through the API an alert rule blocks the save unless the call allows it; an owner change by API moves only that record; Bulk API 2.0 above 2,000 records, sending only changed fields; Clipboard's analysts own data sync pipelines | Correct | Fact bank DH-3, DH-13, DH-15 and DH-16. The developer pages behind them open in a browser with the titles the guide gives. Clipboard's posting names data sync pipelines. | https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert-patch.html https://help.salesforce.com/s/articleView?id=sales.duplicate_rules_overview.htm&type=5 https://developer.salesforce.com/docs/platform/api-rest/guide/headers-duplicaterules.html https://developer.salesforce.com/docs/platform/object-reference/guide/sforce-api-objects-fequently-occurring-fields.html https://developer.salesforce.com/docs/platform/salesforce-large-data-volumes-bp/guide/ldv-deployments-best-practices-api-loading-data.html https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| R-83 | review idea 14; topics-2 capacity (what, table, more 1, why, a); practice M8, H1 | Bridge Group 2026: 158 companies, 48% of account executives at quota, 6.2 months of ramp, $960K median quota; $9.6M / ($960K x 80%) = 12.5, so 13; capacity is the case in 2 of 21; $12M needs 15 ramped sellers, so about 10 January hires | Correct | Fact bank PM-10 and TQ-4; count note: capacity 2 of 21 (S14, S16). Arithmetic: 12M / 800K = 15; 5 missing at about 0.5 each is 10 hires; 5 hires add 2.5. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-84 | topics-2 capacity (more 2) | "Bottom-up starts from what each territory can produce. Most companies mix the two. Salesforce's rule of thumb is a quota that at least half the team can reach." | Partly right | Salesforce's quota page: top-down starts from the company's financial goals; bottom-up has managers work with their reps to set quotas they believe are achievable and pass them up; most companies mix the two; the author's rule is a quota at least half the sellers can hit. Only the bottom-up sentence differs. | https://www.salesforce.com/sales/sales-quotas/ | 2026-12-23 |
| R-85 | topics-2 capacity (more 3) | Over-assignment means the sellers' quotas add up to more than the target; $11M under a $10M target is 10% over | Correct | A Forrester blog post (May 19, 2020) describes over-assignment as quotas set above the company's real sales goal, found by comparing the sum of all reps' quotas with the year's commitment. 11 / 10 = 1.10. The guide cites no source (optional fix O-2). | https://www.forrester.com/blogs/sales-success-not-about-hitting-quota/ | 2026-12-23 |
| R-86 | topics-2 territory (what, table, more 1, why) | Sales Territories, formerly Enterprise Territory Management; billing state CA, OR or WA goes West; revenue under $50M is small business; plan a new model while the old one stays active, one active at a time; territory design is the case in 0 of 21; Clipboard's analysts own account distribution | Correct | Fact bank TQ-1 and TQ-2; count note: territory or routing 0 of 21; Clipboard's posting names account distribution. | https://help.salesforce.com/s/articleView?id=sales.tm2_territory_mgmt_overview.htm&type=5 https://trailhead.salesforce.com/content/learn/modules/sales-territories-and-forecasting/manage-territories-and-crush-your-sales-goals coverage_sales_revops.md (this folder) https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 | 2026-12-23 |
| R-87 | topics-2 territory (more 2) | "If only 3 of 20 sellers reach quota, suspect the quotas or territories before the sellers. [[bridge]]" | Partly right | The Bridge Group gives only the benchmark (48% of account executives at quota in 2026). The advice is our inference from it (fact bank TQ-5 example), not something the survey says. 3 of 20 is 15%. | https://www.bridgegroupinc.com/research/2026-ae-models-motions-metrics | 2026-12-23 |
| R-88 | review idea 15; topics-2 routing (what, table rows 1 to 3, next, a); practice E8, H5 | Route in a fixed order: match to the account and its owner (or its parent), then territory rules, then rotate among available sellers, then a queue someone watches; speed matters | Correct | LeanData's guide (20 April 2026) gives this order as its example: match to an account, route by territory, fall back to a round robin pool, and reroute with a time-based rule; account-based routing sends the lead to the account owner, matching handles subsidiaries, and fallback logic gives every lead somewhere to go. It says a reply within five minutes does much better than one after 30 or more. Salesforce rules are numbered entries; HubSpot rotates in turn. | https://www.leandata.com/blog/lead-routing-software-guide/ https://help.salesforce.com/s/articleView?id=service.customize_leadrules.htm&type=5 https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows https://hbr.org/2011/03/the-short-life-of-online-sales-leads | 2026-12-23 |
| R-89 | topics-2 routing (table, Weighted row) | "A ramping seller gets a smaller share, such as half [[revhero]]" | Partly right | RevenueHero (19 August 2026) gives a ramping rep 10% in its example, and starts new hires at about 10% to 15% of the team's lead flow, raised after 30 and 60 days, to a full share by 90 days if their numbers support it. It never says half. | https://www.revenuehero.io/blog/weighted-lead-routing-explained | 2026-12-23 |
| R-90 | topics-2 routing (more 1 and 2); practice M9 | HubSpot rotates by load balancing, round robin or at random and can skip users set to away; weights 1, 1 and 0.5 give 40%, 40% and 20% | Correct | Fact bank LR-2. 1 / 2.5 = 40%; 0.5 / 2.5 = 20%. | https://knowledge.hubspot.com/workflows/assign-and-rotate-record-owners-using-workflows https://www.revenuehero.io/blog/weighted-lead-routing-explained | 2026-12-23 |
| R-91 | topics-2 routing (more 3) | HBR found most companies answer online leads too slowly; "Many teams set a rule such as a first reply within minutes in working hours" | Cannot verify | The HBR part matches fact bank LR-5. How many teams set such a rule has no source; the fact bank gives it only as an example. LeanData supports the reason: a reply within five minutes does much better than one after 30 minutes or more. | https://hbr.org/2011/03/the-short-life-of-online-sales-leads https://www.leandata.com/blog/lead-routing-software-guide/ | 2026-12-23 |
| R-92 | topics-2 bottleneck (why) | A case in 16 of 21 and analyze-and-recommend in 5 of 21; "Rippling's case asked for bottlenecks in go-to-market data. [[g_rippling]]"; advice from a LinkedIn case thread: structure, thought process and data mindset | Cannot verify | The counts are right, and a reply in the Blind thread (September 13, 2021) gives that advice. The Rippling line matches the count note (S4, June 2026, from a search summary), but the Glassdoor page refuses automated reads (HTTP 403) and was not opened. Cite the count as well. | https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW104214580.htm coverage_sales_revops.md (this folder) https://www.teamblind.com/post/linkedin-sales-strategy-and-operations-case-study-interview-7v3rarpn | 2026-12-23 |
| R-93 | topics-2 sqlops (why) | SQL is in 2 of 3 postings, a strong plus at Clipboard and required at Kin; an older Clipboard posting asked for joins, CTEs and window functions; 1 of 21 has a timed test | Correct | Clipboard calls SQL and Python strong pluses; Kin requires basic SQL; the count note records the earlier Clipboard posting (removed 2026-03-27) asking for joins, CTEs and window functions. | https://jobs.ashbyhq.com/clipboard/5981222f-7c67-410f-a898-f9eb525c2cc3 https://jobs.ashbyhq.com/kin/f3ee1362-49aa-4edb-a99a-a9efb7bcdfbc coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-94 | topics-2 sqlops (more 1); sources sf_soql | "SOQL ... has no JOIN: a query starts from one object and reaches related records through their relationships. [[sf_soql]]" | Partly right | True, but not on the cited page: the SELECT page covers the field list and FIELDS() and does not mention joins. Salesforce's Relationship Queries page says relationship queries are like SQL joins, but you cannot write arbitrary joins and must follow a valid relationship path; the SOQL overview says the same. Clipboard's nice-to-have is right. | https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-fields.html https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html | 2026-12-23 |
| R-95 | topics-2 sqlops (ex) | The win rate by segment query with conditional sums and NULLIF | Correct | The SQL is valid, leaves open deals out of the base, and avoids division by zero. | none needed | 2026-12-23 |
| R-96 | review idea 18; review method table (panel and GTM founder rows) | The Leidos reports describe behavioral panels and no take-home; panels of two to four people; a GTM founder call of 15 to 60 minutes | Correct | Count note L1 to L4; the GTM count note's founder row gives 15 to 60 minutes. | coverage_sales_revops.md (this folder) coverage_se_presales.md (this folder) | 2026-12-23 |
| R-97 | review ideas 5 and 12; practice E2, E3, E9, E10, E11, M18, M19, H7, H8, H9; review method (steps, phrases, tip); the checks and breaks lists; advice cells in the tables | Advice and definitions without a citation: say what one row means, start with the answer, what to ask before counting customers, dry run, enrichment, PWin, gate review, a fair prompt test, reply rate 40 / 800 = 5% (4% on sent), 10 labeled cases are too few, stop when a dry run says 900 instead of about 10, checks before an AI-drafted update | Correct | Consistent with the topics and the sources above; the arithmetic is right. They read as advice, not as facts that need a source. | none needed | 2026-12-23 |
| R-98 | sources clip_hire | Title "Clipboard blog: our philosophy on hiring (February 2026)" and its URL | Outdated | The URL redirects to a post titled "How We Hire at Clipboard", dated 5 February 2026, at a new address. | https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard | 2026-12-23 |
| R-99 | sources folsom_job | Title "Folsom AI: GTM Engineer posting, with its interview steps" and its URL | Outdated | The URL redirects to "GTM Engineer at Reason" (Reason Machines), and Y Combinator's Folsom AI page redirects to Reason's. The same job still prints a 25-minute founder call, a 45-minute live sprint and a paid in-person trial of 1 to 3 days; the role now centers on distribution, video and SEO. | https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer | 2026-12-23 |
| R-100 | sources count | Title "Our count: 21 sales and revenue operations interviews, 3 postings, 8 growth operations postings" | Partly right | The note counts 21 process descriptions, of which 3 (S1 to S3) are postings, plus 8 growth operations postings. The title reads as 21 interviews plus 3 postings. | coverage_sales_revops.md (this folder) | 2026-12-23 |
| R-101 | sources secfix_job | Title "Secfix: GTM Engineer posting, with its interview steps" | Partly right | The posting is titled GTM Engineer (Fresh grad, India). The title should say it is a role for recent graduates in India, since its loop is used as a general pattern. | https://jobs.ashbyhq.com/secfix/59670476-4f25-48a3-a11e-66c7a72416bf | 2026-12-23 |

## 2. Fixes needed

Each fix gives a file, the exact current text and the exact replacement text. Every current text below occurs exactly once in its file, and the fixes do not overlap, so they can be applied in any order. A script applied all of them to copies of the five files: the files still load, and every [[key]] in them, including the new ones, matches a source. Text is as it appears in the JavaScript files. Three fixes add a source line after an existing one; their replacement text runs over two lines, the second with six leading spaces.

New sources added by the fixes: gmail_pm (F-5), sam_reg (F-6), gtmsearch_ai (F-9) and varicent (F-10).

### F-1: revops-sources.js, source clip_hire (R-98, Outdated)

Current:

```text
clip_hire: { g: OWN, t: "Clipboard blog: our philosophy on hiring (February 2026)", u: "https://www.clipboard.com/blog/our-philosophy-on-hiring" },
```

Replacement:

```text
clip_hire: { g: OWN, t: "Clipboard blog: how we hire at Clipboard (February 2026)", u: "https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard" },
```

### F-2: revops-sources.js, source folsom_job (R-99, Outdated)

Current:

```text
folsom_job: { g: OWN, t: "Folsom AI: GTM Engineer posting, with its interview steps", u: "https://www.ycombinator.com/companies/folsom-ai/jobs/Sd6rTgj-gtm-engineer" },
```

Replacement:

```text
folsom_job: { g: OWN, t: "Reason, listed before as Folsom AI: GTM Engineer posting, with its interview steps", u: "https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer" },
```

### F-3: revops-sources.js, source secfix_job (R-101, Partly right)

Current:

```text
secfix_job: { g: OWN, t: "Secfix: GTM Engineer posting, with its interview steps",
```

Replacement:

```text
secfix_job: { g: OWN, t: "Secfix: GTM Engineer posting for recent graduates in India, with its interview steps",
```

### F-4: revops-sources.js, source sf_soql, cited in topics-2 sqlops (more 1) (R-94, Partly right)

Current:

```text
sf_soql: { g: DOCS, t: "Salesforce: SOQL SELECT syntax", u: "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-select-fields.html" },
```

Replacement:

```text
sf_soql: { g: DOCS, t: "Salesforce: SOQL relationship queries", u: "https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html" },
```

### F-5: revops-sources.js, new source gmail_pm, added after gmail_rules (R-35, Partly right)

Current:

```text
gmail_rules: { g: DOCS, t: "Google: email sender guidelines for Gmail", u: "https://support.google.com/a/answer/81126" },
```

Replacement:

```text
gmail_rules: { g: DOCS, t: "Google: email sender guidelines for Gmail", u: "https://support.google.com/a/answer/81126" },
      gmail_pm: { g: DOCS, t: "Google: Postmaster Tools dashboards, with how the spam rate is counted", u: "https://support.google.com/mail/answer/14668346" },
```

### F-6: revops-sources.js, new source sam_reg, added after sam_opps (R-52, Partly right)

Current:

```text
sam_opps: { g: DOCS, t: "SAM.gov: contract opportunities", u: "https://sam.gov/content/opportunities" },
```

Replacement:

```text
sam_opps: { g: DOCS, t: "SAM.gov: contract opportunities", u: "https://sam.gov/content/opportunities" },
      sam_reg: { g: DOCS, t: "SAM.gov: entity registration", u: "https://sam.gov/entity-registration" },
```

### F-7: revops-sources.js, source fpds (R-53, Outdated)

Current:

```text
fpds: { g: DOCS, t: "FPDS: the Federal Procurement Data System", u: "https://www.fpds.gov/" },
```

Replacement:

```text
fpds: { g: DOCS, t: "SAM.gov: contract award data, formerly FPDS (the Federal Procurement Data System)", u: "https://sam.gov/fpds" },
```

### F-8: revops-sources.js, source count (its title) (R-100, Partly right)

Current:

```text
t: "Our count: 21 sales and revenue operations interviews, 3 postings, 8 growth operations postings (research note, 2026-12-23)"
```

Replacement:

```text
t: "Our count: 21 sales and revenue operations process descriptions, 3 of them postings, and 8 growth operations postings (research note, 2026-12-23)"
```

### F-9: revops-sources.js, new source gtmsearch_ai, added after gtmsearch (R-31, Partly right)

Current:

```text
gtmsearch: { g: PREP, t: "GTM Engineer Search, a recruiter: the GTM engineer case study interview (August 2026)", u: "https://gtmengineersearch.com/gtm-engineer-case-study-interview/" },
```

Replacement:

```text
gtmsearch: { g: PREP, t: "GTM Engineer Search, a recruiter: the GTM engineer case study interview (August 2026)", u: "https://gtmengineersearch.com/gtm-engineer-case-study-interview/" },
      gtmsearch_ai: { g: PREP, t: "GTM Engineer Search, a recruiter: AI policy for GTM engineer interviews (August 2026)", u: "https://gtmengineersearch.com/gtm-engineer-interview-ai-policy/" },
```

### F-10: revops-sources.js, new source varicent, added after gtmepulse (the last entry, so its comma moves) (R-61, Partly right)

Current:

```text
gtmepulse: { g: PREP, t: "GTME Pulse, a career site: GTM engineer interview questions (March 2026)", u: "https://gtmepulse.com/insights/interview-questions-2026/" }
```

Replacement:

```text
gtmepulse: { g: PREP, t: "GTME Pulse, a career site: GTM engineer interview questions (March 2026)", u: "https://gtmepulse.com/insights/interview-questions-2026/" },
      varicent: { g: PREP, t: "Varicent, a seller of sales pay software: sales compensation terms", u: "https://www.varicent.com/blog/sales-comp-terms" }
```

### F-11: revops-review.js, idea 17 (R-33, Partly right)

Current:

```text
One careless campaign can send all of a company's email to spam. [[gmail_rules]]
```

Replacement:

```text
Frequent spam reports lower the domain's reputation, and then more of the company's email, not only that campaign, can land in spam. [[gmail_rules]]
```

### F-12: revops-topics-1.js, loop (table row 5) (R-5, Cannot verify)

Current:

```text
["Timed SQL or Excel test", "1 of 21 [[g_linkedin]]", "Speed with the tools"]
```

Replacement:

```text
["Timed SQL or Excel test", "1 of 21, at LinkedIn [[count g_linkedin]]", "Speed with the tools"]
```

### F-13: revops-topics-1.js, loop (more 3) (R-6, Cannot verify)

Current:

```text
None mentions a take-home. [[g_leidos]]
```

Replacement:

```text
None mentions a take-home. [[count g_leidos]]
```

### F-14: revops-topics-1.js, loop (breaks 3) (R-4, Partly right)

Current:

```text
At Clipboard it is a scored round of its own. [[clip_job]]
```

Replacement:

```text
At Clipboard it is a published step of its own. [[clip_job]]
```

### F-15: revops-topics-1.js, kinds (table, row "What they grade") (R-9, Partly right)

Current:

```text
["What they grade", "One clear recommendation, backed by the data [[b_linkedin]]", "Judgment and care with data, and how you checked the AI's work [[clip_hire]]"]
```

Replacement:

```text
["What they grade", "Structure, thought process and a data mindset [[b_linkedin]], and a clear thesis backed by the data [[count]]", "Ownership, clarity and judgment [[clip_hire]], plus care with data and how you checked the AI's work [[clip_job]]"]
```

### F-16: revops-topics-1.js, kinds (why) (R-10, Partly right)

Current:

```text
where it is published as the main step. [[clip_job]]
```

Replacement:

```text
where it is the second of five published steps, before the walkthrough. [[clip_job]]
```

### F-17: revops-topics-1.js, kinds (more 1) (R-11, Partly right)

Current:

```text
Other reports name about 6 hours, and one says 8 to 12 hours for thorough work. [[count]]
```

Replacement:

```text
One other report names about 6 hours, and another says 8 to 12 hours for thorough work. [[count]]
```

### F-18: revops-topics-1.js, kinds (more 3) (R-13, Partly right)

Current:

```text
The vendor above grades four things:
```

Replacement:

```text
The vendor above rates four things as Strong, Adequate or Weak, to guide a discussion rather than to give a score:
```

### F-19: revops-topics-1.js, walkthrough (why) (R-4, Partly right)

Current:

```text
but it is a scored step there,
```

Replacement:

```text
but it is a published step there,
```

### F-20: revops-topics-1.js, ownership (why) (R-16, Partly right)

Current:

```text
which under-counts it, because the reports focus on the case.
```

Replacement:

```text
which probably under-counts it, because the reports focus on the case.
```

### F-21: revops-topics-1.js, aiwork (why) (R-20, Partly right)

Current:

```text
and in none of the 21 older candidate reports, which are mostly from before these postings. [[count]]
```

Replacement:

```text
and in none of the 18 candidate reports in our count, which are mostly older than these postings. [[count]]
```

### F-22: revops-topics-1.js, aiwork (more 2) (R-22, Partly right)

Current:

```text
need a clean test group and a control group, as Kin's posting says. [[kin_job]]
```

Replacement:

```text
need clean test and control environments, as Kin's posting puts it. [[kin_job]]
```

### F-23: revops-topics-1.js, gtmloop (table, founder row) (R-25, Partly right)

Current:

```text
["Founder or senior leader", "6 [[gtmcount]]", "15 to 60 minutes, often first: why this, and how fast you learn"]
```

Replacement:

```text
["Founder, CEO or other executive", "6, plus a VP at a seventh [[gtmcount]]", "15 to 60 minutes, often first: why you and why this company [[bluejay_job]], and fit with its mission and pace [[gtmcount]]"]
```

### F-24: revops-topics-1.js, gtmloop (table, take-home row) (R-26, Partly right)

Current:

```text
"From a few hours to 8 to 10 hours within a week [[secfix_job lemlist_job]]"
```

Replacement:

```text
"From a few hours of work to about 8 to 10 hours, handed in within 48 hours to 7 days [[bluejay_job lemlist_job lumana_job secfix_job]]"
```

### F-25: revops-topics-1.js, gtmloop (table, debrief row) (R-28, Partly right)

Current:

```text
"About 30 minutes on your choices [[bluejay_job]]"
```

Replacement:

```text
"Your choices, where it breaks and how it would scale; at Bluejay this shares a 30-minute round with a live problem [[bluejay_job lemlist_job]]"
```

### F-26: revops-topics-1.js, gtmloop (more 1, second sentence) (R-29, Partly right)

Current:

```text
At most startups it is an internal builder.
```

Replacement:

```text
Often it is an internal builder.
```

### F-27: revops-topics-1.js, gtmloop (more 1, last sentence) (R-29, Partly right)

Current:

```text
and then the solutions engineer rounds apply."
```

Replacement:

```text
and then the solutions engineer rounds apply. [[gtmcount]]"
```

### F-28: revops-topics-1.js, gtmloop (more 3) (R-31, Partly right)

Current:

```text
A recruiter's guide lets candidates use their usual AI tools in take-homes. [[gtmsearch]]
```

Replacement:

```text
A recruiter's guide for employers says to assume candidates use AI in take-homes, to say whether that is allowed, and to ask for a short account of the tools used. [[gtmsearch_ai]]
```

### F-29: revops-topics-1.js, gtmmeasure (what) (R-33, Partly right)

Current:

```text
And protect the sending domain, because one careless campaign can send all of the company's email to spam.
```

Replacement:

```text
And protect the sending domain: Google warns that when people often report a domain's email as spam, its future email is more likely to be marked as spam, and that can include the company's other messages. [[gmail_rules]]
```

### F-30: revops-topics-1.js, gtmmeasure (table, spam rate row) (R-35, Partly right)

Current:

```text
"Spam complaints divided by delivered email. Google asks senders to stay below 0.3%, and advises below 0.1% [[gmail_rules]]"
```

Replacement:

```text
"Spam reports divided by email delivered to the inbox. Google asks senders to stay below 0.3%, and advises below 0.1% [[gmail_rules gmail_pm]]"
```

### F-31: revops-topics-1.js, govpipe (what) (R-37, Partly right)

Current:

```text
a yearly review for the chief growth officer:
```

Replacement:

```text
a yearly review for the CGO, most likely the chief growth officer:
```

### F-32: revops-topics-1.js, govpipe (more 2) (R-40, Cannot verify)

Current:

```text
"**Awards lag submissions** by months.
```

Replacement:

```text
"**Awards often come months after submissions.**
```

### F-33: revops-topics-1.js, govpipe (checks 3) (R-41, Partly right)

Current:

```text
"Learn what a recompete is: a bid to keep a contract you already hold."
```

Replacement:

```text
"Learn what a recompete is: a new competition for work whose current contract is ending. The company that holds it now, the incumbent, bids to keep it, and others bid to take it."
```

### F-34: revops-topics-1.js, capture (why) (R-44, Partly right)

Current:

```text
and PWin in 2 of 8. [[count]]
```

Replacement:

```text
and PWin or a competitive assessment in 2 of 8. [[count]]
```

### F-35: revops-topics-1.js, capture (more 1) (R-45, Partly right)

Current:

```text
decision gates decide whether a pursuit goes on, and color team reviews are more tactical and improve the bid. [[shipley]]
```

Replacement:

```text
decision gates decide whether a pursuit goes on, while color team reviews strengthen the capture plan and the proposal between the gates, and are often more tactical than strategic. [[shipley]]
```

### F-36: revops-topics-1.js, capture (checks 3) (R-46, Cannot verify)

Current:

```text
"Learn the stages of a federal pursuit in order: identify, qualify, capture, proposal, submit, award."
```

Replacement:

```text
"Learn one common way to name the stages of a federal pursuit: identify, qualify, capture, proposal, submit, award. Companies name and split them differently, so ask how this one does."
```

### F-37: revops-topics-1.js, colors (what) (R-49, Cannot verify)

Current:

```text
The colors and their meanings vary between companies, so ask which ones this company uses.
```

Replacement:

```text
Companies may use other colors, or give a color a different job, so ask which ones this company uses.
```

### F-38: revops-topics-1.js, colors (table, Pink row) (R-48, Partly right)

Current:

```text
["Pink", "Whether the early draft follows the win strategy"]
```

Replacement:

```text
["Pink", "Compliance, and how well the proposal carries out the win strategy"]
```

### F-39: revops-topics-1.js, colors (why) (R-51, Cannot verify)

Current:

```text
Writers and capture managers run them.
```

Replacement:

```text
Who leads them differs by company.
```

### F-40: revops-topics-1.js, colors (a) (R-49, Cannot verify)

Current:

```text
because the names and their meanings vary between companies.
```

Replacement:

```text
because companies may use the names differently.
```

### F-41: revops-topics-1.js, feddata (table, SAM.gov row) (R-52, Partly right)

Current:

```text
["SAM.gov", "Contract opportunities that agencies post, and the registration of companies that want to do business with the government [[sam_opps]]"]
```

Replacement:

```text
["SAM.gov", "Contract opportunities that agencies post [[sam_opps]], the registration of companies that want to do business with the government [[sam_reg]], and now also the contract award data that used to be in FPDS [[fpds]]"]
```

### F-42: revops-topics-1.js, feddata (table, FPDS row) (R-53, Outdated)

Current:

```text
["FPDS", "The record of federal contract awards and changes to them [[fpds]]"]
```

Replacement:

```text
["FPDS, now inside SAM.gov", "The record of federal contract awards and changes to them. FPDS.gov now sends you to SAM.gov, where searching the award data needs a SAM.gov account [[fpds]]"]
```

### F-43: revops-topics-1.js, feddata (a) (R-53, Outdated)

Current:

```text
FPDS holds the underlying contract records, so I'd use it to check details
```

Replacement:

```text
The contract award data in SAM.gov, which used to be FPDS, holds the underlying contract records, so I'd use it to check details
```

### F-44: revops-topics-1.js, leaveout (table row 5) (R-60, Partly right)

Current:

```text
["Writing or pricing proposals", "Proposal writers and capture managers do it, not growth operations analysts"]
```

Replacement:

```text
["Writing or pricing proposals", "Proposal and pricing teams do it. The Leidos posting doesn't list it, and a capture analyst posting names Pricing and Proposals as teams the analyst works with [[leidos_job capture_job]]"]
```

### F-45: revops-topics-1.js, leaveout (checks 1) (R-61, Partly right)

Current:

```text
A clawback takes back commission when a customer leaves early.
```

Replacement:

```text
A clawback takes back commission already paid, for example when the money is not collected or a signed contract changes, such as an early cancellation. [[varicent]]
```

### F-46: revops-topics-2.js, funnel (why) (R-63, Partly right)

Current:

```text
5 of 21 descriptions ask you to find a bottleneck or say where sales should focus. [[count]]
```

Replacement:

```text
5 of 21 descriptions ask you to analyze sales or go-to-market data and recommend, for example by finding a bottleneck or saying where sales should focus. [[count]]
```

### F-47: revops-topics-2.js, forecast (more 4) (R-70, Partly right)

Current:

```text
With the forecast as the base it would be 15.0%
```

Replacement:

```text
With the forecast as the base it would be minus 15.0%
```

### F-48: revops-topics-2.js, objects (why) (R-73, Partly right)

Current:

```text
but only 1 of 21 candidate reports describes an interview built around a CRM.
```

Replacement:

```text
but only 1 of the 18 candidate reports in our count describes an interview built around a CRM.
```

### F-49: revops-topics-2.js, objects (more 3) (R-74, Partly right)

Current:

```text
so contact data goes out of date every year. [[bls_tenure]]
```

Replacement:

```text
so every year some of your contacts change jobs and their records go out of date. [[bls_tenure]]
```

### F-50: revops-topics-2.js, dupes (why) (R-76, Partly right)

Current:

```text
No candidate report names cleanup as the task (0 of 21),
```

Replacement:

```text
No description in our count names cleanup as the task (0 of 21),
```

### F-51: revops-topics-2.js, dupes (more 2) (R-77, Partly right)

Current:

```text
A duplicate rule compares new records only with records already saved, not with each other. So dedupe a load file before you load it. [[sf_duprules]]
```

Replacement:

```text
A rule set to block or alert compares records saved together only with records already saved, not with each other, so both copies get in. A rule set to report still lists them. So dedupe a load file before you load it. [[sf_duprules]]
```

### F-52: revops-topics-2.js, bulk (table, Rehearse row) (R-81, Partly right)

Current:

```text
"Run it in a Partial Copy or Full sandbox, which hold data. A Developer sandbox has none [[sf_sandbox]]"
```

Replacement:

```text
"Run it in a Partial Copy or Full sandbox, which copy production data (a sample in Partial Copy, all of it in Full). A Developer sandbox copies only the setup [[sf_sandbox]]"
```

### F-53: revops-topics-2.js, capacity (more 2) (R-84, Partly right)

Current:

```text
Bottom-up starts from what each territory can produce.
```

Replacement:

```text
Bottom-up starts with managers and sellers setting quotas they believe they can reach, which then go up to the leaders.
```

### F-54: revops-topics-2.js, territory (more 2) (R-87, Partly right)

Current:

```text
If only 3 of 20 sellers reach quota, suspect the quotas or territories before the sellers. [[bridge]]
```

Replacement:

```text
In the Bridge Group's 2026 survey, 48% of account executives reached quota. [[bridge]] So if only 3 of 20 sellers (15%) reach it, suspect the quotas or territories before the sellers.
```

### F-55: revops-topics-2.js, routing (table, Weighted row) (R-89, Partly right)

Current:

```text
"A ramping seller gets a smaller share, such as half [[revhero]]"
```

Replacement:

```text
"A ramping seller gets a smaller share, such as 10% to 15% of the team's leads at first, raised as they ramp [[revhero]]"
```

### F-56: revops-topics-2.js, routing (more 3) (R-91, Cannot verify)

Current:

```text
Many teams set a rule such as a first reply within minutes in working hours.
```

Replacement:

```text
A routing vendor says a reply within five minutes greatly improves the chance of reaching the person, compared with 30 minutes or more. [[leandata]] So set a target in minutes for working hours.
```

### F-57: revops-topics-2.js, bottleneck (why) (R-92, Cannot verify)

Current:

```text
[[g_rippling]]
```

Replacement:

```text
[[count g_rippling]]
```

### F-58: revops-practice.js, M5 (answer) (R-70, Partly right)

Current:

```text
With the forecast as the base it would be 15.0%
```

Replacement:

```text
With the forecast as the base it would be minus 15.0%
```

### F-59: revops-practice.js, M15 (answer) (R-77, Partly right)

Current:

```text
Both rows are created, because records saved at the same time are compared only with records already in Salesforce, not with each other.
```

Replacement:

```text
Both rows are created, because a rule that blocks or alerts compares records saved at the same time only with records already in Salesforce, not with each other. A rule set to report still lists the pair.
```

### F-60: revops-practice.js, M21 (answer) (R-48, Partly right)

Current:

```text
Pink checks that the early draft follows the win strategy,
```

Replacement:

```text
Pink checks compliance and how well the proposal carries out the win strategy,
```

### Optional fixes, for rows marked Correct

These add a citation the guide lacks. O-2 and O-3 go together, and O-3 adds a new source, forrester_quota.

### O-1: revops-topics-1.js, leaveout (table row 4) (R-59, Correct)

Current:

```text
["A take-home for Leidos", "0 of 4 reports and 0 of 8 postings mention one"]
```

Replacement:

```text
["A take-home for Leidos", "0 of 4 reports and 0 of 8 postings mention one [[count]]"]
```

### O-2: revops-topics-2.js, capacity (more 3) (R-85, Correct)

Current:

```text
Example: quotas of $11M under a $10M target is 10% over-assigned."
```

Replacement:

```text
Example: quotas of $11M under a $10M target is 10% over-assigned. [[forrester_quota]]"
```

### O-3: revops-sources.js, new source forrester_quota, added after hbr_leads (R-85, Correct)

Current:

```text
hbr_leads: { g: DATA, t: "Harvard Business Review: the short life of online sales leads (2011)", u: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
```

Replacement:

```text
hbr_leads: { g: DATA, t: "Harvard Business Review: the short life of online sales leads (2011)", u: "https://hbr.org/2011/03/the-short-life-of-online-sales-leads" },
      forrester_quota: { g: DATA, t: "Forrester blog: sales success is not about hitting quota (May 2020)", u: "https://www.forrester.com/blogs/sales-success-not-about-hitting-quota/" },
```

## 3. Links

All 64 source URLs were opened on 2026-12-23. 61 open. The 3 Glassdoor pages refuse automated reads.

Blocked to automated reads (HTTP 403, not worked around; they may open for a person in a browser):

- g_rippling: https://www.glassdoor.com/Interview/Rippling-Interview-E2521509-RVW104214580.htm
- g_linkedin: https://www.glassdoor.com/Interview/LinkedIn-Sales-Operations-Analyst-Interview-Questions-EI_IE34865.0,8_KO9,33.htm
- g_leidos: https://www.glassdoor.com/Interview/Leidos-Interview-E730545-RVW74547314.htm

The claims that cite them match the count note, which recorded them from search summaries, so fixes F-12, F-13 and F-57 cite [[count]] beside them.

Redirects that make the title or the claim out of date:

- clip_hire: https://www.clipboard.com/blog/our-philosophy-on-hiring now redirects to https://www.clipboard.com/resources/blog/how-we-hire-at-clipboard, titled "How We Hire at Clipboard" (5 February 2026). Fix F-1.
- folsom_job: https://www.ycombinator.com/companies/folsom-ai/jobs/Sd6rTgj-gtm-engineer now redirects to https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer, "GTM Engineer at Reason". Fix F-2.
- fpds: https://www.fpds.gov/ now redirects to https://sam.gov/contracting, because FPDS.gov has been retired into SAM.gov. Better URL: https://sam.gov/fpds ("Contract Award Data in SAM.gov"). Fix F-7.

Redirects that do no harm (the title still fits): gmail_rules goes to https://support.google.com/mail/answer/81126; sam_opps goes to https://sam.gov/opportunities; govwin goes to https://www.deltek.com/products/govwin/; sf_winrate, sf_velocity and sf_quota gain ?bc=OTH; Salesforce Help pages gain language=en_US.

Opens, but does not back the claim it is cited for:

- sf_soql: the SELECT page does not mention joins. Better URL: https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql-relationships.html (Relationship Queries). The SOQL overview, https://developer.salesforce.com/docs/platform/salesforce-soql-sosl/guide/sforce-api-calls-soql.html, would also do. Fix F-4.
- sam_opps backs only the opportunities half of its row. Fixes F-6 and F-41 add sam_reg for registration.
- gtmsearch is cited for a rule on AI in take-homes that is on the same site's AI policy page, not on this one. Fixes F-9 and F-28 add gtmsearch_ai.

Titles that mislead a little:

- count: reads as 21 interviews plus 3 postings, but the 3 postings are among the 21. Fix F-8.
- secfix_job: the posting is for recent graduates in India, which the title does not say. Fix F-3.

Read in a browser or with a web fetch because plain fetches were refused (no change needed): the 8 developer.salesforce.com pages (sf_leadconvert, sf_dupheader, sf_merge, sf_account, sf_owner, sf_upsert, sf_ldv, sf_soql) all open with the titles the guide gives; bls_tenure refuses plain fetches but opens with a web fetch; fpp timed out to a plain fetch but opens with a web fetch (section 5.8).

Same wording outside the five files (not part of this check, listed so one correction reaches every copy):

- The draft glossary term fpds (data/t/salesops.js), which the feddata topic links to, and the draft question that explains FPDS as the record of awards (data/q/salesops.js): both are right about the data, but could add that FPDS.gov now redirects to SAM.gov, where the award data lives.
- coverage_se_presales.md, section 6: it says the recruiter guide lets candidates use their usual AI tools in take-homes (see R-31), and it names Folsom AI, which now posts as Reason (see R-99).
- coverage_sales_revops.md: it gives Kin's wording as clean test and control groups (see R-22), and its claim that colors and their meanings vary between firms comes from a search summary that neither vendor page confirms (see R-49).
- revops_facts_and_salesops_check.md, PM-9: it writes 15.0% without the minus sign (see R-70).

## 4. Counts

- Rows checked: 101. Each row is one claim or a group of related claims, and together they cover every cited claim, every number and every link in the five files.
- Correct: 54
- Partly right: 36
- Wrong: 0
- Outdated: 3
- Cannot verify: 8
- Fixes needed: 60 (in 47 rows). Optional fixes: 3.
- Source URLs checked: 64. Open: 61. Blocked to automated reads: 3 (Glassdoor). Outdated title or address: 3 (clip_hire, folsom_job, fpds). Opens but does not back its claim: 1 (sf_soql).
- Arithmetic: every table, practice answer and model answer was worked again. One error: the sign of the forecast-based error (R-70).

