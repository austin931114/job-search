# TherapyNotes, Cloud Systems Engineer, Infrastructure (tracker #91): follow-up research

Researched 2026-12-23. Read this next to `therapynotes.md` (first round), which had no candidate reports and no company facts because the search budget ran out. This round searched Glassdoor (through search summaries), Indeed, Reddit, Mandarin sources and LeetCode Discuss, and read Built In, Revelio Labs and the TherapyNotes blog for company facts.

Review correction (2026-12-23): an earlier pass that day read about 31 of the 45 Glassdoor reviews directly. Glassdoor is now treated as blocked, so the card keeps only what search summaries support, and facts seen only in that pass are marked "Not re-read (blocked)" below; details are in `research_notes/Employer cards Onebrief to vCluster review/therapynotes-cloud-systems-engineer.md`. Not re-read (blocked): a 2026 Technical Lead review describes an audio-based screening and blames AI screening tools like Tofu `[candidate reports only]` ([Glassdoor](https://www.glassdoor.com/Interview/TherapyNotes-Interview-Questions-E337029.htm), 2026-11-18).

Method limits: Glassdoor returns HTTP 403, so its reviews were read only as search summaries and are not matched to review IDs with certainty. Reddit refuses automated reading in this setup; searches that asked for Reddit returned no Reddit threads.

## 1. What was searched, and how many new reports were found

### Takeaway
Glassdoor has a modest set of TherapyNotes interview reviews, dated 2022 to 2025 where a date shows, including one Cloud Engineer report from March 2025. Indeed shows an aggregate of 15 interview insights. Reddit, Mandarin sources and LeetCode Discuss have nothing.

### Cited Findings
- Glassdoor, searched "TherapyNotes interview glassdoor", "TherapyNotes DevOps systems engineer interview", "TherapyNotes Cloud Engineer interview questions" and "TherapyNotes reddit working at TherapyNotes interview engineer": found about 14 interview reviews in the summaries, engineering roles mostly, years 2022 to 2025 where shown (as of 2026-12-23; [Glassdoor TherapyNotes interviews](https://www.glassdoor.com/Interview/TherapyNotes-Interview-Questions-E337029.htm); review pages in the results include [RVW95979472](https://www.glassdoor.sg/Interview/TherapyNotes-Interview-E337029-RVW95979472.htm) and [RVW104999174](https://www.glassdoor.com.au/Interview/TherapyNotes-Interview-E337029-RVW104999174.htm)).
- Indeed, searched "TherapyNotes Indeed interview questions": found the company page: "Insights from 15 Indeed users who have interviewed with TherapyNotes within the last 5 years", rated easy, about two weeks (as of 2026-12-23; [Indeed, TherapyNotes](https://www.indeed.com/cmp/therapynotes), search summary).
- Reddit, searched "TherapyNotes reddit working at TherapyNotes interview engineer": none found; every result was Glassdoor (as of 2026-12-23).
- 1point3acres and other Mandarin sources, searched "TherapyNotes 面试 面经": none found (as of 2026-12-23).
- LeetCode Discuss, one shared search for the small employers in this batch: none found (as of 2026-12-23).
- Blind: not searched (budget).

New candidate reports counted in this round: 14 Glassdoor reviews plus 1 Indeed aggregate of 15. By year where shown: 2025 three (January, March, September), 2024 one (January), 2023 one (May), 2022 one, undated eight. From 2025 or 2026: 3.

### Inferences
- The loop pattern is consistent across developer reports, so it is a fair guide for an infrastructure seat, with the technical test adjusted to cloud work (inference).

### Gaps
- Only one report is for a cloud or infrastructure role, and it gives no questions.

## 2. Reported questions and follow-up depth

### Takeaway
Engineering candidates describe four steps: an HR screen, a recorded one-way video with behavioral questions, a timed technical assessment (multiple choice plus coding problems, about 1.5 hours), then a final conversation or panel. A 2022 offer had a panel with a development manager and two developers, then the CTO. The March 2025 Cloud Engineer had an HR screen, then the department manager, in what is probably a four-round process. Questions are practical, not puzzles; no follow-up chain is reported.

### Cited Findings
Process and live rounds:
- Cloud Engineer, March 2025: an HR interview on background and experience, then an interview with the department manager; one search summary says this candidate reported four rounds in total and got no further than the manager interview, while another summary gives that detail to a different reviewer [candidate reports only] (as of 2025-03; [Glassdoor RVW95979472](https://www.glassdoor.ie/Interview/TherapyNotes-Interview-E337029-RVW95979472.htm), search summary). A later search summary (2026-12-23) quotes this review: the candidate was told there are 4 rounds in total. Not re-read (blocked), from the earlier pass: dated 2025-03-19 (interviewed January 2025, Horsham, 2 weeks), and the question was the basic describe yourself, strengths and weaknesses.
- Software engineer, C# and .NET, a July 2026 review in a later search summary ([RVW104999174](https://www.glassdoor.com.au/Interview/TherapyNotes-Interview-E337029-RVW104999174.htm); not re-read (blocked), from the earlier pass: dated 2026-07-30, 3 weeks): four rounds, an HR screen of about 30 minutes, a recorded video interview with behavioral questions of about 30 minutes, a technical assessment with C# and .NET multiple choice questions and two coding problems of about 1.5 hours, and a final conversation; topics listed: "System design, performance, SQL, CI/CD, Testing."; the candidate felt they learned too little about the team and role up front [candidate reports only] (year not visible; Glassdoor search summaries for "TherapyNotes Indeed interview questions" and "TherapyNotes 面试 面经").
- Offer accepted, 2022: an HR interview with basic resume and behavior questions, an online assessment in .NET or Python, a panel interview with the development manager plus 2 developers, and a final interview with the CTO [candidate reports only] (older source, 2022, kept because it names the panel; Glassdoor search summary for "TherapyNotes reddit working at TherapyNotes interview engineer").
- Developer questions: SOLID principles; the time complexity of searching a hash table; past projects; tech stack, with a mix of front-end and back-end questions; experience working in Agile [candidate reports only] (years not visible; Glassdoor search summaries; results included [RVW87724121](https://www.glassdoor.co.uk/Interview/TherapyNotes-Interview-E337029-RVW87724121.htm)). Not re-read (blocked), from the earlier pass: SOLID, the hash table and a past project are from a 2022 hire (2022-07-03); the tech stack from 2023-04-11; Agile from 2024-06-07.
- A one-hour video interview with two managers asking basic questions; one reviewer found the process pleasant and said "you won't be inverting a binary tree on the spot" [candidate reports only] (years not visible; same search summaries). Not re-read (blocked), from the earlier pass: none of the 31 reviews read describes a one-hour video call with two managers; the binary-tree line is from the 2022 hire ([RVW66245789](https://www.glassdoor.ca/Interview/TherapyNotes-Interview-E337029-RVW66245789.htm)); a 2026 senior developer's last round was with 2 managers (2026-11-19).
- Software Engineering Manager, Horsham, May 2023: "Pure situational questions, pleasant discussion but cut short once clear decision was made." [candidate reports only] (older source, 2023; [Glassdoor, Software Engineering Manager interviews](https://www.glassdoor.ca/Interview/TherapyNotes-Software-Engineering-Manager-Interview-Questions-EI_IE337029.0,12_KO13,41.htm), search summary).
- Timelines: Software Engineer, September 2025, 2 weeks; Lead Database Engineer, January 2025, 3 days; Senior Developer, January 2024, 2 weeks [candidate reports only] (as of 2025-09, 2025-01 and 2024-01; [Software Engineer interviews](https://www.glassdoor.ca/Interview/TherapyNotes-Software-Engineer-Interview-Questions-EI_IE337029.0,12_KO13,30.htm), [Lead Database Engineer interviews](https://www.glassdoor.ca/Interview/TherapyNotes-Lead-Database-Engineer-Interview-Questions-EI_IE337029.0,12_KO13,35.htm), [Senior Developer interviews](https://www.glassdoor.ca/Interview/TherapyNotes-Senior-Developer-Interview-Questions-EI_IE337029.0,12_KO13,29.htm), search summaries).
- Indeed: "Usual questions like why do you want to work here, what do you know about us" [candidate reports only] (as of 2026-12-23; [Indeed, TherapyNotes](https://www.indeed.com/cmp/therapynotes), search summary). Not re-read (blocked), from the earlier pass: this line is from a Glassdoor internship review (2024-05-28, [RVW87724121](https://www.glassdoor.ca/Interview/TherapyNotes-Interview-E337029-RVW87724121.htm)), not Indeed.
- Complaints: a take-home coding test (a later search summary: a leadership-level report named a take-home assessment, then interviews with the team and the CEO, as coming steps; not re-read (blocked), from the earlier pass: dated 2021-08-04); an online coding test the candidate found easy before a rejection without explanation; a standoffish first HR screener; one reviewer said the company wants a lot of experience without paying above entry level [candidate reports only] (years not visible; Glassdoor search summaries).
- Follow-up depth: no report describes a follow-up question.

Online tests (format only):
- A timed technical assessment of multiple choice questions plus two coding problems, about 1.5 hours, in C# and .NET for developers; in 2022, an online assessment in .NET or Python (see above). No report describes the test for a cloud role.

### Inferences
- Expect the order: HR screen, maybe a recorded video with behavioral questions, a timed technical test, then a manager or panel conversation. For the cloud seat, the test may cover cloud and infrastructure rather than C#; ask the recruiter what it covers and how long it is.
- Prepare plain answers to "why TherapyNotes" and "what do you know about us" (the mobile app, HITRUST, behavioral health EHR), since Indeed reports them as the common opening questions.

### Gaps
- What the technical test covers for a cloud role: no reports either way.
- Follow-up depth on Azure, Kubernetes or IaC: no reports either way.

## 3. Open items: ownership, size, headquarters, remote policy, and 2025 or 2026 news

### Takeaway
TherapyNotes was founded in 2010 by a clinical psychologist and a web technologist, a married couple, and is based in Horsham, Pennsylvania. No outside owner or investor was found. Revelio Labs estimates about 393 employees in June 2026, almost all in North America, up 13.6% in a year. Built In lists the Cloud Systems Engineer job as "In-Office or Remote". In 2026 the company launched a mobile app and earned a HITRUST AI security certification.

### Cited Findings
- Founded in 2010 by Dr. Debra Pliner, a clinical psychologist, and Brad Pliner, a web technologies expert, described as a husband and wife team; headquarters listed as Horsham, Pennsylvania (as of 2026-12-23; [Built In, TherapyNotes](https://builtin.com/company/therapynotes-llc)).
- Address: 630 Dresher Road, Horsham, PA 19044 (as of 2026-12-23; search summary for "TherapyNotes LLC Horsham headquarters employees founded owner").
- Leadership: Indeed lists Bradley S. Pliner as CEO (as of 2026-12-23; same search summary, Indeed page not opened). CB Insights lists Bradley Pliner as founder and CEO (read 2026-12-23, [CB Insights](https://www.cbinsights.com/company/therapynotes/people)).
- Ownership: no source found names an outside owner or investor; the same summary calls the company privately held (as of 2026-12-23; same search summary).
- Size: about 393 employees worldwide as of June 2026, up 13.6% (+47) in a year, with 392 in North America (99.7%) (as of 2026-06; [Revelio Labs, TherapyNotes](https://www.reveliolabs.com/companies/therapynotes/employees)). The page is internally inconsistent: its annual table lists 375 for 2025, while +47 implies 346. Other figures: Built In 85 total employees, LinkedIn 201 to 500, ZoomInfo 51 to 200 (as of 2026-12-23; [Built In](https://builtin.com/company/therapynotes-llc); others from the same search summary).
- Remote policy: Built In's profile says "Employees work from physical offices" but lists "Typical time on-site: None"; its job list shows Cloud Systems Engineer (Philadelphia) as "In-Office or Remote", Senior Software Developer and Senior PostgreSQL Database Engineer as "In-Office or Remote", and Software Development Manager (Horsham) as "Hybrid" (as of 2026-12-23; [Built In, TherapyNotes](https://builtin.com/company/therapynotes-llc)).
- 2026 news, from the company blog:
  - TherapyNotes Mobile, a first version for core clinician tasks such as schedules and messages, launched January 19, 2026 (as of 2026-01-19; [TherapyNotes blog](https://blog.therapynotes.com/introducing-therapynotes-mobile-your-practice-on-the-go), search summary).
  - Maintenance release 2026.01, January 28, 2026: "We are aware some of our customers have had Telehealth reliability issues." (as of 2026-01-28; [TherapyNotes blog](https://blog.therapynotes.com/maintenance-release-2026.01), search summary).
  - February 5, 2026: a TherapySearch practice link, medication editing and a Notice of Privacy Practices update (as of 2026-02-05; [TherapyNotes blog](https://blog.therapynotes.com/whats-new-therapysearch-practice-link-edit-medications-and-npp-update), search summary).
  - April 23, 2026: the HITRUST AI Security Assessment and Certification for the AI features in TherapyFuel, which the company calls a first in the behavioral health EHR space and which is separate from its existing HITRUST certification for the platform; the same post moved the Business Associate Agreement into the Terms of Service and added a separate privacy policy for TherapyPortal (as of 2026-04-23; [TherapyNotes blog](https://blog.therapynotes.com/therapynotes-achieves-hitrust-ai-security-certification-for-therapyfuel)).
  - August 11, 2026: named again to Newsweek's America's Best Online Platforms 2026 (as of 2026-08-11; [TherapyNotes blog](https://blog.therapynotes.com/therapynotes-ranked-in-newsweeks-americas-best-online-platforms-2026), search summary).
  - A third-party site says an AI progress-note revision tool, ReFuel, launched in September 2026; not checked against a TherapyNotes page (as of 2026-09; [yespress.io](https://yespress.io/therapynotes), search summary).
  - The blog footer shows "4.9 out of 5 stars" from "3,291 Reviews" (as of 2026-12-23; [TherapyNotes blog](https://blog.therapynotes.com/therapynotes-achieves-hitrust-ai-security-certification-for-therapyfuel)).
- No layoff, funding or acquisition news was found in these searches (as of 2026-12-23).

### Inferences
- HITRUST certification means audited security controls. An infrastructure engineer will likely produce evidence for audits (access reviews, patch records, backup tests); have a story about working under a compliance framework.
- The January 2026 telehealth reliability note and the new mobile app are good, current openings for "what would you look at first" questions.
- Founder-led, privately held and profit-sharing (round 1) suggests a stable, smaller company where one engineer owns a lot; the size estimates disagree, so quote the Revelio figure with its date.

### Gaps
- Ownership is not stated by any primary source.
- Indeed's CEO listing was not opened.

## 4. What changes the first-round notes

### Takeaway
The card can now describe the process and the company. Replace "no candidate report" with the four-step engineering pattern, and fill the empty company section with the facts in section 3.

### Cited Findings
- Round 1: "No published hiring process, no candidate report read" and "Size, ownership and 2025 to 2026 news could not be found in this run" (`therapynotes.md`, opening note and section 6). Both gaps are now partly filled (sections 2 and 3).
- Round 1 saw signs of a Microsoft web stack on the public site; developer interviews test C# and .NET, which fits (section 2; `therapynotes.md` section 6).

### Inferences
- Add to the study list: answering "why TherapyNotes" with the 2026 news; HITRUST and HIPAA evidence for infrastructure; a short timed test practice (multiple choice plus small coding tasks) in Python or PowerShell.

### Gaps
- None beyond those above.
