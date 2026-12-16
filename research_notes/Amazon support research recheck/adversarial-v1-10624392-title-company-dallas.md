# Adversarial check (voter 1 of 3): job 10624392 title, company, "located in Dallas"

Checked 2026-12-16.

Claim under review: "Amazon job 10624392 is titled 'Support Engineer II, AWS Support Engineering', is posted by Amazon Web Services, Inc., and is located in Dallas, Texas, USA."

## What I fetched

1. https://www.amazon.jobs/en/search.json?base_query=10624392&result_limit=5 with curl. HTTP 200, 1 hit.
2. https://www.amazon.jobs/en/jobs/10624392/support-engineer-ii-aws-support-engineering with curl. HTTP 200.

## Fields in the search.json record (verbatim)

- title: "Support Engineer II, AWS Support Engineering"
- company_name: "Amazon Web Services, Inc."
- location: "US, TX, Dallas"; normalized_location: "Dallas, Texas, USA"
- locations (array, three entries, each "type":"ONSITE"):
  - "location":"US, WA, Seattle", buildingCodeList ["SEA81"]
  - "location":"US, VA, Herndon", buildingCodeList ["IAD28"]
  - "location":"US, TX, Dallas", buildingCodeList ["DFW11"]
- posted_date: "December  9, 2026"; job_family: "Support Engineering"

## Job page text

- h1: "Support Engineer II, AWS Support Engineering"
- "Job ID: 10624392 | Amazon Web Services, Inc."
- Locations list: "USA, WA, Seattle", "USA, VA, Herndon", "USA, TX, Dallas"
- Pay lines: "USA, TX, Dallas - 95,600.00 - 160,000.00 USD annually", and the same range for Herndon and Seattle.

## Verdict

- Title: correct.
- Company (Amazon Web Services, Inc.): correct. Note the supporting quote does not contain it; the source record does.
- "Located in Dallas, Texas, USA": incomplete. The claim reads the single `location` field and ignores the `locations` array in the same record. The posting is for three onsite sites: Seattle WA, Herndon VA and Dallas TX, all at the same pay range. Dallas is one of three, not the location.
- research/02 already states the three sites correctly ("Sites: Dallas TX, Herndon VA, Seattle WA"), so the file is right and this narrower claim is the one that understates.

Vote: refuted as worded (single-location misread), medium confidence. Title and company parts stand.

No web search was run: the shared search budget for this run was used up. Both sources above are Amazon's own pages, so primary evidence decides this.
