# Employer hiring facts for the program, project, procurement, supply chain and data center capacity pages (checked 2026-12-23)

Scope: the hiring-process claims in `site/data/guide/pm.js` (section `pm-hiring`), `site/data/guide/dc-capacity.js` (section `dcc-interview`), `site/data/paths.js` (job families `pm` and `dc-capacity`), `research/10-program-manager-hiring.md`, `research/14-datacenter-capacity-procurement-hiring.md`, and the matching employer entries in `site/data/behavioral.js`. It also records what 19 employers publish about their own interview stages, so the site can be extended.

How it was checked: every page cited here was read on 2026-12-23 on the employer's own site. Pages that refuse scripts (Eaton, Vultr, Navy Federal, Verizon's careers site) were read in a browser. Postings were read through the employers' own job board feeds (Greenhouse, Lever, Eightfold, Workday, Oracle). No candidate review site, forum or prep site was opened. No interview question was searched for or recorded. People named on employer pages (recruiters, video presenters, employees in testimonials) are left out on purpose.

Quoting: employer text is summarized here, not copied. The one exact quote is Amazon's stage label in section 3. Value names are given as names.

Labels: [employer] the employer's own careers or values page; [posting] the employer's own job posting; [report] a candidate report or search snippet only.

## 1. Counts

| File | Claims checked | Correct | Wrong or outdated | Unverifiable |
|---|---|---|---|---|
| `site/data/guide/pm.js`, pm-hiring | 35 | 28 | 7 | 0 |
| `site/data/guide/dc-capacity.js`, dcc-interview | 15 | 10 | 3 | 2 |
| `site/data/paths.js`, pm and dc-capacity | 9 | 7 | 2 | 0 |
| `research/10-program-manager-hiring.md` | 19 | 9 | 9 | 1 |
| `research/14-datacenter-capacity-procurement-hiring.md` | 20 | 13 | 5 | 2 |
| `site/data/behavioral.js`, the listed employers | 26 | 18 | 8 | 0 |
| **Total** | **124** | **85** | **34** | **5** |

The 34 by kind: 13 wrong as written, 9 outdated (true on 2026-12-16, or a gap that is now closed), 8 incomplete in a way that misleads, 4 source URLs that moved (they still redirect). Section 7 lists every counted claim with its verdict.

The five patterns behind most fixes:

1. Amazon's writing assessment, its loop of five 55-minute interviews and its outcome within 5 business days are listed for program managers as well as TPMs. Six places in the listed files say or imply TPM only (P5, P11, P27, T6, R2, R6 in section 7), and so do four stage cards in `site/roles/pm.js`.
2. No Amazon page says every candidate gets the same questions, or a rubric written in advance. Google says it. Four places say both do (P2, T3, R1, and D2, which says it of Microsoft).
3. Eaton publishes a five-step hiring process, and a US page with its six traits. Six places say it does not (P8, P23, R3, R16, R17, B10).
4. Navy Federal's interview details are now confirmed by a direct read. `behavioral.js` still calls them unconfirmed search snippets.
5. Microsoft's Site Procurement Manager posting (200066498) is live again. Research note 14 says it was removed.

Before editing `behavioral.js`: no script in the repository regenerates it now (only `check-data.js` reads it), so edits will stick. Run `node check-data.js` after the edits. The `private/` folder does not exist on this computer, so no private copies could be searched.

## 2. Fixes table

### 2a. Must fix: wrong or outdated

