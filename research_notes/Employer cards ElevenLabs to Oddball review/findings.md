# Review of the interview cards, ElevenLabs to Oddball (2026-12-23)

Reviewed on 2026-12-23, from about 15:30 to 17:05 Eastern, by a coordinator and eight reviewers (A to H), each with one group of cards. The review covered the 42 cards in `career-data/interview-prep/`, their research notes in `research_notes/Employer cards ElevenLabs to Oddball/` and the index `career-data/interview-prep/index-elevenlabs-to-oddball.md`. Each claim was checked against the source it cites, and each reviewer tried to prove a claim wrong before accepting it. The other checks were the public repository rules, the practice site and the tracker.

Every change was a small edit in place, and the sync hook committed them. Git history was not changed.

## Totals (More important)

- Facts checked: 1,614 by the reviewers, plus about 45 by the coordinator.
- Wrong: the reviewers found 276 and fixed 275. The one left is the date of a Leidos panel report from Virginia Beach: the search summaries say February 2024 or February 2025, so the card marks it unclear.
- The coordinator found 4 more and fixed all of them:
  - the Freestar purchase date in the index table;
  - a MeridianLink source address that carried an officer's name;
  - the last day to apply for both Hilton jobs.
- What counts as wrong:
  - a fact the source does not support or contradicts;
  - an outdated status;
  - a candidate claim without its label or date;
  - each break of a public repository rule, counted once per place in a card.
- Evidence ratings: unchanged on all 42 cards (0 Strong, 11 Medium, 31 Weak).
- Layout:
  - All 42 cards now have `**Process in one line:**`, `**Study first:**` and `**Biggest risk:**` right after the Evidence strength line, as in the Onebrief to vCluster cards.
  - Extra top blocks (location, citizenship, closing dates) now sit below Biggest risk.
  - A script check passed on all 42 cards: Study first is the card's first three More important subjects, with the names exactly as in `site/data/subjects.js`.
- Public repository rules:
  - Staff names below the CEO and founders were removed from 20 cards and from the research notes behind them.
  - The owner's form answers were removed from 3 cards (Evio Software Engineer, Ethicrithm and Lattice) and from the g5 note.
  - A line that implied where the owner lives was removed from the Inovalon card.
  - Wording that implied the owner's status was removed from the Oddball and Exiger cards and from the g1 note.
  - No recruiter names, emails or take-home solutions were found.
  - A final sweep found only CEOs and founders by name, and no em or en dashes in any card, note or the index.

## One row per card (More important)

