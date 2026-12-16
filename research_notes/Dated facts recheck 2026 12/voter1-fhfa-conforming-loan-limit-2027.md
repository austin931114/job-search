# Item 2: FHFA 2027 conforming loan limit (voter 1, adversarial check)

Checked 2026-12-16. Verdict: **correct**. I could not refute the claim.

## Claim checked

"FHFA set the 2027 baseline conforming loan limit for one-unit properties at $855,400", up $22,650 from $832,750 in 2026, announced 2026-11-24.

Where the site says it: `site/data/q/credit.js` question cr-15 (stem and explanation), `site/data/guide/analyst.js` (Regulation and limits table), `site/roles/analyst.js` (background note), `research/11-analyst-hiring.md` line 41.

## Primary sources

1. FHFA 2027 news release, dated 11/24/2026:
   https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027
   Quote: "In most of the United States, the 2027 CLL for one-unit properties will be $855,400, an increase of $22,650 from 2026."
   High-cost ceiling: "$1,283,100, which is 150 percent of $855,400." No correction notice on the page.
2. FHFA 2026 news release, dated November 25, 2025:
   https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026
   Quote: "the 2026 CLL value for one-unit properties will be $832,750, an increase of $26,250 from 2025."
3. FHFA county list for 2027 (PDF, text extracted locally):
   https://www.fhfa.gov/document/d/cll/fullcountyloanlimitlist2027_hera-based_final_flat.pdf
   Header: "Fannie Mae and Freddie Mac Conforming Loan Limits for Mortgages Acquired in Calendar Year 2027".
   3,071 county rows show a one-unit limit of $855,400 (the baseline); 79 show the $1,283,100 ceiling.
4. FHFA conforming loan limit data page: "Page last updated: November 24, 2026", lists "FHFA Announces Conforming Loan Limit for 2027" with date 11/24/26.
   https://www.fhfa.gov/data/conforming-loan-limit
5. HUD FHA 2027 limits, dated December 4, 2026 (independent cross-check):
   https://hud.gov/news/hud-no-26-103
   FHA one-unit floor $556,010 = 65% of $855,400 exactly; ceiling $1,283,100 = 150% of $855,400 exactly.

Arithmetic: 855,400 - 832,750 = 22,650. Matches.

## Contradicting evidence

None from a credible source. One HousingWire page in search results said the 2027 limit was not yet announced; it predates the 2026-11-24 release. No sign of a revision, correction or rescission as of 2026-12-16.

## Quiz logic (cr-15)

The answer is right: a $900,000 first mortgage on a one-unit home in a baseline area is above $855,400, so it is a jumbo loan that Freddie Mac cannot buy as conforming. It would also be above the 2026 limit, so the answer does not depend on the year.

## Limits of this check

- Fannie Mae Lender Letter LL-2026-10 (dated 2026-11-24 per search results) returned HTTP 403, so I could not read it directly.
- The web search budget ran out before I could search for policy news after 2026-11-24 or find Freddie Mac's own 2027 notice. The FHFA release, FHFA county list and HUD's derived FHA limits are enough to settle the figure.
