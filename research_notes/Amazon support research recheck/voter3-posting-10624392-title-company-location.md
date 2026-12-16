# Voter 3 check: job 10624392 title, company, location (2026-12-16)

Claim: "Amazon job 10624392 is titled 'Support Engineer II, AWS Support Engineering', is posted by Amazon Web Services, Inc., and is located in Dallas, Texas, USA."
Cited source: https://www.amazon.jobs/en/search.json?base_query=10624392&result_limit=5

All three pages below were fetched with curl on 2026-12-16. Each returned HTTP 200.

## 1. search.json (the cited source)
- 1 hit. `title`: "Support Engineer II, AWS Support Engineering". `company_name`: "Amazon Web Services, Inc.". `posted_date`: "December  9, 2026".
- The single `location` field is "US, TX, Dallas" (with `city` Dallas, `state` TX, `normalized_location` "Dallas, Texas, USA").
- The `locations` array in the same record lists three ONSITE sites: Seattle WA (building SEA81), Herndon VA (IAD28), Dallas TX (DFW11).

## 2. Job page: https://www.amazon.jobs/en/jobs/10624392/support-engineer-ii-aws-support-engineering
- h1: "Support Engineer II, AWS Support Engineering". Meta line: "Job ID: 10624392 | Amazon Web Services, Inc.".
- Location list: "USA, WA, Seattle", "USA, VA, Herndon", "USA, TX, Dallas". The pay lines give the same three sites, each at 95,600.00 - 160,000.00 USD annually.

## 3. atoz page: https://atoz.amazon/en-us/jobs/job/10624392 (JSON-LD)
- `hiringOrganization` name: "Amazon Web Services, Inc.". `jobLocation`: Seattle WA, Herndon VA, Dallas TX. `datePosted`: 2026-12-09T14:56:48Z.

## Verdict
- Title: correct.
- Company: correct. The quote does not contain it, but the source's `company_name` field and both job pages do.
- Location: incomplete. Dallas is only the record's primary `location` field. The job is posted for three on-site locations: Seattle WA, Herndon VA and Dallas TX. Calling it a Dallas job misreads the source. research/02 has the right list ("Sites: Dallas TX, Herndon VA, Seattle WA").
- Refuted as stated, because of the location part. Correct form: "Job 10624392, Support Engineer II, AWS Support Engineering (Amazon Web Services, Inc.), is posted for Seattle WA, Herndon VA and Dallas TX."
- No web search for contradicting evidence: the session's search limit was used up. The three primary Amazon pages above are the authority for this claim anyway.
