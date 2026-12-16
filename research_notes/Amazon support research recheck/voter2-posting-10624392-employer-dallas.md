# Voter 2 check: job 10624392 title, employer and Dallas location (2026-12-16)

Claim: "Amazon job 10624392 is titled 'Support Engineer II, AWS Support Engineering', is posted by Amazon Web Services, Inc., and is located in Dallas, Texas, USA."

Fetched with curl on 2026-12-16:

1. https://www.amazon.jobs/en/search.json?base_query=10624392&result_limit=5 (HTTP 200, "hits":1)
   - "title":"Support Engineer II, AWS Support Engineering"
   - "company_name":"Amazon Web Services, Inc."
   - "location":"US, TX, Dallas", "city":"Dallas", "state":"TX", "normalized_location":"Dallas, Texas, USA"
   - The same record's "locations" array has three ONSITE entries: Seattle WA (SEA81), Herndon VA (IAD28), Dallas TX (DFW11).
   - "posted_date":"December  9, 2026", "updated_time":"7 days", "id_icims":"10624392"
2. https://www.amazon.jobs/en/jobs/10624392/support-engineer-ii-aws-support-engineering (curl got HTTP 200; WebFetch got a 301 to atoz.amazon)
   - Header line: "Job ID: 10624392 | Amazon Web Services, Inc."
   - Job details: "USA, WA, Seattle", "USA, VA, Herndon", "USA, TX, Dallas"
   - Pay lines for Dallas, Herndon and Seattle, each "95,600.00 - 160,000.00 USD annually"
3. https://atoz.amazon/en-us/jobs/job/10624392 (HTTP 200)
   - JSON-LD "hiringOrganization" name "Amazon Web Services, Inc."; "jobLocation" lists Seattle WA, Herndon VA and Dallas TX; "datePosted":"2026-12-09T14:56:48Z"; page data "isPostedExternally":true

Verdict: correct, with one caveat. The title and the employer match exactly. Dallas is a listed location, but it is one of three onsite locations (Seattle, Herndon, Dallas), not the only one. The supporting quote uses only the single "location" field and leaves out the "locations" array in the same record. Research note 02 already gives the fuller fact: "Sites: Dallas TX, Herndon VA, Seattle WA."

The web search budget for this run was used up, so no third-party search was done. All three Amazon sources above agree.
