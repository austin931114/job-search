# Workplace tools, no-code automation and file feeds in 2025 and 2026 interviews

Researched 2026-12-23. Covers support engineer, implementation and customer success, solutions, sales or revenue operations, and data analyst jobs in the United States. I checked product facts against the vendors' own docs. Interview evidence is secondary: prep guides, Glassdoor and Indeed reports, one Blind thread and staffing firm articles. I count it for each group. "(search summary)" marks a fact that came from the search tool's summary of a page I did not open myself. Treat those as a little weaker than fetched pages. No Reddit thread came up for any query.

Tags: **More important**, **Less important** and **Can skip** reflect how often the interview evidence asks about an item, weighed against how often the owner's 170 saved postings name the tool. (Second review, 2026-12-23: Can skip is kept only for memorized trivia, such as menu paths and plan tiers, or for an item a source shows the round does not test. The other Can skip items are now Less important.)

## Key question 1: How often do recruiters screen on a named tool, and how much does it matter compared with the ideas behind it?

### Takeaway
I found no study that measures how often recruiters screen on a named workplace tool. Everything I found points the same way. Named tools appear as one "describe your experience with X or Y" question and as "preferred" lines in postings. First-round knockouts are about the job itself: segment, book size, renewals and work authorization. The tool name matters most when the job is to run or build on the tool (Salesforce admin or developer, Jira administrator, EDI analyst) or when the employer is the vendor.

