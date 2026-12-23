# Reported interview questions: IT technician, help desk, desktop support, junior sysadmin, IT analyst (2024 to 2026)

Collected 2026-12-23. Format and tags follow `00-method.md`. ID prefix IT-. Every question is a paraphrase. No leaked test items, no names of recruiters, interviewers or panel members.

## 1. Scope, queries and what was blocked

Roles: IT technician, IT support specialist, help desk technician, desktop support technician, junior systems administrator, IT analyst, applications analyst, HRIS technician. Government employers first (Virginia counties and cities, state agencies, school districts, other US counties), then hospitals, universities and companies.

### Summary of findings

- The main table holds 47 questions dated 2024 to 2026: 32 from candidate reports on Glassdoor and 15 from prep vendors (32%, under the one-third cap). 41 of the 47 have a firm month or year; 6 have an estimated date, marked "est." Another 18 questions that are older or undated sit in section 3 and are not counted.
- Government IT panels in Northern Virginia are well documented on the process side (official HR pages and postings) but not on the question side. No Fairfax, Loudoun, Prince William, Arlington or Alexandria IT interview question with a 2024 to 2026 date turned up. What the pages do show: a panel of three or more, the same set questions for every candidate, and often "may include a practical exercise."
- Across employers, the most frequent kinds of question are a troubleshooting scenario (no power, black screen, no internet, outage, blue screen, slow PC), then a behavioral story, then an upset customer, then "walk me through your experience." Government panels lean further toward behavioral and customer questions. A 2024 Fairfax County reviewer and a 2025 Allentown School District candidate reported no technical questions, and a 2025 Prince William County reviewer called the questions generic and easy.
- Technical depth, where it shows, goes one or two follow-ups deep: from the symptom to the command (ipconfig /all), from an account lockout to its root cause, from an MFA prompt to why a password reset is not enough, from Intune enrollment to Conditional Access. These deeper chains come mostly from the vendor transcript data (MeetAssist, 2026), not from government panels.
- Analyst roles (IT analyst, applications analyst, HRIS) are screened on SQL and application configuration in the postings themselves (Prince William County, Clark County, Orange County Superior Court). The interviews reported for them (Chick-fil-A, Allegheny County, Baylor Scott & White, Fortune Brands) were mostly behavioral, plus product depth (Epic configuration, Workday security roles).
- Useful for this job seeker: Fairfax County's 2026 Enterprise IT Technician posting lists "AI-assisted service desk tools and automated troubleshooting" as a preferred qualification and asks for years of it in the supplemental questions.

### Search queries used

Web search (the tool returns a written summary of results with quoted fragments and dates, not raw snippets):
- Loudoun County IT interview questions glassdoor; Fairfax County Government IT technician interview questions; Prince William County Government IT interview questions; Arlington County Government IT interview glassdoor; City of Alexandria Virginia IT interview process panel glassdoor; "Montgomery County" Maryland IT specialist interview glassdoor panel questions
- reddit help desk interview questions asked 2025; county government IT panel interview questions help desk reddit; reddit ITCareerQuestions government help desk panel interview questions asked; "help desk" interview "they asked me" reddit active directory account locked
- glassdoor county "IT Technician" interview question 2024; "IT Specialist" county government interview questions glassdoor 2025 "was asked" help desk; county "help desk" interview glassdoor 2024 "Active Directory" asked panel questions county government IT; "City of" IT support technician interview glassdoor 2025 panel questions asked troubleshoot; county help desk technician interview "practical" OR "skills test" OR "written test" glassdoor 2024
- "Help Desk Technician was asked" 2024 / 2025; "Desktop Support Technician was asked" 2024 OR 2025 / 2025 hospital OR health OR university; "IT Support Specialist was asked" county 2025 / 2024 OR 2025 glassdoor; "IT Support Technician was asked" 2025; "IT Technician was asked" 2025; "Desktop Support was asked" 2025; "Service Desk Analyst was asked" 2025; "Help Desk Specialist was asked" OR "Desktop Support Specialist was asked"; "Service Desk Technician was asked" OR "Technical Support Specialist was asked" 2025; "Systems Administrator was asked" junior 2024 2025 glassdoor; "Junior System Administrator" OR "Systems Administrator I" interview questions 2025; "Help Desk Analyst" interview questions glassdoor 2025 "Interviewed at"; "IT Analyst was asked" 2024 OR 2025 glassdoor
- "Fairfax County Public Schools" OR "Loudoun County Public Schools" technology support specialist interview questions; Fairfax County Public Schools SBTS interview questions panel; "Prince William County Public Schools" OR "Arlington Public Schools" OR "Alexandria City Public Schools" technology technician interview; "Computer Technician" OR "Technology Technician" school district interview questions glassdoor 2024 2025
- Virginia Information Technologies Agency VITA interview questions glassdoor KSA panel; Virginia DHRM hiring structured interview questions panel benchmark rating state agencies; "Fairfax County" "Information Technology" OR "IT Technician" interview glassdoor technical questions panel; Loudoun County Government "Information Technology" job posting "selection" panel interview practical exercise help desk technician
- "Applications Analyst" interview questions glassdoor 2025 county OR hospital "was asked"; "HRIS Analyst" OR "HRIS Technician" interview questions glassdoor 2025 county Workday Oracle; county "Business Systems Analyst" OR "Applications Analyst" interview glassdoor SQL panel government
- Inova OR Sentara OR "MedStar" desktop support technician interview questions glassdoor 2025; Johns Hopkins OR Georgetown OR "Children's National" IT support desktop technician interview; "George Mason University" OR "Virginia Tech" OR "University of Virginia" IT support interview questions glassdoor
- "IT Support Engineer" startup interview questions glassdoor 2025 Okta Jamf Google Workspace
- "was asked" "Group Policy" help desk interview 2025; help desk interview "was asked" Intune OR "Microsoft 365" OR Outlook 2025; "IT Support Specialist" interview questions glassdoor 2024 phishing OR "password reset" OR "new laptop"; "IT Technician was asked" slow computer printer
- my help desk interview experience questions asked blog 2024; help desk mock interview youtube 2025; youtube "help desk" interview questions I was asked (youtube.com only); "questions I ask" help desk candidates IT manager interview 2025; Spiceworks what questions do you ask help desk candidates; help desk questions on medium.com and community.spiceworks.com only

Pages read in full: Fairfax County hiring process overview; Arlington County application FAQ; Fairfax County Enterprise IT Technician posting (2026); Prince William County Senior Business Systems Analyst posting (2025); Loudoun County hiring process guide (2025, PDF); Virginia DHRM EDR ruling 2025-5779 (2024, PDF); MeetAssist IT support question page.

### What was blocked

- Glassdoor: WebFetch returned HTTP 403 on four review pages. In the built-in browser (own tab), the Fairfax County interview page showed only a sign-in wall; the tab was closed. All Glassdoor rows are therefore "snippet": seen only through the search tool's summary of results. A few attributions could be off; the riskiest is marked on IT-11 and IT-12.
- Indeed: WebFetch 403; in the browser the company interview page showed a security check (bot check); the tab was closed.
- Reddit: fully unreachable. WebSearch refuses reddit.com as a domain filter, WebFetch cannot fetch it, and the built-in browser refused the site. No Reddit content (r/ITCareerQuestions, r/sysadmin, r/helpdesk, r/k12sysadmin) is in these notes.
- Medium: WebFetch 403. YouTube: the fetch returned the title only, with no date, description or transcript. Spiceworks community: a domain-restricted search returned nothing.
- Two PDFs came back as binary to WebFetch and were read from the saved file instead.

