# Voter 2: FHFA 2027 conforming loan limit release date (checked 2026-12-16)

Claim: "The release is dated 11/24/2026, which matches the announcement date the site gives."
Verdict: correct. Not refuted.

- Primary: https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027
  - Visible release-date field (raw HTML, field--name-field-release-date): "11/24/2026".
  - JSON-LD "datePublished": "Tue, 11/24/2026 - 12:00"; og:updated_time "November 24, 2026 - 7:00 AM";
    article:modified_time "2026-11-24" (no later revision).
  - Body: "the 2027 CLL for one-unit properties will be $855,400, an increase of $22,650 from 2026."
- FHFA hub page https://www.fhfa.gov/cll lists the 2027 release dated "(11/24/26)" and the 2026 release dated "(11/25/2025)".
- Prior year, primary: https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026
  (November 25, 2025): "the 2026 CLL value for one-unit properties will be $832,750". 832,750 + 22,650 = 855,400.
- Site text: site/data/q/credit.js line 458 "FHFA announced on 2026-11-24"; site/data/guide/analyst.js
  "(FHFA, 2026-11-24)"; research/11-analyst-hiring.md "announced 2026-11-24". All match.
- Secondary corroboration: Consumer Finance Monitor post dated 2026/11/24; NAHB blog 2026/11. No source gives another date.
- 2026-11-24 is the Tuesday before Thanksgiving (2026-11-26), FHFA's usual timing.
