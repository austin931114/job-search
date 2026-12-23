# Fixes in the solutions guide sections, 2026-12-23

Scope: Shallow and Missing rows of the scoring files (`scoring_impl_gtm.md`, `scoring_se_partner.md`, `scoring_forums.md`, `scoring_fde.md`) whose place is in `site/data/guide/solutions.js`, `site/data/guide/solutions-rounds.js`, or new items at the end of `site/data/q/api.js` and `site/data/t/api.js`. Every technical fact below was checked on the primary source named in its row, opened on 2026-12-23. Employer process facts cite the report URL from the question files, and each says when it rests on one report. No reported prompt is copied; the practice questions are new.

Code and SQL were run before they went in. The FastAPI example and its test, copied back out of the site file, pass with FastAPI 0.139.2 and Python 3.14 (an existing local environment; nothing was installed). The date window query and the `BETWEEN` trap were run on a temporary local PostgreSQL 16 database, since removed.

## Changes

| Place | What changed | Rows | Sources |
|---|---|---|---|
| `solutions.js`, `sol-api`, In one minute | Two bullets: the three keys in one line each; authentication against authorization, and where both start (the customer's directory behind an identity provider) | IM-2, IM-10 | As the rows below |
| `sol-api`, part "API keys, OAuth 2.0, and tokens" | A paragraph on authentication against authorization, with the standards for each and 401 against 403 | IM-10 | https://learn.microsoft.com/en-us/entra/identity-platform/authentication-vs-authorization |
| `sol-api`, new part "API key, HMAC key, and client key" (More important) | A 4-column table: where each key lives, what it proves or allows, what a copy lets someone do; Stripe's names for the same keys; the 24 hours an old Adyen key keeps working; the key shown once | IM-2 | Adyen API credentials, client-side authentication, verify HMAC signatures; Stripe API keys. Report: https://static.glassdoor.es/Interview/Adyen-Implementation-Engineer-Interview-Questions-EI_IE684495.0,5_KO6,29.htm (one report) |
| `sol-api`, new part "Active Directory, LDAP, and groups mapped to roles" (More important) | What a directory is; AD DS and domain controllers; LDAP bind and search with result codes 49 and 50; LDAPS on 636 and 3269 and the certificate rules; LDAP signing and "Strong Authentication Required"; Entra Connect and Cloud Sync; SAML or OIDC to sign in and SCIM to provision; group claims and the 150 and 200 limits; app roles; four questions for the customer's identity team | IM-10 | Microsoft AD DS overview; RFC 4511; Microsoft LDAPS and LDAP signing troubleshooting pages; Microsoft Entra Connect; Microsoft group claims. Report: https://www.glassdoor.com.au/Interview/Blend-Interview-E883709-RVW100758659.htm (one report); postings in `jd_depth.md` (Keeper Security, Zero Networks) |
| `sol-api`, part "Webhooks, TLS, allowlists, and deprecation" | A paragraph "Why a webhook, when the page already has event handlers?" (More important): the page hears only while it is open, later results reach only the server, a "paid" page is not proof | IM-1 | Stripe webhooks; Stripe fulfillment; Adyen webhooks overview. Report: https://www.glassdoor.ca/Interview/Adyen-Interview-E684495-RVW91203678.htm (one report) |
| Same part, list item 1 | Adyen and Stripe sign with HMAC-SHA256 too; Stripe over the timestamp and the raw body, so check before parsing | IM-2 | Adyen verify HMAC signatures; Stripe webhooks |
| Same part | A paragraph "Versions and breaking changes" (Less important): what breaks a client, GitHub's version header, default version, 410 Gone and 24 months, Stripe's default version and `Stripe-Version` | IM-5 (its follow-up "How do you version an API?") | GitHub API versions; Stripe upgrades. Report: https://www.glassdoor.co.in/Interview/Seismic-Interview-E1151159-RVW99687577.htm (one report) |
| Same part | A paragraph linking, by title, the web guide's "REST, and how SOAP differs" and "GraphQL and WebSocket next to REST", and the design guide's "API design: pages, long jobs, versions, REST or GraphQL", in place of a second text | IM-5, IM-9 (both Covered; the solutions section now points to them) | None needed (links) |
| `sol-api`, Check yourself | Three questions: the key in the payment page, managers with no role (group limit), fulfillment from the webhook | IM-1, IM-2, IM-10 | As above |
| `sol-api`, Read more and header | 16 references added (24 in all, `sources` 24); `sub` and `when` updated; quiz button now says 21 questions | | As above |
| `solutions.js`, `sol-sql`, new part "Date arithmetic and date windows" (More important) | A table of adding days, the time between two values and month ends in PostgreSQL against Snowflake and SQL Server; a tested query for orders in each user's first 7 days with a half-open window in `ON`; the `BETWEEN` trap; why `DATEDIFF(day, ...)` is not 7 times 24 hours | IM-7 | PostgreSQL date/time functions; PostgreSQL comparison functions; Snowflake DATEADD and DATEDIFF; Microsoft DATEDIFF (Transact-SQL). Report: Seismic URL above (one report) |
| `sol-sql`, Check yourself, Read more and header | One question on the first-week count; 5 references (`sources` 11); `sub` and `when` updated | IM-7 | As above |
| `solutions.js`, `sol-devsecops`, new part "DevSecOps in plain words, at two levels" (More important) | GitLab's definition; a table of five principles, each in plain words and where a customer raises it; a version for an executive and one for an engineer | SE-2 | GitLab "What is DevSecOps?"; GitLab SA candidate peer instructions (employer page) |
| `sol-devsecops`, new part "AI agents in software delivery" (More important) | What an agent and a flow are; the generally available flows; where flows run; a table of buyer questions (rights through composite identity, human review, audit, cost); a 30-second view with a slot for the owner's own example | SE-3 | GitLab Duo Agent Platform, Flows, Composite identity docs; peer instructions page |
| `sol-devsecops`, new part "Remote work: challenges and benefits" (More important for GitLab) | The hard parts GitLab's handbook names and its answers; a frame for the answer with slots; one practice question | SE-5 | GitLab handbook, all-remote drawbacks (content read from the handbook's source file); peer instructions page |
| `sol-devsecops`, part "Security scanning" | A paragraph on a newly announced flaw in an open source library (Less important): find it with the group dependency list, reduce the risk, patch and check, tell customers | SE-39 | GitLab dependency list docs. Report: https://www.glassdoor.com/Interview/Elastic-Interview-Questions-E751551.htm (one snippet; review page not found) |
| `sol-devsecops`, Check yourself, Read more and header | Three questions (DevSecOps for a finance leader, agent rights, remote work); 7 references (`sources` 13); `sub` and `when` updated | SE-2, SE-3, SE-5 | As above |
| `solutions.js`, `sol-cs`, new part "Growing an account you already have" (Less important) | A 60-second answer: map the teams, prove one result, introductions through the champion, the next step planned with the account executive, the executive business review | PD-17 | Facts reuse the section's own sources (lifecycle, health signals, EBR). Report: https://www.glassdoor.com/Interview/Google-Cloud-Customer-Engineer-Interview-Questions-EI_IE3162960.0,12_KO13,30.htm (one report) |
| `solutions-rounds.js`, `sol-code`, part renamed "Six tasks to do without help" | Row 6, "Serve a small API" | IM-49, IM-58 | As below |
| `sol-code`, new part "Serve a small API, in JSON or XML" (Less important; More important for integration engineer postings) | A tested FastAPI service: input model, 404, 409, 406 and automatic 422, JSON or XML by the `Accept` header, reading XML with ElementTree; one test with `TestClient`; a table of what to say about each piece, including a 400 handler for validation errors and the XML security warning; a practice question | IM-49, IM-58 | FastAPI Handling Errors, Testing, Return a Response Directly; MDN Accept and 406; Python ElementTree and XML Processing Modules. Reports: https://www.glassdoor.com/Interview/Heidi-Health-Interview-E8215615-RVW94426815.htm and https://www.glassdoor.co.in/Interview/Verloop-Implementation-Engineer-Interview-Questions-EI_IE2984390.0,7_KO8,31.htm (one report each) |
| `sol-code`, Check yourself, Read more and header | One question (a dict returned to an XML client); 7 references (`sources` 14); `sub` ("six small tasks") and `when` updated | IM-49, IM-58 | As above |
| `solutions-rounds.js`, `sol-decomp`, new part "When the case starts from a dataset" (Less important) | How to choose the goal yourself from the columns, a worked example on bike-share trips (not the reported dataset), a practice question on support tickets | PX-19 | Report: https://www.aced.io/guides/palantir-deployment-strategist-interview/experiences (one candidate report) |
| `q/api.js`, appended | `api-sol-01` three keys (more), `api-sol-02` which standard does which job (more), `api-sol-03` SOAP `Sender` fault (less), `api-sol-04` renaming a field (less), `api-sol-05` `Accept: text/csv`, two right answers (less), `api-sol-06` LDAP signing (more); role `solutions` | IM-2, IM-10, IM-9, IM-5, IM-58 | Adyen client-side authentication; Microsoft authentication vs authorization; W3C SOAP 1.2 Part 1; GitHub API versions; MDN 406; Microsoft LDAP signing |
| `t/api.js`, appended | Terms `client-key`, `hmac-key`, `authn-authz`, `ldap`, `group-claim` (all more) and `content-negotiation` (less); role `solutions` | IM-2, IM-10, IM-58 | As the rows above |