| File | Item id or section | Current text (short exact quote) | Corrected text | Primary source URL | Why |
|---|---|---|---|---|---|
| `site/data/guide/pm.js` | pm-hiring, summary line 1 (replace the whole line) | "Both score structured answers against a fixed standard, and both ask for real examples in the STAR form." | Amazon and Google publish the most. Google says every candidate for a role is judged on the same rubrics. Amazon says each loop interviewer is assigned different competencies, based on its Leadership Principles. Both ask for real examples and suggest the STAR form. | https://www.google.com/about/careers/applications/how-we-hire/ and https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | No Amazon page read (how we hire, interview loop, assessments, PM prep, TPM prep) says it scores every candidate against one fixed standard. |
| `site/data/guide/pm.js` | pm-hiring, summary line 4 (replace the whole line) | "Micron, DataBank and Eaton publish little about their stages." | Micron and DataBank publish little about their stages for experienced hires. Eaton lists five steps: application, application review, phone interview, formal interview, and final selection and feedback. Prepare the posting's skills and each employer's stated values, and treat stage lists from prep sites as reports only. | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | Eaton's own hiring process page lists the five steps. |
| `site/data/guide/pm.js` | table "What each employer publishes", Amazon row, column 2 | "Yes, per role (phone screen, writing assessment for TPMs, loop)" | Yes, per role (phone screen, writing assessment for program managers and TPMs, loop of five 55-minute interviews) | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | The program manager page lists the same writing assessment and the same loop. |
| `site/data/guide/pm.js` | same table, Eaton row, columns 2 and 3 | "No stage list; STAR per its interview tips" | Column 2: Yes, 5 steps (application, review, phone interview, formal interview, final selection and feedback); STAR per its interview tips. Column 3 (optional): Six leadership attributes: ethical, passionate, accountable, efficient, transparent, always learning | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | As above. |
| `site/data/guide/dc-capacity.js` | dcc-interview, "In one minute", first item | "Only Microsoft and Google publish how they interview. Both use structured interviews: the same questions for every candidate, scored consistently." | Of the employers on this page, only Microsoft and Google publish how they interview for roles like these. Both say they use structured interviews. Google says every candidate for a role gets the same questions and rubrics. Microsoft says it uses a consistent framework to judge skills against the role's needs. | https://careers.microsoft.com/v2/global/en/hiring-tips and https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices | Microsoft says structured interviews and a consistent framework, not the same questions for everyone. Nebius now publishes interview steps, but only for engineering roles. |
| `site/data/guide/dc-capacity.js` | dcc-interview, table row "Hines, Oracle, Nebius" | "Hiring pages could not be read or say nothing on stages" | Split into two rows. Nebius: Interview steps published for backend, frontend and SRE engineers only: a reply within three business days, a recruiter call, interviews of one hour each, a final meeting. None for logistics roles. Hines, Oracle: Hiring pages could not be read. | https://nebius.com/careers/interviews/backend | Nebius's careers site links interview pages for three engineering roles. |
| `site/data/paths.js` | pm, round `skills`, `what` (replace the whole value) | "Amazon and Google ask every candidate the same questions, and score the answers against a list that was written before." | At Amazon the phone interview for program managers takes 60 minutes: about half on the Leadership Principles, and half on the job. Google says it asks every candidate for a job the same questions and scores the answers on the same rubric. At Amazon, each interviewer in the loop is given different skills to judge, based on the Leadership Principles. | https://www.google.com/about/careers/applications/how-we-hire/ and https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | Amazon does not publish the same-questions claim. |
| `site/data/paths.js` | pm, round `write`, `what` | "Amazon sends technical program managers a writing task two days before the final round." | Amazon puts a writing task 2 days before the interview loop, for program managers and technical program managers alike. Its examples: your most innovative project, or a time you made things simpler for customers. Interviewers may ask about it in the loop. | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager and https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager | Both pages list the writing assessment and give the same topic examples. |
| `research/10-program-manager-hiring.md` | Summary, bullet 1 (replace the whole bullet) | "Both use structured interviews: the same questions for each candidate, scored against a rubric written in advance." | Amazon and Google publish the most. Google says it uses structured interviews: the same questions and rubrics for each candidate for a role. Amazon says each loop interviewer is assigned competencies based on the Leadership Principles, and does not say every candidate gets the same questions. Both ask for real examples in the STAR form. | https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices and https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | As in the first row. |
| `research/10-program-manager-hiring.md` | Summary, bullet 4 (replace the last sentence) | "Micron, DataBank and Eaton publish no experienced-hire stage list." | Eaton publishes five steps (application, application review, phone interview, formal interview, final selection and feedback). Micron and DataBank publish no experienced-hire stage list. | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | As above. |
| `research/10-program-manager-hiring.md` | Eaton section, "Values:" line | "Values: no US page lists named values. A UK Eaton page names six leadership attributes" | Values: Eaton's US supply chain page says its leaders and employees work daily to be ethical, passionate, accountable, efficient, transparent and always learning. Its Life at Eaton page calls learning one of its leadership attributes. | https://www.eaton.com/us/en-us/company/sustainability/supply-chain-management.html and https://www.eaton.com/us/en-us/company/careers/life-at-eaton.html | The US page carries the same sentence as the UK page. |
| `research/10-program-manager-hiring.md` | Verizon section, Be BOLD line | "No Verizon page defines it." | The posting line itself defines it: act with agility on real customer problems, practice thoughtful candor, and own impactful, ethical outcomes rather than activity. No other Verizon page read explains it. | https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Control-Tower_R-1104797-1 | The definition is in the posting (open, ends 2027-01-09). `behavioral.js` already uses it. |
| `research/10-program-manager-hiring.md` | "What the research did not answer", Eaton item | "Eaton's named corporate values and a stage-by-stage hiring page." | Eaton's named corporate values. (Its stage list was found on 2026-12-23; see the Eaton section.) | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | Gap closed. |
| `research/10-program-manager-hiring.md` | same list, Verizon item | "The meaning of Verizon's \"Be BOLD Standard\" and \"V Team principles\"" | The meaning of Verizon's "V Team principles" (the Be BOLD Standard is defined in the posting itself) | Posting URL above | Half of the gap is closed. |
| `research/14-datacenter-capacity-procurement-hiring.md` | Target postings table, Microsoft row, Source column | "[posting]; listing removed by 2026-10-31" | [posting]; live on 2026-12-23: created 2026-11-09, updated 2026-12-04, same pay ranges, many US locations with Dulles and Boydton among them | https://apply.careers.microsoft.com/careers/job/1970393557070157 | Microsoft reposted it. The two pay ranges in the row still match. |
| `research/14-datacenter-capacity-procurement-hiring.md` | opening paragraph | "Only Microsoft and Google publish how they interview." | Only Microsoft and Google publish how they interview for roles like these. Nebius publishes interview steps for its engineering roles only. | https://nebius.com/careers/interviews/backend | As above. |
| `research/14-datacenter-capacity-procurement-hiring.md` | Hiring stages, last bullet | "**Hines, Vantage, Aligned, Legrand, Nebius**: no stages published." | **Hines, Vantage, Aligned, Legrand**: no stages published (Hines not re-checked on 2026-12-23). **Nebius**: interview pages for backend, frontend and SRE engineers only: a reply within three business days, a recruiter call, interviews of one hour each, a final meeting, all on Zoom. None for logistics roles. | https://nebius.com/careers/interviews/backend | As above. |
| `site/data/behavioral.js` | eaton, value `eaton-attributes`, `text` and `src` | "No US page lists named values." | text: Eaton's US supply chain page says its leaders and employees work daily to be ethical, passionate, accountable, efficient, transparent and always learning. Its Life at Eaton page calls learning one of its leadership attributes. Eaton's interview tips say interviews ask for real examples in the STAR form. src: https://www.eaton.com/us/en-us/company/sustainability/supply-chain-management.html | https://www.eaton.com/us/en-us/company/sustainability/supply-chain-management.html | The US page exists. The value name can stay: Eaton itself uses the words leadership attributes. |
| `site/data/behavioral.js` | navyfederal, about item analyst/format | "Unconfirmed: required assessments come before the application is complete;" | See text N1 below the table. src: https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs and https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance | Both URLs | Every part was read directly on the FAQ page on 2026-12-23. |
| `site/data/behavioral.js` | navyfederal, about item analyst/basis | "The interview details come from search-engine snippets of Navy Federal's FAQ page, not a direct read, so treat them as unconfirmed." | Interview details were read directly on Navy Federal's FAQ and interview guidance pages on 2026-12-23. Its About page names three values, Service, Integrity and Community, and its interview guidance page tells candidates to learn its core values. Job 34692 could not be found on 2026-12-16. | https://www.navyfederal.org/about.html and the interview guidance URL above | No longer snippets. The `conflicts` note can then say the About page values apply to every role. |
| `site/data/behavioral.js` | microsoft, about item dc-capacity/note, first sentence | "Microsoft is the one employer in this family that publishes how it interviews." | Microsoft and Google are the employers in this family that publish how they interview. | https://www.google.com/about/careers/applications/how-we-hire/ | Google is in this family (its roles include dc-capacity) and publishes its process. |

Text N1 (Navy Federal, analyst/format): "Navy Federal's FAQ page lists the steps: explore, apply, screen, interview, offer, background verification and hire. Some roles need an assessment. The posting says so, the link comes after you apply, and it must be done before the application counts as complete. The hiring team chooses who to interview and who sits on the panel. The interview stage often takes about 2 to 3 weeks and can have several rounds, by phone, Microsoft Teams video or in person, never by text only. The interview guidance page says to expect opinion-based, hypothetical and behavioral questions, suggests the STAR method, and asks candidates not to use AI tools in the interview. Posting 32243 says an assessment may be required." (Posting 32243 was not re-checked.)

### 2b. Should fix: incomplete or misleading

