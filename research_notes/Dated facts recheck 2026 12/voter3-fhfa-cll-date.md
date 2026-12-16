# Voter 3: FHFA 2027 conforming loan limit, release date check (2026-12-16)

Claim checked: "The release is dated 11/24/2026, which matches the announcement date the site gives."

Primary source: https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027 (fetched 2026-12-16, HTTP 200)

- Visible release-date field (Drupal field-release-date): "11/24/2026"
- JSON-LD: "datePublished": "Tue, 11/24/2026 - 12:00"
- Meta: og:updated_time "November 24, 2026 - 7:00 AM"; article:modified_time "2026-11-24" (no later edit recorded)
- Body: "the 2027 CLL for one-unit properties will be $855,400, an increase of $22,650 from 2026."
- Ceiling: "$1,283,100, which is 150 percent of $855,400."

2026 figure, primary: https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-values-for-2026
- Dated "November 25, 2025": "the 2026 CLL value for one-unit properties will be $832,750". 832,750 + 22,650 = 855,400.

Site text (site/data/q/credit.js line 458): "FHFA announced on 2026-11-24 that the 2027 one-unit baseline is $855,400, up $22,650 from $832,750 in 2026." Matches.

Secondary agreement: Ballard Spahr Consumer Finance Monitor post dated November 24, 2026 ("increased from $832,750 for 2026 to $855,400 for 2027"). No source found giving a different date. 2026-11-24 is the Tuesday before Thanksgiving, FHFA's usual slot.

Verdict: claim holds. Site fact is correct.