### Gaps

- No dated 2024 to 2026 IT question from Fairfax County, Loudoun County, Prince William County, Arlington County or City of Alexandria. Their Glassdoor reviews are behind the sign-in wall and the snippets show process only.
- No candidate report of a typing test for an IT role, and none of imaging or new PC setup, printers (other than one vendor item), Group Policy (other than older reports), or a password reset with identity checks. Prep guides cover all of these, so they are likely tested; the gap reflects blocked sources (Reddit, full Glassdoor pages), not evidence that interviews skip them.
- No government HRIS technician or Oracle HCM interview report. The only HRIS row is Workday at a company.
- SQL in an interview: only an older California Department of Justice report (2023). Current government evidence is in the postings' screening questions, not in interview reports.
- Few follow-up chains from government panels. Virginia state policy requires the same questions for every applicant, which suggests limited follow-up, but no report confirms how panels handle follow-ups.

## 2. Main question table, 2024 to 2026

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| IT-01 | During a network outage, what is the first thing you do? | IT role (county) | Charleston County Government, SC | panel | 2024-10 | glassdoor | [G1](https://www.glassdoor.ie/Interview/Charleston-County-Government-Interview-E319880-RVW94127876.htm) | snippet | ts-method, net-tools, incident |
| IT-02 | How would you handle a computer that will not power on? | IT role (county) | Milwaukee County, WI | unknown | est. 2024 (from review number) | glassdoor | [G2](https://www.glassdoor.com/Interview/Milwaukee-County-Interview-E337507-RVW90177958.htm) | snippet | hw-pc, ts-method |
| IT-03 | What is DNS and what does it do? | IT Support Technician | Arden University (UK) | unknown | 2024-07 | glassdoor | [G3](https://www.glassdoor.com/Interview/information-technology-technician-interview-questions-SRCH_KO0,33.htm) | snippet | net-dns |
| IT-04 | Tell us how you handled a difficult customer situation. | IT Field Technician | Health First (hospital system, FL) | unknown | 2024-08 | glassdoor | [G4](https://www.glassdoor.ca/Interview/canada-it-field-technician-interview-questions-SRCH_IL.0,6_KO7,26_SDRD.htm) | snippet | cust-angry, beh-story |
| IT-05 | Describe a time you dealt with a troubled customer. | Desktop Support Technician | Northrop Grumman | unknown | 2024-11 | glassdoor | [G5](https://www.glassdoor.ca/Interview/offutt-a-f-b-desktop-support-technician-interview-questions-SRCH_IL.0,12_KO13,39_SDRD.htm) | snippet | cust-angry, beh-story |
| IT-06 | How would you reach out to executives who need IT help? (reported answer: book time through their assistant) | Desktop Support | Robert Half (staffing, client role) | unknown | 2024-11 | glassdoor | [G5](https://www.glassdoor.ca/Interview/offutt-a-f-b-desktop-support-technician-interview-questions-SRCH_IL.0,12_KO13,39_SDRD.htm) | snippet | cust-explain, other:vip-support |
| IT-07 | Walk through solving a technical problem; then, how did you work with a difficult colleague? | Desktop Support | Walker & Dunlop (finance company) | technical | 2024-09 | glassdoor | [G5](https://www.glassdoor.ca/Interview/offutt-a-f-b-desktop-support-technician-interview-questions-SRCH_IL.0,12_KO13,39_SDRD.htm) | snippet | ts-method, beh-story |
| IT-08 | How do you troubleshoot a PC with no internet connection? | Desktop Support | not shown | unknown | est. 2024 (page entries late 2024) | glassdoor | [G5](https://www.glassdoor.ca/Interview/offutt-a-f-b-desktop-support-technician-interview-questions-SRCH_IL.0,12_KO13,39_SDRD.htm) | snippet | net-tools, net-dhcp, ts-method |
| IT-09 | What is your experience with help desk ticketing software? | Desktop Support | New Carbon Company | unknown | est. 2024 (page entries late 2024) | glassdoor | [G5](https://www.glassdoor.ca/Interview/offutt-a-f-b-desktop-support-technician-interview-questions-SRCH_IL.0,12_KO13,39_SDRD.htm) | snippet | itil-ticket |
| IT-10 | Describe your customer service experience. | IT Help Desk Technician | not shown | unknown | 2025-01 | glassdoor | [G6](https://www.glassdoor.com/Interview/it-help-desk-technician-interview-questions-SRCH_KO0,23.htm) | snippet | beh-resume, cust-angry |
| IT-11 | How would you troubleshoot a Cisco firewall problem? | System Administrator | not shown | technical | 2024-12 | glassdoor | [G7](https://www.glassdoor.com/Interview/new-jersey-us-systems-administrator-interview-questions-SRCH_IL.0,13_IS39_KO14,35_SDRD.htm) (seen in Glassdoor sysadmin results; exact page not certain) | snippet | net-vpn-firewall, ts-method |
| IT-12 | What do you think of the VMware market changes after the Broadcom purchase? | System Administrator | not shown | unknown | 2024-10 | glassdoor | [G7](https://www.glassdoor.com/Interview/new-jersey-us-systems-administrator-interview-questions-SRCH_IL.0,13_IS39_KO14,35_SDRD.htm) (same caveat) | snippet | beh-learn, other:virtualization |
| IT-13 | Tell us about a time you completed an assignment on your own. | Analyst | Allegheny County, PA | unknown | 2025-04 | glassdoor | [G10](https://www.glassdoor.com/Interview/Allegheny-County-Interview-Questions-E131666.htm) | snippet | beh-story |
| IT-14 | If you found part of the hospital's Epic configuration was not optimized, what steps would you take? | Epic Application Analyst | Baylor Scott & White Health | unknown | 2025-09 | glassdoor | [G11](https://www.glassdoor.com/Interview/epic-applications-analyst-interview-questions-SRCH_KO0,25.htm) | snippet | product, other:change-mgmt |
| IT-15 | Why are you looking for a new job? | Epic Application Analyst | Baylor Scott & White Health | unknown | 2025-06 | glassdoor | [G11](https://www.glassdoor.com/Interview/epic-applications-analyst-interview-questions-SRCH_KO0,25.htm) | snippet | beh-why |
| IT-16 | Second round: in-depth Workday questions, such as how you configure security roles. | HRIS Analyst | Fortune Brands Innovations | technical | 2025-08 | glassdoor | [G12](https://www.glassdoor.com/Interview/Fortune-Brands-Innovations-HRIS-Analyst-Interview-Questions-EI_IE31.0,26_KO27,39.htm) | snippet | product, security, other:hris |
| IT-17 | Give an example of walking someone through a fix over the phone. | Information Technology Specialist | Turlock Unified School District, CA | unknown | 2025-08 | glassdoor | [G13](https://www.glassdoor.com/Interview/information-technology-specialist-interview-questions-SRCH_KO0,33_SDRD.htm) | snippet | it-remote, cust-explain, beh-story |
| IT-18 | How would you handle an internet outage or network problem in the office? | IT Systems Specialist | Dialpad (software company) | unknown | 2025-08 | glassdoor | [G13](https://www.glassdoor.com/Interview/information-technology-specialist-interview-questions-SRCH_KO0,33_SDRD.htm) | snippet | net-tools, incident, ts-method |
| IT-19 | Tell us about your past help desk work. | IT Specialist | Unlock Health (healthcare marketing company) | unknown | 2025-08 | glassdoor | [G13](https://www.glassdoor.com/Interview/information-technology-specialist-interview-questions-SRCH_KO0,33_SDRD.htm) | snippet | beh-resume |
| IT-20 | Describe your experience that fits this position. | Information Technology Specialist | State of California | panel | 2025-02 | glassdoor | [G14](https://www.glassdoor.com/Interview/State-of-California-Information-Technology-Specialist-Interview-Questions-EI_IE769657.0,19_KO20,53.htm) | snippet | beh-resume |
| IT-21 | A computer has power but the screen stays black. How do you troubleshoot it? | IT Help Desk Technician | Dallas Independent School District, TX | panel (online, several IT supervisors) | est. 2025 (page dated 2025) | glassdoor | [G16](https://www.glassdoor.com/Interview/Dallas-Independent-School-District-Interview-Questions-E132179.htm) | snippet | hw-pc, ts-method |
| IT-22 | What is ipconfig? (with a quiz on tech acronyms and STAR questions) | IT Technician | Fort Zumwalt School District, MO | unknown | est. 2025 to 2026 (page dated 2026) | glassdoor | [G17](https://www.glassdoor.com/Interview/Fort-Zumwalt-School-District-Interview-Questions-E473685.htm) | snippet | net-tools, net-ip-subnet, beh-story |
| IT-23 | Why did you apply, what are your skills, and how do you manage your time? (no technical questions) | Computer Technician | Allentown School District, PA | phone screen | 2025-10 | glassdoor | [G18](https://www.glassdoor.com/Interview/Allentown-School-District-Interview-Questions-E390809.htm) | snippet | beh-why, beh-resume, cust-priority |
| IT-24 | How do you work with others on a shared project? (teamwork focus, few technical questions) | IT Analyst I | Chick-fil-A Corporate | behavioral | 2024-07 | glassdoor | [G21](https://www.glassdoor.com/Interview/Chick-fil-A-Corporate-IT-Analyst-I-Interview-Questions-EI_IE5873.0,21_KO22,34.htm) | snippet | beh-story |
| IT-25 | How do you handle feedback on your work? | IT Analyst | Chick-fil-A Corporate | behavioral | 2024-05 | glassdoor | [G22](https://www.glassdoor.com/Interview/Chick-fil-A-Corporate-IT-Analyst-Interview-Questions-EI_IE5873.0,21_KO22,32.htm) | snippet | beh-story, beh-learn |
| IT-26 | Why did you leave your previous job? | IT Service Desk Analyst | not shown | unknown | 2025 | glassdoor | [G23](https://www.glassdoor.com.au/Interview/it-service-desk-analyst-interview-questions-SRCH_KO0,23.htm) | snippet | beh-why |
| IT-27 | Record video answers to IT knowledge questions, then remote into a PC and work through a set of support tickets. | IT Support Technician | Support Adventure (managed service provider) | hands-on | 2025-05 | glassdoor | [G30](https://www.glassdoor.ca/Interview/Support-Adventure-IT-Support-Technician-Interview-Questions-EI_IE2161737.0,17_KO18,39.htm) | snippet | it-remote, cust-roleplay, ts-method |
| IT-28 | Tell us about your customer service experience. | IT Service Desk Technician | Calyx | unknown | 2025-01 | glassdoor | [G31](https://www.glassdoor.com/Interview/it-support-services-technician-interview-questions-SRCH_KO0,30.htm) | snippet | beh-resume, cust-angry |
| IT-29 | What do you do when a client is upset? | IT Tech Support | University of Memphis | unknown | 2025-04 | glassdoor | [G31](https://www.glassdoor.com/Interview/it-support-services-technician-interview-questions-SRCH_KO0,30.htm) | snippet | cust-angry |
| IT-30 | A couple of questions about your current role (the candidate was unsure if the job was help desk or desktop support). | Help Desk or Desktop Support | Wisconsin Department of Revenue (state agency) | unknown | est. 2025 (page updated 2025-10-31) | glassdoor | [G32](https://www.glassdoor.com/Interview/Wisconsin-DOR-Interview-Questions-E42852.htm) | snippet | beh-resume |
| IT-31 | Can you do the job, are you able to travel, and do you want onsite work? | IT Help Desk Technician | Dental Health Associates of Madison (healthcare) | unknown | 2024-07 | glassdoor | [G33](https://www.glassdoor.com.au/Interview/help-desk-technician-interview-questions-SRCH_KO0,20.htm) | snippet | beh-onboard |
| IT-32 | What would you do about a blue screen (BSOD)? | Sr. IT Specialist (senior title; the question fits junior roles) | Leidos | unknown | 2025-10 | glassdoor | [G34](https://www.glassdoor.com/Interview/senior-it-support-specialist-interview-questions-SRCH_KO0,28.htm) | snippet | win-os, ts-method |
| IT-33 | How do you rank competing tickets by urgency, impact and resolution targets? (7 of 134 interviews; follow-ups on many requests at once and breaking ties) | IT support (mixed) | not shown (vendor removes employers) | unknown | 2026-10 (last asked) | vendor | [V1 MeetAssist](https://meetassist.io/interview-questions/it-support) | page | itil-ticket, cust-priority |
| IT-34 | A clinician is locked out while another user may be losing data. Which first, and what do you tell each? (5 of 134) | IT support (healthcare setting) | not shown | unknown | 2026-08 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | cust-priority, win-ad, cust-explain |
| IT-35 | An account keeps locking even with the correct password. How do you find the root cause? (2 of 134) | IT support | not shown | unknown | 2026-11 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | win-ad, ts-method |
| IT-36 | What shows an AD account is locked, and what are the steps to unlock it? | IT support | not shown | unknown | 2026-05 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | win-ad |
| IT-37 | A user gets Microsoft sign-in approval prompts they did not request. What do you check, and why is a password reset not enough? | IT support | not shown | unknown | 2026-10 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | m365, it-security, auth |
| IT-38 | A USB printer will not connect. What do you check first? | IT support | not shown | unknown | 2026-06 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | hw-pc |
| IT-39 | How do you recover an email deleted from Deleted Items? Follow-up: Outlook online versus offline mode. | IT support | not shown | unknown | 2026-08 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | m365 |
| IT-40 | On VPN the user reaches no internal subnets. How do you tell routing, DNS and split-tunnel problems apart? (2 of 134; follow-ups on VPN client settings and explaining a DNS-over-VPN failure to a non-technical user) | IT support | not shown | unknown | 2026-09 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | net-vpn-firewall, net-dns, it-remote, cust-explain |
| IT-41 | Only one user has no Wi-Fi. How do you troubleshoot it step by step? (2 of 134) | IT support | not shown | unknown | 2026-08 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | net-wifi, ts-method |
| IT-42 | Guide a Windows user with no internet. Follow-up: which command shows the full IP configuration, mask included? (3 of 134) | IT support | not shown | unknown | 2026-10 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | net-tools, net-ip-subnet, it-remote |
| IT-43 | How do you diagnose a DHCP problem, and what scope issues stop address assignment? Follow-up: how DHCP identifies a device. | IT support | not shown | unknown | 2026-02 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | net-dhcp |
| IT-44 | How do you enroll a device in Intune? Follow-up: how configuration policies and Conditional Access work together. | IT support | not shown | unknown | 2026-08 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | m365, auth |
| IT-45 | What signs show an email is spam or phishing? (2 of 134) | IT support | not shown | unknown | 2026-10 | vendor | [V1](https://meetassist.io/interview-questions/it-support) | page | it-security |
| IT-46 | A VIP calls in a panic saying everything is down. How do you respond while still moving toward a fix? | IT Technician | not shown (prep list) | unknown | 2025-12 | vendor | [V2 Tracker.cv](https://tracker.cv/en/interview-questions/it-technician) | snippet | cust-angry, cust-priority, incident |
| IT-47 | A user says their computer is running slowly. What steps do you take? | IT Support Technician | not shown (prep list) | unknown | 2025-04 | vendor | [V3 InterviewPrep](https://interviewprep.org/it-support-technician-interview-questions/) | snippet | win-os, ts-method |

## 3. Older or undated, not counted

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| IT-O1 | Describe a time you juggled several tasks at once. | IT Technical Support Analyst II | Los Angeles County, CA | unknown | 2016-05 | glassdoor | [G3](https://www.glassdoor.com/Interview/information-technology-technician-interview-questions-SRCH_KO0,33.htm) | snippet | cust-priority, beh-story |
| IT-O2 | Describe a time you could not solve a problem. | Technical Support Specialist | Fairfax County Public Schools, VA | unknown | date not shown | glassdoor | [G8](https://www.glassdoor.com/Interview/Fairfax-County-Public-Schools-Technical-Support-Specialist-Interview-Questions-EI_IE132623.0,29_KO30,58.htm) | snippet | cust-unknown, beh-story |
| IT-O3 | How do you make technical processes clear to people who are not tech savvy? | Technical Support Specialist | Fairfax County Public Schools, VA | unknown | date not shown | glassdoor | [G8](https://www.glassdoor.com/Interview/Fairfax-County-Public-Schools-Technical-Support-Specialist-Interview-Questions-EI_IE132623.0,29_KO30,58.htm) | snippet | cust-explain |
| IT-O4 | A school has lost its computer lab to space needs. How would you handle that? | School-Based Technology Specialist (SBTS) | Fairfax County Public Schools, VA | panel (principal, specialists, teachers) | about 2015 (page last updated) | glassdoor | [G9](https://www.glassdoor.com/Interview/Fairfax-County-Public-Schools-SBTS-Interview-Questions-EI_IE132623.0,29_KO30,34.htm) | snippet | other:k12-tech, cust-priority |
| IT-O5 | What is the best instructional technology you have seen used? | SBTS | Fairfax County Public Schools, VA | panel | about 2015 | glassdoor | [G9](https://www.glassdoor.com/Interview/Fairfax-County-Public-Schools-SBTS-Interview-Questions-EI_IE132623.0,29_KO30,34.htm) | snippet | other:k12-tech, beh-learn |
| IT-O6 | Questions on the software development life cycle, SQL and database management. | IT Specialist I | California Department of Justice | unknown | 2023 | glassdoor | [G13](https://www.glassdoor.com/Interview/information-technology-specialist-interview-questions-SRCH_KO0,33_SDRD.htm) | snippet | db-sql, other:sdlc |
| IT-O7 | What remote deployment tools have you used? | Service Desk Analyst | C&D Zodiac | unknown | 2015-06 | glassdoor | [G15](https://www.glassdoor.com/Interview/boardman-service-desk-analyst-interview-questions-SRCH_IL.0,8_IC1151557_KO9,29.htm) | snippet | it-remote, other:imaging |
| IT-O8 | How would you handle a question you cannot answer right away? | Service Desk Analyst | C&D Zodiac | unknown | 2015 | glassdoor | [G15](https://www.glassdoor.com/Interview/boardman-service-desk-analyst-interview-questions-SRCH_IL.0,8_IC1151557_KO9,29.htm) | snippet | cust-unknown |
| IT-O9 | How would you troubleshoot a customer's login problem in Okta? | Technical Support Engineer | Okta | technical | about 2022 to 2023 (page age) | glassdoor | [G20](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | auth, product, ts-method |
| IT-O10 | Questions on Linux and Windows troubleshooting, DNS, DHCP, SAML and OAuth, MFA and Active Directory. | Technical Support Engineer | Okta | technical | about 2022 to 2023 | glassdoor | [G20](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | net-dns, net-dhcp, auth, win-ad |
| IT-O11 | How would you troubleshoot a monitor that goes blank? | Help Desk Coordinator | Pueblo City Schools, CO | unknown | date not shown (page spans 2014 to 2025) | glassdoor | [G19](https://www.glassdoor.com/Interview/help-desk-analyst-interview-questions-SRCH_KO0,17.htm) | snippet | hw-pc, ts-method |
| IT-O12 | What would you do with a problem you do not know how to solve right away? | Help Desk Analyst | not shown | unknown | date not shown (page spans 2014 to 2025) | glassdoor | [G19](https://www.glassdoor.com/Interview/help-desk-analyst-interview-questions-SRCH_KO0,17.htm) | snippet | cust-unknown |
| IT-O13 | Have you dealt with Microsoft Office problems, and how did you fix them? | Technology Support Specialist | City of Jacksonville, FL | unknown | date not shown | glassdoor | [G24](https://www.glassdoor.com/Interview/City-of-Jacksonville-Interview-Questions-E43167.htm) | snippet | m365, ts-method |
| IT-O14 | How would you help someone who is frustrated? (panel of 3 to 4, then a tour of the IT team) | IT Specialist | City of Charlotte, NC | panel | date not shown | glassdoor | [G25](https://www.glassdoor.com/Interview/City-of-Charlotte-Interview-Questions-E43159.htm) | snippet | cust-angry |
| IT-O15 | How would you investigate, document and report support incidents on networks run by outside providers? | IT role | City of Toronto (Canada) | unknown | date not shown | glassdoor | [G26](https://www.glassdoor.com/Interview/City-of-Toronto-Interview-Questions-E227820_P4.htm) | snippet | incident, itil-ticket |
| IT-O16 | What is your experience with technology? | Service Desk | City of Colorado Springs, CO | unknown | date not shown (page dated 2025) | glassdoor | [G27](https://www.glassdoor.com/Interview/City-of-Colorado-Springs-Interview-Questions-E257841.htm) | snippet | beh-resume |
| IT-O17 | What is Active Directory, and what is your experience with it? (one-hour panel, 3 panelists, 10 questions) | IT Support | County of Santa Cruz, CA | panel | before 2024 (page age) | glassdoor | [G28](https://www.glassdoor.com/Interview/The-County-of-Santa-Cruz-Interview-Questions-E342079.htm) | snippet | win-ad |
| IT-O18 | What is Active Directory and how is it used? Then: make a shared folder from the command prompt; a slow computer; a wired PC with no internet. | Helpdesk Technician | Orange County Supervisor of Elections, FL | panel (3 interviewers, in person) | 2022-01 | glassdoor | [G29](https://www.glassdoor.com/Interview/Orange-County-Supervisor-of-Elections-Interview-Questions-E646186.htm) | snippet | win-ad, win-os, net-tools, ts-method |

## 4. Counts (main table, 47 questions)

Dates: 41 with a firm month or year, 6 estimated (IT-02, IT-08, IT-09, IT-21, IT-22, IT-30). By year: 2024: 14; 2025: 20; 2026: 13.

By source type:

| Source type | Count |
|---|---|
| glassdoor | 32 |
| vendor | 15 (32% of 47) |
| reddit, blog, youtube, employer, other | 0 (Reddit blocked; no dated blog or video question found; employer pages gave process facts, section 6) |

By employer type:

| Employer type | Count | Rows |
|---|---|---|
| Local government (county or city) | 3 | IT-01 Charleston County SC, IT-02 Milwaukee County WI, IT-13 Allegheny County PA |
| State government | 2 | IT-20 State of California, IT-30 Wisconsin Department of Revenue |
| School districts | 4 | IT-17 Turlock USD, IT-21 Dallas ISD, IT-22 Fort Zumwalt SD, IT-23 Allentown SD |
| Universities | 2 | IT-03 Arden University, IT-29 University of Memphis |
| Hospitals and health care | 4 | IT-04 Health First, IT-14 and IT-15 Baylor Scott & White, IT-31 Dental Health Associates of Madison |
| Companies (incl. staffing, MSP, startup) | 12 | Northrop Grumman, Robert Half, Walker & Dunlop, New Carbon, Fortune Brands, Dialpad, Unlock Health, Chick-fil-A (2), Support Adventure, Calyx, Leidos |
| Employer not shown (Glassdoor) | 5 | IT-08, IT-10, IT-11, IT-12, IT-26 |
| Vendor (employer removed) | 15 | IT-33 to IT-47 |

Government in all (local, state, school district): 9 of the 32 candidate-report rows. Northern Virginia employers: 0 dated questions (process facts only).

By round:

| Round | Count |
|---|---|
| panel | 3 (IT-01, IT-20, IT-21) |
| phone screen | 1 (IT-23) |
| technical | 3 (IT-07, IT-11, IT-16) |
| hands-on | 1 (IT-27) |
| behavioral | 2 (IT-24, IT-25) |
| unknown | 37 (most snippets do not name the round; all vendor rows) |

By topic tag (a row can carry several tags):

| Tag | Count | Tag | Count |
|---|---|---|---|
| ts-method | 12 | net-dhcp | 2 |
| beh-story | 8 | net-ip-subnet | 2 |
| cust-angry | 6 | net-vpn-firewall | 2 |
| beh-resume | 6 | itil-ticket | 2 |
| net-tools | 5 | it-security | 2 |
| cust-priority | 4 | auth | 2 |
| cust-explain | 4 | product | 2 |
| it-remote | 4 | beh-learn | 2 |
| hw-pc | 3 | net-dns | 2 |
| win-ad | 3 | net-wifi | 1 |
| m365 | 3 | security | 1 |
| beh-why | 3 | cust-roleplay | 1 |
| incident | 3 | beh-onboard | 1 |
| win-os | 2 | other (vip-support, virtualization, change-mgmt, hris) | 1 each |

Not seen at all in 2024 to 2026 rows: db-sql (only older IT-O6), cust-unknown (only older rows), linux topics, cloud topics.

## 5. Depth notes (the 8 most frequent tags)

The 8 most frequent tags are ts-method, beh-story, cust-angry, beh-resume, net-tools, cust-priority, cust-explain and it-remote. Incident (3) is folded into ts-method and cust-priority below. Short notes on win-ad and m365 follow because the brief names them.

1. ts-method (12). The opening is a plain symptom: no power (IT-02), black screen with power (IT-21), no internet (IT-08, IT-42), office outage (IT-01, IT-18), blue screen (IT-32), slow PC (IT-47), one user without Wi-Fi (IT-41). Reported follow-ups: no internet, then "which command shows the full IP configuration, mask included" (IT-42, 3 of 134 vendor interviews); VPN with no internal subnets, then separating routing from DNS from split tunnel, then the VPN client settings, then explaining it to a non-technical user (IT-40). In a school district panel each supervisor asked one technical question about common school problems, to see how the candidate thinks (Dallas ISD, IT-21). The older Orange County elections office report (IT-O18, 2022) shows a full chain in one panel: define AD, then a command-prompt task, then a slow computer, then a wired PC with no internet. Depth: one or two steps past the symptom. Interviewers grade the order of checks (physical, then local settings, then network, then escalate) more than internals. One MSP replaced talk with practice: a remote session working tickets on a real PC (IT-27).
2. beh-story (8). Tell me about a time: a difficult customer (IT-04, IT-05), a difficult colleague (IT-07), working alone (IT-13), teamwork (IT-24), feedback (IT-25), a phone walk-through (IT-17). Fort Zumwalt reported STAR questions by name (IT-22). No follow-up chains were reported. Government panels ask set questions in a fixed order (Fairfax hands out the list 15 minutes before; Virginia state policy requires the same questions for every applicant, section 6), so expect little probing and prepare complete STAR answers that stand alone.
3. cust-angry (6). Asked as a one-line prompt: "a client is upset" (IT-29), "a difficult customer situation" (IT-04), "a troubled customer" (IT-05), a VIP in a panic who says everything is down (IT-46). No follow-ups reported. The VIP prompt adds a second layer: calm the person while still moving the fix forward.
4. beh-resume (6). "Your customer service experience" (IT-10, IT-28), "your help desk work" (IT-19), "experience that fits this position" (IT-20), "your current role" (IT-30). For a career changer from AI and data engineering, this is where the panel decides whether the background counts; Fairfax's supplemental questions also count years of help desk, device and ITSM experience separately (section 6).
5. net-tools (5). What ipconfig is (IT-22), what to do first in an outage (IT-01), no internet (IT-08, IT-42), office network down (IT-18). The deepest reported step is naming ipconfig /all for the full configuration including the subnet mask (IT-42). No ping, tracert or nslookup chain was reported in a 2024 to 2026 snippet.
6. cust-priority (4). The single most repeated vendor item: rank competing tickets by urgency, impact and SLA (IT-33, 7 of 134 interviews), with follow-ups on many requests at once and on breaking ties. The clinician lockout versus possible data loss case (IT-34, 5 of 134) adds "what do you tell each user." A school district asked plainly how you manage your time (IT-23). Depth: name the criteria (impact, urgency, SLA, safety), then say how you communicate with the user who waits.
7. cust-explain (4). Walk someone through a fix by phone (IT-17); reach executives (IT-06, the reported answer was booking time through the executive's assistant); explain a DNS-over-VPN failure in plain words (IT-40 follow-up); tell two users different news (IT-34). Older Fairfax County Public Schools asked how to make technical processes clear to people who are not tech savvy (IT-O3).
8. it-remote (4). Phone walk-through (IT-17), hands-on remote ticket work (IT-27), VPN (IT-40), guiding a user with no internet (IT-42). Depth is practical, not theoretical: can you lead a user through steps they can follow.

Also named in the brief:
- win-ad (3, all vendor, plus older government rows). Chain: what shows an account is locked, then the steps to unlock (IT-36); then "locks even with the correct password, find the root cause" (IT-35); then the clinician lockout priority case (IT-34). Prep guides add the expected answer depth (lockout event 4740 on the PDC emulator, stale credentials in mapped drives, services, phones or saved RDP sessions), but that layer is from guides, not reports ([CopilotInterview AD guide](https://copilotinterview.com/blog/active-directory-interview-questions)). At county panels the older reports stop at "what is Active Directory and your experience with it" (IT-O17, IT-O18).
- m365 (3, all vendor). Unrequested MFA prompts, then why a password reset is not enough (IT-37); recover mail deleted from Deleted Items, then online versus offline mode (IT-39); Intune enrollment, then how configuration policies and Conditional Access work together (IT-44). These go deeper than a typical government panel and match the Fairfax posting's Microsoft enterprise focus.

## 6. Process facts (rounds, length, format)

Northern Virginia, official employer pages:
- Fairfax County (official HR page, read in full): HR sends the hiring manager a Referred List that usually holds 10 to 15 applications; at least "half plus one" are interviewed. Interviews are "usually conducted by a panel of three or more people." Some processes add a job-related exercise, written test, oral exam, performance test or assessment center. References are checked before the offer; selection takes about 6 to 8 weeks. [Fairfax County hiring process overview](https://www.fairfaxcounty.gov/hr/hiring-process-overview)
- Fairfax County, Enterprise IT Technician (Job 26-01283, open 2026-08-22 to 2026-08-28, read in full): selection procedure "Panel interview and may include exercise." Pay $73,568 to $128,744. Preferred: Microsoft enterprise desktop and laptop support, iOS provisioning and lifecycle, ServiceNow ticket lifecycle and trend analysis, VTC and multifunction printers, asset management, and "AI-assisted service desk tools and automated troubleshooting." The supplemental questionnaire asks years of each kind of experience, the ITSM platform level, and years using AI-assisted service desk tools. [Fairfax County Enterprise IT Technician](https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/5450173)
- Other Fairfax County IT postings carry the same selection line: End User Support Technician ("Panel interview and may include exercise") and Information Technology Technician I ("Panel interview and may include a practical exercise"). One supplemental question asks you to describe troubleshooting hardware, software and connectivity problems and when to escalate to Tier 3. The Business Analyst III posting says "Panel interview; may include exercise." [End User Support Technician](https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/5236954), [IT Technician I](https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/1551326), [Lead IT Support Technician](https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/5429313), snippets.
- Loudoun County (official hiring process guide, file dated 2025-07-31, read in full): HR screens for minimum qualifications within about 3 days of closing; the hiring manager reviews within about two weeks; for some positions a phone screen on communication, experience, enthusiasm and fit; top candidates get a panel that "may include representatives from the relevant department, HR professionals, and other stakeholders," virtual or in person, and "there may be more than one panel interview." Some positions add job-related assessments or tests of technical skills. Then a background check and 3 professional references. [Loudoun County hiring process](https://www.loudoun.gov/DocumentCenter/View/192800/Hiring-Process-FINAL?bidId=)
- Loudoun County IT postings seen in search: IT Technician I (2024, Customer Support Division: end-user hardware, software, printers) and IT Technician III (closing 2025-10). Their selection steps did not show. [IT Technician III](https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5091748), [older posting](https://www.governmentjobs.com/careers/loudoun/jobs/newprint/4463146)
- Arlington County (official FAQ, read in full): interviews in person or virtual; the process "typically includes multiple rounds of interviews"; recruitment averages 1 to 3 months; only invited applicants are contacted. The search summary adds that panel members are chosen to reflect the county's diversity. [Arlington County application tips and FAQs](https://www.arlingtonva.us/Government/Careers/3-Job-Seeker-Resources/Application-Tips-and-Frequently-Asked-Questions-FAQs)
- City of Alexandria (official page, snippet): a Personnel Analyst processes applications about 7 to 10 business days after closing; supplemental questions are a key first screen. [Alexandria how to apply](https://alexandriava.gov/go/3050)
- Prince William County, Senior Business Systems Analyst (Library IT, posted 2025-04-09, read in full): no interview format named; the supplemental questions screen for SQL experience including system table changes, COTS application configuration and Tier 3 support, technical documentation, change management and projects. Duties include testing new functionality and bug fixes and documenting results. A Senior title, kept only as evidence of what analyst screening asks. [PWC posting 202509647](https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/4894723)
- Commonwealth of Virginia state agencies (DHRM Policy 2.10, Hiring, as quoted in an EDR ruling dated 2024-11-19, read in full): "A set of interview questions must be developed and asked of each applicant"; questions should cover knowledge, skills and ability to do the job; interviewers must document each applicant's answers; screening criteria must be applied consistently. Older rulings (search summary) describe standardized scenario questions, panelists chosen for their understanding of the position, and ratings such as "Recommend" or "Recommend Highly." [EDR Ruling 2025-5779](https://www.edrdecisions.dhrm.virginia.gov/RulingsList/FY%202025%20Rulings%20-%20October%202024%20-%20December%202024/11-24/2025-5779.pdf), [Ruling 2018-4723](https://www.edrdecisions.dhrm.virginia.gov/RulingsList/Rulings%20%20Apr%20-%20June%202018/2018-4723.pdf)

Northern Virginia and Virginia, candidate reports (Glassdoor snippets; roles often not stated):
- Fairfax County (all roles): a panel of several staff and branch managers; candidates arrive 15 minutes early and get the list of questions to read first; behavioral and scenario questions; one 2024 reviewer had no technical questions; about 81 reports in all. [Fairfax County Glassdoor](https://www.glassdoor.com/Interview/Fairfax-County-Virginia-Interview-Questions-E253855.htm), [RVW93672550](https://www.glassdoor.sg/Interview/Fairfax-County-Virginia-Interview-E253855-RVW93672550.htm), [RVW90368218](https://www.glassdoor.ie/Interview/Fairfax-County-Virginia-Interview-E253855-RVW90368218.htm) (2024, estimated from review numbers).
- Prince William County: a friendly three-person panel, each asking 5 questions, about an hour; another reviewer had both virtual and in-person panels; a 2025-06 reviewer called the questions generic and easy. [RVW99471750, 2025-05](https://www.glassdoor.ca/Interview/Prince-William-County-Virginia-Interview-E144688-RVW99471750.htm), [RVW101053877, 2025-06](https://www.glassdoor.ca/Interview/Prince-William-County-Virginia-Interview-E144688-RVW101053877.htm)
- Arlington County: a 2025-09 reviewer had a one-way recorded video interview and disliked it; the summary says questions center on situational scenarios, customer service and public contact, organization, multitasking and teamwork. [RVW99000650](https://www.glassdoor.ca/Interview/Arlington-County-Government-Interview-E139675-RVW99000650.htm)
- Loudoun County: one reviewer (Leesburg, 2024-03) had a single in-person interview, direct, just under an hour; the process took 3 weeks. [RVW90814174](https://www.glassdoor.ca/Interview/Loudoun-County-Virginia-Interview-E228121-RVW90814174.htm)
- Prince William County Public Schools (all roles): 48 reviews, difficulty 2.45 of 5; stages include group panel, one-on-one, phone interview and a skills test. [Glassdoor PWCS](https://www.glassdoor.com/Interview/Prince-William-County-Public-Schools-Interview-Questions-E118798.htm)
- Fairfax County Public Schools, School-Based Technology Specialist: usually a panel with the principal, other specialists and teachers (one old report, about 2015). [Glassdoor FCPS SBTS](https://www.glassdoor.com/Interview/Fairfax-County-Public-Schools-SBTS-Interview-Questions-EI_IE132623.0,29_KO30,34.htm)
- George Mason University (IT Support Specialist): a sit-down with two IT leads on troubleshooting and basic networking; rated among the easiest interviews. Date not shown. [Glassdoor GMU](https://www.glassdoor.com/Interview/George-Mason-University-Interview-Questions-E22413.htm)
- Virginia Information Technologies Agency (state): a panel of four on KSA (knowledge, skills, abilities) questions; another reviewer had a 20-minute written exercise. These reviews are for procurement roles, not IT support, and the page has only 4 reviews. [Glassdoor VITA](https://www.glassdoor.com/Interview/Virginia-Information-Technolgies-Agency-Interview-Questions-E243879.htm), [RVW99247724](https://www.glassdoor.co.in/Interview/Virginia-Information-Technolgies-Agency-Interview-E243879-RVW99247724.htm)

Other government:
- Hillsborough County, FL (IT): phone screen, then a Teams interview, then an in-person panel with IT leadership and staff from several IT departments (about 2025, estimated from review number). [RVW98331942](https://www.glassdoor.ca/Interview/Hillsborough-County-Florida-Interview-E353108-RVW98331942.htm)
- Tom Green County, TX (IT): a panel of IT staff only, led by the IT Director, on work experience and technical knowledge. Date not shown. [Glassdoor](https://www.glassdoor.ca/Interview/Tom-Green-County-Texas-Interview-Questions-E224868.htm)
- Montgomery County Government, MD (all roles): about 31 reviews; a panel is the most common stage (35%); one candidate had an HR setup call, then a panel. [Glassdoor](https://www.glassdoor.com/Interview/Montgomery-County-Government-Maryland-Interview-Questions-E342120.htm)
- State of Maryland (IT Functional Analyst II): a phone interview and a one-hour panel with many "what if" scenario questions; about four months in all. Date not shown. [Glassdoor](https://www.glassdoor.com/Interview/State-of-Maryland-Interview-Questions-E264479_P2.htm)
- State of California (IT Specialist, 2025-02): two interviews, a panel then the team; mostly behavioral. [Glassdoor](https://www.glassdoor.com/Interview/State-of-California-Information-Technology-Specialist-Interview-Questions-EI_IE769657.0,19_KO20,53.htm)
- City of Charlotte (IT Specialist): an easy panel of 3 to 4, then a tour of the IT team. City of Portland: panel questions given beforehand. Dates not shown. [Charlotte](https://www.glassdoor.com/Interview/City-of-Charlotte-Interview-Questions-E43159.htm), [Portland](https://www.glassdoor.com/Interview/City-of-Portland-Oregon-Interview-Questions-E102423.htm)
- Analyst postings: Los Angeles County scores a structured interview weighted 100% on areas such as systems analysis and technology application; Metropolitan Council (MN) runs a structured panel; Clark County (NV) asks applicants to rate their SQL proficiency; Orange County Superior Court (CA) asks for experience writing SQL scripts or queries; Washington County (OR) schedules panel interviews quickly. Search summaries of the postings. [LA County](https://www.governmentjobs.com/careers/lacounty/jobs/newprint/3941731), [Metro Council](https://www.governmentjobs.com/careers/metrocouncil/jobs/5045986-0/business-systems-analyst-i), [Clark County](https://www.governmentjobs.com/careers/clarkcounty/jobs/newprint/4099029), [OC Courts](https://www.governmentjobs.com/careers/occourts/jobs/newprint/4671897), [Washington County OR](https://www.governmentjobs.com/careers/cowashingtonor/jobs/newprint/5159807)
- San Bernardino County HR recommends STAR answers for behavioral questions. [SB County HR](https://hr.sbcounty.gov/sbc-levelup/hr-interview-preparation)

School districts, universities, hospitals, companies:
- Palmdale School District, CA (Computer Technician): a written test first, then a panel, then the supervisor, then the offer. Date not shown. [Glassdoor](https://www.glassdoor.com/Interview/Palmdale-School-District-Interview-Questions-E211835.htm)
- Dallas ISD (IT Help Desk Technician): online interview with several IT supervisors, each asking one technical question on common school problems. [Glassdoor](https://www.glassdoor.com/Interview/Dallas-Independent-School-District-Interview-Questions-E132179.htm)
- Allentown School District (Computer Technician, 2025-10): a general first interview with no technical questions. [Glassdoor](https://www.glassdoor.com/Interview/Allentown-School-District-Interview-Questions-E390809.htm)
- Johns Hopkins Health System (IT Technician): a relaxed, hands-on technical discussion plus meeting the team and watching daily work. Date not shown. [Glassdoor](https://www.glassdoor.sg/Interview/Johns-Hopkins-Health-System-Interview-Questions-E19887.htm)
- Support Adventure (MSP, 2025-05): one-way video answers, then a live remote session working tickets on a PC. [Glassdoor](https://www.glassdoor.ca/Interview/Support-Adventure-IT-Support-Technician-Interview-Questions-EI_IE2161737.0,17_KO18,39.htm)
- Fortune Brands (HRIS Analyst, 2025-08): a second round with team members and many in-depth Workday questions. [Glassdoor](https://www.glassdoor.com/Interview/Fortune-Brands-Innovations-HRIS-Analyst-Interview-Questions-EI_IE31.0,26_KO27,39.htm)
- Chick-fil-A Corporate (IT Analyst): average 34 days to hire across 13 reports; teamwork-heavy questions. [Glassdoor](https://www.glassdoor.com/Interview/Chick-fil-A-Corporate-IT-Analyst-Interview-Questions-EI_IE5873.0,21_KO22,32.htm)
- TEKsystems (Entry Level Help Desk Technician, 2024-07): the candidate reported that no questions were asked. [Glassdoor](https://www.glassdoor.ca/Interview/aiken-entry-level-help-desk-interview-questions-SRCH_IL.0,5_KO6,27_SDRD.htm)
- Practical tests in help desk hiring (vendor and employer-side guides, not reports): a ticket-reply exercise of about 30 to 40 minutes (the next reply to the user plus an internal note), and ready-made 10 to 30 minute online help desk tests. [LTVplus MSP guide](https://www.ltvplus.com/msp/help-desk-interview-questions/), [CourseCareers skills test guide](https://coursecareers.com/blog-posts/help-desk-skills-test-for-hiring)

## 7. Sources

Candidate reports (Glassdoor; all read as search snippets):
- G1 Charleston County Government review, 2024-10: https://www.glassdoor.ie/Interview/Charleston-County-Government-Interview-E319880-RVW94127876.htm
- G2 Milwaukee County review, about 2024: https://www.glassdoor.com/Interview/Milwaukee-County-Interview-E337507-RVW90177958.htm
- G3 Information technology technician questions (Arden University 2024-07; Los Angeles County 2016-05): https://www.glassdoor.com/Interview/information-technology-technician-interview-questions-SRCH_KO0,33.htm
- G4 IT field technician questions (Health First 2024-08): https://www.glassdoor.ca/Interview/canada-it-field-technician-interview-questions-SRCH_IL.0,6_KO7,26_SDRD.htm
- G5 Desktop support technician questions (Northrop Grumman 2024-11, Robert Half 2024-11, Walker & Dunlop 2024-09, others late 2024): https://www.glassdoor.ca/Interview/offutt-a-f-b-desktop-support-technician-interview-questions-SRCH_IL.0,12_KO13,39_SDRD.htm
- G6 IT help desk technician questions (2025-01 entry): https://www.glassdoor.com/Interview/it-help-desk-technician-interview-questions-SRCH_KO0,23.htm
- G7 Systems administrator questions (2024-10 and 2024-12 entries): https://www.glassdoor.com/Interview/new-jersey-us-systems-administrator-interview-questions-SRCH_IL.0,13_IS39_KO14,35_SDRD.htm
- G8 Fairfax County Public Schools Technical Support Specialist: https://www.glassdoor.com/Interview/Fairfax-County-Public-Schools-Technical-Support-Specialist-Interview-Questions-EI_IE132623.0,29_KO30,58.htm
- G9 Fairfax County Public Schools SBTS: https://www.glassdoor.com/Interview/Fairfax-County-Public-Schools-SBTS-Interview-Questions-EI_IE132623.0,29_KO30,34.htm
- G10 Allegheny County (2025-04): https://www.glassdoor.com/Interview/Allegheny-County-Interview-Questions-E131666.htm
- G11 Epic applications analyst questions (Baylor Scott & White 2025-06 and 2025-09): https://www.glassdoor.com/Interview/epic-applications-analyst-interview-questions-SRCH_KO0,25.htm
- G12 Fortune Brands HRIS Analyst (2025-08): https://www.glassdoor.com/Interview/Fortune-Brands-Innovations-HRIS-Analyst-Interview-Questions-EI_IE31.0,26_KO27,39.htm
- G13 Information technology specialist questions (Turlock USD, Dialpad, Unlock Health, all 2025-08; CA DOJ 2023): https://www.glassdoor.com/Interview/information-technology-specialist-interview-questions-SRCH_KO0,33_SDRD.htm
- G14 State of California IT Specialist (2025-02): https://www.glassdoor.com/Interview/State-of-California-Information-Technology-Specialist-Interview-Questions-EI_IE769657.0,19_KO20,53.htm
- G15 Service desk analyst questions (C&D Zodiac 2015): https://www.glassdoor.com/Interview/boardman-service-desk-analyst-interview-questions-SRCH_IL.0,8_IC1151557_KO9,29.htm
- G16 Dallas ISD: https://www.glassdoor.com/Interview/Dallas-Independent-School-District-Interview-Questions-E132179.htm
- G17 Fort Zumwalt School District: https://www.glassdoor.com/Interview/Fort-Zumwalt-School-District-Interview-Questions-E473685.htm
- G18 Allentown School District (2025-10): https://www.glassdoor.com/Interview/Allentown-School-District-Interview-Questions-E390809.htm
- G19 Help desk analyst questions (page spans 2014 to 2025): https://www.glassdoor.com/Interview/help-desk-analyst-interview-questions-SRCH_KO0,17.htm
- G20 Okta Technical Support Engineer (about 2022 to 2023): https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm
- G21 Chick-fil-A IT Analyst I (2024-07): https://www.glassdoor.com/Interview/Chick-fil-A-Corporate-IT-Analyst-I-Interview-Questions-EI_IE5873.0,21_KO22,34.htm
- G22 Chick-fil-A IT Analyst (2024-05): https://www.glassdoor.com/Interview/Chick-fil-A-Corporate-IT-Analyst-Interview-Questions-EI_IE5873.0,21_KO22,32.htm
- G23 IT service desk analyst questions (2025 entry): https://www.glassdoor.com.au/Interview/it-service-desk-analyst-interview-questions-SRCH_KO0,23.htm
- G24 City of Jacksonville: https://www.glassdoor.com/Interview/City-of-Jacksonville-Interview-Questions-E43167.htm
- G25 City of Charlotte: https://www.glassdoor.com/Interview/City-of-Charlotte-Interview-Questions-E43159.htm
- G26 City of Toronto: https://www.glassdoor.com/Interview/City-of-Toronto-Interview-Questions-E227820_P4.htm
- G27 City of Colorado Springs: https://www.glassdoor.com/Interview/City-of-Colorado-Springs-Interview-Questions-E257841.htm
- G28 County of Santa Cruz: https://www.glassdoor.com/Interview/The-County-of-Santa-Cruz-Interview-Questions-E342079.htm
- G29 Orange County Supervisor of Elections (2022-01): https://www.glassdoor.com/Interview/Orange-County-Supervisor-of-Elections-Interview-Questions-E646186.htm
- G30 Support Adventure IT Support Technician (2025-05): https://www.glassdoor.ca/Interview/Support-Adventure-IT-Support-Technician-Interview-Questions-EI_IE2161737.0,17_KO18,39.htm
- G31 IT support services technician questions (Calyx 2025-01, University of Memphis 2025-04): https://www.glassdoor.com/Interview/it-support-services-technician-interview-questions-SRCH_KO0,30.htm
- G32 Wisconsin DOR (page updated 2025-10-31): https://www.glassdoor.com/Interview/Wisconsin-DOR-Interview-Questions-E42852.htm
- G33 Help desk technician questions (Dental Health Associates of Madison 2024-07): https://www.glassdoor.com.au/Interview/help-desk-technician-interview-questions-SRCH_KO0,20.htm
- G34 Senior IT support specialist questions (Leidos 2025-10): https://www.glassdoor.com/Interview/senior-it-support-specialist-interview-questions-SRCH_KO0,28.htm
- Process-only Glassdoor pages are linked inline in section 6.

Vendors:
- V1 MeetAssist, IT support questions from 134 recorded interviews with 69 candidates, January to November 2026; employers removed; sample leans to software, data and AI roles (read in full): https://meetassist.io/interview-questions/it-support
- V2 Tracker.cv, IT technician questions (dated 2025-12-19, snippet): https://tracker.cv/en/interview-questions/it-technician
- V3 InterviewPrep, IT support technician questions (2025-04, snippet): https://interviewprep.org/it-support-technician-interview-questions/
- Background guides used only in depth notes or process facts: CopilotInterview AD guide https://copilotinterview.com/blog/active-directory-interview-questions ; LTVplus https://www.ltvplus.com/msp/help-desk-interview-questions/ ; CourseCareers https://coursecareers.com/blog-posts/help-desk-skills-test-for-hiring

Employer and government pages:
- Fairfax County hiring process overview (read 2026-12-23): https://www.fairfaxcounty.gov/hr/hiring-process-overview
- Fairfax County Enterprise IT Technician, 2026-08: https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/5450173
- Fairfax County End User Support Technician: https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/5236954
- Fairfax County IT Technician I: https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/1551326
- Fairfax County Lead IT Support Technician: https://www.governmentjobs.com/careers/fairfaxcounty/jobs/newprint/5429313 and https://www.careerbuilder.com/job-details/lead-it-support-technician-network-telecom-analyst-ii-fairfax-va--4fa5bab5-db75-49ba-8ad5-4af7414633a9
- Loudoun County hiring process guide, 2025-07: https://www.loudoun.gov/DocumentCenter/View/192800/Hiring-Process-FINAL?bidId=
- Loudoun County IT Technician III, 2025: https://www.governmentjobs.com/careers/loudoun/jobs/newprint/5091748
- Arlington County application FAQ: https://www.arlingtonva.us/Government/Careers/3-Job-Seeker-Resources/Application-Tips-and-Frequently-Asked-Questions-FAQs
- City of Alexandria how to apply: https://alexandriava.gov/go/3050
- Prince William County Senior Business Systems Analyst, 2025-04: https://www.governmentjobs.com/careers/pwcgov/jobs/newprint/4894723
- Virginia DHRM EDR Ruling 2025-5779, 2024-11-19: https://www.edrdecisions.dhrm.virginia.gov/RulingsList/FY%202025%20Rulings%20-%20October%202024%20-%20December%202024/11-24/2025-5779.pdf
- San Bernardino County HR interview preparation: https://hr.sbcounty.gov/sbc-levelup/hr-interview-preparation
- Analyst postings: LA County https://www.governmentjobs.com/careers/lacounty/jobs/newprint/3941731 ; Metro Council https://www.governmentjobs.com/careers/metrocouncil/jobs/5045986-0/business-systems-analyst-i ; Clark County https://www.governmentjobs.com/careers/clarkcounty/jobs/newprint/4099029 ; OC Courts https://www.governmentjobs.com/careers/occourts/jobs/newprint/4671897 ; Washington County OR https://www.governmentjobs.com/careers/cowashingtonor/jobs/newprint/5159807
- Forum (older): InfoSec Institute thread on a county written interview exam: https://community.infosecinstitute.com/discussion/84290/need-advice-on-what-to-study-for-written-interview-exam
