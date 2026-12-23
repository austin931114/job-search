# MeridianLink: market primer notes

Primer: section `mkt-meridianlink`, "MeridianLink: lending and account-opening software for banks and credit unions", role solutions, order 60. Draft: `/private/tmp/claude-501/s/370064233726/scratchpad/primers/meridianlink.json` (validator: no problems, no warnings; about 920 words with headings and list items).
Job: Implementation Analyst, tracker #71 (Applied 2026-12-22). Card: `career-data/interview-prep/meridianlink-implementation-analyst.md`.
Researched 2026-12-23.

## Posting check

- Ashby's public API, https://api.ashbyhq.com/posting-api/job-board/meridianlink?includeCompensation=true, read 2026-12-23: "Implementation Analyst" is listed (isListed true), published 2026-12-19, US Remote, full time, $69,840 to $90,000. The text centers on DecisionLender deployments, core connectivity and third-party integrations, billable professional services and utilization. **The posting looks open.**

## What I read (all read 2026-12-23)

Primary:
1. MeridianLink, Inc., Form 10-K for 2024, filed 2025-03-13, https://www.sec.gov/Archives/edgar/data/1834494/000183449425000018/mlnk-20241231.htm
2. MeridianLink, Form 8-K on completing the merger, 2025-10-24, https://www.sec.gov/Archives/edgar/data/1834494/000114036125039178/ef20057538_8k.htm
3. MeridianLink release "MeridianLink to Be Acquired by Centerbridge Partners for $2.0 Billion", 2025-08-11 (exhibit 99.1), https://www.sec.gov/Archives/edgar/data/1834494/000119312525177535/d949966dex991.htm
4. MeridianLink second quarter 2025 results, 2025-08-11 (exhibit 99.1), https://www.sec.gov/Archives/edgar/data/1834494/000119312525177557/d450945dex991.htm
5. SEC EDGAR filing list for MeridianLink (CIK 0001834494), https://data.sec.gov/submissions/CIK0001834494.json (last 10-Q 2025-08-11 for Q2 2025; Form 25 delisting notice 2025-10-24; Form 15 deregistration 2025-11-03).
6. MeridianLink, DecisionLender product page, https://www.meridianlink.com/products/decisionlender/
7. MeridianLink newsroom list (page 1 of 7), https://www.meridianlink.com/newsroom/press-releases/
8. MeridianLink, "Meet Millie: MeridianLink Intelligence Agents Embed AI Within MeridianLink One Platform", 2026-05-12, https://www.meridianlink.com/press-release/meet-millie-meridianlink-intelligence-agents-embed-ai-within-meridianlink-one-platform/
9. MeridianLink, "MeridianLink Acquires Credit Mountain", 2026-08-03 (PDF), https://www.meridianlink.com/wp-content/uploads/2026/08/MeridianLink-to-Acquire-Credit-Mountain-FINAL-08012026.pdf
10. MeridianLink, "MeridianLink Access Accelerates Momentum with Record Third Quarter Wins and Measurable Customer Results", 2026-11-18, https://www.meridianlink.com/press-release/meridianlink-access-accelerates-momentum-with-record-third-quarter-wins-and-measurable-customer-results/
11. OCC, Comptroller's Handbook, "Installment Lending", version 1.3 of 2018-05-23 (first issued February 2016), https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/installment-lending/pub-ch-installment-lending.pdf
12. FDIC, Quarterly Banking Profile for Q3 2026, press release 2026-11-24, https://www.fdic.gov/news/press-releases/2026/fdic-insured-institutions-reported-return-assets-128-percent-and-net (and the QBP landing page, https://www.fdic.gov/quarterly-banking-profile)
13. NCUA, Quarterly Credit Union Data Summary 2026 Q3, https://ncua.gov/files/publications/analysis/quarterly-data-summary-2026-Q3.pdf (found from https://ncua.gov/analysis/credit-union-corporate-call-report-data/quarterly-data-summary-reports)

No press sources are used in the primer.

## Facts used, with dates