### Cited Findings
- Revenue operations analyst question banks ask candidates to "describe your experience administering CRMs like Salesforce or HubSpot". The question offers two tools as alternatives and does not require either one. ([startup.jobs RevOps analyst](https://startup.jobs/interview-questions/revenue-operations-analyst), search summary)
- A RevOps associate question asks how you would audit and improve CRM data hygiene "in Salesforce or HubSpot" for a fast-growing team. The skill being tested is data hygiene, and either tool will do. ([startup.jobs RevOps associate](https://startup.jobs/interview-questions/revenue-operations-associate), search summary)
- A practitioner guide to customer success manager phone screens lists the first knockouts: segment, book size, renewal ownership, customer type, location and work authorization. It treats a close customer type as something a hire can learn in the first quarter. No tool is on the knockout list. ([interviewersignal CSM phone screen](https://interviewersignal.com/blog/customer-success-manager-phone-screen-questions), search summary)
- The same site's Salesforce developer screen goes deep on the tool. It asks what share of recent work was Apex or Lightning Web Components versus configuration, and which clouds the candidate has built in. Tool depth is screened when the job is building on the tool. ([interviewersignal Salesforce developer screen](https://interviewersignal.com/blog/salesforce-developer-screening-questions), search summary)
- One 2026 Glassdoor report from an interview at Salesforce says certification "appeared to be an important consideration" even though the candidate was told it was not a key requirement. That is one report, and it is from the vendor itself. ([Glassdoor Salesforce interviews](https://www.glassdoor.com/Interview/Salesforce-Interview-Questions-E11159.htm), search summary)
- Gainsight's own CSM postings ask for about 3 years of technical experience "using technologies such as Salesforce or other CRM". One says recent Gainsight experience is preferred, not required. ([Built In posting 1](https://builtin.com/job/customer-success-manager/7772908), [Built In posting 2](https://builtin.com/job/customer-success-manager/7248024), search summary; the summary did not say which posting says what)
- Glassdoor reports from Gainsight interviews describe a recruiter call, a hiring manager interview, an EBR-style presentation, a CCAT cognitive test and an executive interview. The questions were "mostly around our past experience and customer success". None of the reports in the results mentions a test of the Gainsight product. Reports date from 2017 to 2026. ([Glassdoor Gainsight](https://www.glassdoor.com.au/Interview/Gainsight-Interview-E711880-RVW20229002.htm), search summary)
- Candidates for Zendesk's own technical support engineer jobs report troubleshooting questions, such as a client who is not getting email notifications or a website that is down. They also report "difference between http and https" and how to prioritize several urgent tickets. These are questions about concepts and judgment, not about Zendesk the product. Dates are mixed, 2022 to 2025. ([Glassdoor Zendesk TSE](https://static.glassdoor.ie/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm), [Glassdoor Zendesk review](https://www.glassdoor.co.in/Interview/Zendesk-Interview-E360923-RVW68055135.htm), search summary)
- A 2021 report on Indeed says a customer support engineer candidate at Zendesk got "a form with a few exercises to be done on Zendesk products". That is the vendor testing its own product, and the report is old. ([Indeed Zendesk interviews](https://www.indeed.com/cmp/Zendesk/interviews), search summary)
- A staffing firm's EDI guide (August 28, 2026) says good interviews test reasoning about acknowledgments and ASN accuracy rather than transaction definitions. It also asks which transports the candidate has run and what goes wrong with each. ([KORE1 EDI analyst interview questions](https://www.kore1.com/edi-analyst-interview-questions/))
- Zapier's own interview guide asks candidates to bring their own view of AI and automation. It does not describe a test of the Zapier product. ([Zapier interview guide](https://zapier.com/l/jobs/interview-guide), search summary)

### Inferences
- **More important:** Expect one screening question per tool ("Have you used Zendesk / HubSpot / Jira?"), then a follow-up that tests the idea ("How would you set up routing?"). For jobs that do not administer the tool, an honest answer with the right words is usually enough. Prepare a one-line answer for each group (see key question 4).
- **More important:** Tool depth matters more in three cases: (a) the employer is the vendor (Zendesk, HubSpot, Atlassian, Gainsight, Salesforce), (b) the job title names the tool (Salesforce Administrator, Jira Administrator, EDI Analyst), or (c) the posting says "required" with a number of years. In those cases, a free trial or developer account and one small example you built are worth more than vocabulary.
- **Less important:** Keyword filters in applicant tracking systems are a separate risk from recruiter screens, and no source I found measures them for these tools. It is safer to list true concept terms on a resume ("SLA tracking", "CRM data hygiene", "CSV and SFTP data loads") than to claim a tool you have not used.

### Gaps
- No source counts how often recruiters reject candidates for a missing named tool. Searches for Reddit and Blind discussion of this returned none.
- The startup.jobs and HubSpot Community pages returned HTTP 403 when fetched, so their content comes from search summaries only.

## Key question 2: What practical tests appear?

### Takeaway
The best documented practical test is the spreadsheet task: a pivot table, a lookup, some cleaning and a short written summary. Support jobs test written ticket replies more often than tool exercises. HubSpot workflow outlines, JQL queries and Zapier error handling appear only in prep guides and lists of questions for interviewers. I found no candidate report of them. EDI interviews may hand over a raw file to read aloud.

### Cited Findings
**Spreadsheets (4 sources plus 3 vendors that sell assessments)**
- A data analytics interview course says Excel and Sheets are tested in two ways. One is live problem solving, such as building a pivot table from a dataset. The other is a take-home case: clean the data, analyze it, and share 2 or 3 insights. It advises being ready to explain why INDEX-MATCH beats VLOOKUP, and linking formulas to the source data instead of pasting values. ([Exponent course](https://www.tryexponent.com/courses/data-analytics/data-analytics-technical/how-excel-and-google-sheets-are-tested), search summary; the page now redirects to aced.io)
- One Glassdoor report describes an Excel take-home done with XLOOKUP, nested IFs and pivot tables. Another describes an assessment that includes building a pivot table. ([Glassdoor Excel interview question](https://www.glassdoor.com/Interview/Excel-focused-interview-testing-data-analysis-skills-through-practical-problems-data-cleaning-pivot-tables-VLOOKUP-INDEX-QTN_8583568.htm), search summary)
- A Blind thread from February 2020 is about the technical round for a business analyst on Google's Sales Ops team. The first round covered Sheets or Excel and SQL. One reply advised VLOOKUP, INDEX-MATCH and pivot tables, and getting the same answers in Excel that SQL would give. This is secondhand and from 2020. ([Blind](https://www.teamblind.com/post/google-sales-ops-technical-interview-pydpuygq))
- A 2025 university career center guide says employers look for clean layouts, clear formulas and a structure that someone else can audit. ([CSUN 2025 data analyst prep guide](https://nazariancareers.csun.edu/blog/2025/06/09/data-analyst-interview-prep-2025-guide/), search summary)
- Assessment vendors sell screening tests for Google Sheets and Excel. That shows employers buy such screens, but not how often they use them. ([Testlify Google Sheet simulation test](https://testlify.com/test-library/google-sheet-simulation-intermediate-test/), [Adaface Google Sheets](https://www.adaface.com/blog/google-sheets-interview-questions/), [Toggl Excel test](https://toggl.com/blog/excel-test))

**Support tickets (5 sources)**
- One Glassdoor report describes a take-home with about 7 client tickets. The candidate showed their reasoning, listed the resources used and wrote the first reply, all in a PDF, with 7 days to finish after the recruiter call. The summary did not make the employer clear; it was one of these result pages: [Render](https://www.glassdoor.ca/Interview/Render-Interview-Questions-E2213176.htm), [Greenhouse](https://www.glassdoor.com/Interview/Greenhouse-Software-Interview-E657749-RVW20484513.htm). (search summary)
- A hiring guide proposes a multi-part exercise: read a vague request, write a reply, spot an escalation and document a handoff, with about 20 minutes for the reply plus one internal note. It says weak answers pretend to know the problem, send a generic apology, or ask five questions at once. ([ExpertBeacon](https://expertbeacon.com/customer-service-hiring-project-ideas/), search summary)
- A support leader's newsletter says a good technical exercise resembles the daily work of the job, squeezed into much less time. ([Andy's Support Notes](https://buttondown.com/supportnotes/archive/deeper-dive-technical-exercises), search summary)
- A saved reply is a "macro" in Zendesk and a "canned response" in Freshdesk. ([Zendesk terminology for Freshdesk users](https://support.zendesk.com/hc/en-us/articles/4408823158426-Zendesk-terminology-for-Freshdesk-users)) In Zendesk, a public reply goes to the customer as an email and an internal note does not. ([OpenClassrooms Zendesk course](https://openclassrooms.com/us/courses/7225231-discover-ticket-management-with-zendesk/7749751-respond-to-your-tickets), search summary)
- Zendesk's own support engineer process: a recruiter call, a manager interview and a technical interview. A 2021 report adds exercises on Zendesk products. ([Indeed Zendesk](https://www.indeed.com/cmp/Zendesk/interviews), search summary)

**CRM (1 source, written for interviewers)**
- A question bank suggests asking candidates to outline a basic email workflow in HubSpot. Good answers include if/then branches and testing before turning it on. ([Adaface HubSpot questions](https://adaface.com/blog/hubspot-interview-questions), search summary)

**Jira (3 prep guides, no candidate reports)**
- Jira question guides from 2025 and 2026 ask candidates to write a query, for example "unresolved P1 bugs assigned to you in the last 30 days". They also ask how filters differ from boards: a filter is a saved JQL query. ([Final Round AI, April 2025](https://www.finalroundai.com/blog/jira-interview-questions), [upGrad, February 2025](https://www.upgrad.com/blog/jira-interview-questions-and-answers), [Guvi 2026 cheat sheet](https://www.guvi.in/blog/jira-interview-questions-and-answers/), all search summaries)

**No-code automation (3 sources written for employers or interviewers, 1 blog)**
- A guide to hiring a Zapier, Make or n8n builder suggests asking what happens when a step fails, "How will I know if something breaks?" and "Will you test on real data before it goes live?", and checking that the error alert reaches the right person by breaking something on purpose. ([hiring guide](https://www.lilachbullock.com/how-to-hire-a-zapier-make-or-n8n-expert/), last checked by its author October 2026, opened 2026-12-23) Zapier's own advice on hiring an expert adds a fallback plan, such as going back to a manual process. ([Zapier blog](https://zapier.com/blog/best-practices-for-hiring-a-zapier-expert), 2021, opened 2026-12-23)
- Replaced on 2026-12-23: a low-code agency's hiring guide that listed "How do you build error handling into your Zaps?" and "What does your testing process look like before you hand over a Zap?" (search summary). Its page now returns 404. An [archived copy](https://web.archive.org/web/20260717113424/https://www.lowcode.agency/blog/questions-to-ask-your-zapier-developer-before-hiring) exists, but this review could not open it, so the site cites the two sources above instead.
- A blog post says experienced builders use Zap History to find the step where a run failed. ([DEV Community](https://dev.to/asharmalik/how-do-zapier-experts-solve-automation-errors-2gkb), search summary)

**Customer success**
- Gainsight's own CSM interviews included an EBR-style presentation and a CCAT. ([Glassdoor Gainsight](https://www.glassdoor.com.au/Interview/Gainsight-Interview-E711880-RVW20229002.htm), search summary)

**EDI**
- An interviewer may hand the candidate a printed interchange and ask what they see. ([KORE1](https://www.kore1.com/edi-analyst-interview-questions/))

### Inferences
- **More important (data analyst, RevOps, CS operations):** a Sheets or Excel task of 30 to 45 minutes. Expect a pivot table, XLOOKUP or INDEX-MATCH, SUMIFS or COUNTIFS, cleaning (TRIM, splitting text, removing duplicates) and a 3-line written summary. Practice in both Google Sheets and Excel, because you may not be told which one.
- **More important (support jobs):** a written reply exercise. The tool is rarely the test. The reply, the internal note and the choice to escalate are.
- **Less important:** writing JQL live. Learn the 5 clause patterns in key question 4 so you can write one on a whiteboard.
- **Less important:** talking through a HubSpot workflow or a Zap: trigger, filter or branch, action, error path, then test plan.
- **Less important (CS jobs):** a mock EBR or QBR presentation. That is a customer success skill, not a tool skill, so it belongs to a different study note.
- **Less important:** an exercise inside a vendor's product; More important when you are interviewing at that vendor. (Can skip until the second review.)

### Gaps
- Outside Zendesk itself (2021), I found no candidate report of a Zendesk macro exercise. I also found no 2025 or 2026 candidate report of a HubSpot workflow build test, a live JQL test or a Zapier build test.
- There is no data on how common the spreadsheet test is across these job families. The sources show it exists and what it contains, not how often it appears.

## Key question 3: For file feeds, what do implementation and integration interviews ask?

### Takeaway
The evidence comes in two kinds: detailed, scenario-based EDI interview guides from 2026, and general implementation question banks (messy data, mapping, checks before cutover). Vendor import docs supply the failure modes that make good answers to scenario questions: encoding, delimiters and locale, an added column, a whole file rejected over one bad row, duplicates after a reload, and SFTP host keys.

### Cited Findings
**General implementation questions (4 sources)**
- Implementation question banks ask how you would handle data mapping and migration when the source data is messy or incomplete. One sample answer starts with a data dictionary and a mapping, runs a sample migration to find problems, and then refines the cleaning rules. Another common question is checking data quality before cutover. ([startup.jobs implementation engineer](https://startup.jobs/interview-questions/implementation-engineer), [startup.jobs implementation consultant](https://startup.jobs/interview-questions/implementation-consultant), [Indeed implementation manager questions](https://ca.indeed.com/career-advice/interviewing/implementation-manager-interview-questions); all search summaries, and the Indeed page is on Indeed's Canadian site)
- Some company guides for data engineer interviews ask for a pipeline that uploads, parses, stores and reports on customer CSV data. This leans toward data engineering. ([Interview Query](https://www.interviewquery.com/interview-guides/match-profiler-data-engineer), search summary)

**How CSV imports fail (vendor docs, useful for scenario answers)**
- A wrong locale setting makes the importer use the wrong delimiter, ";" instead of ",". ([Google AppSheet: Troubleshoot CSV import](https://support.google.com/appsheet/answer/11513071?hl=en), search summary)
- The decimal separator depends on region: US and UK SFTP locations expect a period, EU locations a comma. ([Enable: understanding SFTP errors](https://enable.com/articles/understanding-sftp-errors), search summary)
- Errors for a failed file go to an error file in a "Failed" folder on the SFTP server. ([Enable](https://enable.com/articles/understanding-sftp-errors), search summary)
- The source file added a new column that was missing from the transform map, and data stopped loading. ([ServiceNow community](https://www.servicenow.com/community/app-engine-forum/import-set-row-not-populating-data-from-csv-files/td-p/3495159), search summary)
- Some tools reject the whole file if any one row fails validation. ([Atlassian Focus: troubleshoot CSV import errors](https://support.atlassian.com/focus/docs/troubleshoot-csv-import-errors/), search summary)
- A weekly CSV from SFTP suddenly loaded only some rows and gave no error. The first suspect was empty rows. ([SAP community, February 18, 2025](https://community.sap.com/t5/technology-q-a/datasphere-data-flow-did-not-import-all-records/qaq-p/14020602), search summary)
- HubSpot imports:
  - A file needs fewer than 1,000 columns, and should be UTF-8 if it holds characters from other languages.
  - Updating existing records instead of creating new ones takes a unique identifier column: Record ID (the default for deals, tickets and custom objects), Email for contacts, or Company domain name for companies. Record ID wins over other identifiers, and a row without one creates a new record.
  - There are three import modes: "Create and update", "Create new only" and "Update existing only".
  - The same Record ID twice in one file is an error.

  ([Format import files](https://knowledge.hubspot.com/import-and-export/set-up-your-import-file), [Understand the import tool](https://knowledge.hubspot.com/import-and-export/understand-the-import-tool), [Import records for a single object](https://knowledge.hubspot.com/import-and-export/import-records-for-a-single-object), [Troubleshoot import errors](https://knowledge.hubspot.com/import-and-export/troubleshoot-import-errors); search summary of HubSpot pages)

**Reloads you can repeat safely, and retries**
- When n8n retries a failed execution, nodes that already finished keep their results. The failed node, though, processes again every item it received, including items it handled before it failed. The docs recommend update-style operations so that retries are safe. ([n8n docs: handle errors](https://docs.n8n.io/build/flow-logic/handle-errors-gracefully), search summary; the exact n8n page was not confirmed)
- In Zapier, a step that errors produces no output, so later steps that use its fields get nothing. ([Zapier: set up custom error handling](https://help.zapier.com/hc/en-us/articles/22495436062605-Set-up-custom-error-handling), search summary)
- EDI scenario: duplicate purchase orders appeared overnight. A strong answer contains the damage first, then checks the interchange control numbers. ([KORE1](https://www.kore1.com/edi-analyst-interview-questions/)) If control numbers repeat, the partner rejects the file and the same data may be processed twice. Duplicates come from resubmitted files, network failures or a missing duplicate check. ([EDI Facts, January 12, 2026](https://edi-facts.blogspot.com/2026/01/common-edi-interview-questions.html))

**Scheduling and monitoring**
- Scenario: "a partner stopped sending." A strong answer is an alert on missing files, measured against each partner's normal volume. ([KORE1](https://www.kore1.com/edi-analyst-interview-questions/))
- Scenario: a Friday mapping change caused a pricing problem on Monday. A strong answer covers change control, rollback and telling finance early. ([KORE1](https://www.kore1.com/edi-analyst-interview-questions/))
- Zendesk automations run once an hour, and Zendesk advises "greater than" or "less than" conditions over "is", so a ticket is not skipped if a run misses its hour. ([Zendesk: about automations](https://support.zendesk.com/hc/en-us/articles/4408832701850-About-automations-and-how-they-work), search summary)

**SFTP keys and transports**
- SFTP host keys and login keys:
  - The client must trust the server's host key, which it keeps in a known_hosts file. Check the fingerprint with the server's administrator.
  - Fingerprints are published as SHA256 or MD5 hashes, so compare the same type.
  - For key login, the partner's server gets your public key and you keep the private key.
  - When the server rotates its host key, add the new key and remove the old one only after the switch works.
  - ssh-keyscan trusts whatever key the server presents, so check the fingerprint first.

  ([SAP knowledge base](https://userapps.support.sap.com/sap/support/knowledge/en/3665397), [Workato SFTP connector](https://docs.workato.com/connectors/sftp.html), [Files.com: SFTP host keys explained, February 2025](https://files.com/blog/2025/02/07/sftp-ssh-host-keys-explained), [AWS Transfer Family host keys](https://docs.aws.amazon.com/transfer/latest/userguide/configuring-servers-change-host-key.html), [SAP blog 2017](https://blogs.sap.com/2017/08/03/cloud-integration-how-to-setup-secure-connection-to-sftp-server/); search summary)
- EDI transport question: "Which transports have you run (AS2 with signed MDNs, SFTP with keys, VAN, APIs), and what goes wrong with each?" A strong answer names certificate expiry and who owns the renewal calendar. ([KORE1](https://www.kore1.com/edi-analyst-interview-questions/))
- "A partner offers an API instead of AS2. What do you ask?" Does the API replace or wrap EDI? What are the retry and idempotency rules? Who owns reconciliation? How does versioning work, and where is the audit trail? ([KORE1](https://www.kore1.com/edi-analyst-interview-questions/))

**EDI 850 and 856 basics**
- 850 is the purchase order (buyer to supplier). 855 is the purchase order acknowledgment, which the seller uses to accept, reject or change the order. 810 is the invoice. 997 is the functional acknowledgment, which confirms receipt and a syntax check. ([X12 transaction sets](https://x12.org/products/transaction-sets), [X12 supply chain flow](https://x12.org/flow/supply-chain), [Stedi 850](https://www.stedi.com/edi/x12-002001/850), search summary)
- A 997 is a technical receipt. An 855 is a business acceptance. ([EDI Facts 2026](https://edi-facts.blogspot.com/2026/01/common-edi-interview-questions.html))
- 856 structure: the envelope is ISA, GS, ST, followed by BSN. The body is HL loops with level codes S (shipment), O (order), T (tare), P (pack) and I (item). BSN-05 sets the order of the levels. HL-04 says whether a level has children. GS01 for an 856 is SH. These come from retailer-specific guides. ([Stedi Home Depot 856 guide](https://portal.stedi.com/app/guides/view/home-depot/ship-noticemanifest/01H66G510MJKPCGWVZY8HF3PGC), search summary)
- Scenario questions with strong answers ([EDI Facts, January 2026](https://edi-facts.blogspot.com/2026/01/common-edi-interview-questions.html); [KORE1, August 2026](https://www.kore1.com/edi-analyst-interview-questions/)):
  - "The partner says they never got your 850." Check the outbound logs and the AS2 or SFTP status, look for a 997 or MDN, and resend only if no acknowledgment came back.
  - "A 997 came back with AK3 or AK4 errors." That is a segment-level error. Find the failing segment and element, fix the mapping or the data, and resend.
  - "The 856 was rejected but the 810 was accepted." ASN hierarchy rules are stricter, so look for missing shipment, pack or item loops.
  - "EDI was accepted but the ERP posting failed." The cause is usually master data that does not match, such as a SKU, GLN or customer code.
  - "The 856 passed validation but still drew a chargeback." Check the HL hierarchy against the physical build, the SSCC label, timing and line quantities, and whether anything changed after the ASN was made. A 997 "accepted with errors" does not mean accepted.
- Questions reported on Glassdoor for EDI analysts: what an 856 looks like, functional versus transaction-level acknowledgments, AS2, and walking through a past 850, 810 and 856 project. One reviewer says interviewers go deep on mapper use and ASN structure. ([Glassdoor EDI analyst questions](https://static.glassdoor.fr/Interview/edi-analyst-interview-questions-SRCH_KO0,11.htm), search summary)

### Inferences
- **More important. How to answer "a customer's CSV import failed":**
  1. Get the file and the error output, and reproduce the failure on a copy.
  2. Check the file: encoding (UTF-8, byte order mark), delimiter and quoting, a header row that matches the expected columns, line endings, and the row count against what was expected.
  3. Check the data: required fields, types (dates, and decimals that depend on locale), unique keys and duplicates.
  4. Know whether the tool loads part of the file or all or nothing, and tell the customer which rows failed and why.
  5. Make the reload safe by matching on a stable key instead of appending.
  6. Prevent the next failure: a template file, a validation step before the load, and an alert both on failure and when an expected file does not arrive.
- **More important. Reloads you can repeat safely:** running the same file twice should leave the same result. Ways to get that: match on a unique ID (the HubSpot Record ID pattern), keep a log of loaded file names or hashes, load into a staging table and then swap it in, or rely on control numbers in EDI.
- **Less important for most jobs, More important for implementation jobs:** SFTP keys. Know the host key from the user key, which half of a key pair you share, and how rotation works. My own reading of how SSH behaves, not from a fetched source: an error such as "Permission denied (publickey)" usually means the server lacks your public key or the username is wrong.
- **Less important unless a supply chain, retail or 3PL posting names EDI, then More important:** learn the 850, 855, 856, 810 and 997, the envelope, and the 3 scenarios that come up most: a missing 850, a rejected 856, and a 997 with errors.

### Gaps
- I found no 2025 or 2026 candidate report of a "CSV import failed" question for a SaaS implementation job. The scenario material comes from vendor docs and question banks.
- I did not verify the ISA and GS control number matching rules on x12.org.
- I found no interview source on scheduling tools (cron, Airflow) in implementation interviews.

## Key question 4: For each tool group, what interviewers ask, what transfers, and what to say

### Takeaway
Across all 7 groups the pattern is the same: the tool names differ but the model underneath is shared. Records have fields. Rules fire on an event or on a timer. Queues sort by a deadline. Imports match on a key. Automations need an error path. A candidate who has not used the tool should say so plainly, describe that model in the tool's own words, and connect it to their own SQL, Python and pipeline work.

### Cited Findings

**How many interview sources I found for each group, next to the owner's posting counts**

| Group | Postings that name it (of 170) | Interview sources found | Kind of source |
|---|---|---|---|
| A. Jira | 12 | 3 | Prep guides (not opened) |
| A. Confluence | 6 | 0 | None |
| A. Slack or Teams | 10 | 0 | None |
| B. Ticketing tools | 12 | 5 | 2 Glassdoor sets, 1 Indeed (2021), 1 hiring guide, 1 newsletter |
| C. HubSpot, Salesforce basics | 9 | 6 | 2 question banks, 1 question bank written for interviewers, 2 screening guides, 1 Glassdoor |
| C. Gainsight | 3 | 2 | Gainsight postings, Glassdoor Gainsight |
| D. Google Sheets or Workspace | 10 | 4, plus 3 assessment vendors | Course, Glassdoor, Blind (2020), career center |
| E. Other BI tools | 8 | 0 | None |
| F. No-code automation | 8 | 3 | 1 hiring guide, 1 employer guide, 1 blog |
| G. File feeds | 8 | 7 | 2 EDI guides (2026), Glassdoor EDI, interviewprep.org, 3 implementation question banks |

Posting counts in this table were corrected in the second review, 2026-12-23: ticketing tools 11 to 12 (the pattern missed "ticketing system" and "case management system"), customer success tools 5 to 3 ("Catalyst" matched an investor), Google Sheets or Workspace 11 to 10 ("G Suite" matched "reporting suites"), and other BI tools 9 to 8 ("Sigma" matched "Two Sigma"). Sources for each count are in key questions 1 to 3, plus [interviewprep.org EDI specialist](https://interviewprep.org/edi-specialist-interview-questions/) for G.

#### A. Jira, Confluence, Slack or Teams: product facts
- A JQL clause is a field, then an operator, then a value or function. Parentheses set precedence. Without them, a query is evaluated left to right. ([Atlassian: what is advanced search](https://support.atlassian.com/jira-software-cloud/docs/what-is-advanced-search-in-jira-cloud/), search summary)
- JQL operators:
  - Basic: `=`, `!=`, `IN`, `NOT IN`, `IS EMPTY`.
  - `>=` works only on fields that have an order, such as dates and versions, not on text fields.
  - History: `WAS`, `WAS IN` and `CHANGED`, with optional `AFTER`, `BEFORE`, `BY`, `DURING` and `ON`.

  ([JQL operators](https://support.atlassian.com/jira-software-cloud/docs/jql-operators/), search summary)
- Each field lists the operators it accepts. For example, Status accepts `=`, `!=`, `IN`, `NOT IN` and `WAS`, but not comparison operators. ([JQL fields](https://support.atlassian.com/jira-software-cloud/docs/advanced-search-reference-jql-fields/), search summary)
- JQL functions include `now()`, `currentUser()` and `startOfWeek()`. Jira Service Management adds SLA functions such as `breached()` and `remaining("2h")`. ([JQL functions](https://support.atlassian.com/jira-software-cloud/docs/jql-functions/), [Write JQL queries for SLAs](https://support.atlassian.com/jira-service-management-cloud/docs/write-jql-queries-for-slas/), search summary)
- Atlassian's current docs say "work items" and "work types" where older docs said "issues" and "issue types". ([Search for work items](https://support.atlassian.com/jira-software-cloud/docs/search-for-work-items-using-the-text-field/), [Request types and work types](https://support.atlassian.com/jira-service-management-cloud/docs/whats-the-difference-between-request-types-and-issue-types/); page titles)
- I verified no Confluence, Slack or Teams product facts (see Gaps).

#### B. Ticketing tools: product facts
- In Zendesk, triggers are event-based: they can fire every time a ticket is created or updated. Automations are time-based. Both can take the same actions; only what sets them off differs. ([Zendesk: about automations](https://support.zendesk.com/hc/en-us/articles/4408832701850-About-automations-and-how-they-work), [Zendesk Lesson 4: business rules](https://support.zendesk.com/hc/en-us/articles/4408885959066-Lesson-4-Business-rules), search summary)
- Automations run once an hour on every ticket that is not closed. ([Zendesk: about automations](https://support.zendesk.com/hc/en-us/articles/4408832701850-About-automations-and-how-they-work), search summary)
- SLA policies set targets for first reply and resolution. Automations can use "hours since last SLA breach" and "hours until next SLA breach". Triggers cannot use SLA breaches, so Zendesk has no instant trigger for a breach. ([Using SLA policies](https://support.zendesk.com/hc/en-us/articles/5604663490458-Using-SLA-policies), [Zendesk community post](https://support.zendesk.com/hc/en-us/community/posts/4409515208858-running-triggers-automations-and-reporting-based-on-ticket-sla), search summary)
- The same ideas under Freshdesk and Zendesk names ([Zendesk terminology for Freshdesk users](https://support.zendesk.com/hc/en-us/articles/4408823158426-Zendesk-terminology-for-Freshdesk-users), fetched):

  | Freshdesk | Zendesk |
  |---|---|
  | Canned responses | Macros |
  | Automation rule | Triggers |
  | Time trigger | Automations |
  | Support benchmarks | SLA policies |
  | Company | Organization |
  | Agent group | Groups |
  | Ticket watcher | CCs and followers |
  | Due by time | First reply time |
- Checked 2026-12-23 against Freshdesk's own help pages, which use newer or different names than Zendesk's comparison page. Freshdesk's automation rules run on ticket creation, on ticket updates or on hourly triggers, which scan all tickets once an hour; the older name for the last kind was time triggers ([Freshdesk: overview of automation rules](https://support.freshdesk.com/en/support/solutions/articles/207276), updated 2026-01-14). Freshdesk calls its reply and resolution targets SLA Policies, with first response, every response and resolution targets ([Freshdesk: understanding SLA policies](https://support.freshdesk.com/en/support/solutions/articles/37626), updated 2026-08-20). Canned responses sit under Admin, Agent Productivity ([Freshdesk: canned responses](https://support.freshdesk.com/en/support/solutions/articles/37577)), and teams of agents are called groups ([Freshdesk: organize agents into groups](https://support.freshdesk.com/en/support/solutions/articles/37604)). A Freshdesk watcher is an agent who follows a ticket that is not assigned to them ([Freshdesk: how to process a ticket](https://support.freshdesk.com/support/solutions/articles/231527-how-to-process-a-ticket), search summary), which matches a Zendesk follower (internal only) better than a CC, which can copy end users. The site's table uses these current names.
- In Jira Service Management, request types sort incoming requests into queues, and each request type links to a work type that supplies its fields and workflow. Queues work as to-do lists ordered by priority or by the SLA that is due next. SLA timers show on work items and turn red when a target is breached. Customers submit requests through a portal, by email or through a widget. ([Main JSM features](https://support.atlassian.com/jira-service-management-cloud/docs/get-to-know-the-main-jira-service-management-features/), [About queues](https://support.atlassian.com/jira-service-management-cloud/docs/check-out-your-queues/), [Request types](https://support.atlassian.com/jira-service-management-cloud/docs/set-up-request-types-to-get-the-right-information-from-your-customers/), [About SLAs](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-slas-and-how-do-i-view-them-in-my-service-project/), search summary). Checked 2026-12-23: Atlassian's [request types page](https://support.atlassian.com/jira-service-management-cloud/docs/what-are-request-types/) says request types are the kinds of requests customers can create, and the [queues page](https://support.atlassian.com/jira-service-management-cloud/docs/check-out-your-queues/) says queues are usually sorted by an SLA, with a clock on each work item showing the time until the next target is due. Neither page says a request type sorts a request into a queue, so the site no longer says so.
- I fetched no Intercom docs (see Gaps).

#### C. CRM and customer success tools: product facts
- HubSpot workflows can enroll records in five ways (checked 2026-12-23; the enrollment triggers page was updated 2026-09-04): on an event (such as a form submission or a custom event), when filter criteria are met, on a schedule, when a webhook is received, or by hand. The page says webhook triggers are available only with Data Hub Professional or Enterprise; an earlier summary also named Smart CRM. ([Set your workflow enrollment triggers](https://knowledge.hubspot.com/workflows/set-your-workflow-enrollment-triggers), [Webhook triggers](https://knowledge.hubspot.com/workflows/set-when-a-webhook-is-received-workflow-triggers), search summary)
- Filter triggers can use the properties of the enrolled record or of its associated records. Association labels can narrow enrollment further. ([Set filter enrollment triggers](https://knowledge.hubspot.com/workflows/set-filter-enrollment-triggers), [Association labels](https://knowledge.hubspot.com/object-settings/create-and-use-association-labels), search summary)
- By default, a record enrolls only the first time it meets the triggers. Re-enrollment has to be added. ([Re-enrollment triggers](https://knowledge.hubspot.com/workflows/add-re-enrollment-triggers-to-a-workflow), search summary)
- A common mistake: a blank property can satisfy a "does not contain any of" or "is not equal to any of" trigger, so add an "is known" filter. ([Troubleshoot workflow enrollment](https://knowledge.hubspot.com/workflows/contact-company-deal-ticket-or-quote-not-enrolled-in-workflow), opened 2026-12-23, updated 2026-11-13)
- In Gainsight:
  - CTAs (calls to action) are the core alerts. Cockpit, where CSMs manage them, is built around CTAs.
  - Scorecards grade customer health across several measures, set by hand or by the Rules Engine.
  - Journey Orchestrator programs can create CTAs and can target customers by health score.
  - Timeline activities can create CTAs.
  - The Q2 July 2026 release added Program Goals to Journey Orchestrator.

  ([Gainsight CS features overview](https://support.gainsight.com/gainsight_nxt/Getting_Started_for_Admins_and_End_Users/Gainsight_CS_Features_Overview), [Cockpit list view filters](https://support.gainsight.com/gainsight_nxt/04Cockpit_and_Playbooks/00Cockpit_Horizon_Experience/User_Guides/Commonly_Used_Filters_in_Cockpit_List_View), [Gainsight CS release notes Q2 July 2026](https://support.gainsight.com/gainsight_nxt/Release_Notes/Current_Release_Notes_-_2026/Gainsight_CS_Release_Notes_Q2_July_2026), search summary)
- Gainsight dashboards connect to Salesforce CRM, which may be why its CSM postings ask for Salesforce. ([G2 comparison](https://www.g2.com/compare/customersuccessbox-vs-gainsight), search summary; a review site, weak source)
- I fetched no Salesforce docs (see Gaps).

#### D. Google Sheets and Google Workspace: product facts
- The syntax is `QUERY(data, query, [headers])`, and the query language is the Google Visualization API Query Language. If `headers` is left out or set to -1, the function guesses the number of header rows. Example: `QUERY(A2:E6,"select avg(A) pivot B")`. If a column mixes data types, the most common type wins and the other values count as null. ([Google: QUERY](https://support.google.com/docs/answer/3093343?hl=en), fetched)
- The syntax is `XLOOKUP(search_key, lookup_range, result_range, missing_value, match_mode, search_mode)`. The default match mode, 0, is an exact match. The other modes are 1 (exact or next greater), -1 (exact or next lesser) and 2 (wildcard). `missing_value` defaults to #N/A. XLOOKUP can look up a column to the left of the result column, which VLOOKUP can do only with a built array such as `{E2:E7, A2:A7}`. ([Google: XLOOKUP](https://support.google.com/docs/answer/12405947?hl=en), fetched)
- IMPORTRANGE pulls a range from another spreadsheet ([Google: IMPORTRANGE](https://support.google.com/docs/answer/3093340?hl=en)). These tips come from community threads that are several years old ([thread on choosing columns](https://support.google.com/docs/thread/9516260/import-certain-columns-from-one-sheet-to-another?hl=en), [thread on named ranges](https://support.google.com/docs/thread/148258245/query-importrange-with-named-ranges?hl=en), search summary):
  - A QUERY over an IMPORTRANGE names columns Col1, Col2 and so on, not letters.
  - Named ranges do not work inside IMPORTRANGE.
  - Many IMPORTRANGE calls can time out. Import once into a helper tab instead.
- Google's own IMPORTRANGE page (opened 2026-12-23): the syntax is `IMPORTRANGE(spreadsheet_url, range_string)`. The first time, the cell shows #REF! with "You need to connect these sheets. Allow Access." Someone who does not own the source must request access to it first. Once access is granted, any editor of the destination can import from the source, until the person who granted it is removed from the source. Each request brings back at most 10 MB, the import checks for updates every hour while the file is open, and chains of imports cause long delays.
- Connected Sheets lets you analyze and refresh BigQuery data inside Sheets. ([Google: Connected Sheets](https://support.google.com/docs/answer/9703214), page title)
- Added 2026-12-23 for the deeper Sheets topic, all from Google's help pages, opened that day:
  - `FILTER(range, condition1, [condition2, ...])` returns the rows that meet every condition; no match gives #N/A, and each condition must be as long as the range ([FILTER](https://support.google.com/docs/answer/3093197?hl=en)). Excel's `FILTER(array, include, [if_empty])` takes one include argument, with conditions multiplied for AND or added for OR ([Microsoft: FILTER](https://support.microsoft.com/en-us/office/filter-function-f4f7cb66-82eb-4767-8f7c-4877ad80c759)).
  - `UNIQUE(range, by_column, exactly_once)`, both optional and FALSE by default; values that differ only by a trailing space or format count as different ([UNIQUE](https://support.google.com/docs/answer/10522653?hl=en)).
  - `SORT(range, sort_column, is_ascending, [sort_column2, is_ascending2, ...])` takes TRUE or FALSE for the order ([SORT](https://support.google.com/docs/answer/3093150?hl=en)); Excel's `SORT(array, [sort_index], [sort_order], [by_col])` takes 1 or -1 ([Microsoft: SORT](https://support.microsoft.com/en-us/office/sort-function-22f63bd0-ccc8-492f-953d-c20e8e44b86c)).
  - `ARRAYFORMULA` runs a formula over a range, and pressing Ctrl+Shift+Enter while editing a formula adds it ([ARRAYFORMULA](https://support.google.com/docs/answer/3093275?hl=en)). The #REF! when the result would overwrite data comes from Google's community forum, not the help page.
  - A Sheets pivot table (Insert, Pivot table) refreshes whenever its source cells change ([pivot tables](https://support.google.com/docs/answer/1272900?hl=en)); most Excel PivotTables wait for Refresh (see the Excel cards).
  - Data validation: Data, Data validation, Add rule; a dropdown rejects other values unless Advanced options is set to show a warning ([data validation](https://support.google.com/docs/answer/186103?hl=en)). Named ranges: letters, numbers and underscores, 1 to 250 characters, not starting with a number, not true or false, and not a cell reference such as A1 ([named ranges](https://support.google.com/docs/answer/63175?hl=en)). Protected ranges can show a warning or limit who edits, and Google says protection "shouldn't be used as a security measure", because people can still print, copy, paste and export copies ([protect](https://support.google.com/docs/answer/1218656?hl=en)). Version history needs edit access to restore, and a cell's edit history leaves out some changes, such as formatting and added or deleted rows ([version history](https://support.google.com/docs/answer/190843?hl=en)).
  - Size: up to 20 million cells or 100 MB for a spreadsheet created in or converted to Google Sheets; converting from Excel removes any cell over 50,000 characters ([files you can store in Drive](https://support.google.com/drive/answer/37603?hl=en)). The limit was 10 million cells until Google doubled it, from 2026-09-10 on Rapid Release and 2026-09-28 on Scheduled Release ([Workspace Updates, 2026-09-10](https://workspaceupdates.googleblog.com/2026/09/doubled-cell-limits-in-google-sheets-now-generally-available.html)).
- Added 2026-12-23, Apps Script, from Google's developer pages opened that day: scripts run on Google's servers ([overview](https://developers.google.com/apps-script/overview)); a script made with Extensions, Apps Script is bound to that file and does not appear in Drive ([bound scripts](https://developers.google.com/apps-script/guides/bound)). Simple triggers (onOpen, onEdit and others) can't use services that need authorization, so one can't send email, can't run longer than 30 seconds, and don't fire on changes made by a script or the API, such as `Range.setValue()` ([triggers](https://developers.google.com/apps-script/guides/triggers)). Installable triggers can call authorized services and run as the person who created them; time-driven ones run from every minute to monthly, at a slightly random time within the hour ([installable triggers](https://developers.google.com/apps-script/guides/triggers/installable)). Quotas: 6 minutes per run; trigger run time 90 minutes a day on consumer accounts and 6 hours on Workspace; URL Fetch 20,000 calls a day on consumer accounts and 100,000 on Workspace; 50 MB per fetch response; quotas can change without notice ([quotas](https://developers.google.com/apps-script/guides/services/quotas)). `UrlFetchApp.fetch(url, params)` takes method, contentType, payload, headers and muteHttpExceptions, which is false by default, so a failed status throws ([UrlFetchApp](https://developers.google.com/apps-script/reference/url-fetch/url-fetch-app)). Interview evidence: one 2025 question bank ([Climb the Ladder](https://climbtheladder.com/google-apps-script-interview-questions/), search summary).
- Added 2026-12-23, Workspace admin, from Google's help pages opened that day: shared drive roles are Manager, Content manager, Contributor, Commenter and Viewer, and the organization, not a person, owns the files ([shared drive roles](https://support.google.com/a/users/answer/12380484?hl=en)); a user or device is in exactly one organizational unit, child units inherit settings unless overridden, and services can be on or off per unit ([organizational structure](https://knowledge.workspace.google.com/admin/users/advanced/how-the-organizational-structure-works)); a user needs a license to use a Google service ([licensing](https://knowledge.workspace.google.com/admin/billing/how-licensing-works)); a file may not open because of the wrong account, no sharing, the owner's sharing policy, or only view or comment access ([access to Google files](https://support.google.com/drive/answer/16722399?hl=en)); Drive sharing settings, trust rules and DLP rules can block even shared drive members ([troubleshoot shared drives](https://knowledge.workspace.google.com/admin/drive/troubleshoot-shared-drives-for-your-users), updated 2026-12-17). An event owner can use Change owner; the new owner has 60 days to accept, and events with more than 200 guests can't be transferred ([change an event's owner](https://support.google.com/calendar/answer/78739?hl=en)). An admin can transfer a departing user's future events; without that, the events have no organizer who can change or cancel them ([transfer events before deleting a user](https://knowledge.workspace.google.com/admin/calendar/cancel-or-transfer-events-or-secondary-calendars-before-deleting-a-user), updated 2026-12-17). Transfer Drive files before deleting the account ([transfer Drive files](https://knowledge.workspace.google.com/admin/drive/transfer-drive-files-to-a-new-owner-as-an-admin), updated 2026-12-17). Interview evidence: one question bank for IT support administrators asks about running Google Workspace or Microsoft 365 ([startup.jobs](https://startup.jobs/interview-questions/it-support-administrator), search summary).

#### E. BI tools other than Tableau, Power BI and Looker: product facts
- Sigma is a spreadsheet-style interface that queries the cloud data warehouse live, without copying the data out, and under each user's permissions. The warehouses it supports are Snowflake, Databricks, BigQuery and Redshift. ([Sigma spreadsheets](https://www.sigmacomputing.com/product/spreadsheets), [Sigma architecture](https://www.sigmacomputing.com/product/architecture), [Sigma workbooks overview](https://help.sigmacomputing.com/docs/workbooks-overview), search summary)
- Sigma's Input Tables let users insert, update and delete rows, written back to the warehouse, and record who made each edit and when. Sigma Tables are warehouse tables that several workbooks can read and write. ([Introducing Sigma Tables](https://www.sigmacomputing.com/blog/introducing-sigma-tables), search summary)
- In Metabase:
  - The query builder works without SQL. Every question becomes SQL that you can view.
  - The native SQL editor handles the rest. It does not support multi-statement queries or DDL statements.
  - A model is a curated dataset built from a question.
  - Dashboards group questions and can share filters across several cards.

  ([Metabase query builder](https://www.metabase.com/docs/latest/questions/query-builder/editor), [SQL editor](https://www.metabase.com/docs/latest/questions/native-editor/writing-sql), [Models](https://www.metabase.com/docs/latest/data-modeling/models), search summary)
- I fetched no Domo or Qlik docs, and found no interview source for any tool in this group.

#### F. No-code automation: product facts
- **Zapier:**
  - Autoreplay retries a failed step up to 5 times, waiting 5 minutes, then 30 minutes, 1 hour, 3 hours and 6 hours. The last attempt lands about 10 hours 35 minutes after the first error.
  - No error emails go out until the last attempt fails.
  - A manual replay must happen within 60 days of the trigger event.

  ([Zapier: what is replay](https://help.zapier.com/hc/en-us/articles/19220226086797-What-is-replay), fetched)
- Zapier's Free plan has no autoreplay, and autoreplay does not retry safely halted runs. ([Zapier: replay Zap runs](https://help.zapier.com/hc/en-us/articles/8496241726989-Replay-Zap-runs), fetched)
- **Zapier error handlers:**
  - An error handler attaches to one step and adds an "Error" branch that runs only if that step errors. The run shows "Handled error".
  - Publishing an error handler turns autoreplay off for that Zap.
  - Filter and Paths steps are never replayed.
  - A big edit to a Zap (adding, deleting or moving steps) blocks replay of earlier runs.

  ([Set up custom error handling](https://help.zapier.com/hc/en-us/articles/22495436062605-Set-up-custom-error-handling), [Replay Classic Zap runs](https://help.zapier.com/hc/en-us/articles/8496241726989-Replay-Classic-Zap-runs), search summary; checked again 2026-12-23: the error handling page says that once published, "autoreplay for the Classic Zap will turn off", and the Free plan can't add error handlers)
- **Zapier Next Gen Zaps** (checked 2026-12-23): the replay and error handler pages above describe Classic Zaps. In a Next Gen Zap's run history, a step is Pending, Completed, Failed (Zapier may retry it), Exhausted (every retry failed) or Expired, and retries show as attempts, such as 5/5 attempts. ([Zapier: run history](https://docs.zapier.com/zaps/review-the-run-history-of-a-zap))
- **Make** error handlers, as named on Make's current page (checked 2026-12-23):
  - Retry stores the failed run as an incomplete execution, to retry automatically or by hand.
  - Skip drops the bundle and carries on.
  - Resume supplies a substitute output.
  - Commit stops the run and keeps the changes made so far.
  - Rollback stops the run and undoes changes in modules that support it.

  Older pages and posts call the first two Break and Ignore. ([Make: error handlers](https://help.make.com/error-handlers), [Make: overview of error handling](https://help.make.com/Overview-of-error-handling), both opened 2026-12-23 and both using the five names above)
- **n8n:**
  - Each workflow can name an error workflow in its settings. The error workflow must start with an Error Trigger node, and one error workflow can serve many workflows.
  - The Error Trigger receives an `execution` object (ID, URL, error, last node run, mode) and a `workflow` object (ID, name).
  - A Stop And Error node fails a run on purpose.

  ([n8n: error handling](https://docs.n8n.io/flow-logic/error-handling/), fetched)
- The Error Trigger node page says it "only runs when an automatic workflow errors" and that you can't test error workflows by running workflows manually. This conflicts a little with sample data on the error-handling page that shows `"mode": "manual"`. ([n8n: Error Trigger](https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.errortrigger), fetched, checked again 2026-12-23)
- In n8n, Retry On Fail is set in each node's settings. Max Tries is capped at 5 and Wait Between Tries at 5,000 ms (5 seconds). The page does not say that a retry repeats work; that part of the site text is reasoning. ([n8n: handling API rate limits](https://docs.n8n.io/integrations/builtin/rate-limits/), opened 2026-12-23)
- n8n's license: the community license, officially the Sustainable Use License, covers self-hosted n8n. It is free for your own business, personal projects, learning or research. Hosting n8n as a service where clients build workflows, letting outside users build workflows, or using enterprise features needs an Enterprise license, and n8n Cloud is a paid subscription. ([n8n: license FAQ](https://docs.n8n.io/n8n-community-license/community-license/license-faq), opened 2026-12-23)

#### G. File feeds
- The product facts are in key question 3.

### Inferences

**How to answer when you have not used the tool (all groups)**
1. Say so in one sentence, without apology: "I haven't used Zendesk day to day."
2. Describe the model underneath in the vendor's own words (triggers, automations, SLA policies).
3. Connect it to work you have done: SQL WHERE clauses for JQL, foreign keys for associations, retries and alerts in your pipelines for Zap error handling.
4. Give a plan to learn it: a trial or sandbox account and the vendor's docs, with a time frame ("productive in a week").

The 60-second answers below follow this pattern. Words in square brackets are for the owner to fill in with true examples.

#### A. Jira, Confluence, Slack or Teams
Tags
- **More important:** JQL basics, work types and workflows, filters and boards. 12 postings name Jira, and prep guides ask candidates to write a query.
- **Less important:** Confluence (6 postings, no interview source). Know that it holds runbooks and known-issue pages linked from tickets.
- **Less important:** Slack or Teams as tools (no interview source, and little to learn about the tools themselves; Can skip until the second review, but 10 saved postings name them). How you communicate during an incident is asked in other rounds, covered in other notes.

Likely questions and follow-ups
- "Have you used Jira?" Follow-up: "How would you find all open escalations older than a week?"
- "What is the difference between a filter and a board?"
- "How would you set up a workflow for bugs that support reports to engineering?"

Ideas that transfer
1. Work types (bug, task, story) each follow a workflow of statuses.
2. JQL is a WHERE clause: field, operator, value. Add ORDER BY at the end.
3. Saved filters feed boards and dashboards.
4. History operators (WAS, CHANGED) answer "what changed and when".
5. Linking a support ticket to an engineering work item keeps both sides current.

Five JQL patterns to know (my drafts; the syntax follows Atlassian's operators and functions pages)
- `project = SUP AND statusCategory != Done ORDER BY created DESC`
- `assignee = currentUser() AND resolution IS EMPTY`
- `priority IN (Highest, High) AND created >= -7d`
- `status CHANGED TO "Escalated" AFTER startOfWeek()`
- `"Time to resolution" = breached()` (Jira Service Management)

60-second answer (draft)
> I haven't run a Jira project as an admin, but I know how it's built. Work is tracked as work items, or issues, of a type like bug, task or story, and each type moves through a workflow of statuses. Boards show work items from a saved filter, and a filter is just a JQL query. JQL reads like a SQL WHERE clause: field, operator, value. For example: project equals SUP, status is not Done, priority in High or Highest, created in the last 7 days, ordered by created date. I write SQL every day, so that part is natural. In support I'd use it to build a queue of open escalations, or to find every ticket linked to one bug, and I'd keep runbooks in Confluence and link them from the ticket. [Example of tracking work in another tool.] I'd expect to be comfortable in Jira within the first week.

Key terms
- **JQL:** Jira Query Language. A search written as field, operator, value, such as `status = Done`.
- **Work item (issue):** one tracked unit of work. Atlassian's newer docs say "work item".
- **Work type (issue type):** the kind of work item, such as bug or task, which sets its fields and workflow.
- **Workflow:** the statuses a work item can move through and the allowed moves between them.
- **Filter:** a saved JQL query. Boards and dashboards are built on filters.

#### B. Support ticketing: Zendesk, Freshdesk, Intercom, Jira Service Management
Tags
- **More important:** the ticket lifecycle, routing, SLAs, macros versus internal notes, and the written reply exercise. 12 postings (corrected count, 2026-12-23), 5 interview sources.
- **Less important:** the differences between vendors. The Freshdesk to Zendesk table above covers them.
- **Can skip:** admin menu paths and plan tiers.

Likely questions and follow-ups
- "Have you used Zendesk or a similar tool?" Follow-up: "How would you make sure urgent tickets don't breach SLA?"
- "You have several urgent tickets at once. How do you prioritize?" (reported at Zendesk)
- "A customer isn't getting email notifications. How do you troubleshoot?" (reported at Zendesk)
- A written exercise: reply to several tickets and explain your reasoning.

Ideas that transfer
1. A ticket's fields (requester, status, priority, group, assignee, custom fields) drive everything else.
2. Rules fire on an event (triggers) or on time (automations). Automations run hourly in Zendesk, so test for ranges like "more than 48 hours", not exact values.
3. An SLA is a target for each priority, such as first reply time or resolution time. Queues and views sort by the time left before a breach.
4. A macro is a saved reply that can also set fields. An internal note stays hidden from the customer.
5. Escalate with a clear handoff: what you checked, what you found, what you need.

60-second answer (draft)
> I haven't worked as an agent in Zendesk, but the model is the same in Zendesk, Freshdesk and Jira Service Management. A ticket has a requester, status, priority, group and custom fields. Rules come in two kinds. Triggers run the moment a ticket is created or updated, for example to route billing questions to the billing group. Automations run on time, hourly in Zendesk, for example to remind a customer after 3 days in pending and then close the ticket. SLA policies set first reply and resolution targets for each priority, and views or queues sort by time to breach, so the next ticket to work on is obvious. Macros are saved replies that also set fields. What I bring is the debugging side: reading logs, reproducing the issue with SQL or Python, and writing a reply with a clear next step and time frame. [Example.] With a trial account, I'd learn the admin screens in a few days.

Key terms
- **Trigger:** a rule that runs when a ticket is created or updated.
- **Automation:** a rule that runs on elapsed time. Zendesk checks automations once an hour.
- **SLA policy:** reply and resolution time targets set for each priority.
- **Macro:** a saved reply plus field changes, applied in one click. Freshdesk calls this a canned response.
- **View or queue:** a saved, filtered list of tickets for agents to work through.
- **Internal note:** a comment on a ticket that only agents see.

#### C. CRM and customer success: HubSpot, Salesforce basics, Gainsight
Tags
- **More important (RevOps, CS, solutions):** objects, properties, associations, pipelines, workflow enrollment, and imports that use a unique ID. 9 postings name HubSpot.
- **Less important:** Salesforce details such as objects, fields, reports and validation rules, unless the title says admin. I verified no Salesforce facts.
- **Less important (CS jobs only):** Gainsight's health scores, CTAs and Journey Orchestrator. 3 postings (5 in the first count, which matched "Catalyst" in an investor list; corrected 2026-12-23), and Gainsight's own postings say "preferred".
- **Can skip:** HubSpot plan tiers (trivia). **Less important:** HubSpot marketing email design, which no saved posting asks for (Can skip until the second review).

Likely questions and follow-ups
- "Describe your experience with Salesforce or HubSpot." Follow-up: "How would you audit CRM data hygiene?"
- "Outline a workflow that does X." A good outline has a trigger, branches, actions and a test before turning it on.
- For CS: "How would you build a health score?" or "What would trigger an outreach?"

Ideas that transfer
1. Objects (contacts, companies, deals, tickets) hold records. Properties are their fields. Associations link records, the way foreign keys do.
2. Deals move through the stages of a pipeline, and reports group deals by stage and date.
3. A workflow is a trigger, then branches, then actions. Records enroll once unless re-enrollment is on. A blank property can match a "not equal" filter by accident.
4. Data hygiene: remove duplicates, required fields, consistent picklists, and imports that update on Record ID or email instead of creating duplicates.
5. A CS health score is a weighted set of measures (usage, support tickets, survey score, renewal date). A CTA is a task that a rule creates when a score drops.

60-second answer (draft)
> I haven't administered HubSpot or Salesforce, but I've worked with the same data model in SQL. A CRM stores objects, like contacts, companies, deals and tickets. Each has properties, and associations link them, the way foreign keys do. Deals move through pipeline stages. Workflows enroll a record when a trigger is met, like a property change or a form submission, then run actions with if/then branches. By default a record enrolls only once, so re-enrollment is a deliberate choice. Most CRM problems are data quality problems: duplicates, blank fields, inconsistent picklists. When I import, I match on a unique ID, like HubSpot's Record ID or the email address, so a reload updates records instead of duplicating them. In customer success tools like Gainsight, the same ideas show up as a health score built from measures and as CTAs, tasks created when a rule fires. [Example of a data clean-up or pipeline.]

Key terms
- **Object:** a type of record in a CRM, such as contact, company, deal or ticket.
- **Property (field):** one attribute of a record, such as lifecycle stage or deal amount.
- **Association:** a link between two records, such as a contact to their company.
- **Pipeline and stage:** the ordered steps a deal or ticket moves through.
- **Enrollment trigger:** the condition that puts a record into a workflow.
- **Health score and CTA (Gainsight):** a graded mix of customer health measures, and a call-to-action task created when a rule fires.

#### D. Google Sheets and Google Workspace
Tags
- **More important:** XLOOKUP or INDEX-MATCH, SUMIFS and COUNTIFS, pivot tables, cleaning, and a clear layout. This group has the best evidence of a practical test, and 10 postings name Google Sheets or Google Workspace (corrected 2026-12-23: Sheets by name in 1, Apps Script in 1, Workspace in 8).
- **Less important:** QUERY and IMPORTRANGE. They are useful and impressive, but I found no source saying they are tested.
- **Less important:** Apps Script and the Workspace admin basics (shared drives, groups, licenses, organizational units, and why a user can't open a file). They become More important when the posting names Apps Script or Workspace admin, as the IT helpdesk posting does. Changed 2026-12-23 from Can skip: no source shows that the round leaves them out, and the owner's rule asks for such a source before Can skip.

Likely questions and follow-ups
- A live task: "Build a pivot of revenue by month and region." Follow-up: "Now add the share of total."
- A take-home: clean a dataset, answer 3 questions, and write the insights.
- "Why XLOOKUP or INDEX-MATCH instead of VLOOKUP?" Answer: it does not break when columns are inserted, it can look left, and it has a built-in value for no match.

Ideas that transfer (your SQL maps to each)
1. Lookups are joins: XLOOKUP is a left join on one key that returns one column.
2. SUMIFS and COUNTIFS are SUM or COUNT with a WHERE.
3. A pivot table is GROUP BY.
4. QUERY is close to SQL inside the sheet: select, where, group by, pivot.
5. Layout: leave the raw data tab untouched, do the cleaning in formulas, and put the summary on its own tab so someone else can audit it.

60-second answer (draft)
> I do most analysis in SQL and use Sheets for quick work and sharing, so I think of Sheets functions as SQL. XLOOKUP or INDEX and MATCH is a join on one key; I prefer them to VLOOKUP because they don't break when columns move, and they can look left. SUMIFS and COUNTIFS are a sum or count with a WHERE. A pivot table is GROUP BY, for example revenue by month and region. And QUERY lets me write select, where and group by right in the sheet. I keep the raw data on its own tab untouched, do the cleaning in formulas, and build the summary on a separate tab so someone else can check every number. IMPORTRANGE pulls from another file when needed. If the data gets too big for a sheet, I move it to SQL. [Example of a sheet built for a team.]

Key terms
- **XLOOKUP:** finds a key in one range and returns the matching value from another. Exact match by default.
- **INDEX-MATCH:** an older lookup pair that also avoids VLOOKUP's fixed column number.
- **SUMIFS or COUNTIFS:** sum or count of the rows that meet several conditions.
- **Pivot table:** a summary table that groups rows and totals them, like GROUP BY.
- **QUERY:** a Sheets function that runs a SQL-like query on a range.
- **IMPORTRANGE:** pulls a range from another spreadsheet.

#### E. BI tools other than Tableau, Power BI and Looker: Sigma, Domo, Qlik, Metabase
Tags
- **Less important:** 8 postings (9 in the first count, which matched "Two Sigma"; corrected 2026-12-23), but no interview source found. Prepare the general BI answer and one or two facts per tool.
- **Less important:** Qlik's load scripts and Domo's Magic ETL; More important when the posting names the tool. Both are unverified here. No saved posting names Qlik, and 1 names Domo. (Can skip until the second review.)

Likely questions and follow-ups (my inference from what other BI rounds ask, not from a source)
- "Have you used Sigma or Domo?" Follow-up: "How would you check that a dashboard number is right?"
- "Two dashboards show different revenue. Why?"

Ideas that transfer
1. Every BI tool has three layers: a connection to the data, a model or dataset layer where joins and metric definitions live, and charts and dashboards on top.
2. Define each metric once, in the model, so every dashboard and sheet agrees.
3. You can check any chart by reading the SQL it runs. Metabase shows it, and Sigma runs live against the warehouse.
4. Permissions and row-level security decide who sees which rows.
5. Writeback: Sigma Input Tables let users edit data that is saved to the warehouse, which is close to a spreadsheet.

60-second answer (draft)
> I haven't used Sigma, Domo or Qlik, but every BI tool has the same three layers: a connection to the data, a model layer where joins and metric definitions live, and charts and dashboards on top. I write the SQL these tools generate, so I can check any number by reading the query behind it. Sigma, for example, looks like a spreadsheet but runs live against the warehouse, Snowflake or BigQuery for instance, and its input tables let people write data back. Metabase lets people without SQL build questions and shows the SQL behind them. What matters more than the tool is defining each metric once so every dashboard agrees, setting permissions so people see the right rows, and keeping each dashboard focused on one question. [Name any BI tool used, if true.] I'd expect to be productive in a new BI tool within a week or two.

Key terms
- **Semantic layer or model:** where table joins and metric definitions are stored once for all reports. Metabase calls a curated dataset a "model".
- **Live query:** the dashboard asks the warehouse each time instead of using a copied extract.
- **Writeback or input table:** a table in the BI tool that users can edit, saved to the warehouse.
- **Row-level security:** a rule that limits which rows each user can see.

#### F. No-code automation: Zapier, Make, n8n
Tags
- **More important (ops jobs that name it):** trigger, action, filter or path, error handling, and making steps safe to rerun. This is the part interviewers probe, according to the hiring guide.
- **Less important:** retry counts and timings for each tool. Knowing that Zapier's autoreplay tries up to 5 times over about 10.5 hours is a good detail, but nobody is likely to quiz you on it.
- **Can skip:** the names of each vendor's plan tiers.

Likely questions and follow-ups
- "Have you used Zapier?" Follow-up: "What happens when a step fails?"
- "How do you test an automation before you hand it over?"
- "Describe an automation you'd build to send new signups from a form to the CRM to Slack."

Ideas that transfer
1. A trigger starts a run (a new record, a webhook, a schedule). Actions do the work. Filters and paths decide whether and where to go on.
2. Failure handling: retries with growing waits, an error path for each step (Zapier) or an error workflow (n8n), and an alert to a person.
3. Make each step safe to rerun: search for the record before creating it, or update on a key, so a retry does not create duplicates. n8n's docs warn that a retry processes the failed node's items again.
4. Before turning it on, test the normal path, a missing field and an API error, with sample data.
5. Know when to leave no-code and write code: heavy volume, complex logic, or a need for version control.

60-second answer (draft)
> I build automations in Python, so Zapier, Make and n8n are the same ideas in a visual editor. A trigger starts the run, like a new form entry or a webhook. Filters and paths decide whether and where to continue, and actions do the work, like creating a HubSpot contact or posting to Slack. The part people skip is failure handling. In Zapier, autoreplay retries a failed step up to five times over about ten and a half hours, and you can add an error handler to one step. In n8n, you point a workflow at an error workflow that starts with an Error Trigger. I also make every action safe to rerun, by searching for the record before creating it, so a retry doesn't create a duplicate. And before I turn it on, I test the normal path, a missing field and an API error. [Example of a scheduled job with retries and alerts.]

Key terms
- **Trigger:** the event that starts an automation run.
- **Action:** a step that does something in another app.
- **Filter or path:** a condition that stops the run or sends it down one branch.
- **Autoreplay or retry:** the tool runs a failed step again after a wait.
- **Error handler or error workflow:** a branch or separate workflow that runs only when a step fails, usually to alert someone.
- **Idempotent:** safe to run twice. A second run leaves the same result as the first.

#### G. File feeds: SFTP, CSV imports and exports, EDI
Tags
- **More important (implementation, solutions, support):** the steps for a failed CSV import, encoding and delimiters, reloads you can repeat safely, and alerts for missing files.
- **Less important:** SFTP key mechanics, beyond knowing which half you share and how rotation works.
- **Less important, or More important when a posting names EDI:** 850, 855, 856, 810, 997 and the envelope.

Likely questions and follow-ups
- "A customer's import failed overnight. Walk me through it." Follow-up: "Half the rows loaded. Now what?"
- "How do you make sure a file loaded twice doesn't create duplicates?"
- "A partner says they never received the file." Follow-up: "How would you notice sooner next time?"
- For EDI: "What is a 997?" "An 856 passed validation but drew a chargeback. Where do you look?"

Ideas that transfer
1. A file contract: name pattern, columns and types, delimiter and quoting, UTF-8, time zone, how often, and who to contact.
2. Load into staging, validate, then merge on a stable key. Running a file twice should give the same result.
3. Keep a failed file, report the row numbers and reasons, and fix forward.
4. Alert on errors and on silence, measured against each partner's normal volume.
5. With SFTP, the side that connects keeps the private key and gives the public key to the server owner. Check the server's host key fingerprint once, and plan for rotation.

60-second answer (draft)
> I've built data pipelines that load files, so I'd handle a customer feed the same way. First we agree on a contract: file name pattern, columns and types, delimiter and quoting, UTF-8 encoding, time zone, and how often it arrives. Transport is usually SFTP with key login. Whoever connects keeps the private key and gives the public key to the server owner, and we check the server's host key fingerprint once. Each file loads into a staging table, gets validated, and then is merged on a stable ID, so loading the same file twice gives the same result. If a file fails, I keep it, send the customer the row numbers and reasons, and fix forward. I alert on errors and also on silence, when an expected file doesn't arrive. For EDI I know the core flow: the 850 purchase order, 855 acknowledgment, 856 ship notice, 810 invoice, and the 997 that confirms receipt. [Example of a pipeline that loaded files.]

Key terms
- **SFTP:** file transfer over SSH, encrypted, usually with key login instead of a password.
- **Host key and user key:** the host key proves the server's identity, and your client stores it in known_hosts. The user key pair proves yours: the server gets the public half and you keep the private half.
- **Delimiter and encoding:** the character between fields (comma, semicolon, tab), and how characters are stored as bytes (UTF-8 is the safe default).
- **Upsert or idempotent reload:** insert new rows and update matching ones on a key, so a rerun does not duplicate.
- **850, 856, 997:** the X12 purchase order, the ship notice (ASN), and the functional acknowledgment that confirms receipt and syntax.
- **Envelope (ISA, GS, ST):** the X12 wrapper layers, which carry the control numbers that catch duplicates.

### Gaps
- **Slack, Teams and Confluence:** I found no interview source and verified no product facts. The study value looks low. If needed, check Slack's help center and support.atlassian.com/confluence-cloud.
- **Intercom and Freshdesk:** I fetched none of their own docs. The Freshdesk terms come from Zendesk's comparison page.
- **Salesforce:** I fetched no Salesforce docs, so the Salesforce terms here are general CRM terms checked only against HubSpot docs.
- **Domo and Qlik:** I fetched no vendor docs and found no interview source.
- **Measured frequency:** I found no data on how often a named tool is asked compared with the ideas behind it. The source counts in the table are counts of what I found, not survey numbers.
- **Unverified:** several Atlassian, HubSpot, Zendesk, Make and Gainsight facts come from search summaries of the vendors' pages, not from pages I opened. The Google QUERY and XLOOKUP pages, Zapier's replay pages and n8n's error handling pages were fetched and confirmed.
