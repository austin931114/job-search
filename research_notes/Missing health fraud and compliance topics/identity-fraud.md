# Identity fraud: what it looks like, the checks and case review

Working note of the writer with the key `identity-fraud`, 2026-12-23. The draft is `identity-fraud.json` in the coordinator's scratch folder (`drafts/`); the coordinator renders it into the site. Subject: `id-fraud`, "Identity fraud: what it looks like, the checks and case review".

## What I wrote

| Section id | Title | Tier | Tags by role |
|---|---|---|---|
| ghr-fraud-types | Identity fraud types: how each shows up in an application | More important | analyst More important, support Less important |
| ghr-id-checks | Identity checks in an online application, and step-up verification | More important | analyst More important, data-ai More important, support Less important |
| ghr-fraud-review | Fraud case review, confirmed fraud and label quality | More important | analyst More important, data-ai More important |

- Questions: ghr-39 to ghr-47, three per section. Ids ghr-48 to ghr-52 are unused.
- Terms (15; none existed before, checked against the full term list): first-party-fraud, bust-out, third-party-fraud, application-fraud, rate-evasion (local), step-up-verification, document-verification, liveness-check (local), device-intelligence, velocity-check, ecbsv, ofac-sdn-list, sanctions-screening, first-payment-default, fraud-label (local).

## Why each section has its tags

All the evidence comes from the cards in `career-data/interview-prep/` and the postings they cite. None of these postings had closed as of 2026-12-23.