| File | Item id or section | Current text (short exact quote) | Corrected text | Primary source URL | Why |
|---|---|---|---|---|---|
| `site/data/guide/pm.js` | pm-hiring, summary line 2 (replace the whole line) | "Amazon TPMs get a writing assessment 2 days before a loop of five 55-minute interviews." | Amazon program manager phone screens take 60 minutes with a senior leader, about half behavioral and half functional. Program managers and TPMs both get a writing assessment 2 days before a loop of five 55-minute interviews. | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | The current line reads as if only TPMs get these steps. |
| `site/data/guide/pm.js` | pm-hiring, summary line 3 (replace the whole line) | "Its current pages no longer name the attributes that older guides and prep sites list." | Google scores every candidate on clear rubrics with role-related, open-ended questions. Its careers pages name no attributes. Its re:Work guide, updated March 2026, suggests three for any employer: role-related knowledge, problem solving and leadership. | https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices | re:Work is a Google page and names three categories. The dc-capacity guide quizzes on them, so the two guides disagree as written. |
| `site/data/guide/pm.js` | block "Amazon program manager loops", first item | "Program manager: a 60-minute phone screen, about half Leadership Principles and half functional." | Program manager: a 60-minute phone screen with a senior leader, about half Leadership Principles and half functional, and sometimes a second screen. Then a writing assessment 2 days before the loop, and a loop of five 55-minute interviews that covers program management, stakeholder management and a writing exercise. | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | Same steps as the TPM item below it. |
| `research/10-program-manager-hiring.md` | Summary, bullet 2 (replace the second sentence) | "Amazon TPMs also get a writing assessment 2 days before a loop of five 55-minute interviews, with at least one system design question." | Program managers and TPMs both get a writing assessment 2 days before a loop of five 55-minute interviews; TPM loops add at least one system design question. | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | As above. |
| `research/10-program-manager-hiring.md` | Amazon section, Tier 1, "Program manager:" line | "Program manager: a 60-minute phone screen, half Leadership Principles and half functional." | Program manager: the same steps as the TPM: application; a 60-minute phone screen with a senior leader, half Leadership Principles and half functional (a second screen is possible); a writing assessment 2 days before the loop; a loop of five 55-minute interviews; an outcome within 5 business days. Loop competencies: program management, stakeholder management, and a writing exercise. Influence without authority is named. | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | As above. |
| `research/14-datacenter-capacity-procurement-hiring.md` | Values table, Microsoft row | "Respect, integrity, accountability, growth mindset; customer obsession and One Microsoft on the interview tips page" | Respect, integrity, accountability, growth mindset. The interview tips page lists the culture traits it interviews for: growth mindset, diverse and inclusive, One Microsoft, customer obsession, the values, and manager expectations. | https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips | Diverse and inclusive is missing. |
| `site/data/behavioral.js` | microsoft, `values` | (no value for Diverse and inclusive) | Add: id `microsoft-diverse-inclusive`; name Diverse and inclusive; text: Named on the interview tips page as a focus of the interview process: be open to learning about your own biases, and value differences. src: https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips; themes: team, learn | https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips | One of the six culture traits Microsoft says its interviews focus on. Manager expectations applies to managers only, so it can stay out. |
| `site/data/behavioral.js` | legrand, all five values: `text`, `src`, `themes` | "Value as published." | See texts L1 to L5 below the table. src for all five: https://www.legrand.us/about-us/vision-and-values | https://www.legrand.us/about-us/vision-and-values | Legrand defines each value on its vision and values page. Three theme sets do not match those definitions. |