- 10-K for 2024: about 2,000 financial institutions as customers at 2024-12-31 (banks, credit unions, mortgage lenders, specialty lenders and consumer reporting agencies); it caters largely to community banks and credit unions with $100 million to $10 billion in assets, for which lending was about 70% of 2023 revenue (FDIC data, as cited). Revenue 2024 $316.3M, up 4% from $303.6M: Lending Software Solutions $249.3M, Data Verification Software Solutions $67.0M (down $4.4M on lower mortgage volume); subscription fees $264.4M, professional services $39.5M, other $12.4M. Contracts of three years or more; pricing has a monthly minimum covering an allowable number of applications, then per-transaction fees; consumer loans are charged per application whether accepted or denied; mortgage per funded loan. No customer above 10% of revenue. Competitors named: in non-mortgage consumer lending, the customer's core provider (Fiserv, FIS, Jack Henry, Temenos), some of which are also partners or white label MeridianLink; nCino and Q2; narrower players CU Direct's Origence and Sync1 Systems. In mortgage: Calyx, ICE, Mortgage Cadence, and to a lesser extent Optimal Blue and Empower LOS. Risk factors include consolidation among customers. MeridianLink Consumer is its LOS for indirect (auto and retail) and direct consumer loans.
- Merger: agreement 2025-08-11 with funds advised by affiliates of Centerbridge Partners; $20.00 per share in cash; enterprise value about $2.0B; a 26% premium to the 2025-08-08 close. Closed 2025-10-24 (8-K: ML Holdco, Inc. completed the acquisition).
- Q2 2025 (2025-08-11): revenue $84.6M, up 8%; lending software solutions $68.7M, up 12%; guidance suspended and the call cancelled because of the deal.
- DecisionLender page: dealers submit applications from DealerTrack, RouteOne, CUDL and more; lenders set decision rules, dealer scoring, verification steps and stipulation requirements; value checks with NADA, Kelley Blue Book, Black Book and CARFAX; automated counteroffers; pricing, dealer reserve and participation rules; e-contracting and ACH funding; dealer scorecards and pull-through reporting; an Axos Bank case study headlined 50% of loans auto-approved.
- OCC booklet: dealers send applications to several banks at once and usually accept the fastest response or the best buy rate; rate sheets give the buy rate, the maximum customer rate and term limits; after the dealer accepts a bank's loan, the dealer and customer complete the documents, the dealer forwards them, and the bank pays the proceeds to the dealer after verifying them; dealer reserves are bank-controlled accounts funded by the difference between the contract rate and the buy rate, paid out under the dealer agreement and often adjusted for early payoffs or defaults; indirect lending is often dominated by manufacturers' captive finance arms.
- FDIC (2026-11-24): the Q3 2026 profile is based on reports from 4,205 insured commercial banks and savings institutions.
- NCUA (Q3 2026): 4,186 federally insured credit unions at 2026-09-30, down from 4,331 in 2025Q3, "consistent with long-running industry consolidation trends"; 147.5 million members; auto loans $495.4B, up $13.1B or 2.7% (used $329.7B, new $165.7B); auto delinquency 84 basis points.
- Millie (2026-05-12): MeridianLink Intelligence agents built into MeridianLink One; the first is Doc Agent, which turns underwriting conditions into borrower-ready requests, reviews documents and extracts data; Doc Agent for Mortgage general availability planned for Q4 2026 (the newsroom lists general availability on 2026-12-07); Doc Agent for Consumer planned for early 2027. No agent is named for DecisionLender.
- Credit Mountain (2026-08-03): closed 2026-07-31, terms not disclosed; MeridianLink Pathway gives declined borrowers a digital adverse action experience and a path toward approval; MeridianLink Coach to follow; "MeridianLink serves more than 1,800 community financial institutions".

## Not confirmed, or not used

- **A regulator's definition of a stipulation.** The OCC booklet does not use the word. The primer's definition (conditions on an approval, such as proof of income or residence, cleared before funding) rests on MeridianLink's product page ("stipulation requirements"), the Millie release ("underwriting conditions") and the OCC's description of funding after document checks.
- **The OCC "Auto Lending" booklet**: its old links return 404 and it is not in the OCC's current handbook list; the Installment Lending booklet covers indirect auto lending instead.
- **MeridianLink results after Q2 2025**: not public since the take-private.
- **The year-earlier FDIC count**: not checked, so the primer gives the bank count without a trend; the credit union trend is NCUA's.
- **Access results** (2026-11-18): 33 Access wins in Q3 2026, more than 200 institutions on Access, and one credit union's 54% instant approvals for consumer loans and 62% for indirect vehicle loans. These are vendor claims about named customers; left out of the primer.
- The web search budget for this session was used up, so competitors' 2026 status (nCino, Origence, Dealertrack, RouteOne) was not checked beyond the 10-K's list. Fiserv now appears on the SEC's ticker list as FISV.

## Left out, and why

- Adverse action rules (Regulation B, FCRA): on the site in "Fintech rules: what each one changes in your work"; named, not repeated.
- How a lender earns, and delinquency and loss: in "Lending, identity and insurance: how they make money" and "Credit and fraud risk"; named.
- Utilization and time tracking: not a market item (left out as asked); named "Budget and earned value".
- Mortgage, data verification for consumer reporting agencies, background screening (TazWorks), Access results, leadership changes: cut for length; staff below the CEO are not named.

## Differences from the card

- No card fact I checked was wrong. The take-private closed on 2025-10-24, as the card says (8-K).
- Customer counts measure different things: the 10-K's "approximately 2,000 diverse financial institutions" (2024-12-31) includes mortgage lenders, specialty lenders and consumer reporting agencies; the card's "more than 1,800 community financial institutions" comes from the August 2026 release. The site's "about 2,000 lenders" is slightly loose, since that 2,000 also counts consumer reporting agencies.
- The site credits the $2.0 billion to a Thoma Bravo release (the seller); MeridianLink's own release in the SEC filing gives the same figure as enterprise value.
