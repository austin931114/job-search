# Broad job search, 2026-12-18

On 2026-12-18 the owner said: "We need to apply as many as possible, all the relevant and possible job. I'm open to anything that isn't a bad career." This note records what changed, what the search found, and the first batch waiting for the owner's yes.

Nothing has been submitted. Every form waits for the owner's yes to its batch.

## 1. Rule changes (commit 6383cf2)

Files: `career-data/modes/_profile.md`, `_brief.md`, `_custom.md`, `career-data/config/profile.yml`, `career-data/portals.yml`.

**Hard limits kept (still Skip):**
- Location: within about 25 miles of Aldie (Fairfax, Tysons, McLean, Vienna flagged as borderline), or fully remote US.
- No US citizenship, clearance, polygraph or public trust requirement (this includes Microsoft CTJ-Poly roles).
- No Senior, Staff, Principal or Director titles, and no base pay mostly above $150,000.
- No new Amazon or AWS postings while the Support Engineer II assessment is open.
- No low-pay remote-hands, cabling-only, field service or licensed electrical trade jobs.

**Relaxed to "flag and still consider":**
- Missing years of experience: a flag, not a skip.
- Software engineer roles with a likely coding test: allowed outside big tech, flagged.
- Travel: up to about 30% is allowed with a flag; above that is a Skip.
- Data center technician and critical facilities jobs: allowed as a flagged backup if they pay at AWS or Google level or lead to operations, capacity or automation work.
- Pay below $80,000: noted and listed as Consider, never Apply.

**Apply bar:** 3.5 and up is Apply (was 4.0). 3.0 to 3.4 is Consider. Below 3.0 is Skip.

**Search scope:** 53 target titles in `profile.yml`. About 60 more title keywords and 13 new search queries in `portals.yml`.

**Scanner fix:** Loudoun County's job feed puts the pay text in the location field, so its Leesburg jobs had been dropped. `portals.yml` now allows "FT Salary W BN".

## 2. What each source returned

| Source | Result |
|---|---|
| Scanner (portals.yml, 37,460 jobs read) | 80 new. Triage: 3 Pass, 7 Marginal, 70 Skip (39 of the skips were Capital One level 4, 5 or Manager roles) |
| Greenhouse, Lever and Ashby boards (company job-board data) | 180 Greenhouse, 33 Lever and 90 Ashby boards checked; 19 confirmed fits |
| Workday, iCIMS, SmartRecruiters through site: searches | 0 (the search engines did not honor site:) |
| Data center operators, equipment makers, builders | 1 weak fit (Holder Preconstruction Engineer, 2.5). Many boards blocked automated reading |
| Local employers and staffing firms | 7 confirmed (Loudoun County, Verisign, Navy Federal, Appian). State, LCPS and staffing-firm pages blocked |
| LinkedIn (last 24 to 72 hours) | About 55 relevant of 260 read; 7 fits |
| Built In DC | 7 fits |
| Indeed | Blocked (HTTP 403) |
| Wellfound | 0 confirmed |
| Handshake | Sign-in wall |

## 3. Full evaluations today: 27

Reports are in `career-data/reports/025` to `051`. Tailored CV PDFs are in `career-data/output/`. Form drafts are in `career-data/application-drafts/`.

### Apply (3.5 and up): 20

| # | Company | Role | Score | Where | Pay posted | How to apply |
|---|---|---|---|---|---|---|
| 045 | Freestar | Data Support Engineer | 4.2 | Remote | Not posted | Greenhouse, no account |
| 051 | Coinbase | Data Analytics Engineer | 4.0 | Remote | $117,385 to $138,100 | Greenhouse, no account |
| 036 | Chainguard | Technical Support Engineer, AMER East | 3.9 | Remote | $100,000 to $120,000 | Greenhouse, no account |
| 037 | Fieldguide | Implementation Analyst | 3.7 | Remote | $84,000 to $99,000 | Ashby, no account |
| 038 | Appspace | Junior Sales Engineer | 3.7 | Remote | Not posted | Greenhouse, no account |
| 039 | Verisign | SRE, AI Platform | 3.7 | Reston, hybrid | $89,900 to $121,700 | Greenhouse, no account |
| 049 | Evio | Associate AI Software Engineer | 3.7 | Remote | $85,000 to $100,000 | Greenhouse, no account |
| 040 | Navy Federal | Platform Engineer | 3.7 | Vienna, hybrid (borderline) | $79,200 to $124,500 | Oracle, owner signs in. Closes 2026-12-22 |
| 042 | Capital One | Associate Data Scientist, US Card | 3.7 | McLean, hybrid (borderline) | $116,600 to $133,100 | Workday, owner signs in |
| 035 | Recidiviz | Impact Analytics Data Analyst | 3.6 | Remote | $97,000 fixed | Greenhouse, no account |
| 044 | Twilio | Software Engineer (L2) | 3.6 | Remote | Virginia: discussed later | Greenhouse, no account. Closes 2026-12-26 |
| 048 | OpenX | Support Engineer II | 3.6 | Remote | $89,000 to $105,000 | Lever, owner does the hCaptcha |
| 027 | OVHcloud US | Technical Account Manager | 3.6 | Remote or hybrid | $115,000 to $140,000 | JazzHR, owner does the CAPTCHA |
| 041 | Loudoun County | Data Analyst | 3.6 | Leesburg | $74,223 to $129,890 | NEOGOV, owner signs in |
| 046 | Micron | New College Grad Industrial Engineer | 3.6 | Manassas, on-site | $83,000 to $142,000 | Micron account, owner signs in |
| 047 | Optum | Associate AI/ML Engineer | 3.6 | Remote | $77,000 to $137,600 | Taleo, owner signs in |
| 026 | Vultr | TPM, Data Center Architecture | 3.5 | Remote | $120,000 to $140,000 | Ashby, no account |
| 028 | OVHcloud US | Product Enablement Engineer | 3.5 | Reston | $130,000 to $150,000 | JazzHR, owner does the CAPTCHA |
| 043 | Coinbase | Software Engineer (VM Platform) | 3.5 | Remote | $128,775 to $151,500 | Greenhouse, no account |
| 050 | RVO Health | Data Analyst | 3.5 | Remote | $70,000 to $95,000 | Greenhouse, no account |