- **ghr-fraud-types.** More important for analyst: SentiLink, Fraud Intelligence Analyst, Insurance (#135). The posting's first duty is "Investigate and label fraud cases at scale" (posting read through SentiLink's job board API on 2026-12-23), and the card's hiring manager round (More important) lists telling a synthetic identity from a real thin-file person as a likely question, inferred from the posting. Affirm, Analyst, Risk and Analytics (#87): the card's hiring manager round (More important) lists synthetic identity, account takeover and first-party fraud against credit loss as likely questions, inferred from the posting. Socure, Data Scientist II, Client Analysis (#77) adds only Less important: the posting strongly prefers fraud and identity experience, but no round is known to test the kinds of fraud. Support is Less important through Sardine, IT Helpdesk Technician (#168): device and behavior signals are Sardine's product, and no round is known to test them.
- **ghr-id-checks.** More important for analyst through Affirm (#87): the card lists step-up verification among the hiring manager's likely questions, a SQL funnel from application to identity check to approval to loan, and an A/B test of a new identity verification step in the case and take-home round, all inferred from the posting. More important for data-ai through BJAK, Applied AI Engineer (#62): the card's technical interview (More important) lists "Design an onboarding or KYC review agent" first among its likely questions, inferred from the posting, and the card's missing list names sanctions screening. The agent's tools are these checks. Socure (#77) is Less important (document verification is its product, and its card lists it as missing, but no round is known to test it). Support is Less important through Sardine (#168), as in the first section; I added support here because device intelligence is explained in this section.
- **ghr-fraud-review.** More important for analyst through SentiLink (#135): labeling is the posting's first duty, the card's take-home (More important) likely asks for labels with one-line reasons, inferred from the posting, and SentiLink's posting for a Head of Fraud Intelligence (published 2026-11-10) asks for "sampling methodologies" to improve labeling accuracy and consistency. Affirm (#87) adds More important: the card's missing list names "How a lender confirms fraud and counts the loss", and the hiring manager round lists first-party fraud against credit loss. More important for data-ai through BJAK (#62): the same technical round question, a KYC review agent with guardrails and a person who takes the hard cases. Capital One, Associate Data Scientist, US Card (#42) is Less important only: its posting names fraud prevention across the card lifecycle, and no round is known to test case review.
- Not added: BJAK, Applied AI Engineer, AI Finance Agent (#76) covers claims, renewals and payments, so the insurance claims part of the first section could be Less important for it; it was not in my brief, so I left the roles as they are. Kin (#70) is a revenue operations role whose card does not mention fraud.

## Why each question has its tags

- ghr-39 (which kind of fraud, from an exhibit), ghr-40 (an SSN issued in adulthood, a trap) and ghr-41 (rate evasion): analyst More important, from SentiLink #135 (labeling kinds of fraud, insurance focus).
- ghr-42 (eCBSV fee per check, a calculation): analyst More important. SentiLink sells eCBSV checks and the Affirm card's funnel practice needs the cost of each step.
- ghr-43 (what an eCBSV match proves): analyst More important (SentiLink, Affirm) and data-ai More important (BJAK's KYC agent must know what each tool proves).
- ghr-44 (first step on a sanctions alert): data-ai More important (BJAK), analyst Less important (Socure sells watchlist screening; no round known).
- ghr-45 (label sample and its interval, a calculation) and ghr-46 (charge-off timing and where the loss is booked): analyst More important (SentiLink labeling quality; Affirm's confirmed fraud against credit loss).
- ghr-47 (what a KYC agent may do alone): data-ai More important (BJAK).

## Why each term has its tags

- analyst More important (SentiLink #135, Affirm #87): first-party-fraud, bust-out, third-party-fraud, application-fraud, rate-evasion, velocity-check, first-payment-default, fraud-label.
- analyst and data-ai More important (Affirm #87, BJAK #62): step-up-verification, document-verification, liveness-check.
- ecbsv: analyst More important (SentiLink sells it), data-ai Less important (a US data check that a KYC agent may call; no round known to ask about it).
- ofac-sdn-list and sanctions-screening: data-ai More important (BJAK), analyst Less important (Socure sells watchlist screening).
- device-intelligence: analyst Less important and support Less important (Sardine's product; SentiLink's report names IP and phone signals, but no round is known to test device data).
- Local cards: rate-evasion (the brief asked for it; "garaging address" is also a match word), fraud-label ("confirmed fraud" appears in the fin-lend table), and liveness-check, because the Kubernetes texts devops#probes and devops#crash say "liveness check" in the other sense.
- Match words avoid common words. velocity-check matches only "velocity check" and "velocity rule" (and their plurals), because the Scrum card `velocity` already takes the bare word.

## Sources read

All opened on 2026-12-23 unless a date says otherwise. Employer and vendor figures are their own claims and are marked that way in the texts.

Laws, regulators and standards:
- eCFR, Title 31, section 1020.220, customer identification programs for banks, https://www.ecfr.gov/current/title-31/section-1020.220 (read through the eCFR versioner API as of 2026-12-01; last amended 85 FR 57138, 2020-09-16). Supports: name, date of birth, address and ID number collected before opening; verification "within a reasonable time after the account is opened" by documents, other methods or both; the reasonable belief standard; procedures for when not to open, use while verifying, closing and filing a suspicious activity report; records kept 5 years after closing (identifying data) and 5 years after the record is made (methods, results, and the resolution of each substantive discrepancy).
- eCFR, Title 31, section 1020.320, suspicious activity reports by banks, https://www.ecfr.gov/current/title-31/section-1020.320 (as of 2026-12-01). Supports: filing no later than 30 calendar days after initial detection, up to 60 if no suspect is identified; the $5,000 threshold; records kept 5 years.
- eCFR, Title 31, section 1020.210, https://www.ecfr.gov/current/title-31/section-1020.210 (as of 2026-12-01). Read for context (customer due diligence in the program); not used in the texts.
- eCFR, Title 16, section 681.1, the Red Flags Rule, https://www.ecfr.gov/current/title-16/section-681.1 (as of 2026-12-01). Supports: a written Identity Theft Prevention Program for covered accounts, at opening and on existing accounts.
- eCFR, Title 31, sections 501.601, 501.603 and 501.604, https://www.ecfr.gov/current/title-31/section-501.603 and https://www.ecfr.gov/current/title-31/section-501.604. Supports: blocked property and rejected transactions reported within 10 business days; records kept 10 years.
- Federal Register, OFAC interim final rule, 2024-09-13, https://www.federalregister.gov/documents/2024/09/13/2024-20674/reporting-procedures-and-penalties, and final rule, 2025-03-21, https://www.federalregister.gov/documents/2025/03/21/2025-04864/reporting-procedures-and-penalties-regulations. Supports: the 10-year record rule, in force since 2025-03-12.
- OFAC FAQ 5, https://ofac.treasury.gov/faqs/5 (updated 2026-09-09). Supports: the six steps for a possible match, many alerts are false positives, OFAC does not confirm potential matches or false positives, block or reject, report within 10 business days, the 50 Percent Rule.
- OFAC FAQ 18, https://ofac.treasury.gov/faqs/18 (2002-09-10). Supports: who is on the SDN list; assets blocked; US persons generally prohibited from dealing with them.
- OFAC Sanctions List Search FAQs, https://ofac.treasury.gov/faqs/topic/1636. Supports: fuzzy logic on names only, Jaro-Winkler and Soundex, scores to 100, no recommended threshold, exact matching of ID numbers, the web tool is not for automated screening.
- OFAC, A Framework for OFAC Compliance Commitments, https://ofac.treasury.gov/media/16331/download?inline (2019-05-02). Supports: tools calibrated to risk and tested; screening software faults, such as missed alternative spellings (Habana and Havana), among root causes of violations.
- SSA, eCBSV fee notice, Federal Register 2025-05905, https://www.govinfo.gov/content/pkg/FR-2025-04-07/html/2025-05905.htm (2025-04-07). Supports: the 12 annual tiers and fees; written consent with a wet or electronic signature; permitted entities.
- SSA, information collection notice, Federal Register 2026-05600, https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05600.htm (2026-03-23). Supports: tiers kept for fiscal year 2026; 21 participating entities; a yes or no answer with a death indicator; does not authenticate the number holder; the proposed detail on which element does not match; consent kept 5 years.
- SSA POMS RM 10201.050, https://secure.ssa.gov/apps10/poms.nsf/lnx/0110201050 (effective 2011-06-23). Supports: all SSNs assigned at random since June 25, 2011; area numbers no longer allocated to states.
- NIST SP 800-63A-4, https://pages.nist.gov/800-63-4/sp800-63a.html (final in August 2025), and NIST's blog of 2025-08-01, https://www.nist.gov/blogs/cybersecurity-insights/lets-get-digital-updated-digital-identity-guidelines-are-here. Supports: presentation attack and injection controls; false match and false non-match limits; demographic limit; knowledge-based verification not for identity verification; confirmation code length and lifetimes; fraud checks to consider (SIM swap, device and account tenure, device fingerprinting).
- FinCEN alert FIN-2024-Alert004 on deepfake media, https://www.fincen.gov/system/files/shared/FinCEN-Alert-DeepFakes-Alert508FINAL.pdf (2024-11-13). Supports: the red flags (third-party webcam plugin, device or location data that does not fit the ID, inconsistent documents) and live verification checks as a best practice.
- FinCEN news release on section 314(b) and fraud, https://www.fincen.gov/news/news-releases/fincen-issues-guidance-help-financial-institutions-eliminate-fraud-through (2026-06-12). Supports: updated guidance on sharing information about suspected fraud under section 314(b); registration with FinCEN.
- Federal Reserve SR 26-6, https://www.federalreserve.gov/supervisionreg/srletters/SR2606.htm (2026-09-08). Supports: interagency FAQs say verifiable digital credentials such as state mobile driver's licenses may be used to verify identity under the identity rule. I read the letter, not the FAQ attachment.
- FFIEC Uniform Retail Credit Classification and Account Management Policy, https://www.federalreserve.gov/frrs/guidance/uniform-retail-credit-classification-and-account-management-policy.htm (2000-06-12). Supports: 120 days past due for closed-end loans, 180 for open-end; fraudulent loans within 90 days of discovery or those time frames, whichever is shorter.
- OCC Comptroller's Handbook, Credit Card Lending, Version 2.0, https://www.occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/credit-card-lending/pub-ch-credit-card.pdf (April 2021; file modified March 2025). Pages 51 to 53 support: charge-off 90 days after discovery or at 180 days delinquent, whichever is sooner; fraud by someone other than the cardholder to other noninterest expense and fraud by the cardholder to the allowance; synthetic fraud and bust-out; no uniform definition; stand-ins such as early payment default and failed right-party contact, which give false positives; examiners review first-party against third-party classification. Page 53 lists first and early payment defaults among the trends examiners review.
- OCC Comptroller's Handbook, Retail Lending, Version 2.0, https://www.occ.treas.gov/publications-and-resources/publications/comptrollers-handbook/files/retail-lending/pub-ch-retail-lending.pdf (October 2021; file modified March 2025). Supports: fraud well defined and kept apart from credit losses; fraud losses as operating expenses rather than allowance charges; charge-off within 90 days of discovery; accounts returned to their earlier delinquency status when the investigation negates fraud.
- New York DFS, Completing the Rate Evasion Form in the Annual SIU Report, https://www.dfs.ny.gov/apps_and_licensing/insurance_companies/fraud_reporting_and_information/rate_evasion_form_instruct. Supports: insurers report insureds who misrepresent where vehicles are garaged or driven to get lower premiums, and the premium lost; due February 15.
- New Jersey DOBI, Bureau of Fraud Deterrence enforcement activity 2026, https://www.nj.gov/dobi/division_insurance/bfd/enforcement2026.html. Supports: the order of 2026-08-04 ($3,500, a loss time moved to after the coverage was bought) and the order of 2026-08-12 ($2,500, a New Jersey garaging address for a car kept mainly in Massachusetts), checked in the raw page. A rough keyword count over the page's 286 orders found about 48 naming an undisclosed licensed resident or regular driver, about 36 a garaging address and about 90 a claim; these counts are not exact and are not used in the site texts. No names of the people in the orders are used.

Employers and vendors:
- SentiLink, The SentiLink Fraud Report, 1H 2026, https://insight.sentilink.com/hubfs/Collateral/SentiLink_Fraud_Report_1H_2026.pdf (file date 2026-08-17). Supports: mean rates 6.12% identity theft, 0.62% synthetic, 2.00% first-party; more than 170 million applications; rates are high-risk attempts, mostly stopped; top identity theft signals (20.8%, 19.8%, 11.7%, 6.6%, 6.4%) and synthetic signals (75.1% and others); 93% first-party synthetic; definitions; residential proxies; no extra identity theft risk with ITINs.
- SentiLink, First-party fraud: what is it and how do you stop it?, https://www.sentilink.com/resources/blog/first-party-fraud-what-is-it-and-how-do-you-stop-it (byline 2026-09-14). Supports: bust-out, credit washing, loan stacking, piggybacking; 2.89% of funded accounts, about 5 to 1, 72% of preventable identity fraud losses, from retro studies with more than a dozen companies.
- SentiLink, What a fraud factory looks like, https://www.sentilink.com/resources/blog/what-a-fraud-factory-looks-like (byline 2026-09-14), and A Single Mailbox Address. 490 Fraud Applications., https://www.sentilink.com/resources/whitepapers/mail-scam. Support: the Burbank case (more than 490 applications from August 2024 to March 2026, about 200 identities, about 70 mailboxes, a burst of 115 in March 2025, 10 comparison stores and 1.8 times the busiest, 54% assumed identity abuse by the model and 66% after manual review against about 1% in the control group, no record of postal registration, returned test packages).
- SentiLink postings on its job board (API https://api.ashbyhq.com/posting-api/job-board/sentilink): Fraud Intelligence Analyst, Insurance (published 2026-12-12), https://jobs.ashbyhq.com/sentilink/8e9e2ec4-419f-4519-8b6d-314c825d3cb0, and Head of Fraud Intelligence (published 2026-11-10), https://jobs.ashbyhq.com/sentilink/3aa87c92-1dfa-4959-ad79-c87ec55f4b4c. Support: the analyst's duties; labeling metrics and sampling-based quality assurance.
- Socure, Insurance identity verification, https://www.socure.com/blog/insurance-identity-verification-the-carriers-defense-against-application-fraud (2026-06-25, updated 2026-12-18). Supports: policies bought with stolen or synthetic identities feed staged auto claims or false life payouts; checks at onboarding and again at policy changes, servicing and claims. It does not cover rate evasion, which comes from the New York and New Jersey pages.
- Socure, Pricing, https://www.socure.com/pricing (last updated 2026-12-12). Supports: $0.80, $0.90, $1.00 and $1.30 bundles; prefill from a name and phone number.
- Twilio, Verify pricing, https://www.twilio.com/en-us/verify/pricing (as of December 2026). Supports: $0.05 per successful verification plus $0.0083 per US SMS.
- Sardine, Device intelligence, https://www.sardine.ai/device-intelligence. Supports: remote access tools, bots, proxies and VPNs, location, IP and operating system mismatches; 8.8 billion or more profiled devices.
- Affirm, Vital detail helps Affirm combat fraud, approve more buyers, https://www.affirm.com/business/blog/vital-detail-helps-affirm-combat-fraud-approve-more-buyers (undated; its sources are from 2019). Supports: identity verification in two parts (the identity is real; the applicant is who they claim to be); the last four SSN digits support a quick credit check and the identity program.
- Stripe Identity's $1.50 per ID and selfie check comes from the existing note `research_notes/Industry knowledge for interviews/fintech-lending-identity.md` (opened 2026-12-23 by that writer).

Read but not used: the FTC Consumer Sentinel Data Book 2024 (March 2025); no 2025 Data Book could be found, and the site already uses the FTC testimony of 2026-03-25.

Web budget: about 10 web searches for this key in all, plus direct fetches of known addresses.

## Numbers checked

Recomputed with Python on 2026-12-23:
- 100,000 applications at SentiLink's mean rates: 6,120, 620 and 2,000; total 8,740 (8.74%).
- Burbank burst: 115 of 490 is 23.5%, "nearly a quarter".
- eCBSV: $5,100 / 10,000 = $0.51; $3,206,250 / 10 million = $0.32. Question ghr-42: $907,500 / 1.2 million = $0.756; wrong options $907,500 / 2.5 million = $0.363, $470,000 / 1 million = $0.47, $1,765,500 / 1.2 million = $1.471.
- Step-up example: everyone $80,000, 19,800 good lost, 900 fraud stopped; flagged 5%: 600 fraud and 4,400 good flagged, $4,000, 880 lost, 540 stopped; differences 360, 18,920 and $76,000; 18,920 / 360 = 52.6, "about 53". Twilio: $0.0583 per code, $291.50 for 5,000, "about $292".
- Label sample: 6 / 200 = 3.0%, Wilson 95% interval 1.38% to 6.39%; times 12,000 gives 166 to 767, written "about 170 to 770"; 4 / 40 gives 3.96% to 23.05%; 2 / 160 gives 0.34% to 4.44%; sample size for plus or minus 2 points at 3%: 1.96² × 0.03 × 0.97 / 0.02² = 279.5.
- Charge-off: discovery at 40 days past due plus 90 days is 130 days past due, later than the 120-day closed-end limit, so 120 applies.

## What I left out, and why

- Score band tables, KS and Gini, precision at a cutoff and retro studies: the `fraud-score` writer's sections. I link "Score band tables and precision at a cutoff" and "Retro studies: testing a score on a client's past applications" by title.
- Payment routing, 3-D Secure and chargebacks: not in my brief.
- Customer due diligence and beneficial ownership, and FinCEN's proposal of 2026-11-17: program detail beyond identity checks in an application.
- FinCEN's identity study of 2026-12-18: already on the site (industry#fin-new and question cr-18).
- The FFIEC BSA/AML manual on the identity rule's list comparison: the page returned 403, so the texts do not say whether any list has been designated for that step.
- The SR 26-6 FAQ attachment: not read, so the texts say only what the cover letter says.
- SentiLink's synthetic share in the Burbank case: the white paper says about 24% and the blog post about 28%, so I used neither.
- Drop-off rates for document checks: no primary source found; the worked example labels its rates as assumptions.
- How an insurer's special investigations unit works a claim, and industry bodies such as NICB: no posting asks for it; the section covers the kinds and where the checks sit.
- Term cards for KYC, Customer Identification Program, account takeover and suspicious activity report: none exist, and they were not on my list. The coordinator may want them.

## Errors and issues found in existing site texts

1. Wrong fact, address `industry#fin-rules`, the row "Customer identification and KYC (know your customer)" (`site/data/interview/industry-fin.js`, line 257): "Before opening an account, a bank collects and verifies a name, date of birth, address and ID number." The bank rule asks for the information before opening, but verification "within a reasonable time after the account is opened" (31 CFR 1020.220(a)(2)(ii), eCFR as of 2026-12-01). The same wording is in `research_notes/Industry knowledge for interviews/fintech-lending-identity.md`, line 519 ("collect a name, date of birth, address and ID number and verify them before opening an account"). Not fixed.
2. Term cards that send common words to the wrong card (not wrong facts, but misleading links):
   - `incoterms` (`site/data/t/products.js`) is not local and matches "CIP" and "CFR", so every regulation citation such as "29 CFR 1910.333" (pm-dcbuild), "45 CFR 164.514" (ana-gov), "22 CFR part 120" (dcc-proc), "49 CFR 387.307" (dcc-freight), "45 CFR 160.103" (psk-health) and the one in question ba-04 links to Incoterms. Making it local to its topic would fix all of them. My texts avoid both words.
   - `a-record` (networking) is not local, and its match "A record" also matches "a record" because the first letter is matched in either case, so any "a record of ..." in prose links to DNS A records.
   - `velocity` (`site/data/t/delivery.js`, Scrum) is not local and takes every bare "velocity".
   - `proxy` (networking) is not local, so "proxy" in the sense of a stand-in measure links to network proxies.
   - Also not local: `reporting-discrepancy` matches "discrepancy", `saml` matches "service provider", `capex` matches "operating expense", `handoff` matches "hand-off" and `mitigation` matches "mitigate". My texts avoid these words.
   - The Linux card `sar` matches only lowercase "sar", so "SAR" in fraud texts is safe.
3. Not a site text: the Sardine card (`career-data/interview-prep/sardine-it-helpdesk-technician.md`, line 78) says "a consortium of 6 billion+ devices, 800 million consumers and 3 million businesses". On 2026-12-23 Sardine's home page lists 622.5 million consumers and 2.2 million businesses, and its device intelligence page 8.8 billion or more profiled devices. The card may have used another page or date.
4. SSA's notice of 2026-03-23 contradicts itself: its background says the eCBSV answer already says which elements do not match, while its note to OMB calls that a proposed change. The texts call it proposed.
