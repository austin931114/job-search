# 42. Recruiter screens, staffing agencies, pay and offers (2026-12-23)

This note says what the first calls and the final steps of a hiring process test or ask, as of December 2026, what was added to the site for them, and which sources back it. It covers the recruiter and hiring manager screens, the 60-second introduction, the hard questions (the layoff and the time since, a change of job family, less pay, "overqualified", freelance work, work authorization and citizenship), staffing agency calls, pay, offers and the checks after them, what to do after each round, and interviews in Mandarin.

Where the evidence is:

- Six research notes in [`research_notes/Recruiter screens and offers/`](https://github.com/austin931114/job-search/tree/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/research_notes/Recruiter%20screens%20and%20offers): `screens-questions-followup.md`, `hard-questions-work-authorization.md`, `staffing-agencies.md`, `pay-law-and-market.md`, `offers-checks-i9.md` and `mandarin-bilingual.md`. Each finding there carries its source, its date, and a tag for how often it comes up and how strong the evidence is.
- The full report built from those notes: [`reports/Recruiter screens and offers.md`](https://github.com/austin931114/job-search/blob/1d7f9c79c3b86dc28c07786d42cb6f2862d48ac9/reports/Recruiter%20screens%20and%20offers.md).
- The site: the interview guide `site/interview.html?guide=hire` (files `site/data/interview/hire-*.js`), its term cards `site/data/t/hiring.js`, the subjects in the group "First calls, agencies and offers" in `site/data/subjects.js`, and the job family "First calls and final steps, for any job" in `site/data/paths.js`.
- The model answers in this note and on the site are for any candidate. The owner's own answers are not here.

## Counts

| | Count | Notes |
|---|---|---|
| Topics in the guide | 33 | 23 More important, 10 Less important, each with a model answer to say out loud |
| Quick review ideas | 22 | 15 More important, 6 Less important, 1 Can skip |
| Practice questions | 45 | 16 easy, 20 medium, 9 hard; 31 More important, 13 Less important, 1 Can skip |
| Term cards | 20 | W2, 1099, corp-to-corp, contract-to-hire, right to represent, duplicate submission, VMS, bill rate, US person, Form I-9, E-Verify, contingent and exploding offers, sign-on clawback, vesting cliff, strike price, adverse action, pay transparency, salary history ban, knockout question |
| Sources | 145 | 58 laws and government guidance, 8 government data, 23 employer and agency pages, 13 law firm summaries, 20 surveys, 23 guides and news. Each was opened on 2026-12-23 unless its entry below says otherwise |
| Subjects | 12 new, 2 changed | The new group "First calls, agencies and offers"; the subjects "The recruiter call" and "Your questions to them" now read the new topics first |
| Study sheets | 7 new, 3 changed | The job family `calls`, and the shared recruiter, hiring manager and final round sheets |

## What changed in the shared files

- `site/data/subjects.js`: the subject `recruiter` reads `hire#screen hire#aiscreen se#recruiter`, and `questions` reads `hire#ask se#ask support#g-ask`. A new group `hire` holds 12 subjects: `hire-intro`, `hire-manager`, `hire-leaving`, `hire-fit`, `hire-auth`, `hire-agency`, `hire-rtr`, `hire-pay`, `hire-offer`, `hire-checks`, `hire-follow` and `hire-mandarin`. Every one of the 20 term cards belongs to one of them.
- `site/data/paths.js`: the shared recruiter sheet now has, as More important, "Tell me about yourself", "Why you left", "Work authorization" and "The pay question"; the hiring manager sheet starts with "The hiring manager screen"; the final round sheet lists the offer, the checks and the follow-up as Less important. Since every job family uses these sheets, all 22 earlier families now show them. A new group "Any job: first calls, agencies and offers" holds the family `calls`, with seven sheets: the recruiter screen, the hiring manager, a staffing agency call, the offer and the negotiation, the checks and Form I-9, after any round, and a Mandarin check.
- `site/data/files.js`: the seven guide files and the term cards. `site/data/picks.js` was rebuilt with `node tools/subject-picks.js`.
- `site/data/topics.js` did not change. The term cards use the existing quiz topic `hiring` ("Hiring process").

## How the tags were set

No survey counts how often each screening question is asked, so the tags are a judgment from the sources. More important means that most first calls or most offers include it, or that a wrong answer ends the process. Less important means that it comes up for some jobs or some candidates. Can skip means that it rarely changes an outcome.

| Topic | Tag | Why |
|---|---|---|
| The recruiter screen | More | About 35% of candidates pass it in Ashby's data from 54 million applications |
| When the first interviewer is an AI | More | 52% of employers in Greenhouse's 2026 survey use AI interviewers; most candidates are not told in advance |
| Tell me about yourself | More | Opens nearly every first call, in every career guide read |
| The hiring manager screen | More | The second step at every employer that publishes its process (Capital One, Amazon, Booz Allen) |
| Why did you leave, and what since | More | 63% of hiring managers say a gap needs an explanation; 1.2 million announced job cuts in 2025 |
| Why this kind of job | More | Asked whenever the resume shows another job family; 74% of hiring decision makers fear a step-down hire will leave |
| Less pay | More | 82% of hiring managers stopped replying to someone whose expectations were above the budget |
| Overqualified | More | 74% fear the person will leave, 75% that they will lose motivation |
| Freelance work | More | Any resume line of contract work draws it, and background checks verify it with documents |
| Work authorization | More | On almost every application and many first calls; a wrong click is a knockout |
| Are you a US citizen? | More | Common in Northern Virginia, where many jobs need a clearance |
| Personal questions they shouldn't ask | Less | Not common, but useful to recognize |
| The first call with a staffing agency | More | The usual route into contract work in Northern Virginia |
| W2, 1099 and corp-to-corp | More | Asked on every agency call |
| The hourly rate, and turning it into a salary | More | Asked on every agency call, and the rate is hard to change after submission |
| Contract-to-hire | Less | Only for contract-to-hire jobs; no current conversion data |
| The right to represent, and duplicate submissions | More | Every agency submission needs one; a duplicate can end the candidacy |
| What personal data to share, and when | More | Every agency call; 24,688 employment scam complaints to the FBI in 2025 |
| "What are you expecting?" | More | Almost every recruiter screen |
| Virginia's pay rules | More | In force July 1, 2026, for every Virginia posting |
| Market pay | Less | Useful only when no range is posted |
| Negotiating the offer | More | Every offer; only 30.4% of new hires negotiated, and 90.2% of those got something |
| From the verbal offer to the start date | More | Every offer |
| Background checks and references | More | Most offers are contingent on them |
| Comparing offers | Less | Only with two offers at once |
| Startup stock options | Less | Only at private companies |
| Form I-9 and E-Verify | Less | Every new hire, but it rarely needs preparation |
| Non-compete and invention clauses | Less | In some offer letters |
| Questions to ask | More | Every round ends with it; having none was a top mistake for 25% of hiring managers |
| Thank-you notes and follow-up | More | After every round; it costs minutes |
| Taiwanese and Chinese firms | Less | Only for those employers |
| The Mandarin check | Less | Only for bilingual roles |
| Mandarin terms | Less | Only for interviews in Mandarin |

## The ten answers to practice out loud first

1. Tell me about yourself, in the version for the job family of the next interview.
2. Why did you leave, and what have you done since?
3. What are you expecting for pay?
4. The two work authorization questions.
5. Are you a US citizen? (and the clearance question behind it)
6. Why this kind of job, after a different one?
7. Tell me about your freelance work.
8. The staffing agency's "What rate are you looking for?", with W2 and corp-to-corp numbers worked out.
9. "This pays less than your last job" and "You seem overqualified".
10. The questions you ask at the end, and the negotiation call when an offer comes.

## Facts that were checked and corrected

- Virginia's pay range and salary history law is Code section 40.1-28.7:12, from 2026 chapters 996 and 1063 (SB 215 and HB 636), signed April 22, 2026, in force July 1, 2026, with a cure period of 15 business days. Bills named HB 1895 and SB 1122 could not be confirmed; only the 2025 bill SB 1132 was found. Section 2.2-2901.1 says nothing about salary history.
- The rule that protects a former employer who gives a reference is Code section 8.01-46.1, not 8.01-46.
- Section 19.2-389.3 was repealed on July 1, 2026. The Clean Slate rule in section 19.2-392.15 (sealed records need not be disclosed) has been in force since the same day.
- DC's pay transparency rule started on June 30, 2024.
- Apex Systems' parent ASGN renamed itself Everforth on April 24, 2026 (NYSE: EFOR); it is based in Glen Allen, Virginia, and on December 22, 2026 it said it will retire its old brand names. TEKsystems' own contact page gives its address in Hanover, Maryland (confirmed in the review of 2026-12-23); its parent, Allegis Group, is private and files nothing with the SEC. Kelly Services agreed to buy Motion Recruitment on May 2, 2024, closed on May 31, 2024, and plans to move it to the Kelly Technology name in 2027.
- The Labor Department's final rule of November 19, 2026 rescinds the 2024 independent contractor rule, in force January 22, 2027.
- Under the Justice Department's Data Security Program, anyone in the United States counts as a US person, and 28 CFR 202.256 also names citizens, nationals, lawful permanent residents, refugees and people granted asylum (checked on 2026-12-23). The guide first cited the December 2026 Focus Taiwan report for TSMC's answer to the 2024 class action; that report is about a separate suit, so the guide now says so.

## Gaps

- No survey measures how often each screening question is asked, or the best length of an introduction. The often-quoted "93% of hiring managers ask it" has no primary source.
- No public data on how many contractors work on W2, 1099 or corp-to-corp, or on how often contract-to-hire jobs convert in 2025 or 2026.
- The lengths of a right to represent (30 to 90 days), the private conversion fees (15% to 25%) and the advice on duplicate submissions rest on one recruiting firm's blog posts from November and December 2026. The guide names them as one firm's view. (Review of 2026-12-23: the guide did so in only two of six places; all now carry the label. Other sources were found since: published conversion terms from Insight Global, Arizona and Virginia run about 15% to 23% early, and at these three and KORE1 the fee falls to zero after about 640 to 1,040 billed hours. KORE1 doesn't publish where its fee starts: the 20% on its page is for a direct hire. By its own records 37.5% of its contract-to-hire placements converted, 207 of 552, and a recruiting software glossary also gives 30 to 90 days for a right to represent.)
- Whether Virginia's 2026 pay transparency and salary history law covers staffing agencies was not confirmed. (Review of 2026-12-23: the law does not name agencies, but an agency that hires you onto its own W2 payroll fits Title 40.1's definition of employer, and the state labor department's fact sheet of 2026-11-16 says a recruiter's posting for an employer must show the range. New York and New Jersey name employment agencies in their laws; Illinois and California make the third party that posts the job include the range.)
- The enacted text of HB 238 (misclassification damages counted as wages, July 1, 2026) could not be read; the guide cites a law firm summary. (Review of 2026-12-23: the enacted text, 2026 Acts chapter 1040, was read. Misclassification damages now count as wages under Va. Code 40.1-29, which gives the wages owed plus an equal amount, interest and attorney fees, and triple the wages if the employer knowingly failed to pay. An employer that pays within 14 days of notice can claim a good faith defense. The guide now cites the Code.)
- No reliable 2025 or 2026 data on how many days an experienced hire gets to decide on an offer.
- No Taiwanese or Chinese firm publishes its full US interview process; the guide uses postings, news and a few candidate descriptions.
- The newest study of thank-you notes is from 2017.
- The Mandarin term pairs come from Chinese Wikipedia's shared list of IT terms, a few company pages and one mainland news report. Taiwan's official term databases (NAER, the Ministry of Education's lists and termonline) were not queried (review of 2026-12-23: termonline is mainland China's database, run by its national terms committee; Taiwan's is NAER's 樂詞網. The review checked the table against NAER and the Ministry of Education dictionary, and in part against termonline, and fixed two wrong pairs), and no source documents Taiwanese or Chinese firms in the US asking about age or marriage. Interview lengths at TSMC, Lenovo and TikTok come from candidates' own reports.
- The research ran out of web searches near the end, so some pages were seen only in search results. Those are marked in the research notes and are not used as the only source for any fact on the site, except the FTC's September 2025 non-compete notice, whose title is marked "not opened". (Review of 2026-12-23: this was not quite true. The screen length, the follow-up timing, Carta's vesting figures and "no Virginia limit on invention clauses" also rested on search results alone. Each is now labeled in the guide, and the FTC notice was opened.)

## Older sources, used for facts that have not changed

- Patrick McKenzie on salary negotiation (2012) and Agan, Cowgill and Gee on salary history bans (2020): the reasoning behind asking for the range first.
- Robert Half on thank-you notes (2017) and SHRM on phone screens (2016): the newest sources on those points.
- The Justice Department's letter on the two screening questions (2022) and the EEOC's national origin guidance (2016): both are still the agencies' positions.
- E-Verify's photo matching page (2018), 5 CFR 7.3 (1976), the Labor Department's computer worker fact sheet (2024) and JPMorgan Chase's onboarding guide (2023): rules or processes that have not changed.

## Sources

Each source below is cited by the guide. The research notes list about 300 more, with what each one says.

### Laws, regulations and government guidance

- Code of Virginia 40.1-28.7:12: pay ranges in postings, no salary history (in force July 1, 2026). https://law.lis.virginia.gov/vacode/title40.1/chapter3/section40.1-28.7:12/
- Code of Virginia 2.2-3905: the Virginia Human Rights Act, and the national security exception for citizenship. https://law.lis.virginia.gov/vacode/title2.2/chapter39/section2.2-3905/
- Code of Virginia 40.1-28.7:8: non-competes banned for low-wage employees. https://law.lis.virginia.gov/vacode/title40.1/chapter3/section40.1-28.7:8/
- Code of Virginia 8.01-46.1: what a former employer may say about you. https://law.lis.virginia.gov/vacode/title8.01/chapter3/section8.01-46.1/
- Code of Virginia 19.2-392.15: sealed records need not be disclosed (rule in force July 1, 2026). https://law.lis.virginia.gov/vacode/title19.2/chapter23.2/section19.2-392.15/
- Code of Virginia 40.1-28.7:7: a worker paid for work is presumed an employee. https://law.lis.virginia.gov/vacode/title40.1/chapter3/section40.1-28.7:7/
- Code of Virginia 40.1-29: how often wages must be paid. https://law.lis.virginia.gov/vacode/title40.1/chapter3/section40.1-29/
- 8 U.S.C. 1324b: citizenship status and national origin discrimination (Cornell LII). https://www.law.cornell.edu/uscode/text/8/1324b
- 32 CFR 117.10: security clearances and non-citizens (Cornell LII). https://www.law.cornell.edu/cfr/text/32/117.10
- 5 CFR 7.3: citizenship for the federal competitive service (rule from 1976, unchanged). https://www.law.cornell.edu/cfr/text/5/7.3
- 22 CFR 120.62: who is a US person under ITAR (Cornell LII). https://www.law.cornell.edu/cfr/text/22/120.62
- 15 CFR 772.1: who is a US person under the EAR (Cornell LII). https://www.law.cornell.edu/cfr/text/15/772.1
- 15 U.S.C. 1681b: background checks need your written permission (Cornell LII). https://www.law.cornell.edu/uscode/text/15/1681b
- 15 U.S.C. 1681c: the seven-year limit, and the $75,000 exception (Cornell LII). https://www.law.cornell.edu/uscode/text/15/1681c
- 26 U.S.C. 422: incentive stock options (Cornell LII). https://www.law.cornell.edu/uscode/text/26/422
- 26 CFR 1.409A-1: how a private company values its stock (Cornell LII). https://www.law.cornell.edu/cfr/text/26/1.409A-1
- Justice Department, IER: letter on the two screening questions it calls appropriate (September 2022, still its position). https://www.justice.gov/media/1248166/dl
- Justice Department, IER: citizenship status discrimination, for employers (April 2024). https://www.justice.gov/crt/page/file/1080256/download
- Justice Department, IER: export control rules and hiring (March 2024). https://www.justice.gov/crt/media/1287536/dl
- EEOC: pre-employment questions about citizenship. https://www.eeoc.gov/pre-employment-inquiries-and-citizenship
- EEOC: prohibited employment policies and practices. https://www.eeoc.gov/prohibited-employment-policiespractices
- EEOC: questions about marital status and children. https://www.eeoc.gov/pre-employment-inquiries-and-marital-status-or-number-children
- EEOC: guidance on national origin discrimination, including language rules (November 2016, still in force). https://www.eeoc.gov/laws/guidance/eeoc-enforcement-guidance-national-origin-discrimination
- Justice Department: settlement over job ads that discouraged US workers (April 7, 2026). https://www.justice.gov/opa/pr/civil-rights-division-obtains-settlement-company-discouraged-us-workers-applying-jobs
- EEOC: lawsuit over an "ONLY H-1B" recruiting email (September 30, 2026). https://www.eeoc.gov/newsroom/eeoc-sues-sibitalent-h-1b-visa-based-national-origin-discrimination
- USCIS Handbook for Employers M-274, section 7: evidence of employment authorization for certain categories. https://www.uscis.gov/i-9-central/form-i-9-resources/handbook-for-employers-m-274/70-evidence-of-employment-authorization-for-certain-categories
- USCIS: Form I-9, the current edition (page updated June 3, 2026). https://www.uscis.gov/i-9
- USCIS I-9 Central: completing Section 1 (updated September 11, 2026). https://www.uscis.gov/i-9-central/complete-correct-form-i-9/completing-section-1-employee-information-and-attestation
- USCIS I-9 Central: completing Section 2 (updated September 18, 2026). https://www.uscis.gov/i-9-central/complete-correct-form-i-9/completing-section-2-employer-review-and-verification
- USCIS I-9 Central: remote examination of documents (updated September 26, 2025). https://www.uscis.gov/i-9-central/remote-examination-of-documents
- E-Verify: how the verification process works. https://www.e-verify.gov/node/758
- E-Verify: photo matching (page from 2018, rule unchanged). https://e-verify.gov/employers/verification-process/photo-matching
- FTC: employer background checks and your rights (August 2025). https://consumer.ftc.gov/articles/employer-background-checks-and-your-rights
- FTC: it drops its appeals on the non-compete rule (September 5, 2025; seen in search results, not opened). https://ftc.gov/news-events/news/press-releases/2025/09/federal-trade-commission-files-accede-vacatur-non-compete-clause-rule
- FTC: how to spot a job scam (September 24, 2025). https://consumer.ftc.gov/consumer-alerts/2025/09/how-spot-job-scam
- FBI IC3: North Korean IT workers conducting data extortion, and face-swapping in video interviews (January 23, 2025). https://www.ic3.gov/PSA/2025/PSA250123
- IRS: independent contractor or employee? (updated December 9, 2026). https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee
- IRS Topic 554: self-employment tax (updated November 9, 2026). https://www.irs.gov/taxtopics/tc554
- IRS Topic 759: federal unemployment tax (updated November 9, 2026). https://www.irs.gov/taxtopics/tc759
- IRS: estimated taxes (updated November 23, 2026). https://www.irs.gov/businesses/small-businesses-self-employed/estimated-taxes
- IRS: single member limited liability companies (updated July 27, 2026). https://www.irs.gov/businesses/small-businesses-self-employed/single-member-limited-liability-companies
- IRS: instructions for Forms 1099-MISC and 1099-NEC (December 2026). https://www.irs.gov/instructions/i1099mec
- IRS Topic 427: stock options (reviewed September 24, 2026). https://www.irs.gov/taxtopics/tc427
- IRS Publication 15 (2027): withholding on bonuses, and the 2027 Social Security wage base. https://www.irs.gov/publications/p15
- Social Security Administration: the wage base for each year, 1937 to 2027. https://www.ssa.gov/oact/cola/cbb.html
- IRS: the 401(k) limit rises to $25,500 for 2027 (November 12, 2026). https://irs.gov/newsroom/401k-limit-increases-to-25500-for-2027-ira-limit-remains-7500
- Labor Department Fact Sheet 17E: overtime and computer workers (August 2024). https://www.dol.gov/agencies/whd/fact-sheets/17e-overtime-computer
- Commerce Department, BIS: deemed exports FAQ (July 2025). https://www.bis.gov/media/documents/deemed-exports-faqs.pdf
- Justice Department: Data Security Program FAQ (September 24, 2025). https://www.justice.gov/nsd/media/1415006/dl
- 28 CFR 202.256: who is a US person under the Data Security Program, including permanent residents (Cornell LII). https://www.law.cornell.edu/cfr/text/28/202.256
- Maryland Department of Labor: wage range transparency FAQ. https://labor.maryland.gov/labor/wages/esswagerangefaq.shtml
- DC Attorney General: advisory on wage transparency (July 23, 2025). https://oag.dc.gov/release/attorney-general-schwalb-issues-business-advisory
- New York Department of Labor: pay transparency. https://dol.ny.gov/pay-transparency
- Virginia Department of Labor and Industry: the average weekly wage for 2026. https://doli.virginia.gov/?p=23825188
- Virginia IT Agency: staff augmentation user guide, with the right to represent form (August 2024). https://www.vita.virginia.gov/media/vitavirginiagov/supply-chain/pdf/VA-SA-Users-Guide.pdf
- Virginia IT Agency: rate card for contract VA-210625-CAI (in force June 26, 2026). https://www.vita.virginia.gov/media/vitavirginiagov/supply-chain/pdf/RATE-CARD-FOR-EXHIBIT-B-VA-210625-CAI.pdf
- Virginia IT Agency: contractor conversion fees, contract VA-210625-CAI (in force June 26, 2026). https://vita.cobblestonesystems.com/public/ViewFile.aspx?fid=23710&cid=1989
- New York City: automated employment decision tools (Local Law 144). https://www.nyc.gov/site/dca/about/automated-employment-decision-tools.page
- Interagency Language Roundtable: the ILR speaking levels. https://www.govtilr.org/Skills/ILRscale2.htm

### Government data

- BLS: 28% of unemployed people looking 27 weeks or more, November 2026 (December 10, 2026). https://www.bls.gov/opub/ted/2026/number-of-people-unemployed-for-less-than-5-weeks-declined-by-253000-in-november-2026.htm
- BLS: job openings and labor turnover, October 2026 (December 1, 2026). https://www.bls.gov/news.release/jolts.nr0.htm
- BLS: occupational employment and wages, May 2025 (May 15, 2026). https://www.bls.gov/news.release/archives/ocwage_05152026.htm
- BLS: wages by occupation in the Washington metro area, May 2025. https://data.bls.gov/oes/#/area/0047900/2025 (the medians on the site were compared with this page on 2026-12-23; the 25th percentiles come from the BLS API)
- BLS: what these wage figures include and leave out, item D.3. https://www.bls.gov/oes/oes_ques.htm
- BLS: employer costs for employee compensation, September 2026 (December 16, 2026). https://www.bls.gov/news.release/ecec.nr0.htm
- BLS: employer costs by occupation and industry, table 4 (December 16, 2026). https://www.bls.gov/news.release/ecec.t04.htm
- FBI IC3: 2025 annual report, employment scams (April 2026). https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf
- Fairfax County: FY 2027 pay plan S. https://www.fairfaxcounty.gov/hr/sites/hr/files/Assets/documents/HR/CompensationPlans/FY2027/splan.pdf
- Fairfax County HR: frequently asked questions, on where new hires start in a range. https://www.fairfaxcounty.gov/hr/frequently-asked-questions-faqs

### Employers' and agencies' own pages and postings

- Capital One: what to expect during your interview. https://www.capitalonecareers.com/what-to-expect-during-your-capital-one-interview-students-101
- Amazon: how the interview process works, phone screens and loops (February 19, 2025). https://www.aboutamazon.com/news/workplace/amazon-interview-process-phone-screens-loops
- Booz Allen: our application and hiring process. https://www.boozallen.com/careers/candidate-resources/our-application-and-hiring-process.html
- AWS documentation: how an AI interviewer's scoring works. https://docs.aws.amazon.com/talent/latest/userguide/how-scoring-works.html
- HireVue: its AI interviewer. https://www.hirevue.com/solutions/ai-interviewer
- Amazon: Support Engineer II, AWS Support Engineering, with its pay range (read December 23, 2026). https://www.amazon.jobs/en/jobs/10624392/support-engineer-ii-aws-support-engineering
- Amazon: data center technician, Louisa, Virginia (posted December 18, 2026). https://www.amazon.jobs/en/jobs/10633558/data-center-technician
- Amazon: Tech Infra Program Manager II (posted December 23, 2026). https://www.amazon.jobs/en/jobs/10636592/tech-infra-program-manager-ii
- Capital One: Senior Data Analyst, McLean (posted December 15, 2026). https://capitalone.wd12.myworkdayjobs.com/Capital_One/job/McLean-VA/Senior-Data-Analyst---Emerging-Payments---AirKey_R1005307-2
- Capital One: Data Engineer 4, McLean (posted December 8, 2026). https://capitalone.wd12.myworkdayjobs.com/Capital_One/job/McLean-VA/Data-Engineer-4_R1007260-1
- Capital One: Associate Project Manager, McLean. https://capitalone.wd12.myworkdayjobs.com/Capital_One/job/McLean-VA/Associate-Project-Manager--Regulatory-Affairs_R1004762-2
- Snowflake: implementation engineer, remote (posted December 11, 2026). https://jobs.ashbyhq.com/snowflake/7e7eb6a8-fc30-46dd-b9d7-c881447b04c9
- TSMC Arizona: 2026 Corporate Planning Engineer, Mandarin a plus (posted December 19, 2026). https://ro.careers.tsmc.com/job/Phoenix-2026-Corporate-Planning-Engineer-AZ-85083/1331901566/
- Foxconn Industrial Internet: remote software engineer, Mandarin preferred (posted September 29, 2026, on a job board). https://bilingualjobs.io/jobs/software-engineer-foxconn-industrial-internet-a47bb2cec3b53864
- TikTok: announcement of the TikTok USDS Joint Venture (January 23, 2026). https://newsroom.tiktok.com/announcement-from-the-new-tiktok-usds-joint-venture-llc?lang=en
- Insight Global: for consultants, benefits and pay. https://insightglobal.com/consultants/
- Kforce: quarterly report for the third quarter of 2026 (SEC filing). https://www.sec.gov/Archives/edgar/data/0000930420/000093042026000074/kfrc-20260930.htm
- Kforce: fraud alert for job seekers. https://www.kforce.com/fraud-alert/
- JPMorgan Chase: contingent worker onboarding form guide (December 2023). https://www.jpmorganchase.com/content/dam/jpmc/jpmorgan-chase-and-co/documents/candidate-form-submission-user-guide.pdf
- Workday documentation: how duplicate agency candidates are found. https://doc.workday.com/admin-guide/en-us/human-capital-management/recruiting/recruiting-agencies/urs1517229547442.html
- Beeline documentation: candidate and worker duplicate check. https://docs.bpe.beeline.com/beeline-professional/sourcing/candidate-duplicate-check.html
- HireRight: how self-employment is verified. https://support.hireright.com/en-US/articles/self-employment
- Swedish Police Authority: criminal record extracts for use abroad (reviewed April 8, 2026). https://polisen.se/en/services-and-permits/police-record-extracts/extracts-to-be-used-abroad/

### Law firm summaries

- McGuireWoods: new Virginia law requires pay ranges, bans salary history requests (May 5, 2026). https://www.mcguirewoods.com/client-resources/alerts/2026/5/new-virginia-law-requires-employers-post-wage-ranges-prohibits-requesting-salary-history/
- Crowell and Moring: Virginia's 2026 employment laws (May 4, 2026). https://www.crowell.com/en/insights/client-alerts/virginia-goes-to-work-how-the-commonwealths-sweeping-new-employment-protections-impact-employers
- Epstein Becker Green: Virginia pay transparency takes effect July 1, 2026 (June 9, 2026). https://www.ebglaw.com/workforce-bulletin/virginia-pay-transparency-requirements-take-effect-july-1-2026
- Williams Mullen: Virginia mandates pay transparency and bans pay history questions (June 8, 2026). https://www.williamsmullen.com/insights/news/legal-news/virginia-mandates-pay-transparency-and-bans-pay-history-inquiries-starting
- Cooley: new state pay transparency laws (July 6, 2026). https://www.cooley.com/news/insight/2026/2026-07-06-show-me-the-money-or-the-wage-range-new-state-pay-transparency-laws
- Hogan Lovells: Virginia's 2026 employment law overhaul (June 26, 2026). https://www.hlc.com/en/publications/virginias-2026-employment-law-overhaul-what-employers-need-to-know
- Morgan Lewis: Virginia further limits non-competes (June 23, 2026). https://www.morganlewis.com/pubs/2026/06/virginia-further-limits-noncompete-covenants-while-court-addresses-nonsolicitation-covenants
- Morgan Lewis: Virginia's Clean Slate law and background checks (June 30, 2026). https://www.morganlewis.com/pubs/2026/06/virginias-clean-slate-law-expands-requirements-for-employers-performing-criminal-background-checks
- Proskauer: new California and New York limits on stay-or-pay terms (January 12, 2026). https://www.proskauer.com/blog/new-ca-and-ny-laws-target-stay-or-pay-arrangements (No longer cited on the site since the review of 2026-12-23: both laws changed after it.)
- Foley and Lardner: more Form I-9 errors now fined without a chance to fix (September 8, 2026). https://www.foley.com/insights/publications/2026/09/dhs-expands-e-verify-status-change-report-and-substantive-i-9-violations/
- DLA Piper: the $100,000 payment on new H-1B petitions (September 23, 2025). https://www.dlapiper.com/en-us/insights/publications/2025/09/white-house-proclamation-introduces-100000-h-1b-visa-fee
- Mayer Brown: California's rules on AI in hiring, in force October 1, 2025 (August 2025). https://www.mayerbrown.com/en/insights/publications/2025/08/california-adopts-new-employment-ai-regulations-effective-october-1-2025
- Proskauer: Colorado's AI law gets a major rewrite (May 26, 2026). https://www.proskauer.com/blog/colorados-ai-law-gets-major-rewrite-what-now-for-employers

### Surveys and research

- Ashby: recruiting benchmarks from 54 million applications (Talent Trends report). https://www.ashbyhq.com/talent-trends-report/reports/recruiting-operations-benchmarks-talent-trends?view=full
- Resume Genius: 2026 hiring trends, a survey of 1,500 US hiring managers (July 30, 2026). https://resumegenius.com/blog/job-hunting/hiring-trends-report-2026
- CPA Practice Advisor, on the same Resume Genius survey: AI-written applications are now the second red flag (August 13, 2026). https://www.cpapracticeadvisor.com/2026/08/13/ai-written-applications-are-now-the-2-red-flag-in-hiring/188492/
- Resume Genius: human impact of layoffs, a survey of 1,000 laid-off workers (September 4, 2026). https://resumegenius.com/blog/career-advice/human-impact-layoffs-report
- Resume Genius: 2026 hiring insights, on how big a counteroffer hiring managers accept (January 29, 2026). https://resumegenius.com/blog/job-hunting/hiring-insights-report
- Express Employment Professionals and Harris Poll: employers and overqualified candidates (October 8, 2025). https://www.expresspros.com/newsroom/news-releases/news-releases/2025/10/70-percent-of-employers-say-theyll-hire-overqualified-candidates-but-theres-a-catch
- ZipRecruiter: survey of new hires, fourth quarter of 2025. https://www.ziprecruiter-research.org/new-hires-survey-2025-q4
- Challenger, Gray and Christmas: 2025 year-end job cuts report (January 8, 2026). https://www.challengergray.com/blog/2025-year-end-challenger-report-highest-q4-layoffs-since-2008-lowest-ytd-hiring-since-2010/
- Challenger, Gray and Christmas: job cuts, November 2026 (December 3, 2026). https://www.challengergray.com/blog/challenger-report-november-2026-job-cut-plans-rise-71/
- IZA Discussion Paper 18927: how recruiters judge career breaks (September 2026). https://docs.iza.org/dp18927.pdf
- Greenhouse: survey of 2,950 job seekers on AI interviews (2026, sells such tools). https://www.greenhouse.com/blog/2026-candidate-ai-interview-report
- Greenhouse: nine in ten employers think they turned away real candidates (November 19, 2026). https://www.greenhouse.com/newsroom/nine-in-ten-employers-believe-theyve-turned-away-real-candidates-as-ai-floods-job-applications
- Greenhouse: an AI trust crisis in hiring (November 19, 2025). https://www.greenhouse.com/newsroom/an-ai-trust-crisis-70-of-hiring-managers-trust-ai-to-make-faster-and-better-hiring-decisions-only-8-of-job-seekers-call-it-fair
- Greenhouse: time to hire benchmark (December 10, 2026). https://www.greenhouse.com/blog/time-to-hire-benchmark
- CompTIA: tech jobs report for November 2026 (early December 2026). https://www.comptia.org/en/about-us/news/press-releases/Technology-workforce-grows-outside-the-tech-sector-as-hiring-activity-runs-well-ahead-of-last-year-CompTIA-analysis-finds/
- Indeed Hiring Lab: the labor market is tilting toward seniority (July 23, 2026). https://hiringlab.indeed.com/?p=20778
- Indeed Hiring Lab: signing bonuses in a cooling labor market (February 26, 2026). https://hiringlab.indeed.com/2026/02/26/healthcare-hiring-keeps-signing-bonuses-alive-in-a-cooling-labor-market/
- KFF: 2026 employer health benefits survey (October 22, 2026). https://www.kff.org/private-insurance/workers-now-pay-7471-on-average-annually-for-family-health-coverage-up-9-or-621-from-2025-benchmark-employer-health-benefits-survey-finds/
- CPA Practice Advisor, on a Zety survey: 37% say employers called people they never listed (October 6, 2026). https://www.cpapracticeadvisor.com/?p=191103
- Agan, Cowgill and Gee: do workers comply with salary history bans? (AEA Papers and Proceedings, May 2020). https://www.aeaweb.org/articles?id=10.1257/pandp.20201123
- Robert Half: thank-you notes can tip the scale (November 2017; older, the advice has not changed). https://press.roberthalf.com/2017-11-20-Thank-You-Notes-Can-Tip-Scale-in-Job-Candidates-Favor-Yet-Few-Write-Them

### Career guides, references, news and vendors

- A guide from Forage on Penn's career site: how to answer "Tell me about yourself" (April 2, 2026). https://careerservices.upenn.edu/blog/2026/04/02/how-to-answer-tell-me-about-yourself/
- WGU Career and Professional Development: how to talk about a layoff (January 24, 2026). https://careers.wgu.edu/blog/2026/01/24/how-to-talk-about-a-layoff-in-job-applications-and-interviews/
- A guide from Ivy Exec on Boston University's career site: concerns about a career change (February 3, 2025). https://careers.bu.edu/blog/2025/02/03/how-to-address-concerns-about-a-career-change-during-an-interview/
- Resume Worded: listing freelance work on your resume, a 2026 guide. https://resumeworded.com/blog/freelance-work-on-resume-post
- Indeed Career Guide: "What are your salary expectations?" (updated July 30, 2026). https://www.indeed.com/career-advice/interviewing/interview-question-what-are-your-salary-expectations
- Patrick McKenzie: salary negotiation (January 2012; older, the classic advice). https://www.kalzumeus.com/2012/01/23/salary-negotiation/
- SHRM: how recruiters run phone screens (2016; older, the method has not changed). https://www.shrm.org/ResourcesAndTools/hr-topics/talent-acquisition/Pages/Tips-for-Recruiters-How-to-Conduct-Effective-Phone-Screens.aspx
- CNBC: the 10 biggest interview mistakes, according to hiring managers (August 29, 2024). https://nbcnewyork.com/news/business/money-report/the-10-biggest-interview-mistakes-according-to-hiring-managers-you-wont-get-that-same-level-of-grace-anymore/5747248
- HR Dive, on a Gartner survey: candidates and AI interviews (January 20, 2026). https://www.hrdive.com/news/human-touch-vs-ai-new-hiring-landscape/809677/
- HR Dive: job seekers walk away from AI interviews (May 6, 2026). https://www.hrdive.com/news/job-seekers-walk-away-from-AI-interviews/819443/
- HR Dive: job seekers say they are still being ghosted (October 23, 2026). https://www.hrdive.com/news/job-seekers-say-theyre-still-being-ghosted-even-as-theyre-trying-harder/833774/
- Route Fifty: Virginia's governor and AI rules (December 11, 2026). https://www.route-fifty.com/artificial-intelligence/2026/12/virginia-governor-seeks-power-restrict-dangerous-ai-models-emergencies/417728/
- ClearanceJobs: asking about citizenship for national security positions (July 31, 2025). https://news.clearancejobs.com/2025/07/31/can-you-ask-about-citizenship-for-national-security-positions/
- Leon Consulting, a recruiting firm: contract-to-hire conversion pay (December 9, 2026). https://leonstaff.com/blogs/contract-to-hire-conversion-salary/
- Leon Consulting, a recruiting firm: the right to represent, scam or legit? (November 29, 2026). https://leonstaff.com/blogs/right-to-represent-agreement-scam-or-legit/
- Leon Consulting, a recruiting firm: can two recruiters submit you for the same job? (December 3, 2026). https://leonstaff.com/blogs/can-two-recruiters-submit-you-same-job/
- Central News Agency (Taiwan): Taiwanese firms' US hiring fair, in Chinese (October 27, 2025). https://www.cna.com.tw/news/afe/202510270013.aspx
- World Journal: a tax and insurance seminar on why US staff sue Taiwanese firms, in Chinese (December 21, 2025). https://www.worldjournal.com/wj/story/122693/9216846
- Howington v. TSMC: the complaint, allegations only (filed August 22, 2024). https://storage.courtlistener.com/recap/gov.uscourts.cand.435057/gov.uscourts.cand.435057.1.0.pdf
- Focus Taiwan: a TSMC Arizona spokesperson on its hiring policy, about a gender discrimination suit (December 16, 2026). https://focustaiwan.tw/society/202612160004
- ACTFL: official ACTFL tests and who issues the ratings. https://www.actfl.org/use-of-actfl-proficiency-guidelines-and-issuing-of-official-actfl-tests
- Chinese Wikipedia: the shared list of IT terms, Taiwan and mainland (living page). https://zh.wikipedia.org/wiki/Module:CGroup/IT
- Guangming Daily: 词元 released for trial use as the Chinese name for an AI token, in Chinese (March 26, 2026). https://m.gmw.cn/2026-03/26/content_38671137.htm

## Review 2026-12-23

A second session checked this note, the guide (`site/interview.html?guide=hire`), the term cards, the 12 hire subjects, the report and the six research notes against primary sources the same day, trying to prove each claim wrong. Every claim, verdict and fix is in `research_notes/Recruiter screens and offers review/findings.md`.

- **Checked: 316 claims and items.** 180 facts on Virginia law, work authorization, federal rules, surveys, government data and staffing agencies; 46 on the Mandarin terms and the Taiwanese and Chinese firms; 90 on gaps, tags and labels.
- **Wrong, partly wrong or outdated: 64. Fixed: 63.** The one left as it was is a checker's own error: the federal employer cost table gives a W2 factor of 1.3755, so 1.33 to 1.38 stands.
- **Also:** 5 tags changed, 37 weak sources labeled on the site (one firm's view, a vendor survey, seen only in search results), 16 of 22 gaps filled, 5 staff names removed from the notes, 34 sources added (listed below) and 1 dropped.

The main corrections, made in the guide, the report and the notes:

1. **Virginia's pay range law.** It is in Title 40.1, which most likely does not reach state and local government employers (Va. Code 40.1-2.1). Virginia's labor department says it covers jobs customarily and regularly worked in Virginia, remote ones included, and postings by recruiters and job sites. The 15 business days to fix a posting bar an applicant's suit; the law does not clearly say they bar the Attorney General.
2. **The $100,000 H-1B payment.** Courts have blocked it and it is not collected, though a proclamation extends it on paper to 2027-09-21 and the Department of Homeland Security has proposed a separate fee. The Justice Department's count of settlements with employers that preferred visa holders was 15 by 2026-10-20, not nine.
3. **The salary history study.** Agan, Cowgill and Gee (2020) found that most people answer when asked, and that silence can be read as hiding a low number. The guide had said that declining "rarely stands out".
4. **Personal data to an agency.** A real agency may run a background check before an offer, through its secure portal and with a consent form under the federal Fair Credit Reporting Act. The guide now says what to give, where and when, with the FTC's signs of a job scam and the FBI's 2026 alert on fake candidates.
5. **Stay-or-pay and non-compete rules.** New York's Trapped at Work Act took effect 2026-12-19, California's AB 692 moved to 2027-01-01, and the FTC removed its non-compete rule in February 2026. Virginia's non-compete ban now covers licensed health care professionals at any pay and leaves out people paid mainly by commission or bonus.
6. **Mandarin.** The guide gave LinkedIn's words as the names of the US government's language levels (the ILR scale); the ILR's own names for levels 3 to 5 are General Professional, Advanced Professional and Functionally Native. Two term pairs were wrong (log file, cooling). termonline is mainland China's term database, not Taiwan's; Taiwan's is the National Academy for Educational Research's 樂詞網 (NAER). The term table now marks the mainland words that Taiwan does not use. Three news stories had been misread: a hiring fair, a tax and insurance seminar, and a company statement about a separate lawsuit.
7. **Withdrawn:** the report's quote that Loudoun County bases offers on the application. The posting it cited does not say so.

Decided later on 2026-12-23: the ten answers are More important on the gtm and it-gov sheets too, although those have no recruiter round of the usual kind, and the guide gets no Mandarin phrases. Left for the owner (details in the findings file): the private versions of the guides, which this review did not open, may still hold the old facts above. About 30 mainland term forms were not confirmed in termonline, whose server was too slow; the Taiwan side of each was checked.

The site no longer cites the Proskauer piece on stay-or-pay terms (January 2026), because both laws changed after it; New York's and California's own pages replace it.

### Sources added in the review

#### Laws, regulations and government guidance

- Code of Virginia 40.1-2.1: the labor title does not apply to the state or local governments unless a rule says so. https://law.lis.virginia.gov/vacode/title40.1/chapter1/section40.1-2.1/
- Virginia Department of Labor and Industry: fact sheet on pay transparency and the salary history ban (updated November 16, 2026). https://doli.virginia.gov/fact-sheet-pay-transparency-salary-history-ban/
- New York Labor Law 194-b: pay ranges in postings, including jobs outside the state that report to a New York office. https://www.nysenate.gov/legislation/laws/LAB/194-B
- New York Department of Labor: the Trapped at Work Act, in force December 19, 2026. https://dol.ny.gov/legal/taw
- California Senate Judiciary Committee: analysis of AB 1697, which moves the stay-or-pay law to contracts from January 1, 2027 (June 2026; signed September 30, 2026). https://sjud.senate.ca.gov/system/files/2026-06/ab-1697-kalra-sjud-analysis.pdf
- FTC: its non-compete page, with the rule's removal (February 12, 2026) and its 2026 cases. https://www.ftc.gov/nonmerger/noncompete
- 15 U.S.C. 1681m: the notice after a rejection, a free copy within 60 days, and the right to dispute (Cornell LII). https://www.law.cornell.edu/uscode/text/15/1681m
- Federal Register: the September 2026 proclamation extending the H-1B payment to September 21, 2027 (September 23, 2026). https://www.federalregister.gov/documents/2026/09/23/2026-19554/restriction-on-entry-of-certain-nonimmigrant-workers
- USCIS: the $100,000 H-1B payment, and why it is following the court order (updated June 15, 2026). https://www.uscis.gov/newsroom/alerts/presidential-proclamation-on-restriction-on-entry-of-certain-nonimmigrant-workers
- US District Court, Northern District of California: order in Global Nurse Force v. Trump setting aside the H-1B payment policies (September 30, 2026). https://storage.courtlistener.com/recap/gov.uscourts.cand.457426/gov.uscourts.cand.457426.130.0.pdf
- Federal Register: DHS proposed rule, a fee for certain H-1B petitions (August 25, 2026). https://www.federalregister.gov/documents/2026/08/25/2026-17324/fee-for-certain-h-1b-petitions
- Justice Department and EEOC: $5 million settlement, the 15th under the Protecting U.S. Workers Initiative (October 20, 2026). https://www.justice.gov/opa/pr/civil-rights-division-and-equal-employment-opportunity-commission-secure-5000000-joint
- Justice Department, Office of Special Counsel (now IER): letter to a staffing company on "citizens only" and "green card holders only" requests (May 2, 2012; older, the law is unchanged). https://www.justice.gov/crt/about/osc/pdf/publications/TAletters/FY2012/157.pdf
- EEOC: national enforcement plan, which drops disparate impact cases (June 4, 2026). https://www.eeoc.gov/sites/default/files/2026-06/NEP_-_signed.pdf
- ICE: Form I-9 inspections, which errors are substantive and can be fined (fact sheet, August 31, 2026). https://www.ice.gov/factsheets/i9-inspection
- Labor Department: final rule on who is an employee and who is an independent contractor (announced November 19, 2026, in force January 22, 2027). https://www.dol.gov/agencies/whd/flsa/misclassification/2026rulemaking
- IRS: get an employer identification number (EIN), which is free (updated December 23, 2026). https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number
- Executive Order 14365 on state AI laws (December 11, 2025), full text from the Federal Register. https://www.federalregister.gov/documents/full_text/text/2025/12/16/2025-23092.txt
- Colorado General Assembly: SB 26-189, the rewritten AI law, in force January 1, 2027. https://leg.colorado.gov/bills/sb26-189
- Colorado Attorney General: letter on the final rules, with no enforcement for the first three months (December 11, 2026). https://coag.gov/app/uploads/2026/12/2026.12.11-ADMT-Chatbot-Cover-Letter_.pdf
- Justice Department: it drops its case against Colorado's AI law, because the state replaced the law (December 23, 2026). https://www.justice.gov/opa/pr/justice-department-secures-relief-colorados-algorithmic-discrimination-law
- FTC: job scams, the warning signs (March 2023, guidance unchanged). https://consumer.ftc.gov/articles/job-scams
- FTC: a job offer by text is probably a scam (April 2026). https://consumer.ftc.gov/consumer-alerts/2026/04/job-offer-text-probably-scam
- FBI IC3: North Korean IT workers using paid stand-ins and stolen identities (October 13, 2026). https://www.ic3.gov/PSA/2026/PSA261013
- State of Arizona staffing program: conversion fee table (January 2025). https://arizona.knowledgeservices.com/hubfs/Website%20-%20Program%20Sites/Arizona%20-%20azmsp/SOAZ_Conversion_Table.pdf
- State of Michigan staffing program: right to represent form (2023). https://michigan.knowledgeservices.com/hubfs/Website%20-%20Program%20Sites/Michigan/RTR-Form-Updated-with-Attestation-Language.pdf
- State of Iowa contract file: Insight Global's pricing, with conversion fees by hours worked (June 2024). https://bidopportunities.iowa.gov/Home/ShowContractDocument/37d45361-9184-4bbc-9262-c6b04e16a5d5

#### Employers' and agencies' own pages and postings

- Everforth (ASGN until April 2026, parent of Apex Systems): annual report for 2025 (SEC filing). https://www.sec.gov/Archives/edgar/data/890564/000089056426000013/asgn-20251231.htm
- Everforth: brand unification, old brand names to be retired (December 22, 2026, SEC filing). https://www.sec.gov/Archives/edgar/data/890564/000089056426000062/pressrelease122226.htm
- Kforce: annual report for 2025, "the majority of our consultants are directly employed" (SEC filing). https://www.sec.gov/Archives/edgar/data/930420/000093042026000007/kfrc-20251231.htm
- Robert Half: annual report for 2025, contract talent are its employees (SEC filing). https://www.sec.gov/Archives/edgar/data/315213/000031521326000006/rhi-20251231.htm
- KORE1, an IT staffing firm: contract staffing terms as of October 2026. https://www.kore1.com/contract-staffing-sla/

#### Career guides, references, news and vendors

- LinkedIn API reference: the five language proficiency levels (Microsoft Learn). https://learn.microsoft.com/en-us/linkedin/shared/references/fields/languages
- National Academy for Educational Research (Taiwan): 樂詞網 term database, with cross-strait term lists. https://terms.naer.edu.tw/
- 术语在线 (termonline): the mainland's term database, run by its national terms committee (CNCTST). https://www.termonline.cn/

## Added 2026-12-24: the day of the interview

Two questions came in after report 67 (`67-check-interviews-employers.md`, gaps 1 and 2): `hire#inperson` (a round in person) and `hire#idcheck` (ID and camera checks in a video interview). They are in `site/data/interview/hire-topics-7.js`, in the new topic "The interview day: in person, or on camera". Each statement was compared with its page on 2026-12-24.

**The round in person**

| What the site says | Words on the page |
|---|---|
| Amazon: 15 minutes early, a photo ID, two to seven people, 45 minutes to an hour each, a meal over lunch, casual clothes | [The interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop): "plan to arrive 15 minutes early. Bring a government-issued photo ID", "two to seven people", "around 45 minutes to an hour with each interviewer", "interviewing over lunch, we'll provide a meal", "Comfortable and casual is fine", "need accommodations, let us know in advance" |
| Amazon: you may ask for a remote interview, and both count the same | [Remote interviews](https://atoz.amazon/en-us/jobs/hiring-process/remote-interview): "While the setup is different, we treat remote interviews the same as in-person", "Let your recruiting contact know if you don't have access to a webcam" |
| AWS: a long day, some interviews without a break, water or a minute to think, jeans, three things to bring | [Seven tips for the day](https://aws.amazon.com/careers/life-at-aws-recruiters-share-7-logistical-preparation-tips-for-your-in-person-interview): "always a long day", "sometimes sessions will be back to back", "extra copies of your resume, a notepad, and a pen", "jeans and hooded sweatshirts (common)" |
| AWS: no notes to fall back on, and a whiteboard for any technical talk | [Ten ways to excel](https://aws.amazon.com/careers/life-at-aws-recruiters-share-10-ways-to-excel-in-your-aws-in-person-interview): "think on your feet rather than falling back to notes", "whiteboards for any tech discussions they have, not just the coding sessions" |
| AWS's general page still says that these interviews are held by video | [How we hire](https://aws.amazon.com/careers/how-we-hire/): "in-person interviews are currently conducted virtually" |
| Datadog: one step in person, picked up at the front desk, trip arranged, one interviewer may join by video | [Candidate experience](https://careers.datadoghq.com/candidate-experience/): "one of the steps is expected to happen in person", "make any necessary travel arrangements", "part of your on-site interview could still be conducted via Zoom", "a recruiting team member can come get you" |
| Salesforce: one interview at an office before an offer | [How we hire](https://www.salesforce.com/company/careers/culture/how-we-hire/): "an on-site interview at a Salesforce office will be required prior to receiving an offer" |
| Snowflake: one coding interview in person | [AI in your interview](https://careers.snowflake.com/us/en/blogarticle/ai-cheat-sheet-how-and-when-to-use-ai-in-your-snowflake-interview): "one of our coding interviews is conducted in person" |
| Palantir: arranges the trip, wear what you like | [Getting hired](https://www.palantir.com/careers/getting-hired/): "we'll coordinate all aspects of your trip", "wear whatever you feel most comfortable in" |
| Microsoft: what it pays, and receipts within 30 days | [Travel and expense policy](https://careers.microsoft.com/us/en/travel-and-expense-policy): "within 30 days of your interview date", "outside of air, hotel, ground transportation and meals must be pre-approved by your recruiter" |
| Booz Allen: a photo ID, and perhaps a screenshot of a video call | [Candidate resources](https://www.boozallen.com/careers/candidate-resources.html): "you'll need to bring a valid photo I.D.", "We may take a screenshot of you to validate your identity" |
| Nominal: the coding test runs on the company's laptop (press) | [Allwork.Space](https://allwork.space/2026/09/employers-are-changing-job-interviews-to-catch-ai-cheating-from-camera-pans-to-hand-wave-tests/): "engineers taking coding tests on company-provided laptops" |
| 39% of US hiring managers hold more interviews in person | [Greenhouse, 2025](https://www.greenhouse.com/newsroom/an-ai-trust-crisis-70-of-hiring-managers-trust-ai-to-make-faster-and-better-hiring-decisions-only-8-of-job-seekers-call-it-fair): "39% of hiring managers in the U.S. are conducting more in-person interviews" |

**ID and camera checks**

| What the site says | Words on the page |
|---|---|
| The FBI tells employers to have the ID held up to the camera | [October 18, 2023](https://www.ic3.gov/PSA/2023/PSA231018): "require individuals to physically hold driver's licenses, passports, or identification documents up to camera" |
| It also names the clear background, the window and the hand | [July 23, 2025](https://www.ic3.gov/PSA/2025/PSA250723-4): "Mandate video and request that their backgrounds be unobscured", "point the camera out a window", "wave their hand in front of their face as it may prompt a malfunction in AI generated video" |
| Equinix: no blur, and you may cover the rest of the ID | [Rules for virtual interviews](https://careers.equinix.com/ai-use-guidelines): "no virtual (including blurred) background", "may mask all information on the ID except for the name and photo" |
| Equinix never asks for a Social Security number in an interview, and warns of people who pose as its staff | [How we hire](https://careers.equinix.com/how-we-hire): "will never request your Social Security or National ID number during the interview process" |
| BILL, HubSpot and Asana name an identity check | Their public job boards on 2026-12-24: 41 of 41 postings at BILL, 33 of 33 at HubSpot, 112 of 118 at Asana ("finalists for remote roles") |
| CLEAR in Greenhouse: 14 days, 10 days, and you may decline | [Questions of candidates](https://support.greenhouse.io/hc/en-us/articles/40497797083419-CLEAR-FAQ-for-candidates): "within 14 days of receiving the email, or within 10 days of starting", "can decline to complete a verification request and should contact the recruiter for next steps" |
| 29% check at once, 49% wait until after a live interview | [Checkr, October 2026](https://checkr.com/resources/articles/hiring-hoax-manager-survey-2026), 3,000 US managers |
| More than 40% of employers that hire temporary workers use software for it | [Staffing Industry Analysts, July 2026](https://www.staffingindustry.com/news/global-daily-news/ai-job-scams-push-employers-into-digital-identity-checks): "responses from more than 120 companies" |
| A staffing firm's checklist: the hand, the window, the ID beside the face, a name spelled in two ways | [KORE1, November 2026 (PDF)](https://www.kore1.com/wp-content/uploads/2026/11/contractor-identity-verification-checklist-kore1.pdf) |

**Our own advice, without a source:** name two days, practice standing at a board, keep a card on the desk to cover the ID, turn the camera around once beforehand, and send the receipts that week. No question in the bank names an interview in person or an ID check as such, so the plans show both questions behind the reported ones: in most plans for a recruiter call in sets 7 to 13.

## Added 2026-12-24: applying again, after the last round, contract awards, pay zones, forms

Six of the ten useful gaps of report 67 (`67-check-interviews-employers.md`, gaps 6 to 10 and 12) came into this area. Four are new questions in `site/data/interview/hire-topics-8.js`: `hire#again`, `hire#decide`, `hire#award` and `hire#payzone`. Two are additions at the end of `hire#illegal` and `hire#checks`. Each statement was compared with its page on 2026-12-24.

**Applying again (`hire#again`)**

| What the site says | Words on the page |
|---|---|
| Google: 90 days for the same job, more experience first, three applications in any 30 days | [Google Careers help](https://support.google.com/googlecareers/answer/6095391?hl=en): "You must wait 90 days before re-applying for the same job", "12 - 18 months more experience", "up to three jobs within a rolling 30 day window" |
| GitLab: six months for the same job, or as soon as you have the skill that was missing | [Questions of candidates](https://handbook.gitlab.com/handbook/hiring/candidate-faq/): "welcome to reapply to the same position once 6 months have passed", "cooldown period of 6 months or more" |
| Capital One: five open applications, and don't withdraw one because of a newer resume | [Careers FAQ](https://www.capitalonecareers.com/faq/): "up to 5 active U.S. applications at a time", "please do NOT withdraw your application", "you'll no longer be eligible for that role" |
| Amazon, business intelligence engineer: six months after an online test | [Interview prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/business-intelligence-engineer): "you're encouraged to practice and reapply in six months" |

Not one of the 28 public application forms that we read on 2026-12-24 asks about an earlier application. Many ask if you have worked there. So the question comes from people, and no report counts how often. For Meta and Microsoft we found only forum posts.

**After the last round (`hire#decide`)**

No page of Google or Meta on this could be read. The text says so, and names a prep guide or a candidate each time.

| What the site says | Words on the page |
|---|---|
| Google: four or five senior people from other teams read the ratings, then comes the team | [Prepfully](https://prepfully.com/interview-guides/google-site-reliability-engineer.md): "4-5 seniors pooled from unrelated teams", "every interviewer's rating of your performance", "it takes 4-6 weeks, sometimes even slipping into months" |
| Meta: a group makes the final call and decides on the level, then short talks with managers | [Prepfully](https://prepfully.com/interview-guides/meta-production-engineer.md): "make the final call and decide your level", "30-minute informal chats" |
| Meta: the team comes before the offer, and both sides have to agree | [interviewing.io](https://interviewing.io/guides/hiring-process/meta-facebook): "Team matching now happens BEFORE you get an offer", "both you and the hiring manager have to opt in" |
| A yes can run out, and how to prepare for the talk | [A former Meta manager, 2025](https://thebehavioral.substack.com/p/metas-interview-loop-structure-team): "very likely to be hired", "your candidacy will eventually expire" |
| One candidate was moved down a level, and got the offer in the middle of January | [Meta, 2025](https://reliabilitywhisperer.substack.com/p/2025-meta-from-prep-to-offer-my-meta): "downleveled to E4 after the phone screen", "Mid-Jan: Formal offer process and team matching" |
| One candidate at Google warns of the wait | [Aced](https://www.aced.io/experiences/google-site-reliability-engineer-interview-3f10d4): "team matching can still take a very long time depending on headcount and fit" |

**An offer that depends on a contract (`hire#award`, word `contingent-offer`)**

| What the site says | Words on the page |
|---|---|
| Three kinds, from the highest risk to the lowest | [USFCR, August 3, 2026](https://blogs.usfcr.com/contingent-job-offers-government-contracting): "This is the highest-risk version", "usually the safest of the three", "It's also the slowest" |
| No notice before there is a firm offer with a start date | The same page: "Do not give notice at your current job until you have a firm offer with a confirmed start date" |
| Ask for a status every two to three weeks, dates move, and winning is no promise | The same page: "Check in every two to three weeks", "Award dates move", "Winning the work doesn't obligate them to hire you at the price you agreed to", "Incumbents lose recompetes regularly" |
| Other words in a posting | [CyberSecJobs, October 26, 2026](https://cybersecjobs.com/spotting-contingent-and-funded-roles-in-cyber-job-ads/): "anticipated award", "pending funding", "proposal position" |
| The clause that keeps you out of other bids, and SAM.gov | [Military Transition Toolkit, September 10, 2026](https://www.militarytransitiontoolkit.com/blog/contingent-offers-government-contracting-guide): "a real offer has a start date", "public on SAM.gov", and one case of 90 days |
| An employer that writes it into a posting | [Leidos, December 21, 2026](https://leidos.wd5.myworkdayjobs.com/External/job/Huntsville-AL/Missile-Systems-Engineer-Intern_R-00199701): "contingent upon award" (an internship) |

**A pay range that depends on the place (`hire#payzone`)**

| What the site says | Words on the page |
|---|---|
| Toast: the office, or the home address for a remote job; Washington, D.C. is in the middle zone | [Its pay zones](https://careers.toasttab.com/us-pay-zones): "office location or, for remote roles, home address (zip code)", "Zone B: Example cities including Boston, Los Angeles, Austin, Chicago, and Washington, D.C." |
| Databricks: Virginia and D.C. in zone 2 of 4, Maryland in zone 3 | [Its list (PDF, 2024)](https://www.databricks.com/sites/default/files/2024-08/us-pay-zone-mapping.pdf), read as a picture |
| Cloudflare: three ranges in one posting | [The posting](https://boards.greenhouse.io/cloudflare/jobs/8495039?gh_jid=8495039): "For Seattle, Washington D.C., and New York City based hires", $178,000 to $245,000; Bay Area $186,000 to $256,000; Denver $162,000 to $223,000 |
| Dropbox: a posting that is closed to zone 1 | [The posting](https://jobs.dropbox.com/listing/8487913?gh_jid=8487913): "This role is not available in Zone 1" |
| Samsara: your range can be narrower | [The posting](https://www.samsara.com/company/careers/roles/8162034?gh_jid=8162034): "narrower than the full range displayed" |
| Virginia: a range for each place, and remote jobs that are regularly done there | [Fact sheet](https://doli.virginia.gov/fact-sheet-pay-transparency-salary-history-ban/): "must provide a separate wage or pay ranges for each location", "customarily and regularly work in Virginia" |

Our own count on 2026-12-24: 5 of 12 public job boards tie the pay to the place. That is no fair sample, and the text says so.

**The voluntary questions of an application form (end of `hire#illegal`)**

| What the site says | Words on the page |
|---|---|
| Government contractors must say that the question about veterans is voluntary, and that a no has no bad effect | [41 CFR 60-300.42](https://www.law.cornell.edu/cfr/text/41/60-300.42): "requested on a voluntary basis", "refusal to provide it will not subject the applicant to any adverse treatment" |
| How an employer can keep the answers on race apart | [EEOC](https://www.eeoc.gov/pre-employment-inquiries-and-race): "separate the race-related information from the information used to determine if a person is qualified for the job" |
| The government's own form about disability has ended | [Labor Department](https://www.dol.gov/agencies/ofccp/self-id-forms): "the self-identification form is discontinued, effective September 21, 2026" |

Our own count on 2026-12-24, on the public forms of 28 employers: 26 ask about race or gender, 25 about veteran status, 6 about a disability, and all 164 questions have a choice not to answer. That is no random sample, so the text gives a count, and not a share of all employers.

**References by online form (end of `hire#checks`)**

| What the site says | Words on the page |
|---|---|
| Wisconsin: three people, two of them managers, and the spam folder | [For candidates (PDF, July 20, 2023)](https://dpm.wi.gov/Documents/BMRS/Selection%20Tools/SkillSurvey%20-%20Candidate%20Instructions%20Page.pdf): "Provide 3 professional references", "2 of the 3 references are current or recent past managers/supervisors", "spam filters may put the email in the reference's junk folder", "made other arrangements" |
| One of these tools marks answers from the same internet address | [For recruiters (PDF)](https://dpm.wi.gov/Documents/BMRS/Selection%20Tools/SkillSurvey%20-%20Recruiter%20FAQs.pdf): "it matches one or more of the references IP address" |
| University of Missouri-St. Louis: five people, two managers, one report with all answers together | [Reference checks](https://www.umsl.edu/services/hrs/managers/reference-checking.html): "prompt candidates to enter five (5) references", "two must be previous or current managers or supervisors", "will not identify any individual survey results" |
| Crosschq: about 10 minutes for a reference, and the spam folder | [For references](https://support.crosschq.com/knowledge/responding-to-a-crosschq-reference-request): "The survey should take about 10 minutes to complete"; [for candidates](https://support.crosschq.com/knowledge/getting-started-with-a-crosschq-request): "Sometimes, a Crosschq email may go to the spam folder" |

No page says how many employers do this.

**Our own advice, without a source:** the order of the sample answers, the list of your applications, three questions for a manager, one message a week during a long team match, the day on which you stop waiting, and one call to each reference before you enter the names. No interview report asks any of the four new questions, so the plans show them behind the reported ones, and never in the first five sets.