### Consider (3.0 to 3.4): 7

| # | Company | Role | Score | Main reason it is not Apply |
|---|---|---|---|---|
| 030 | Snowflake | Implementation Engineer, Observe | 3.4 | Virginia not in its remote states; observability gap |
| 033 | Verizon | PM, AI Connect Contract Administration | 3.4 | Contract admin gap; Workday sign-in |
| 025 | Eaton | Area Projects Operation Lead | 3.3 | Needs 3 years of project coordination; 25% travel |
| 031 | Verizon | PM, AI Connect Control Tower | 3.3 | Program management gap |
| 032 | Verizon | PM, AI Connect Budget and Reporting | 3.3 | Budget work gap |
| 034 | QTS | Enterprise AI Enablement Engineer II | 3.2 | Copilot Studio and Power Platform gap; 5+ years |
| 029 | Align Communications | Procore Administrator | 3.1 | Needs Procore admin experience |

Still in the pipeline, not yet evaluated: 7 Marginal scanner jobs (Affirm SWE I 3.4, Twilio SWE P2 3.4, Capital One Integration Engineer 3.3, ElevenLabs Incident Response Manager 3.2, Twilio MLE L2 3.2, Mistral SRE 3.1, Vultr Logistics/Deployment 3.0) and leads from the boards (Appspace Solutions Engineer - Intranet, Evio Systems Analyst, Appian Sales Ops Analyst).

## 4. Batch 1 for approval: 13 forms that need no account

045 Freestar, 051 Coinbase DAE, 036 Chainguard, 037 Fieldguide, 038 Appspace, 039 Verisign, 049 Evio, 035 Recidiviz, 044 Twilio, 048 OpenX, 026 Vultr, 050 RVO Health, 043 Coinbase SWE.

Batch 2 (owner signs in or does a CAPTCHA): 040 Navy Federal (closes 2026-12-22), 042 Capital One, 041 Loudoun, 046 Micron, 047 Optum, 027 and 028 OVHcloud.

### Answers that apply to the whole batch (proposed)

1. **Salary box:** where a range is posted, a figure inside it. Where none is posted, the standard "$110,000 to $130,000".
2. **Years of experience:** "about 3 years full-time, plus freelance work since August 2023" where a form asks for a number. The resume keeps "4+ years".
3. **Demographic questions** (gender, race, veteran, disability, orientation): leave optional ones blank; pick "Decline to self-identify" where the form requires an answer.
4. **Optional cover letters:** attach the drafted letter where there is a field.
5. **Optional "contact me about future jobs" boxes:** leave unticked.

### Questions only the owner can answer