## Subjects for the new items

No new sections. Every new question and term already gets a subject from the rules in `subjects.js` (computed in memory with `tools/subject-picks.js`, nothing written). Suggested changes, all in `site/data/subjects.js`:

| Item | Subject now (automatic) | Suggested |
|---|---|---|
| `api-sol-01`, `api-sol-02` | `signin` | Keep |
| `api-sol-03` | `design-blocks` | `api`, field `q` |
| `api-sol-04` | `api` | Keep |
| `api-sol-05` | `http` | Keep |
| `api-sol-06` | `api` | `signin`, field `q` |
| `client-key` | `api` | Keep, or `signin` |
| `hmac-key` | `design-connect` | Keep |
| `authn-authz`, `ldap`, `group-claim` | `api` | `signin`, field `term` |
| `content-negotiation` | `http` | Keep |

Then run `node tools/subject-picks.js` and `node check-data.js`. `data/picks.js` is out of date until then.

## Gaps left, and why

| Row | Why not here | Where it belongs |
|---|---|---|
| PX-59 (C16) | Partner API permissions is a design answer | `design#t-apidesign`, design guide editor |
| PD-43 (C17) | Salesforce Platform Events against Change Data Capture | The se guide editor's new Salesforce topic |
| IM-74 (C15) | Self-rating frame | `se#t-integration`, se guide editor |
| IM-20 (C10) | A card payment explained in a Stripe intake call; its best item is `se#t-discovery`, and `ana-pay` and `psk-commerce` already explain the parties and the order flow | A `next` on `se#t-discovery`, se guide editor; or a block in `sol-api` if the caller prefers |
| IM-19 (C24) | Point of sale design | The design editor's new case |
| IM-7, quiz half | Gap 12 also asks for 2 questions in `q/sql.js`, not my file | Owner of `q/sql.js` |
| IM-57 (C22) | `MINIFS`, `MAXIFS` and macros; best item `ana-excel` | Analyst guide and `q/excel.js` (gap 3) |
| SE-10, PD-9, PD-11 | ML pipelines, ML system design and data science depth; best items are design guide topics and `sup-ml` | Design guide, or a later pass on `sol-dsml` |
| SE-13, SE-38, SE-43, PD-32 and the FD coding rows (FD-30, FD-31, FD-33, FD-34, FD-35, FD-52, FD-65, FD-81, FD-84, FD-91) | Coding formats and exercises | se guide editor (coding formats, exercise file) |
| FD-17, FD-20, PX-7, PX-17, PX-75, FD-26, PX-6, PX-46 | Best items are `se#t-decomp`, `se#t-learning` and `se#t-demo` | se guide editor |
| SE-36 | "What is JSON" and object-oriented basics; best items `db#t-acid` and `design#t-basics` | Design guide editor |

Note: `half-open-range` already exists as a term for role `bi-ae`. The subject `sql` could list it for the solutions sheets now that `sol-sql` teaches half-open windows.