| Card | # | Reviewer | Facts checked | Wrong | Fixed | Not fixed, and why | Evidence strength | Main corrections |
|---|---|---|---|---|---|---|---|---|
| elevenlabs-forward-deployed-engineer.md | 79 | A | 42 | 8 | 8 | none | Medium | The online test's pass rule was reversed: a prep site says partial scores have not been enough. Reports differ on the platform (CodeSignal, or CoderPad or Codility). The Kotoba purchase closed on 2026-12-17. The limit of 2 applications in 90 days now cites ElevenLabs's application page. |
| ethicrithm-foundry-deployment-strategist.md | 98 | A | 32 | 5 | 5 | none | Weak | A form answer was stated; it is now a pointer to the tracker note. Prepfully's topics were misquoted. The aggregator pay could not be tied to this job, so pay is unknown. Added the posting's travel condition (no visas or other documents that take processing time). |
| everhealth-data-engineer.md | 106 | B | 19 | 2 | 2 | none | Weak | The CTO's name removed. The sponsor stockholders are Providence and Silver Lake funds, not Providence alone. Posted pay added. |
| evio-associate-ai-software-engineer.md | 49 | B | 23 | 4 | 4 | none | Weak | The one Glassdoor report belonged to another company named EVIO, so the card now has 0 candidate reports. The scam notice names Teams, SMS, WhatsApp and Telegram. Aetion, not Evio Compass, runs the evidence studies. |
| evio-software-engineer-aws-python.md | 186 | B | 23 | 4 | 4 | none | Weak | The owner's form answer was stated in three places; it is now "answer as you did on the form". Aetion wording fixed. The CMS source was read directly. |
| evolv-customer-success-manager.md | 137 | C | 40 | 7 | 7 | 2024 history items stay search summaries | Weak | Posted range and location rule added. The CRO's and CFO's names removed. The DOJ letter and the FTC court entry are now cited to the Q2 10-Q and the court order. The derivative suit's final approval added. |
| exiger-technical-account-manager.md | 80 | C | 32 | 3 | 3 | Two acquisition dates stay search summaries | Weak | Recount: 25 of 49 postings carry citizenship or clearance wording, and the three government customer success postings carry none. "Owned by" its investors is "backed by" them. The Gaps line made neutral. |
| fairfax-county-statistical-and-data-specialist-ii.md | 20 | F | 40 | 11 | 11 | none | Medium | The Referred List does not guarantee an interview (at least half plus one are interviewed). The 6 to 8 weeks has no stated start. "Manage with Data" is a value, not the data priority. SQL moved to More important. A placeholder source address fixed. |
| fieldguide-implementation-analyst.md | 37 | C | 30 | 5 | 5 | The posting is gone, so only its status changed | Weak | Posting gone (HTTP 404), with its terms from when it was listed. Help page claims softened to what the pages say. The pay line pointed to a form question that did not exist. |
| freestar-data-support-engineer.md | 45 | C | 33 | 5 | 5 | Partner payout reconciliation is still missing from the site | Weak | The posting says "Advanced SQL, ideally in BigQuery". The values page does exist. The earn-out wording and the 10-Q filing date added. The coordinator confirmed the 10-Q figures and fixed the date in the index table (2026-10-23, not 2026-10-26). |
| hilton-analyst-workforce-insights-analytics.md | 68 | G | 45 | 10 | 10 | Two report dates stay unclear | Medium | The CTO's name removed. 130,000 is hires already made in 2026, not a forecast. The "45-minute SQL round" came from an AI-generated practice page. The video window is about 3 days in several reports. The coordinator added the exact end: the last full day to apply is 2027-01-30 Eastern. |
| hilton-associate-global-capital-projects.md | 92 | G | 38 | 10 | 10 | none | Weak | The CTO's name removed. The lease and floor area re-cited. Dates added to candidate claims. Posted pay added. `code-puzzle` moved from Can skip to Less important. The coordinator added the exact end: the last full day to apply is 2027-01-21 Eastern. |
| holder-construction-project-controls-engineer.md | 16 | G | 48 | 11 | 11 | none | Weak | More than 90% of Holder's work, not of its clients, comes from repeat clients. The 2026-12-02 refresh is on 196 of 294 postings, so it says nothing about this seat. The details of the MCC7 site re-sourced. |
| hologram-solutions-engineer-i.md | 163 | H | 42 | 5 | 5 | none | Medium | Most Hologram SIMs hold one profile, not several. The CTO's name removed. Conductor is still in alpha. `demo` moved from Can skip to Less important. |
| honeycomb-forward-deployed-engineer.md | 9 | A | 40 | 7 | 7 | none | Weak | The SVP of Engineering's name removed (3 places). The pay line pointed to a form answer, but the form had no pay question. The C++ question most likely belongs to another company named Honeycomb. |
| inovalon-cloud-operations-engineer.md | 75 | B | 20 | 6 | 6 | none | Weak | A line implied where the owner lives; it now says that report 075 checks the distance. Board count 55. A layoff search was run. S3 storage classes are on the site. |
| keeper-security-technical-implementation-specialist.md | 162 | H | 64 | 8 | 8 | none | Weak | KeeperPAM grew "10x year-over-year", not "since launch". The test report's date is uncertain (Glassdoor's role page says March 2025). Sales leaders' names removed from a source. The pilot rollout text is in `design-live`, not `pm-implement`. |
| kin-insurance-revenue-operations-analyst-ai-agents.md | 70 | C | 40 | 4 | 4 | Three sources not reread | Weak | The Chief Product Officer's name removed. The Regal case study does not say "stress-tested". The onsite report is a 2019 marketing report. The coordinator confirmed the closing date (2027-01-11) and the pay. |
| lattice-gtm-engineer-temporary.md | 178 | H | 44 | 11 | 11 | none | Weak | Three executives' names removed (body and two sources). A line that tied a form answer to a named story removed. AI notetakers "may be used". Pay and remote US added. |
| launchmetrics-customer-success-manager.md | 187 | H | 52 | 2 | 2 | none | Weak | The careers page does describe the leadership interview. The London opening takes only applicants based in the UK. |
| legrand-logistics-analyst.md | 12 | G | 50 | 11 | 11 | none | Weak | 2025 sales rose 9.6% as reported; the 13% leaves out exchange-rate effects. Data center growth of nearly 40% is organic. Dates added to 6 candidate claims. |
| leidos-growth-operations-analyst.md | 53 | F | 40 | 14 | 13 | The Virginia Beach panel date: the summaries disagree (2024 or 2025), so it is marked unclear | Weak | The page now shows "Location: Reston, VA"; the remote header came from a page rule that was removed. The citizenship block reworded and moved below Biggest risk. The sector head's name removed. The joint venture and TSA contract facts corrected. 11 candidate reports, not 8. |
| lone-wolf-customer-success-manager-mls-associations.md | 176 | H | 38 | 7 | 7 | none | Weak | The Chief Customer Officer's and CTO's names removed. The CEO date is 2026-02-17 (Lone Wolf's own release). |
| loudoun-county-data-analyst.md | 41 | F | 32 | 5 | 5 | none | Medium | The crisis center cost about $20.9 million; no source says $16.6 million. The ribbon cutting marked the end of construction, not the opening. The pay target rule corrected. |
| loudoun-county-it-technician.md | 52 | F | 28 | 7 | 7 | none | Weak | The posting closed at 8:20 AM Eastern on 2026-12-21; it had been listed as Continuous. Mixed source counts are no longer presented as county IT reports. A dead source replaced. |
| lumen-software-engineer-ii-ai-native.md | 96 | D | 43 | 9 | 9 | none | Medium | The CTPO's and the prior CTO's names removed. Lumen sends the Vervoe instructions in "additional communication after applying", not in a separate email. Vervoe test lengths fixed. The Virginia pay band added. |
| machinify-migration-discovery-analyst.md | 128 | B | 22 | 4 | 4 | none | Weak | Machinify "may" ask for the camera on or an in-person interview. Two other Dallas jobs are tagged Hybrid. The CTO is the founder, so the name may stay. `oa-ai` moved to More important. |
| maven-clinic-client-success-operations-manager.md | 172 | H | 40 | 6 | 6 | none | Weak | Two executives' names removed. Work Together Days are monthly in 24 of the 33 open Maven postings. |
| meridianlink-implementation-analyst.md | 71 | B | 22 | 3 | 3 | none | Weak | The screening statement is in the application form. MeridianLink One is on the DecisionLender page. A candidate summary labeled. The coordinator shortened a source address that carried an officer's name (card and g2). |
| micron-ai-product-engineer.md | 2 | D | 36 | 6 | 6 | none | Weak | Two officers' names removed. "No product owner title" was wrong; the gap is no product taken through launch. Glassdoor days corrected. The note on what `fab` covers updated. |
| micron-industrial-engineer-new-college-grad.md | 46 | D | 34 | 4 | 4 | none | Medium (borderline) | "Industrial Engineer 2" is now cited to the saved copy. Glassdoor days corrected. `hire-fit` and `oa-start` moved to More important. |
| microsoft-site-procurement-manager.md | 99 | D | 41 | 6 | 6 | The buyout line was kept, because a search supports it | Medium | Three leaders' names and a personal author page removed. The campus list made exact. The IC4 and IC5 bands added. |
| nash-technical-support-specialist.md | 85 | C | 38 | 4 | 4 | none | Weak | Webhooks are tried up to 8 times in all. The docs say nothing about delivery order. The Australian posting is gone. Text on Nash pages aimed at AI tools was ignored. |
| navy-federal-associate-ai-engineer.md | 13 | E | 52 | 13 | 13 | none | Medium | Both end dates are one moment (11:59 PM Eastern on 2027-01-07). 8 candidate reports, not 7. A quote from a page that is gone replaced by the posting's own words. The CIO's name removed. |
| navy-federal-platform-engineer.md | 40 | E | 47 | 8 | 8 | none | Weak | Closure confirmed. The CIO's name removed. The missing-topics line updated (Azure Pipelines, Bicep and AKS are now on the site). The end of support for Ingress NGINX on AKS added. |
| navy-federal-project-manager.md | 54 | E | 40 | 7 | 7 | none | Medium | The "waiting on someone else's work" question has an unclear date (2014 or May 2022). Closure confirmed. "Right after you apply" corrected. |
| navy-federal-technology-product-analyst.md | 86 | E | 48 | 9 | 9 | none | Medium | The last day to apply is 2027-01-05 Eastern, not 2027-01-06. The CIO's name removed. A claim from a page that is gone re-sourced. The missing-topics line updated. |
| nebius-logistics-planning-specialist.md | 97 | G | 66 | 6 | 6 | none | Weak | Location counts made exact: 9 of the 30 jobs located "United States", this one included, have neither a remote office nor a site, and no posting names a Virginia place. The deep dive covers impact, not trade-offs. `oa-ai` and `hire-pay` added. |
| nice-ai-interactions-engineer-cx.md | 65 | D | 35 | 6 | 6 | none | Weak | The Cognigy claim is now cited to the call transcript. The definition of one value fixed. Glassdoor time to hire corrected. |
| nice-product-solution-consultant.md | 184 | D | 33 | 2 | 2 | Indeed's "about two weeks" kept, because no source contradicts it | Weak | "No sale announced by 2026-12-23" added to the Actimize lines. Glassdoor gives 12 days, not 20. |
| oddball-integration-engineer.md | 130 | A | 46 | 7 | 7 | none | Weak | Wording that implied the owner's status removed (card and g1). Three postings for the same CMS team name a separate prime contractor, so the card now asks which contract this role is on. The pay line pointed to a form answer that does not exist. |
| ovhcloud-product-enablement-engineer.md | 28 | A | 36 | 4 | 4 | none | Weak | The US general manager's name removed. The Indeed Canada count is 10 to 14 in different summaries. The 4-week reply comes from the group's FAQ. |
| **Total** | | | **1,614** | **276** | **275** | **1** | 0 Strong, 11 Medium, 31 Weak | |

## Checks the coordinator ran (Less important)

- Freestar (#45): Stagwell's Form 10-Q for the quarter ended 2026-09-30 (filed 2026-10-29, accession 0000876883-26-000033), read in a browser because SEC EDGAR refuses plain downloads.
  - On 2026-10-23 Stagwell bought Publisher First, Inc., doing business as Freestar, for $50.0 million: $30.0 million in 3,442,043 Class A shares and $20.0 million in cash, subject to post-closing adjustments.
  - The sellers can earn up to $60.0 million more if earnings targets are met, plus a share of earnings above those targets, over periods that start on 2027-01-01.
  - The card's figures were right. The index table said 2026-10-26 (the announcement date); fixed to 2026-10-23.
- Kin Insurance (#70): Kin's public Ashby board says "We will accept applications for this position until January 11, 2027". It is remote and full time, published 2026-12-18, and shows pay of $70K to $80K with "Offers Equity". Right as written.
- Navy Federal, both open postings (Oracle job records, read 2026-12-23):
  - Associate AI Engineer (#13), job 34618: the record ends at 04:59 UTC on 2027-01-08, the same moment as 11:59 PM Eastern on 2027-01-07.
  - Technology Product Analyst (#86), job 33203: the record ends at 05:00 UTC on 2027-01-06, which is 12:00 AM Eastern, so the last day to apply is 2027-01-05. This confirms reviewer E's correction.
- Navy Federal, closed postings: jobs 33977 (#40) and 35513 (#54) no longer return a record.
- Hilton (Oracle job records and job pages, read 2026-12-23):
  - Analyst (#68), job 232177: ends at 05:00 UTC on 2027-01-31, which is 12:00 AM Eastern, so the last full day is 2027-01-30.
  - Associate (#92), job 235031: ends at 06:00 UTC on 2027-01-22, which is 1:00 AM Eastern, so the last full day is 2027-01-21.
  - Neither job page shows an end date.
  - The cards and g6 had only the UTC dates; all three files now give the last full day. The researcher summary's closing-date line is corrected the same way.
- MeridianLink (#71): source 15's address carried a new officer's name. It now gives the release number only, in the card and in g2.
- Spot checks of the reviewers' key claims, all confirmed:
  - Oddball: 21 postings, all with the citizenship line; 3 name "the prime".
  - ElevenLabs: the posting's location text; the application page's limit ("two applications within 90 days, for any job" and no reapplying to the same job within 6 months); the Kotoba post ("The acquisition closed on Dec. 17, 2026").
  - Loudoun: IT Technician closed 12/21/2026 at 8:20 AM Eastern; Data Analyst still Continuous.
  - Leidos: "Location: Reston, VA" and "Remote Type: Yes, 10%", "Clearance: None"; Workday still takes applications.
  - Holder: 196 of 294 postings share the 2026-12-02 13:11:12 update time.
  - Nebius: 316 jobs, 18 located "Remote - United States", 30 located "United States" (9 of them with only that office), none naming a Virginia place.
  - Freestar: the posting's SQL wording.
  - Exiger: 25 of 49 postings with citizenship or clearance wording.
  - Fieldguide: HTTP 404.
  - Maven: monthly Work Together Days in 24 of 33 postings.
  - Keeper: the remote line.
  - Lumen: the FAQ wording.
  - NICE: no signed Actimize sale.
  - Site: the terms the reviewers cited (Bicep, Azure Pipelines, AKS node pools, managed Prometheus and Grafana in `azure`; drains and PodDisruptionBudgets in `k8s`; golden records and lineage in `pm-techbasics`; OpenLineage in `pipes`; Unity Catalog in `warehouse`; small-count suppression in `gov`; the Procore change event in `changes`; the card reader paragraph in `it-desk`; no Dynatrace anywhere).
- Tracker coverage (rechecked about 16:55):
  - 68 tracker rows have an employer that sorts from ElevenLabs to Oddball.
  - All 42 Applied rows have a card, and each card's tracker number matches its index row. None of the rows is Assessment or Interview.
  - The other 26 rows (6 SKIP, 20 Evaluated) match the index list.
  - The reviewers checked each card's job against its row (title, location, pay, open or closed); the mismatches are listed below.
- Practice site, served with `ANSWERS_FILE` in a scratch folder outside the repository (`node serve.js 8438`):
  - All 183 subject ids that the cards and the index link to opened a real subject page; a made-up id showed "There is no such subject".
  - All 17 study sheets the cards link to opened.
  - No console or server errors.
- Static checks: every subject and job id is valid, every study list runs More important, then Less important, then Can skip, and there are no em or en dashes.
  - Before the review, 5 cards listed a Can skip item: `demo` on Hologram, and `code-puzzle` on both Hilton cards, Holder and Legrand. Reviewers G and H rechecked them against the rule that a lack of reports is not evidence.
  - `demo` (Hologram) and `code-puzzle` (Hilton Associate) moved to Less important.
  - `code-puzzle` stays Can skip on the Hilton Analyst, Holder and Legrand cards. Each card now gives the evidence: the reports describe what those technical rounds test, and none is an algorithm puzzle.

## Owner flags, soonest first (More important)

1. **Now to about 2026-12-25: Lumen (#96).** If Lumen assigns the Vervoe test, its FAQ says to finish it as soon as possible and "at latest within 3 days" of the application to stay in consideration. You applied on 2026-12-22. The instructions come in "additional communication after applying", so check your email, spam folder included.
2. **Any day: Hilton Analyst (#68).** The process may open with a one-way recorded video. Several older reports give about 3 days to finish it and one gives 7, so record it within 3 days of the link [candidate reports only].
3. **About 2026-12-24 to 2027-01-04 [inferred]: Loudoun County IT Technician (#52).** The posting closed at 8:20 AM Eastern on 2026-12-21. HR screens within about 3 days of a close, and the hiring manager review can take up to two weeks. The pay range ($59,418.63 to $101,011.68) is open, so a start below $80,000 is possible.
4. **Early January 2027 [inferred]: Fairfax County (#20).** It closed 2026-12-18, and the review takes about 10 business days. A referral does not guarantee an interview.
   - Pay normally starts at the minimum, $76,983.71, which is below your $80,000 floor. It can go up to about the midpoint ($105,853) with a reason.
   - At an offer, ask HR whether the COVID-19 vaccination rule in the December 2024 applicant guide still applies.
5. **2027-01-04: Evio Associate (#49) closes.** Applications are reviewed in the first week of January. Real mail comes only from @evio.com, and Evio never holds text-only interviews.
6. **2027-01-05, end of day Eastern: Navy Federal Technology Product Analyst (#86).** This is the last day to apply, one day earlier than the tracker says. You have applied, so it matters only for anything more you send.
7. **2027-01-07, 11:59 PM Eastern: Navy Federal Associate AI Engineer (#13) ends.**
8. **2027-01-11: Kin Insurance (#70) closes.** Pay is $70K to $80K plus equity, so the top equals your floor. Ask what the skills assessment is.
9. **About 2027-01-15: OVHcloud US (#28) reply window.** The group's FAQ promises an answer within 4 weeks at the latest; it does not say whether OVHcloud US follows it.
10. **2027-01-21, last full day (the posting ends at 1:00 AM Eastern on 2027-01-22): Hilton Associate (#92).** The text asks for on-site work at headquarters, while the job record says Hybrid. Pay is $57,500 to $80,000, so the top equals your floor.
11. **2027-01-30, last full day (the posting ends at midnight Eastern, the start of 2027-01-31): Hilton Analyst (#68).** Pay is $67,500 to $95,000. It is an entry-level job (1 year minimum), so expect questions about being over-qualified.
12. **No date; settle at the first call:**
    - Machinify (#128): the job data says on site in Dallas, TX. The tracker note says to withdraw if on-site work is required.
    - Nebius (#97): the location is just "United States", with no remote tag. Pay is $30 to $40 an hour (about $62,400 to $83,200 a year), which fits your pay rule. No AI tools in screens, interviews or take-homes unless stated, or you may be removed from the process.
    - Oddball (#130): ask whether a background investigation is needed and at what risk level, whether US citizenship is required, and whether there is a minimum period of US residency. Also ask which contract the role is on, since three postings for the team name a separate prime contractor.
    - Exiger (#80): ask whether any account in the portfolio is a government account or needs US citizenship for data access.
    - Keeper (#162): a timed cognitive test of about 50 questions may follow the HR screen, and a fail may remove you from every Keeper opening [candidate reports only]. That rests on one report, dated March 2025 by Glassdoor's role page and possibly older. No Keeper page names a test.
    - NICE (#184): NICE is selling Actimize, the unit this job sits in. Brookfield was reported in exclusive talks at about $2 billion (2026-09-23), NICE gave no update on 2026-11-04, and no sale had been announced by 2026-12-23. NICE also announced cuts of about 5% of its staff, about 500 people by press reports.
    - Level questions:
      - Inovalon (#75): the body says "Senior Software Reliability Engineer"; people within 40 miles of an office work there on Tuesdays and Wednesdays.
      - EverHealth (#106): asks 5 to 7 years at a "mid to Sr. level".
      - Microsoft (#99): two levels, IC4 at $97,600 to $188,400 and IC5 at $116,900 to $203,600. Most of the IC5 range is above $150,000. You must live within 50 miles of the hub office.
      - Micron New College Grad (#46): no graduation window is stated, so ask about eligibility first.
      - Navy Federal (#86): typically 5 to 8 years, and the grade can move either way.
      - Leidos (#53): 4 to 8 years.
      - Maven (#172): 5 or more years.
    - Location and travel:
      - Leidos (#53): Reston, VA, "Remote Type: Yes, 10%"; ask what the 10% means.
      - Evolv (#137): travel of 25 to 30% with some nights, weekends and holidays; remote, ideally near Chicago or Atlanta.
      - Nash (#85): the Eastern time zone is required; shifts run Friday to Tuesday.
      - Lone Wolf (#176): travel up to 20%.
      - Legrand (#12): travel up to 25%; no pay posted.
      - Ethicrithm (#98): about 5% travel in the US and Canada without visas or other documents that take processing time; pay unknown.
      - Maven (#172): Work Together Days, monthly in most postings.
      - Launchmetrics (#187): a talent pool; the London opening is for the UK only.
      - Lattice (#178): a six-month contract at $68 to $75 an hour.
      - ElevenLabs (#79): New York or San Francisco preferred, regular travel, and at most 2 applications in 90 days.
    - Postings:
      - Holder (#16): first published 2026-07-15, and its refresh was board-wide. Ask if it is open; the Cost Engineer posting in Bristow, VA and the Project Controls - Engineer posting in Culpeper are alternatives. No pay is posted.
      - Micron AI Product Engineer (#2): 97 days old.
      - Fieldguide (#37): gone.
      - Navy Federal Platform Engineer (#40, closed 2026-12-22) and Project Manager (#54, closed 2026-12-21).

## Problems found outside the cards (Less important)

### Tracker, reports and drafts (for the owner; not edited)

- Row 86 says "closes 2027-01-06"; the last day is 2027-01-05 Eastern.
  - The same date is in report 086, jds/086, application draft 086 and `research_notes/job-search-2026-12-22/REPORT.md`.
  - The row's "3 days on site" reads as your form answer; the posting gives no number of office days.
- Row 52 says "closes Continuous"; the posting closed on 2026-12-21 at 8:20 AM Eastern.
- Row 130's note ("withdraw if this one does") implies your status in a public file; a neutral note would say "ask first, see the card". Its date column (2026-12-22) also differs from the note (applied 2026-12-23).
- Row 106's note holds your salary answer.
- Rows 12 (Legrand) and 16 (Holder) still use a $90,000 floor; your floor is now $80,000.
- Row 92 says "McLean VA on-site"; the job record says Hybrid, while the text asks for on-site work at headquarters.
- Row 40 says "hybrid Vienna VA"; the posting listed Vienna or Pensacola.
- Row 2 says the posting is 89 days old; on 2026-12-23 it is 97.
- Row 99 gives only the IC4 band; the posting also has IC5 ($116,900 to $203,600).
- Rows 128 and 137: the date column differs from the applied date in the notes.
- Report 186 line 9 states your work authorization status, and line 17 holds the AWS form answer.
- Report 075 holds your town, the distance and form answers. Report 099 names your town. Report 049 line 112 holds a salary form answer.
- Report 071 still calls MeridianLink public; it has been private since 2025-10-24.
- Report 053 (line 12) and jds/053 (line 7) say the page header reads "Remote, United States"; the page now shows "Location: Reston, VA".
- The Freestar application draft gives two different salary ranges; confirm which one was sent.
- Earlier commits still contain what this review removed: staff names, the Evio form answer, the Fairfax Power BI supplemental answer in g5 and the Oddball status wording. AGENTS.md forbids force-pushing, so whether that matters is your decision.

### Practice site

At first this review edited none of these. Later on 2026-12-23 the parent session asked it to fix the items marked "Fixed" below, which was done by about 18:30 Eastern. It sent the `industry-ad.js`, `industry-fin.js` and `oa-sources.js` items to the industry and online tests reviews. `node tools/subject-picks.js` and `node check-data.js` ran clean afterward ("No problems found"), and each fix was read back on the served site.

- `site/data/paths.js` line 300 says "Twilio and Navy Federal ban AI in live rounds". Navy Federal's guide says "Avoid using AI tools or other external assistance". The online tests review owns this line.
- `site/data/interview/hire-topics-2.js` (subject `hire-auth`) and `site/data/interview/industry-gov.js` suggest lines in your voice that state your status. This needs your decision.
- Sent to the industry review: `site/data/interview/industry-ad.js`, source `ad_stagwell`: "filing date not shown"; the 10-Q was filed 2026-10-29.
- Sent to the online tests review: `site/data/interview/oa-sources.js` cites a Vervoe FAQ page that now returns 404.
- Sent to the industry review: `site/data/interview/industry-fin.js` dates the end of Navy Federal's CFPB order June 30, 2025; the CFPB's page says July 1, 2025.
- `fab` reads the guide section `pm-fab`, whose summary says "Can skip for most program jobs" and whose front-end outline is tagged skip. The Micron Industrial Engineer card lists `fab` as More important. Fixed: the 9 blocks now say More important (Tool qualification and single-path operations, Cycle time and x-factor, Effect of a second qualified tool, Equipment states (SEMI E10)) or Less important (the other 5), and the summary line says the section is for jobs at a chip fab. The role `pm` still tags the whole topic Can skip for other program jobs. The note on the industrial engineer sheet in `paths.js` that explained the old tags was rewritten to match.
- `pm-implement` has no text on rolling out in steps; that text is in `design-live` and `ai-biz`. Not fixed: it was not on the parent session's list.
- `site/data/paths.js` line 88 (it-gov panel round) and `site/data/guide/dc-tech.js` line 140 say county panels score answers against set answers. That is OPM's definition of a structured interview; no county page says it. Fixed in both: the counties do not publish their questions or how they score, so prepare as for a structured interview. Fixed the same claim in `analyst.js` too ("a structured panel" for Fairfax, and "Fairfax County and Recidiviz use structured questions"; Recidiviz's own page says structured questions, Fairfax's does not). Dated corrections were added to the research note behind the sheet, `research_notes/Support infra prep verification/datacenter-it.md`. Left alone: `analytics-topics-4.js` (`rd-gov`), which cites OPM for government interviews in general.
- `site/data/paths.js` line 249 says Fairfax asks every candidate the same questions; Fairfax's pages say only that a panel of three or more people interviews. Another session had already fixed this by 17:18. This review added "usually", as Fairfax's page has it, and checked the new sentence on Virginia's state agencies against DHRM Policy 2.10, which says "A set of interview questions must be developed and asked of each applicant".
- `site/data/interview/industry-gov.js` (`gov_ldnit_job`): the source title still reads as an open posting; it closed 2026-12-21. Fixed: the title now adds "closed December 21, 2026", here and in the source table of `research/41-industry-knowledge-2026-12-23.md`.
- `site/data/guide/dc-capacity.js` (`rounds-dc`): says Legrand has "No stages published"; Legrand's Prepare your interview page lists an HR interview and a manager interview. Fixed: the row now gives the shortlist by HR, the HR interview and the manager interview, and says each business unit and country runs its own hiring (page reread 2026-12-23). The summary box now says Agilent and Legrand publish their steps in brief.
- `site/data/guide/analyst.js` (`rounds-analyst`): the Hilton video entry could add the window of about 3 days and the 3 to 8 questions. Fixed: the Hilton row now adds that reports for other Hilton jobs, mostly from 2016, give 3 to 8 questions and about 3 days to finish (one gives 7).
- `site/data/interview/industry-dc.js`: Legrand's data center growth of close to 40% is organic. Fixed: the sentence now says "not counting acquisitions or currency changes". Legrand's release reads "organic growth in data centers of close to +40%". The same sentence in `research_notes/Industry knowledge for interviews/cloud-datacenter.md` was fixed too.
- `site/data/grep1.txt` is an empty stray file committed by the sync (8aac32c). Fixed: deleted (it was empty, and nothing referred to it).
- The start page files the Navy Federal Technology Product Analyst under the Data analyst sheet; its duties fit the Data engineer sheet, which the card links.
- Topics still missing from the site are listed in the index ("Missing site topics").

### Between the card sets

In case-sensitive order, Elastic (#10) and Eaton (#25) sort after ELLKAY and before ElevenLabs, so neither index lists them. Both are Evaluated (Consider), not applied to, so neither needs a card.

## What could not be checked (Less important)

- Glassdoor refuses direct reads, so every Glassdoor claim in all 42 cards rests on search summaries. Some summaries disagree on dates or on which review is which; the cards say so where it matters.
- Pages that refused or failed:
  - GovConWire (403), VEDP (403), Data Center Map (429), Indeed Canada (403), Remote Rocketship (bot check) and TechPrep and Taro (rate limits);
  - the Palantir Learn FAQ (403), Hilton's 2019 CEO page (404) and the Loudoun Camp Guide (404);
  - the HHS personnel security handbook that CMS cites;
  - the Nasdaq copy of Legrand's 2025 results (the AMF copy was read instead).
- Which firm holds the prime contract for Oddball's CMS claims team.
- Whether any application received a test link. Only your email or the candidate portals show that.
- Whether Fairfax still applies its COVID-19 vaccination rule.
- When the second phase of Loudoun's crisis center opens.
- Where the Nebius job is based, and whether Holder's seat is open; only the recruiters know.

Sources for the NICE item (news, read as search summaries on 2026-12-23): calcalistech.com/ctechnews/article/iazqvedg2; heart.co.uk/news/uk-world/brookfield-in-talks-to-buy-financial-crime-sp/; inforcapital.com/news/report-nice-in-talks-to-sell-actimize-to-canadian-fund-brookfield-for-about-2-billion/; scanx.trade/stock-market-news/companies/brookfield-advanced-talks-buy-actimize-nice-2-billion/51705400.