Texts L1 to L5 (Legrand; each value has three lines on Legrand's page, summarized here):

- L1, We seize the future: "Legrand explains it as building tomorrow's buildings today, putting sustainability at the center of its growth, and growing the talent the future needs." Themes: learn (drop simple; nothing in the definition is about simplifying a process).
- L2, We move in sync: "Adding value for the whole ecosystem, giving customers the best experience, and moving ahead with its people, brands and partners on one strategy." Themes: cust, team (now only team).
- L3, We embrace inclusion: "Respecting people as they are, and treating the diversity of its workforce and stakeholders as a strength." Themes: team, disagree (no change).
- L4, We are dependable: "Quality and sustainability in what it delivers, less negative impact, responsible business practices, and keeping its commitments." Themes: excel, own, integ (now own, press, integ; nothing here is about priorities under pressure).
- L5, We strive for simplicity: "Authentic relationships, transparency and honesty, and products that are easy to install, use and maintain." Themes: integ, simple (now simple, cost; nothing here is about cost).

Optional changes in this group (the current text is not wrong):

| File | Item id or section | Current text (short exact quote) | Corrected text | Primary source URL | Why |
|---|---|---|---|---|---|
| `site/data/guide/pm.js` | pm-hiring, check 1 | "How long before an Amazon TPM loop does the writing assessment arrive?" | q: In Amazon's program manager and TPM hiring steps, when does the writing assessment come? a: 2 days before the interview loop. | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | Applies to both roles. Amazon lists the step at 2 days before the loop and says the recruiter sends it while setting up the loop, so "arrive" is a guess. |
| `site/data/guide/pm.js` | pm-hiring, block "Amazon program manager loops", second item | "a writing assessment sent 2 days before the loop" | a writing assessment 2 days before the loop | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager | Same reason: the page does not say whether 2 days is when it is sent or when it is due. |
| `site/data/guide/pm.js` | pm-hiring, `sources` | (no Eaton hiring process source; Amazon PM "why": "Phone screen split and loop competencies") | Add {title: "Eaton: hiring process", url: https://www.eaton.com/us/en-us/company/careers/hiring-process.html, why: "Five hiring steps, background checks"}. Change the Amazon PM why to: Phone screen split, writing assessment, five 55-minute loop, competencies | Same URLs | Backs the corrected summary. |
| `site/data/guide/dc-capacity.js` | dcc-interview, table, Google row | "role-related knowledge, problem solving, leadership" | Structured interviews scored against the same rubrics for everyone; behavioral and hypothetical questions; its re:Work guide suggests role-related knowledge, problem solving and leadership | https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices | Matches the `behavioral.js` conflict note, which labels the three as re:Work's generic advice. |
| `site/data/behavioral.js` | eaton, `about` | (one evaluation item only) | Add an item: role pm, kind process, label Hiring process, text: Eaton's hiring process page lists five steps: submit application, application review, phone interview, formal interview, and final selection and feedback. Its FAQ says a recruiter contacts you for a phone screen if you move forward, that timing varies by role, and that background checks or drug screens are typical where the law allows. src: https://www.eaton.com/us/en-us/company/careers/hiring-process.html | Same URL | New facts for the practice pages. |
| `research/10-program-manager-hiring.md` | Eaton section, "Hiring:" line | "Hiring: the posting says roles may require video and in-person interviews." | Add after it: Eaton's hiring process page lists five steps: submit application, application review, phone interview, formal interview, final selection and feedback. Its FAQ says background checks or drug screens are typical where the law allows, and its scam warning says a real offer always follows an application on its career site and face-to-face or Microsoft Teams video interviews. | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | Records the new source. |

### 2c. Source URLs to update (all still redirect, so nothing is broken today)

| File | Item id or section | Current text (short exact quote) | Corrected text | Primary source URL | Why |
|---|---|---|---|---|---|
| `research/10-program-manager-hiring.md` | Verizon sources | "https://www.verizon.com/about/our-company/our-culture" | https://www.verizon.com/about/our-company/who-we-are/our-culture | Same | The old URL redirects here. The values text (Trust, Care, Excellence) is unchanged. |
| `site/data/behavioral.js` | verizon, three values; and the choice drill item with value `verizon-excellence` (4 places in all) | "https://www.verizon.com/about/our-company/our-culture" | https://www.verizon.com/about/our-company/who-we-are/our-culture | Same | As above. |
| `research/14-datacenter-capacity-procurement-hiring.md` | Sources, "Aligned values" | "https://www.aligneddc.com/about/" | https://aligneddc.com/about-aligned/ | Same | Redirects here. The seven values are unchanged. |
| `site/data/behavioral.js` | aligned, about note and seven values (8 places) | "https://www.aligneddc.com/about/" | https://aligneddc.com/about-aligned/ | Same | As above. |
| `research/10-program-manager-hiring.md` | Eaton sources | "https://www.eaton.com/gb/en-gb/company/sustainability/supply-chain-management.html" | https://www.eaton.com/us/en-us/company/sustainability/supply-chain-management.html, and add https://www.eaton.com/us/en-us/company/careers/hiring-process.html | Same | Part of the Eaton fix. |
| `research/14-datacenter-capacity-procurement-hiring.md` and `site/data/behavioral.js` | Legrand values source (behavioral.js: 6 places) | "https://legrand.us/about-us/our-story" | Keep it for the note (it only adds www), and use https://www.legrand.us/about-us/vision-and-values for the value texts | Same | The definitions are on the vision and values page. |

### 2d. The same facts in files outside the listed scope

| File | Item id or section | Current text (short exact quote) | Corrected text | Primary source URL | Why |
|---|---|---|---|---|---|
| `site/roles/pm.js` | Amazon card, stage "Phone screen, 60 minutes" | "For TPMs, with a senior leader, and a second screen is possible." | For program managers and TPMs: with a senior leader, and a second screen is possible. For program managers, about half Leadership Principles and half functional; for TPMs, behavioral, situational and technical. | https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager | The PM page says the same. |
| `site/roles/pm.js` | Amazon card, stage "Writing assessment" | "For TPMs, sent 2 days before the loop." | For program managers and TPMs, 2 days before the loop. The recruiter sends it while setting up the loop. | Same | As above. |
| `site/roles/pm.js` | Amazon card, stage "Interview loop" | "TPM: five 55-minute interviews, with at least one system design question." | Program managers and TPMs: five 55-minute interviews. TPM loops include at least one system design question. Each interviewer asks 2 or 3 Leadership Principle questions. | Same | As above. |
| `site/roles/pm.js` | Amazon card, stage "Outcome" | "Within 5 business days for TPMs." | Within 5 business days, for program managers and TPMs. | Same | Both stage lists show it. |
| `site/roles/pm.js` | Eaton card (Area Projects Operations Lead), `stages` | (starts with "Video and in-person interviews") | Add first: name Published steps; basis official; what: Submit application, application review, phone interview, formal interview, final selection and feedback. | https://www.eaton.com/us/en-us/company/careers/hiring-process.html | New source. |
| `site/data/media.js` | line 1847 | "https://www.aligneddc.com/about/" | https://aligneddc.com/about-aligned/ | Same | Moved URL. |

`research/17-knowledge-verification-2026-12-16.md` line 133 already says the program manager steps include the writing assessment and the five 55-minute loop, so it needs no change. The old folders `pm-prep/` and `datacenter-ops-prep/` hold none of these phrases.

## 3. Key question: are the Amazon stage claims published by Amazon, or only by candidates?

### Takeaway

All three are published by Amazon on its own interview prep pages. The half-and-half phone screen is on the program manager page; the TPM page describes a 60-minute screen with behavioral, situational and technical questions and gives no split. The five 55-minute interviews and the writing assessment 2 days before the loop are on both pages, so they apply to program managers as well as TPMs. No candidate report is needed for any of the three.

### Cited Findings

- Both prep pages list the same stages: job application, phone screening (technical phone screening on the TPM page), the writing assessment, the interview loop, and an outcome within 5 business days. The stage label reads "Writing Assessment (2 days prior to interview loop)". [Amazon PM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager), [Amazon TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager)
- Both pages say that after a successful screen a recruiter sets up the loop and sends the writing assessment, and that a second screen is possible depending on the team and role. [Amazon PM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager)
- Program manager screen: 60 minutes with a senior leader; half behavioral questions on the Leadership Principles, half functional questions on program and project management experience. [Amazon PM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager)
- TPM screen: 60 minutes with a senior leader on the team; behavioral, situational and technical questions; no split given. [Amazon TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager)
- Loop: five 55-minute interviews with members of the program management community (PM page) or the technical program management community (TPM page). [Amazon PM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager), [Amazon TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager)
- TPM only: at least one question on software systems design, with topics such as distributed systems, service-oriented architecture, caching, load balancing, non-relational databases, microservices and sharding. [Amazon TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager)
- Competencies are based on the Leadership Principles and assigned to different interviewers. PM: program management, stakeholder management, writing exercise. TPM: program management, stakeholder and partner management, technical depth, writing exercise. Each interviewer typically asks two or three behavioral questions. No brain teasers. [Amazon PM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager), [Amazon TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager)
- The writing exercise is published: Amazon suggests topics such as your most innovative project or a time you made customers' lives simpler, asks for clear communication, a thorough thought process and the data behind decisions, and says final interviewers may discuss the sample. The text is the same on both pages. [Amazon TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager)
- STAR: the PM page recommends STAR but says it is not the only way; the TPM page tells candidates to use it. Both pages ask for "I" rather than "we", and for metrics or data. [Amazon PM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager)
- Remote loops run on Zoom or Amazon Chime, and a second Amazonian may sit in to shadow. [Amazon PM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager)
- The general loop page: you will likely meet two to seven people, possibly including a Bar Raiser from another team; each assesses different aspects; some roles ask for a writing sample because Amazon writes narrative memos (from one to six pages) instead of slide decks; some roles add a short job-related exercise, announced ahead. [Amazon interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop)
- The general hiring page lists online application, assessments, phone screening and the loop. The assessments page names two common kinds, work style assessments (typically 10 to 20 minutes) and work sample simulations (typically 20 minutes to an hour), and names no vendor. The PM and TPM stage lists include neither. [Amazon how we hire](https://atoz.amazon/en-us/jobs/hiring-process), [Amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- The old amazon.jobs pages (interviewing at Amazon, interview loop, principles) redirect to these atoz.amazon pages. The Leadership Principles page lists 16. [Amazon Leadership Principles](https://atoz.amazon/en-us/discover/leadership-principles)

### Inferences

- "Sent 2 days before the loop" reads more into the label than it says. The page does not say whether 2 days is when the assessment arrives or when it is due. "2 days before the loop" is the safe wording.
- The TPM-only wording on the site probably came from reading the TPM page first. The PM page is a near copy: its process paragraph even calls the screen a technical phone screening, while its own stage list and screening tab do not.

### Gaps

- Amazon does not say how long the writing assessment is, whether it is timed, or how it is scored.
- No Amazon page read says every candidate gets the same questions or a rubric written in advance.

## 4. Key question: what each employer's own pages publish about stages, assessments and values

### Takeaway

Amazon, Google and Microsoft publish the most: stage lists, interview counts and lengths, and what they look for. Verizon, Navy Federal, Eaton and Agilent publish shorter but real stage lists and say they use behavioral interviews; Navy Federal and Eaton name STAR. Micron publishes advice for students and new graduates only. Nebius publishes interview steps for engineers only. Alarm.com, Tevora, M.C. Dean, Holder, Bechtel, Hilton, TTM, CoreSite, Vultr and Legrand publish values or culture lines but no stage list. No employer page read names SHL, HireVue or Criteria. Amazon names work style assessments and work sample simulations, Google names its own Google Hiring Assessment, and Navy Federal and Verizon say some roles need an unnamed assessment. Only Amazon (Leadership Principles assigned to interviewers), Microsoft (culture traits it interviews for) and Twilio (show its values through real stories) tie their values to the interview itself.

### Cited Findings

#### Amazon (program manager and TPM)

- Stages, screen, loop, competencies, writing exercise and assessments: see section 3. [Amazon PM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/program-manager), [Amazon TPM prep](https://atoz.amazon/en-us/jobs/hiring-process/interview-prep/technical-program-manager), [Amazon interview loop](https://atoz.amazon/en-us/jobs/hiring-process/interview-loop), [Amazon assessments](https://atoz.amazon/en-us/jobs/hiring-process/assessments)
- Values: 16 Leadership Principles; loop competencies are based on them. [Amazon Leadership Principles](https://atoz.amazon/en-us/discover/leadership-principles)
- Confidence: high. Read from the pages' own HTML, including the text inside the tabs.

#### Google (structured interviews, program manager)

- Stages: about 6 to 8 weeks; some candidates take the Google Hiring Assessment, which measures work style, and some roles add assessments such as a coding exercise; one or two short recruiter conversations; for some roles a small project before the interviews (a case study, or writing or code samples); a panel of interviews by video or in person; then decision and offer. No brain teasers, and no AI tools during interviews. [Google how we hire](https://www.google.com/about/careers/applications/how-we-hire/)
- Scoring: every candidate is assessed with clear rubrics, the same for everyone considered for a role, and questions are role-related and open-ended. [Google how we hire](https://www.google.com/about/careers/applications/how-we-hire/)
- STAR: the interview tips page recommends STAR with the A as Activity, suggests stating results as accomplished, measured by and done by, and asks you to show how you handle complexity and ambiguity, work with people and teams, and lead. It warns that the outcome can take several weeks. [Google interview tips](https://www.google.com/about/careers/applications/interview-tips/)
- re:Work guide (updated March 2026): Google says it uses the same questions, grades answers on the same scale and decides on qualifications set in advance; rubrics describe outstanding, solid, borderline and poor answers; questions are behavioral or hypothetical; it suggests three categories for any employer, role-related knowledge, problem solving and leadership (emergent leadership for individual contributors). It does not name STAR. [Google re:Work](https://rework.withgoogle.com/intl/en/guides/a-guide-to-structured-interviewing-for-better-hiring-practices)
- None of these pages uses "Googleyness" or general cognitive ability.
- The TPM I and TPM II postings in Reston are still online and still require data center or colocation experience (rack, space, power and cooling). [TPM I](https://www.google.com/about/careers/applications/jobs/results/139145311015576262-technical-program-manager-i), [TPM II](https://www.google.com/about/careers/applications/jobs/results/138419014865953478-technical-program-manager-ii)
- No Google page specific to program manager or TPM interviews was found.
- Confidence: high.

#### Microsoft (Site Procurement Manager)

- Stages: explore jobs, apply, application review (a brief screening conversation is possible), interview, offer, pre-onboard, hired. Most interviews are 2 to 4 conversations of up to an hour each with possible teammates and colleagues from other teams, by phone, Teams or in person. Some roles write code, show a portfolio or give other work samples. Candidates must use their own skills without outside help during assessments and interviews unless told otherwise. [Microsoft how we hire](https://careers.microsoft.com/v2/global/en/hiring-tips)
- Method: structured interviews and a consistent framework to judge real skills against the role's requirements; it looks for respect, integrity, accountability and growth mindset. [Microsoft how we hire](https://careers.microsoft.com/v2/global/en/hiring-tips)
- Interview tips: you may be asked how you would approach a role-related task or scenario; ask clarifying questions and state assumptions; Microsoft assesses fundamental knowledge, capability and learning potential and does not expect you to know everything; it recommends STAR(R), with Reflection as the extra R; the culture traits it focuses on in interviews are growth mindset, diverse and inclusive, One Microsoft, customer obsession, its values (respect, integrity, accountability) and, for managers, manager expectations. [Microsoft interview tips](https://careers.microsoft.com/v2/global/en/hiring-tips/interview-tips)
- Site Procurement Manager 200066498: live, created 2026-11-09 and updated 2026-12-04; many US locations, Dulles and Boydton among them; names the values of respect, integrity and accountability; requires the Microsoft Cloud background check; the IC4 and IC5 pay ranges match research note 14. No stages in the posting. [Microsoft posting](https://apply.careers.microsoft.com/careers/job/1970393557070157)
- No assessment vendor is named.
- Confidence: high.

#### Verizon (program manager)

- Interviewing page: structured behavioral interviews are the foundation of its hiring; interviewers rate every candidate on the same questions and rating scales; interviews may hold behavioral, situational and knowledge questions that measure job competencies. No STAR and no length. [Verizon interviewing](https://mycareer.verizon.com/life-at-verizon/how-we-hire/interviewing/)
- How we hire: explore, apply, then post-interview steps; an assessment for some roles, such as retail sales; phone, video or in-person interviews; pre-employment screening. [Verizon how we hire](https://mycareer.verizon.com/life-at-verizon/how-we-hire/)
- Values: Trust, Care, Excellence, on the culture page that moved to a new URL; the page mentions the V Team but lists no V Team principles. [Verizon culture](https://www.verizon.com/about/our-company/who-we-are/our-culture)
- Posting R-1104797 is open (posted 2026-12-10, ends 2027-01-09) and opens with a Be BOLD Standard line that defines the standard. [Verizon posting](https://verizon.wd12.myworkdayjobs.com/verizon-careers/job/Basking-Ridge-New-Jersey/Program-Manager--AI-Connect-Control-Tower_R-1104797-1)
- Confidence: high for the interviewing page, read in a browser. Medium for the how we hire page, read through a fetch tool that summarizes.

#### Navy Federal Credit Union (project manager)

- FAQ: explore, apply, screen, interview, offer, background verification, hire. Some roles need an assessment, named in the posting, linked after you apply, and done before the application counts as complete. The hiring team chooses who to interview and who sits on the panel. The interview stage often takes about 2 to 3 weeks and may run several rounds, by phone, Teams video or in person, never by text only. The background check may cover employment, education, criminal and credit history. [Navy Federal FAQ](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/faqs)
- Interview guidance: expect a mix of opinion-based, hypothetical and behavioral questions; research the STAR method; do not use AI tools in the interview; learn the history, mission and core values; video interviews use Teams. The old tips URL on navyfederal.org redirects here. [Navy Federal interview guidance](https://jobs.navyfederal.org/hcmUI/CandidateExperience/en/sites/nfcu/pages/interview-guidance)
- Values: Service, Integrity and Community. [Navy Federal about](https://www.navyfederal.org/about.html)
- No assessment vendor is named. `behavioral.js` lists Navy Federal for the analyst, data and AI, and BI roles only; to use it for project manager prep, add role `pm`.
- Confidence: high, read directly.

#### Alarm.com (program manager, corporate IT)

- The careers page describes a people-first culture and a manager program, with no stages and no values list. [Alarm.com careers](https://www.alarm.com/careers/)
- Program Manager, Corporate IT (Tysons, VA; updated 2026-12-09) names one core value, Keep It Fun; staff work in the office 4 days a week; no visa sponsorship; no stages. [Alarm.com posting](https://job-boards.greenhouse.io/alarmcom/jobs/8967031002)
- Confidence: medium. The absence of stages rests on the careers page and two postings.

#### Tevora

- Three values on the careers page: We Build Leaders, We Thrive on a Good Challenge, We Strive for Greatness Together. No stages. [Tevora careers](https://www.tevora.com/careers/)
- The Lever board lists 21 postings, among them a Project Manager and a Project Coordinator in its Irvine, CA PMO; none describes the hiring process. [Tevora jobs](https://jobs.lever.co/tevora)
- Confidence: medium.

#### M.C. Dean (scheduler, project controls engineer, procurement agent)

- No stage list and no named values list. The careers pages are grouped under Agility, Expertise and Trust; the Trust page stresses a safety culture, honesty and integrity, and mutual accountability. [M.C. Dean trust](https://www.mcdean.com/trust/)
- The college page says its leaders take part in college hiring, and that it recruits at career fairs and through RippleMatch. [M.C. Dean college recruiting](https://www.mcdean.com/m-c-dean-college-recruiting/)
- New on 2026-12-23: M.C. Dean's notice page says its iCIMS job application system is temporarily offline, and the job board host does not resolve. Postings could not be read, and links to them will fail until it is back. [M.C. Dean notice](https://www.mcdean.com/temporary-icims-outage/)
- `mcdean.com/careers/` returns 404.
- Confidence: medium for culture; nothing published on stages.

#### Holder Construction (project controls)

- Five core values on the careers page: Lead With Integrity, Perform Together, Care and Connect, Develop Each Other, Improve Relentlessly. No stages. [Holder careers](https://www.holderconstruction.com/careers)
- Confidence: medium.

#### Bechtel (supply chain)

- Vision, values and commitments: Extraordinary Teams Building Inspiring Projects, with five values, each with two commitments: We Live for a Challenge; We Do the Right Thing; We Take Care of Each Other (safety and well-being first); We Succeed Together; We Build Trust. [Bechtel vision, values and commitments](https://www.bechtel.com/people/vision-values-commitments/)
- The old hiring process page now redirects to the careers page, which has no stage list. [Bechtel careers](https://www.bechtel.com/careers/)
- Confidence: high for values; no stages found.

#### Hilton (capital projects)

- An article by Hilton's recruitment team on its jobs site says Hilton asks behavioral interview questions, advises backing achievements with metrics, describes a recruiter screen before an onsite or virtual interview, and gives tips for virtual interviews. [Hilton interview tips](https://jobs.hilton.com/us/en/blogarticle/10-interview-tips-from-hilton-recruitment)
- No current Hilton page with its values was found; the military career guide URL returns 404.
- Confidence: medium for behavioral questions; values unverified.

#### Micron (industrial engineer, new college grad)

- Values: People, Innovation, Tenacity, Collaboration, Customer Focus, Speed. [Micron company](https://www.micron.com/about/company)
- University page (interns and new graduates): expect behavioral questions and, depending on the role, technical assessments; interviews are often virtual; formats include on campus, phone, in person and virtual; technical questions focus on coursework and problem solving. Internship applications run August to March, most filled by the end of January. [Micron university recruiting](https://www.micron.com/about/careers/university-recruiting)
- The candidate page covers on-site visit logistics only. [Micron candidate](https://www.micron.com/about/careers/candidate)
- No industrial engineer posting was read (Micron's job feed refused scripts). Posting JR114945 (program manager) is live. [Micron posting](https://careers.micron.com/careers/job/44973445)
- Confidence: high for what is published.

#### CoreSite (data center capacity analyst)

- Six values with definitions (Commitment to Excellence, Build Connections, Own It, Do the Right Thing, Have Fun, Win as a Team); CoreSite is a subsidiary of American Tower. [CoreSite careers](https://www.coresite.com/about/careers)
- The capacity analyst posting: pay $96,000 to $113,200; expected to stay open 30 days; background check and 5-panel drug test after the offer where the law permits; AI tools may help review applications while people decide; no visa sponsorship; a culture line on collaboration, ownership and operational excellence. No stages. [CoreSite posting](https://jobs.jobvite.com/coresite-careers/job/oLZEAfwI)
- Confidence: high.

#### Vultr (TPM)

- Values of passion, collaboration and education; a remote-first company. No stages. [Vultr careers](https://www.vultr.com/company/careers/)
- Its Greenhouse board is no longer active, and older Greenhouse posting links show page not found. No TPM posting was read.
- Confidence: medium.

#### Nebius (logistics planning)

- Interview pages exist for backend, frontend and SRE engineers: a reply within three business days, a recruiter call, several interviews of one hour each, a final meeting, all on Zoom. [Nebius backend interviews](https://nebius.com/careers/interviews/backend), [Nebius careers](https://careers.nebius.com/)
- Logistics Planning Specialist (US, updated 2026-12-21, $30 to $40 an hour) and Project Manager Logistics and Warehousing (updated 2026-12-18, $84,000 to $100,000) are live, with no stages. [Nebius logistics planning](https://careers.nebius.com/job?gh_jid=5032878101), [Nebius logistics PM](https://careers.nebius.com/?gh_jid=5032834101)
- No values page was found.
- Confidence: high for engineers; nothing for logistics roles.

#### Legrand (logistics analyst)

- Five unifying values on the story page, each defined in three lines on the vision and values page (see texts L1 to L5). [Legrand our story](https://www.legrand.us/about-us/our-story), [Legrand vision and values](https://www.legrand.us/about-us/vision-and-values)
- Logistics Analyst 1695: posted 2026-10-28, remote, advanced Excel required, up to 25% travel, no stages. [Legrand posting](https://iadugs.fa.ocs.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1001/job/1695)
- Confidence: high.

#### TTM Technologies (procurement buyer)

- The careers page moved to a North America page, and jobs are on Workday; the old careers URL returns 404. [TTM careers](https://www.ttm.com/en/careers/join-ttm-north-america)
- Life at TTM ties trust, respect and loyalty to excellence. [Life at TTM](https://www.ttm.com/en/about-ttm/who-we-are/life-at-ttm)
- The 2025 CSR report names four core values: integrity, teamwork, clear communication and performance excellence. [TTM CSR report 2025](https://www.ttm.com/sites/default/files/documents/TTM_CSR_Report_2025.pdf)
- No stages.
- Confidence: medium.

#### Agilent (procurement buyer)

- FAQ: the process usually starts with a recruiter phone call, then at least one interview with an Agilent representative, in person or by video (Webex). Agilent uses behavioral interviewing and asks you to explain the situation, your tasks, your actions and the business results, which is STAR without the name. It never interviews by chat or email. [Agilent FAQ](https://careers.agilent.com/faqs/)
- Graduates page: application, screening, an interview with the hiring manager and team, decision, offer and onboarding. [Agilent graduates](https://careers.agilent.com/graduates-students/)
- Careers home: trust, respect and uncompromising integrity; respect, integrity and teamwork. [Agilent careers](https://careers.agilent.com/)
- `agilent.com/about/careers/` returns 404; careers.agilent.com is the current site.
- Confidence: high.

#### Eaton

- Hiring process page: submit application, application review, phone interview, formal interview, final selection and feedback. Its FAQ: a team member calls about a phone screen if you move forward; timing varies by role; background checks or drug screens are typical where the law allows; a real offer always follows an application on its career site and face-to-face or Teams video interviews. [Eaton hiring process](https://www.eaton.com/us/en-us/company/careers/hiring-process.html)
- Interview tips: interviews ask for real examples in the STAR form, and the Result should include what you learned; research the company first. [Eaton interview tips](https://www.eaton.com/us/en-us/company/careers/hiring-process/interview-tips.html)
- Six traits on the US supply chain page: ethical, passionate, accountable, efficient, transparent, always learning. Life at Eaton says Eaton leads by its values and calls learning one of its leadership attributes. [Eaton supply chain](https://www.eaton.com/us/en-us/company/sustainability/supply-chain-management.html), [Life at Eaton](https://www.eaton.com/us/en-us/company/careers/life-at-eaton.html)
- Posting 75675: roles may need video and in-person interviews; candidates are judged on job-related competencies. [Eaton posting](https://eaton.eightfold.ai/careers/job/687239741004)
- Confidence: high, read in a browser (scripts get 403).

#### GitLab, Twilio, DataBank (re-checked; the site is correct)

- GitLab: seven stages in the candidate handbook; the operating principles page was last changed 2026-11-02. [GitLab candidate FAQ](https://handbook.gitlab.com/handbook/hiring/candidate-faq/), [GitLab operating principles](https://handbook.gitlab.com/handbook/company/operating-principles/)
- Twilio: six steps, each interview 45 to 60 minutes, five values, and advice to show the values through real stories, in the STAR form. [Twilio candidate resources](https://www.twilio.com/en-us/careers/candidate-resources)
- DataBank: four cultural cornerstones (the page still says three); no hiring process page found. [DataBank culture](https://www.databank.com/about/culture/)

### Inferences

- For Alarm.com, Tevora, M.C. Dean, Holder, Bechtel, Hilton, TTM, Vultr, CoreSite and Legrand, the site can say only "no stages published" and prepare from the posting plus the values. One story per value is still the right drill.
- Navy Federal, Eaton and Agilent are now well enough documented to get stage cards like Verizon's.

### Gaps

- Stage lists for experienced hires at Micron, Holder, M.C. Dean, Bechtel, TTM, Vultr, Tevora and Alarm.com.
- Hilton's current values page.
- M.C. Dean postings, while its job board is offline.

## 5. Key question: which claims are unverifiable or rest on candidate reports only?

### Takeaway

Five claims in the listed files could not be verified this time. One of them, Oracle's stages, rests on candidate-side snippets and is already labeled. For the employers the site may add, some stage details exist only on review sites; label them as reports if they are used.

### Cited Findings

Unverifiable in the listed files:

1. `research/14`, Oracle hiring stages, labeled [candidate report]: still unverified. Guessed Oracle careers URLs for how we hire, hiring process, interviewing and FAQ all return 404. Keep the label.
2. `dcc-interview` table, Hines: not re-checked; hines.com refused automated reads on 2026-12-16.
3. `dcc-interview` table, Oracle: as item 1.
4. `research/10`, Verizon's old credo page returning 404: not re-checked.
5. `research/14`, Hines values: not read.

Already labeled as prep-site reports in the site, and correctly so: Google's four attributes and "Googleyness" (`pm-hiring` trap, `research/10` summary). No Google page read uses them. [Google how we hire](https://www.google.com/about/careers/applications/how-we-hire/), [Google interview tips](https://www.google.com/about/careers/applications/interview-tips/)

Seen only in search results from candidate review sites (not opened, not verified, not on the site today; label as reports if added):

- Bechtel and Hilton: recorded video interviews (HireVue) as a first round for some roles or internships.
- Holder: a phone screen, then a panel.
- Agilent: an Excel exercise for some buyer roles.
- Navy Federal: what its pre-application assessment covers.
- M.C. Dean: review pages exist; nothing from them is used here.
- Prep sites: a count of interviews per Google loop.

### Inferences

- HireVue appears only in candidate reports, never on an employer's own page, so the site should not tell users to expect it at any of these employers.

### Gaps

- Oracle's and Hines's own hiring pages remain unread.

## 6. Key question: are the site's sources still live?

### Takeaway

Every source URL cited by the listed files still works on 2026-12-23. Three moved and now redirect (Verizon culture, Aligned about, Legrand story with www added). Verizon's careers pages and Eaton's pages return 403 to scripts but load in a browser.

### Cited Findings

| URL as cited | Status on 2026-12-23 | Action |
|---|---|---|
| atoz.amazon PM prep, TPM prep, Leadership Principles, assessments | 200 | Keep |
| amazon.jobs interviewing-at-amazon, interview-loop, principles | Redirect to atoz.amazon how we hire, interview loop, Leadership Principles | Optional update |
| Google how we hire, interview tips, TPM I, TPM II, re:Work | 200 | Keep |
| Microsoft how we hire, interview tips, posting 1970393557070157 | 200 | Keep |
| mycareer.verizon.com how we hire, interviewing | 403 to scripts, loads in a browser | Keep |
| verizon.com/about/our-company/our-culture | Redirects to /about/our-company/who-we-are/our-culture | Update |
| Verizon Workday posting R-1104797 | 200 | Keep |
| Navy Federal FAQ, working at Navy Federal; navyfederal.org about | 200 | Keep |
| Micron job 44973445, company, university, candidate | 200 | Keep |
| Eaton interview tips; Eaton UK supply chain page | 403 to scripts, loads in a browser | Keep tips; use the US supply chain page |
| Eaton Eightfold posting | 200 | Keep |
| CoreSite posting, careers | 200 | Keep |
| legrand.us/about-us/our-story | Redirects to www.legrand.us | Fine as is |
| Legrand Oracle posting 1695 | 200 | Keep |
| careers.nebius.com/?gh_jid=5032834101 | 200 | Keep |
| GitLab candidate FAQ, operating principles; Twilio candidate resources, values; DataBank culture; Vantage careers | 200 | Keep |
| www.aligneddc.com/about/ | Redirects to aligneddc.com/about-aligned/ | Update |

Dead or offline pages met while checking the other employers (none is cited by the site): Bechtel's old hiring process page (redirects to careers, no stages), agilent.com/about/careers/ (404), ttm.com/en/careers (404), mcdean.com/careers/ (404), M.C. Dean's iCIMS board (offline), Hilton's military career guide (404), Vultr's Greenhouse board (inactive).

### Inferences

- The 403 answers from Verizon's careers site and Eaton come from bot protection, not from removed pages. An automated link check will flag them even though they work for a reader.

### Gaps

- None for the cited URLs.

## 7. Claim ledger

C = correct, W = wrong or outdated (needs a fix), U = unverifiable. Kinds of W: wrong, outdated, incomplete, URL moved.

`site/data/guide/pm.js`, pm-hiring (35):
- P1 C summary 1: Amazon and Google publish the most.
- P2 W wrong: both score against a fixed standard (Google only).
- P3 C: both ask for STAR-form examples.
- P4 C: PM phone screen half behavioral, half functional.
- P5 W incomplete: summary 2 names TPMs only for the writing assessment and loop.
- P6 C: Google rubrics and role-related, open-ended questions.
- P7 W incomplete: Google pages no longer name attributes (re:Work names three).
- P8 W wrong: Eaton publishes little about stages.
- P9 C: re:Work method paragraph.
- P10 C: Verizon describes the same method.
- P11 W wrong: table, writing assessment for TPMs.
- P12 C: 16 Leadership Principles; 2 or 3 questions per interviewer.
- P13 to P22 C: table rows for Google, GitLab, Twilio, Verizon and Micron (stages and values, 10 claims).
- P23 W wrong: Eaton has no stage list.
- P24 C: Eaton six leadership attributes.
- P25 C: DataBank, no stage page (none found in this check either).
- P26 C: DataBank four cornerstones.
- P27 W incomplete: Amazon PM bullet omits the writing assessment and the five 55-minute loop.
- P28 C: Amazon TPM bullet.
- P29 C: "I" not "we", metrics, STAR recommended but not required.
- P30 C: Google attributes trap.
- P31 C: GitLab CREDIT trap.
- P32 C: check 1, 2 days before the loop.
- P33 C: check 2, Verizon question kinds.
- P34 C: check 3, GitLab principles.
- P35 C: the 8 source URLs work.

`site/data/guide/dc-capacity.js`, dcc-interview (15):
- D1 W outdated: only Microsoft and Google publish (Nebius engineer pages).
- D2 W wrong: same questions for every candidate, said of Microsoft too.
- D3 C: STAR(R) with Reflection.
- D4 C: the other employers publish values.
- D5 to D10 C: rows for Microsoft, Google, CoreSite, Vantage, Aligned, Legrand.
- D11a W outdated: Nebius says nothing on stages.
- D11b U: Hines.
- D11c U: Oracle.
- D12 C: recall, STAR(R) Reflection.
- D13 C: recall, re:Work three attributes.

`site/data/paths.js` (9):
- T1 C: pm `sure`.
- T2 C: Amazon phone interview 60 minutes, half and half (program managers).
- T3 W wrong: Amazon and Google ask every candidate the same questions.
- T4 C: TPM design question.
- T5 C: Google data center TPM postings ask for rack, space, power, cooling.
- T6 W wrong: writing task for TPMs only.
- T7 C: dc-capacity `sure`, no employer publishes a test.
- T8 C: Microsoft 2 to 4 talks up to an hour.
- T9 C: no employer on the list publishes a case.

`research/10-program-manager-hiring.md` (19):
- R1 W wrong: summary 1, same questions and rubric for Amazon.
- R2 W incomplete: summary 2, TPMs only.
- R3 W wrong: summary 4, Eaton publishes no stage list.
- R4 C: Google careers pages do not name the four attributes.
- R5 C: Amazon TPM tier 1 line.
- R6 W incomplete: Amazon PM tier 1 line.
- R7 C: behavioral questions, "I", metrics, STAR, no brain teasers.
- R8 C: Leadership Principles URL redirect, 16 principles.
- R9 C: Micron hiring line.
- R10 W wrong: no Verizon page defines Be BOLD.
- R11 U: Verizon credo page 404.
- R12 C: Verizon hiring line.
- R13 W URL moved: Verizon culture.
- R14 C: DataBank, no hiring page.
- R15 C: Eaton hiring line.
- R16 W wrong: no US Eaton page lists the values.
- R17 W outdated: gap, Eaton stage page.
- R18 W outdated: gap, Verizon Be BOLD meaning.
- R19 C: gap, no Google TPM interview page.

`research/14-datacenter-capacity-procurement-hiring.md` (20):
- S1 W outdated: only Microsoft and Google publish.
- S2 C: both use structured interviews; Microsoft recommends STAR(R).
- S3 C: no target employer publishes an Excel test, case or technical assessment.
- S4 W outdated: Microsoft listing removed.
- S5 C: Microsoft pay ranges.
- S6 C: Microsoft hiring stages.
- S7 C: Google re:Work line.
- S8 C: CoreSite posting terms.
- S9 U: Oracle stages [candidate report].
- S10 W outdated: Nebius, no stages published.
- S11 W incomplete: Microsoft values row.
- S12a to S12d C: values rows for CoreSite, Vantage, Aligned, Legrand.
- S13 U: Hines values.
- S14a W URL moved: Aligned.
- S14b C: Legrand URL (only adds www).
- S15 C: gap 2, stages for these roles.
- S16 C: gap 10, scoring.

`site/data/behavioral.js` (26):
- B1 C: Amazon pm evaluation.
- B2 C: Amazon 16 values and source.
- B3 C: Micron about.
- B4 C: Micron values and source.
- B5 C: Verizon about.
- B6 C: Verizon Trust, Care, Excellence texts.
- B7 C: Verizon Be BOLD text.
- B8 W URL moved: Verizon source.
- B9 C: Eaton about.
- B10 W wrong: Eaton value text and UK source.
- B11 C: Eaton value name.
- B12 W outdated: Navy Federal format, "Unconfirmed".
- B13 W outdated: Navy Federal basis, search snippets.
- B14 C: Navy Federal Service, Integrity, Community.
- B15 C: Navy Federal collaboration, camaraderie and fun.
- B16a C: CoreSite about.
- B16b C: CoreSite values.
- B17 W wrong: Microsoft is the one employer in this family.
- B18 C: Microsoft process.
- B19 W incomplete: Microsoft values miss Diverse and inclusive.
- B20 C: Legrand note.
- B21 W incomplete: Legrand value texts empty and three theme sets mismatched.
- B22a C: Aligned values.
- B22b W URL moved: Aligned source.
- B23 C: Vantage values and source.
- B24 C: Google entries and conflict note.