| # | Question | Draft |
|---|---|---|
| 045 Freestar | "Have you completed the Culture Index Survey?" (required) | Your files do not say |
| 051, 043 Coinbase | Use both of Coinbase's 3-per-6-months slots? Privacy notice and US arbitration agreement ("Confirmed" only). AI-tools acknowledgment ("Yes" only). Government official, relative of an official, conflict of interest and senior-leader referral questions | Both slots; consents need your yes; the four questions are blank |
| 036 Chainguard | On-call after hours and weekends is part of the job | Apply |
| 037 Fieldguide | "Do you have financial audit experience?" | No |
| 038 Appspace | Desired salary (no range posted). Non-compete question. Street address. "At least 1 year in technical support, customer success or pre-sales?" | $110,000 to $130,000; the other three need you |
| 039 Verisign | Former U.S. government employee? Tie to a non-U.S. government official? Worked at or relative at Verisign? "All information is accurate" attestation. 4 required demographic questions. Street address | All need you |
| 049 Evio | Leave TypeScript and identity-and-access unticked? Add a real SQL join example? | Unticked |
| 035 Recidiviz | Accept the fixed $97,000? "2+ years full-time with complex datasets?" Comfortable with live SQL and Pandas coding? | All need you |
| 044 Twilio | Sanctions-country question. Privacy box and the AI Responsible Use Policy box (says your materials reflect your own work; these were drafted with AI help) | Both boxes need your yes |
| 048 OpenX | Salary box (posted $89,000 to $105,000). The ad tech question says honestly you have none yet. You do the hCaptcha | $100,000 |
| 026 Vultr | "Are you currently employed?" (freelance since August 2023) | Needs you |
| 050 RVO Health | Salary box (posted $70,000 to $95,000). Willing to interview on-site in Charlotte, NC? Worked at Red Ventures, UnitedHealth or Optum? Non-compete question | $95,000; others need you |

## 5. Still open

- The daily 10 AM weekday search schedule: offered, not yet answered.
- Indeed, Handshake, state government, LCPS and staffing-firm pages need a person in a browser.

## 6. Batch 1 results (submitted 2026-12-18, owner approved in chat)

Owner's standing answers from this batch: salary inside the posted range, or $100,000 to $125,000 when none is posted; "4+ years"; no government work, no foreign-official ties, no relatives at employers, no non-compete, not from a sanctioned country, no audit experience; consents accepted where required; optional demographics blank, required ones "I don't wish to answer".

Submitted (12): 051 Coinbase Data Analytics Engineer, 036 Chainguard, 049 Evio, 035 Recidiviz ($97,000 accepted), 044 Twilio, 045 Freestar, 037 Fieldguide, 026 Vultr ($125,000 asked), 048 OpenX ($100,000 asked), 050 RVO Health ($95,000 asked), 038 Appspace ($100,000 to $125,000 asked), 039 Verisign. Coinbase and Chainguard sent email codes, which the owner entered.

The owner confirmed later the same day that they have no non-compete, non-solicit or confidentiality agreement with any employer.

Not submitted:
- 043 Coinbase Software Engineer (VM Platform): held. It asks for 3+ years of security engineering, so the chance is low; this keeps a Coinbase slot free (3 per 6 months).
- Batch 2 (needs the owner to sign in or pass a CAPTCHA): 040 Navy Federal (closes 2026-12-22), 042 Capital One, 041 Loudoun County, 046 Micron, 047 Optum, 027 and 028 OVHcloud.

Cover letters used are in `career-data/application-drafts/cover-letters/`.

## 7. Batch 2 results (2026-12-18, owner approved in chat)

Submitted (6):
- 040 Navy Federal Platform Engineer
- 028 OVHcloud Product Enablement Engineer ($130,000 asked)
- 046 Micron New College Grad - Industrial Engineer
- 047 Optum Associate AI/ML Engineer ($80,000 to $110,000 base asked, the owner's choice)
- 042 Capital One Associate, Data Scientist - US Card
- 041 Loudoun County Data Analyst (the owner entered the driver's license details; supervisors given as "Available on request")

Skipped: 027 OVHcloud TAM. The job is in Irving, TX, outside the location limit.

All of batch 2 is done.

New standing answers from this batch:
- Not on any for-profit or not-for-profit board.
- UC Berkeley Haas work was contract work, so answer No to government-employment questions.
- No convictions. Consents to background checks.
- No close family at Deloitte, Baker Tilly or KPMG.
- Would stop freelancing if hired.

Skill-years answers used on Optum:
- Software engineering: 3 to 5 years.
- Java and Spring Boot: none.
- Python: 4 to 6 years.
- Full stack: 1 to 3 years.
- AI/ML: 2 to 4 years.
- Azure data services: 1 to 3 years.
- SQL and ETL: 3 to 5 years.

## 8. Single applications after batch 2 (2026-12-18, each approved by the owner in chat)

Submitted (2):
- 052 Loudoun County IT Technician (3.1, the owner sent the link)
- 053 Leidos Growth Operations Analyst, Reston, VA (3.8, R-00199234, $89,700 to $162,150)

Leidos was searched for the first time today. The site listed about 2,265 jobs, 521 of them marked as needing no clearance; 510 of those were checked by title and 30 were read. Two were kept: Growth Operations Analyst (submitted) and Buyer (R-00198648, a weak match, still in the pipeline). 20 of the 30 ask for citizenship, public trust or a clearance in the text even though the filter says "None". Leidos is not in the scanner: its Workday site refused scripted requests (HTTP 429).

Total submitted on 2026-12-18: 20.
