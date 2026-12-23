# Technical support engineer questions at API, networking, security and developer tool companies (2024 to 2026)

File: `q-tse-api-devtools.md`. ID prefix: TSEA-. Written 2026-12-23. Format and tags follow `00-method.md`.

Takeaway: the public record for these 26 employers is thin and mostly behind Glassdoor's login wall. I could count 52 questions dated 2024 to 2026: 35 from candidate reports and employer pages, 17 from one prep vendor. Another 65 reported questions have no date I could check, and 21 are older. The dated reports lean toward support craft (troubleshooting method, upset customers, priorities) and the employer's own product. The networking, API and sign-in questions the owner most wants (DNS, TLS, HTTP codes, SSO, SAML, OAuth) show up mostly in reports I could not date. I found no report that names a failing webhook, a 429, reading a curl command or a Cloudflare 52x error. Treat those as gaps, not as proof they are never asked.

## 1. Scope, search queries, and what was blocked

Roles: technical support engineer, support engineer, customer support engineer, and solutions support roles. Where an employer had almost no support data, I also kept a few rows for close post-sales roles (Cloudflare Customer Solutions Engineer, and one Cloudflare Solutions Engineer review), with the role named in the row. Amazon and AWS are excluded.

Employers in scope: Cloudflare, Twilio, Stripe, GitLab, GitHub, HashiCorp, Atlassian, Okta, Auth0, Zendesk, Shopify, CircleCI, Chainguard, Tailscale, Fastly, Akamai, Postman, Sentry, Vercel, Netlify, Supabase, Plaid, Zoom, Slack, Salesforce (technical support), ServiceNow (technical support engineer).

Web search queries used (31, in order):
1. Cloudflare technical support engineer interview questions glassdoor
2. Twilio technical support engineer interview questions
3. Stripe support engineer interview questions
4. handbook.gitlab.com support engineer hiring process technical interview
5. "Cloudflare" "technical support engineer" interview 2024 DNS SSL questions reddit
6. Cloudflare technical support engineer interview 2025 experience
7. GitLab support engineer technical interview experience 2024 break fix
8. HashiCorp support engineer interview questions Vault Terraform
9. Okta technical support engineer interview questions SAML SSO
10. reddit support engineer interview Stripe OR Twilio OR Cloudflare "support engineer" interview experience 2024
11. medium "support engineer" interview experience GitHub OR Vercel OR Sentry OR Postman OR Supabase
12. Twilio "Technical Support Engineer" interview 2024 OR 2025 webhook API question asked
13. Stripe support engineer interview 2024 2025 take-home customer reply technical screen
14. GitHub support engineer interview questions glassdoor 2024 git
15. Atlassian support engineer interview questions 2024 Jira troubleshooting round
16. Cloudflare Interview RVW99022246 technical support engineer
17. Cloudflare Interview RVW93093661
18. Okta technical support engineer interview 2024 2025 glassdoor questions asked
19. ServiceNow technical support engineer interview questions 2025 glassdoor rounds
20. Salesforce technical support engineer interview questions 2024 2025 glassdoor
21. Akamai technical support engineer interview questions glassdoor 2024 2025 CDN
22. Zoom technical support engineer interview questions glassdoor 2024 2025
23. teamblind "support engineer" interview Cloudflare OR Stripe OR Twilio OR Okta OR Datadog questions
24. "technical support engineer" Cloudflare interview experience blog OR medium OR linkedin "mock ticket"
25. Twilio Technical Support Engineer interview questions 2025 glassdoor take-home documentation
26. Zendesk technical support engineer interview questions 2024 2025 glassdoor
27. Shopify support engineer OR "technical support" interview questions 2024 2025 glassdoor
28. Vercel OR Netlify OR Supabase "support engineer" interview process take-home 2025
29. Auth0 OR Okta "developer support engineer" interview questions OAuth JWT
30. Postman OR Sentry OR Tailscale "support engineer" interview questions glassdoor
31. Fastly OR Plaid OR CircleCI "support engineer" interview questions glassdoor 2024 2025

Then the shared web search budget for this session ran out. Five planned queries did not run: Fastly with dates, Atlassian with dates, GitHub with dates, Cloudflare 52x errors and caching, and HashiCorp with dates. A follow-up session could run them.

Direct reads (fetch or browser):
- Read in full: GitLab Support Engineer job family page; Prepfully pages for Cloudflare Technical Support Engineer (pages 1 and 2) and Atlassian Support Engineer; one Blind post (Stripe backend role, 2019, not support, not used); the Hacker News comment search API (one relevant comment, employer not named, not used).
- Empty: Prepfully pages for Twilio and Okta support roles showed no questions.

Blocked or unreadable:
- Glassdoor: 403 on every fetch, on several country domains. In the built-in browser the page showed a sign-in wall, so I closed the tab. Every Glassdoor row here is "snippet": it comes from search result summaries, not the review itself.
- AmbitionBox: 403 on fetch and in the built-in browser (tab closed).
- NodeFlair (Cloudflare TSE review): 403.
- Reddit (old.reddit.com): the fetch tool refused it. No Reddit thread came up in the searches.
- GitLab handbook hiring pages (customer-support-interviewing, support/managers/hiring): fetch returned only the site menu, not the page body. Details from them come from search summaries.
- GitLab Greenhouse posting: timed out.
- Cloudflare TV recruiting video page: no interview content in the page text.

Out of scope but seen: Datadog Technical Support Engineer reports mention a live troubleshooting role play with documentation provided, and a final round pairing on an Agent integration ([Glassdoor Datadog TSE](https://clear.glassdoor.nl/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34_IP4.htm), snippet, undated). This is left for the file that covers observability vendors.

## 2. Main question table, 2024 to 2026 (counted)

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSEA-01 | Describe difficult cases or difficult customers you have handled before | Technical Support Engineer | Cloudflare | unknown | 2024-01 | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | beh-story, cust-angry |
| TSEA-02 | Technical questions to check you know Cloudflare's products and the basics of how it works | Customer Solutions Engineer | Cloudflare | technical | 2024-06 | glassdoor | [Glassdoor Cloudflare](https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | product, net-cdn |
| TSEA-03 | Explain TCP versus UDP | Technical Support Engineer | Cloudflare | technical | 2025 | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.ca/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | net-tcp |
| TSEA-04 | DNS and IP address basics | Technical Support Engineer | Cloudflare | technical | 2025 | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.ca/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | net-dns, net-ip-subnet |
| TSEA-05 | What is a DDoS attack? | Technical Support Engineer | Cloudflare | technical | 2025 | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.ca/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | security |
| TSEA-06 | Walk through the OSI model | Technical Support Engineer | Cloudflare | technical | 2025 | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.ca/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | net-osi |
| TSEA-07 | Take-home or skills test sent before the screening interview (content not recorded) | Technical Support Engineer | Cloudflare | assessment | 2025 | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | other:assessment |
| TSEA-08 | Tell me everything you know about HTTP | Solutions Engineer (adjacent role) | Cloudflare | technical | 2026-04 | glassdoor | [Glassdoor review RVW99022246](https://www.glassdoor.com.au/Interview/Cloudflare-Interview-E430862-RVW99022246.htm) | snippet | net-http |
| TSEA-09 | Follow-up in the same screen: explain proxies | Solutions Engineer (adjacent role) | Cloudflare | technical | 2026-04 | glassdoor | [Glassdoor review RVW99022246](https://www.glassdoor.com.au/Interview/Cloudflare-Interview-E430862-RVW99022246.htm) | snippet | net-lb |
| TSEA-10 | Introduce yourself in under one minute | Solutions Engineer (adjacent role) | Cloudflare | unknown | 2026-04 | glassdoor | [Glassdoor review RVW99022246](https://www.glassdoor.com.au/Interview/Cloudflare-Interview-E430862-RVW99022246.htm) | snippet | beh-resume |
| TSEA-11 | Technical questions on single sign-on (SSO) | Technical Support Engineer | Zendesk | technical | 2024 | glassdoor | [Glassdoor Zendesk TSE](https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm) | snippet | auth |
| TSEA-12 | Technical questions on APIs | Technical Support Engineer | Zendesk | technical | 2024 | glassdoor | [Glassdoor Zendesk TSE](https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm) | snippet | api |
| TSEA-13 | Take-home technical tests between the video interviews (content not recorded) | Technical Support Engineer | Zendesk | take-home | 2024 | glassdoor | [Glassdoor Zendesk TSE](https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm) | snippet | other:assessment |
| TSEA-14 | Technical knowledge assessment built on troubleshooting scenarios | Technical Support Engineer | Zendesk | assessment | 2025 | glassdoor | [Glassdoor Zendesk TSE](https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm) | snippet | ts-method |
| TSEA-15 | Explain your method for finding the cause of a bug | Principal Technical Support Engineer | Zendesk | unknown | 2025-05 | glassdoor | [Glassdoor Zendesk](https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm) | snippet | ts-method |
| TSEA-16 | Follow-up: how you get it fixed while keeping internal teams and the customer informed | Principal Technical Support Engineer | Zendesk | unknown | 2025-05 | glassdoor | [Glassdoor Zendesk](https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm) | snippet | cust-priority |
| TSEA-17 | Situational: how would you help your team? | Premier Support Engineer | Zendesk | unknown | 2025-11 | glassdoor | [Glassdoor Zendesk Premier SE](https://www.glassdoor.com/Interview/Zendesk-Premier-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,32.htm) | snippet | beh-onboard |
| TSEA-18 | How strong is your SQL? The screen probed SQL skill and warned weak SQL would make the technical screen hard | Support Engineer | Supabase | phone screen | 2025-08 | glassdoor | [Glassdoor Supabase SE](https://www.glassdoor.ca/Interview/Supabase-Support-Engineer-Interview-Questions-EI_IE7639911.0,8_KO9,25.htm) | snippet | db-sql |
| TSEA-19 | Explain Postgres row-level security | Support Engineer | Supabase | phone screen | 2025-08 | glassdoor | [Glassdoor Supabase SE](https://www.glassdoor.ca/Interview/Supabase-Support-Engineer-Interview-Questions-EI_IE7639911.0,8_KO9,25.htm) | snippet | db-sql, security, product |
| TSEA-20 | Explain a technical issue to someone with little technical knowledge | Technical Support (related role) | Twilio | unknown | 2025 | glassdoor | [Glassdoor Twilio TSE](https://www.glassdoor.com/Interview/Twilio-Technical-Support-Engineer-Interview-Questions-EI_IE410790.0,6_KO7,33.htm) | snippet | cust-explain |
| TSEA-21 | Technical coding challenge after the recruiter screen (content not recorded) | Technical Support Engineer | Twilio | coding | 2025 | glassdoor | [Glassdoor Twilio TSE](https://www.glassdoor.com/Interview/Twilio-Technical-Support-Engineer-Interview-Questions-EI_IE410790.0,6_KO7,33.htm) | snippet | code-script |
| TSEA-22 | Scenario-based support questions | Technical Support Engineer | ServiceNow | unknown | 2025 | glassdoor | [Glassdoor ServiceNow TSE](https://www.glassdoor.com/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm) | snippet | ts-method |
| TSEA-23 | Explain inheritance and polymorphism | Technical Support Engineer | Salesforce | technical | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | other:oop |
| TSEA-24 | Overloading versus overriding | Technical Support Engineer | Salesforce | technical | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | other:oop |
| TSEA-25 | Basic SQL concept questions | Technical Support Engineer | Salesforce | technical | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | db-sql |
| TSEA-26 | SOAP versus REST APIs | Technical Support Engineer | Salesforce | technical | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | api |
| TSEA-27 | How do you make an HTTP callout from Apex? | Technical Support Engineer | Salesforce | technical | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | api, product |
| TSEA-28 | Lightning Web Components lifecycle hooks | Technical Support Engineer | Salesforce | technical | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | product |
| TSEA-29 | Apex triggers: what they are and how they run | Technical Support Engineer | Salesforce | technical | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | product |
| TSEA-30 | How do you handle pressure and competing priorities? | Technical Support Engineer | Salesforce | behavioral | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | cust-priority |
| TSEA-31 | How do you handle a difficult customer? | Technical Support Engineer | Salesforce | behavioral | 2025 to 2026 (page level) | glassdoor | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) | snippet | cust-angry |
| TSEA-32 | Written assessment: answer customer scenarios and technical questions; written English is checked too | Support Engineer | GitLab | assessment | 2026-12 (page read) | employer | [GitLab candidate FAQ](https://handbook.gitlab.com/handbook/hiring/candidate-faq) and [Support Hiring](https://handbook.gitlab.com/handbook/support/managers/hiring) | snippet | cust-roleplay, ts-method |
| TSEA-33 | Live break-fix: repair a broken GitLab instance you reach over SSH from your own Bash terminal | Support Engineer | GitLab | hands-on | 2026-12 (page read) | employer | [GitLab Support Engineer job family](https://handbook.gitlab.com/job-families/engineering/support-engineer) | page | product, linux-ssh, ts-method |
| TSEA-34 | Live bug-fix scenario in the same 90-minute interview | Support Engineer | GitLab | hands-on | 2026-12 (page read) | employer | [GitLab Support Engineer job family](https://handbook.gitlab.com/job-families/engineering/support-engineer) | page | product, code-script |
| TSEA-35 | Customer scenario inside the technical interview | Support Engineer | GitLab | hands-on | 2026-12 (page read) | employer | [GitLab Support Engineer job family](https://handbook.gitlab.com/job-families/engineering/support-engineer) | page | cust-roleplay |
| TSEA-36 | How do you decide which of several tasks needs attention first? | Support Engineer | Atlassian | unknown | c. 2026-09 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | cust-priority |
| TSEA-37 | How do you calm a frustrated customer while still working their issue? | Support Engineer | Atlassian | unknown | c. 2026-06 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | cust-angry |
| TSEA-38 | What do you do first when an account breach is suspected? | Support Engineer | Atlassian | unknown | c. 2026-05 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | security, incident |
| TSEA-39 | What tools or resources do you use when you meet an unfamiliar technical problem? | Support Engineer | Atlassian | unknown | c. 2025-12 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | cust-unknown, beh-learn |
| TSEA-40 | How would you speed up a query that joins several tables? | Support Engineer | Atlassian | unknown | c. 2025-12 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | db-trouble |
| TSEA-41 | How do you investigate and fix a customer's slow network? | Support Engineer | Atlassian | unknown | c. 2025-12 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | ts-method, net-tools |
| TSEA-42 | What source IP does a client use when asking for a DHCP lease, and what are the four DHCP messages? | Support Engineer | Atlassian | unknown | c. 2024-12 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | net-dhcp |
| TSEA-43 | What does a support engineer's typical day look like? | Support Engineer | Atlassian | unknown | c. 2024-12 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | beh-onboard |
| TSEA-44 | Server-side versus client-side rendering: the differences and when to use each | Support Engineer | Atlassian | unknown | c. 2024-12 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | other:web-rendering |
| TSEA-45 | How can you free space in an LVM setup when no new disks are available? | Support Engineer | Atlassian | unknown | c. 2024-12 | vendor | [Prepfully Atlassian SE](https://prepfully.com/interview-questions/atlassian/support-engineer) | page | linux-disk |
| TSEA-46 | What is virtualization, and what are its main types? | Technical Support Engineer | Cloudflare | unknown | c. 2026-10 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | other:virtualization |
| TSEA-47 | When should a highly technical customer issue be escalated? | Technical Support Engineer | Cloudflare | unknown | c. 2026-03 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | cust-priority |
| TSEA-48 | How does UEFI improve boot security over BIOS? | Technical Support Engineer | Cloudflare | unknown | c. 2025-12 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | linux-boot, security |
| TSEA-49 | What steps help an upset customer feel heard? | Technical Support Engineer | Cloudflare | unknown | c. 2025-12 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | cust-angry |
| TSEA-50 | How do you reassure a customer whose fix is taking longer than expected? | Technical Support Engineer | Cloudflare | unknown | c. 2025-12 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | cust-angry, cust-explain |
| TSEA-51 | An app keeps closing at startup: what causes would you check? | Technical Support Engineer | Cloudflare | unknown | c. 2025-12 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | ts-method, linux-logs |
| TSEA-52 | How would you find the root cause of a user's slow internet? | Technical Support Engineer | Cloudflare | unknown | c. 2024-12 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | ts-method, net-tools |

Date notes:
- Glassdoor dates come from search summaries of the reviews. I could not open any review to check them.
- TSEA-03 to TSEA-07: the summary gave these as Cloudflare TSE reports from 2025, but did not tie each topic to one review. Medium confidence.
- TSEA-23 to TSEA-31: the summary said the Salesforce TSE pages list questions from 2025 and early 2026, and that some reviews are older. These dates apply to the page, not to each question. Lower confidence. If they are dropped, the counted total is 43.
- TSEA-32 to TSEA-35: GitLab's own pages as they stood when read on 2026-12-23. They describe the round, not one candidate's interview.
- Prepfully rows (vendor): Prepfully shows relative ages such as "a year ago". I turned them into months from 2026-12-23 (a year ago is about 2025-12; two years ago is about 2024-12, which could be anywhere from mid 2024 to mid 2025). Questions are user-submitted with an "I was asked this" label. Some Cloudflare TSE items look like general IT support questions, so the role label may be loose.

### In the window, vendor, left out of the count

These were also on the Prepfully Cloudflare TSE pages and fall inside 2024 to 2026. I left them out so that vendor rows stay under a third of the counted table.

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSEA-53 | Two lights blink at different intervals: how often are they on together in one hour? | Technical Support Engineer | Cloudflare | unknown | c. 2026-11 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | other:puzzle |
| TSEA-54 | What role does remote help play when a customer sets up a product? | Technical Support Engineer | Cloudflare | unknown | c. 2024-12 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | it-remote |
| TSEA-55 | How do you keep track of the steps you have tried while troubleshooting? | Technical Support Engineer | Cloudflare | unknown | c. 2024-12 | vendor | [Prepfully Cloudflare TSE](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer) | page | ts-method |
| TSEA-56 | What would you ask to estimate a hotel's average guests per night? | Technical Support Engineer | Cloudflare | unknown | c. 2024-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | other:estimation |
| TSEA-57 | A system keeps booting into Safe Mode: why, and how do you fix it? | Technical Support Engineer | Cloudflare | unknown | c. 2024-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | win-os |
| TSEA-58 | What makes queries slow, and how do you fix each cause? | Technical Support Engineer | Cloudflare | unknown | c. 2024-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | db-trouble |

### Reported but undated (not counted)

The search summaries showed these questions without a date I could tie to them. Many may be from 2024 to 2026, but I could not confirm it. They carry most of the networking and sign-in signal.

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSEA-59 | Technical questions on DNS, the HTTP protocol, SSL and caching | Technical Support Engineer | Cloudflare | technical | undated | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | net-dns, net-http, net-tls, net-cdn |
| TSEA-60 | Have you made a free Cloudflare account to test with? | Technical Support Engineer | Cloudflare | unknown | undated | glassdoor | [Glassdoor Cloudflare](https://www.glassdoor.com/Interview/Cloudflare-Interview-E430862-RVW76898519.htm) | snippet | product, beh-learn |
| TSEA-61 | Which Cloudflare product do you like most? | Technical Support Engineer | Cloudflare | unknown | undated | glassdoor | [Glassdoor Cloudflare](https://www.glassdoor.com/Interview/Cloudflare-Interview-E430862-RVW76898519.htm) | snippet | product, beh-why |
| TSEA-62 | Take-home: answer support questions using Twilio's documentation | Technical Support Engineer | Twilio | take-home | undated | glassdoor | [Glassdoor Twilio](https://www.glassdoor.com/Interview/Twilio-Interview-E410790-RVW14688742.htm) | snippet | cust-roleplay, api |
| TSEA-63 | Take-home: write a reply to a customer's email about a product problem | Technical Support Engineer | Twilio | take-home | undated | glassdoor | [Glassdoor Twilio](https://www.glassdoor.ca/Interview/Twilio-Interview-E410790-RVW64593332.htm) | snippet | cust-roleplay |
| TSEA-64 | Technical discussion on SIP, SDP and basic VoIP | Technical Support Engineer | Twilio | technical | undated | glassdoor | [Glassdoor Twilio](https://www.glassdoor.com.au/Interview/Twilio-Interview-E410790-RVW28310878.htm) | snippet | other:voip |
| TSEA-65 | Basic questions on TCP, UDP, HTTP status codes and APIs | Technical Support Engineer | Twilio | technical | undated | glassdoor | [Glassdoor Twilio](https://www.glassdoor.ca/Interview/Twilio-Interview-E410790-RVW36536012.htm) | snippet | net-tcp, net-http, api |
| TSEA-66 | Give an example of calming an irate caller | Technical Support Engineer | Twilio | behavioral | undated | glassdoor | [Glassdoor Twilio](https://www.glassdoor.com/Interview/Twilio-Interview-E410790-RVW44136832.htm) | snippet | cust-angry |
| TSEA-67 | The latest issue you faced, how you solved it, and what you learned from mistakes | Technical Support Engineer | Twilio | behavioral | undated | glassdoor | [Glassdoor Twilio](https://www.glassdoor.ca/Interview/Twilio-Interview-E410790-RVW64593332.htm) | snippet | beh-story |
| TSEA-68 | Questions about Twilio's values | Technical Support Engineer | Twilio | behavioral | undated | glassdoor | [Glassdoor Twilio](https://www.glassdoor.co.uk/Interview/Twilio-Interview-E410790-RVW44136832.htm) | snippet | beh-why |
| TSEA-69 | A difficult situation with a customer: what you did and the outcome | Technical Support Engineer | Twilio | behavioral | undated | glassdoor | [Glassdoor Twilio TSE](https://www.glassdoor.com/Interview/Twilio-Technical-Support-Engineer-Interview-Questions-EI_IE410790.0,6_KO7,33.htm) | snippet | cust-angry, beh-story |
| TSEA-70 | How did you handle a hard project with no help or direction? | Technical Support Engineer | Twilio | behavioral | undated | glassdoor | [Glassdoor Twilio TSE](https://www.glassdoor.com/Interview/Twilio-Technical-Support-Engineer-Interview-Questions-EI_IE410790.0,6_KO7,33.htm) | snippet | beh-story |
| TSEA-71 | Connect to a GitLab install over SSH and debug it live | Support Engineer | GitLab | hands-on | undated | glassdoor | [Glassdoor GitLab SE](https://www.glassdoor.com/Interview/GitLab-Support-Engineer-Interview-Questions-EI_IE1296544.0,6_KO7,23.htm) | snippet | product, linux-ssh, ts-method |
| TSEA-72 | Fix a GitLab install on an Ubuntu server that throws several errors | Support Engineer | GitLab | hands-on | undated | glassdoor | [Glassdoor GitLab SE](https://www.glassdoor.co.uk/Interview/GitLab-Support-Engineer-Interview-Questions-EI_IE1296544.0,6_KO7,23.htm) | snippet | product, linux-logs |
| TSEA-73 | The web page returns a 500 error on load: find out why | Support Engineer | GitLab | hands-on | undated | glassdoor | [Glassdoor GitLab TSE](https://www.glassdoor.com.au/Interview/GitLab-Technical-Support-Engineer-Interview-Questions-EI_IE1296544.0,6_KO7,33.htm) | snippet | net-http, linux-logs, ts-method |
| TSEA-74 | Behavioral round of "what would you do if" and "tell me about a time" questions | Support Engineer | GitLab | behavioral | undated | glassdoor | [Glassdoor GitLab SE](https://www.glassdoor.com/Interview/GitLab-Support-Engineer-Interview-Questions-EI_IE1296544.0,6_KO7,23.htm) | snippet | beh-story |
| TSEA-75 | Name a time you had to show empathy at work | Support Engineer | GitHub | unknown | undated | glassdoor | [Glassdoor GitHub SE](https://www.glassdoor.com/Interview/GitHub-Support-Engineer-Interview-Questions-EI_IE671945.0,6_KO7,23.htm) | snippet | beh-story |
| TSEA-76 | What experience do you have with GitHub? | Support Engineer | GitHub | recruiter | undated | glassdoor | [Glassdoor GitHub SE](https://www.glassdoor.com/Interview/GitHub-Support-Engineer-Interview-Questions-EI_IE671945.0,6_KO7,23.htm) | snippet | product, git |
| TSEA-77 | A time you helped build a diverse or inclusive culture | Enterprise Support Engineer | GitHub | behavioral | undated | glassdoor | [Glassdoor GitHub ESE](https://www.glassdoor.com/Interview/GitHub-Enterprise-Support-Engineer-Interview-Questions-EI_IE671945.0,6_KO7,34.htm) | snippet | beh-story |
| TSEA-78 | Follow-up: what adversity did you face while doing it? | Enterprise Support Engineer | GitHub | behavioral | undated | glassdoor | [Glassdoor GitHub ESE](https://www.glassdoor.com/Interview/GitHub-Enterprise-Support-Engineer-Interview-Questions-EI_IE671945.0,6_KO7,34.htm) | snippet | beh-story |
| TSEA-79 | Linux and Windows troubleshooting questions | Technical Support Engineer | Okta | technical | undated | glassdoor | [Glassdoor Okta TSE](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | linux-cmd, win-os |
| TSEA-80 | DNS and DHCP concepts | Technical Support Engineer | Okta | technical | undated | glassdoor | [Glassdoor Okta TSE](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | net-dns, net-dhcp |
| TSEA-81 | SSO concepts: SAML and OAuth | Technical Support Engineer | Okta | technical | undated | glassdoor | [Glassdoor Okta TSE](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | auth |
| TSEA-82 | How would you troubleshoot a customer's login problems in Okta? | Technical Support Engineer | Okta | technical | undated | glassdoor | [Glassdoor Okta TSE](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | auth, ts-method, product |
| TSEA-83 | MFA and Active Directory questions | Technical Support Engineer | Okta | technical | undated | glassdoor | [Glassdoor Okta TSE](https://www.glassdoor.co.in/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | auth, win-ad |
| TSEA-84 | Are secret questions as secure as multifactor authentication? | Technical Support Engineer | Okta | unknown | undated | glassdoor | [Glassdoor Okta](https://www.glassdoor.co.in/Interview/Okta-Interview-E444756-RVW64757693.htm) | snippet | auth, security |
| TSEA-85 | What experience do you have with REST APIs, SOAP APIs, LDAP and Active Directory? | Technical Support Engineer | Okta | unknown | undated | glassdoor | [Glassdoor Okta](https://www.glassdoor.co.in/Interview/Okta-Interview-E444756-RVW73945759.htm) | snippet | api, win-ad |
| TSEA-86 | Authentication versus authorization, plus basic JavaScript | Developer Support Engineer | Okta | technical | undated | glassdoor | [Glassdoor Okta Developer SE](https://www.glassdoor.com/Interview/Okta-Developer-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | auth, other:javascript |
| TSEA-87 | Where do you see yourself in five years? | Technical Support Engineer | Okta | recruiter | undated | glassdoor | [Glassdoor Okta TSE](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) | snippet | beh-why |
| TSEA-88 | SQL: left join versus inner join | Technical Support Engineer | ServiceNow | technical | undated | glassdoor | [Glassdoor ServiceNow TSE](https://www.glassdoor.com/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm) | snippet | db-sql |
| TSEA-89 | TRUNCATE versus DELETE | Technical Support Engineer | ServiceNow | technical | undated | glassdoor | [Glassdoor ServiceNow TSE](https://www.glassdoor.com/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm) | snippet | db-sql |
| TSEA-90 | JavaScript and Java basics | Technical Support Engineer | ServiceNow | technical | undated | glassdoor | [Glassdoor ServiceNow TSE](https://www.glassdoor.com/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm) | snippet | other:java-js |
| TSEA-91 | P1 and P2 incident scenarios | Technical Support Engineer | ServiceNow | technical | undated | glassdoor | [Glassdoor ServiceNow TSE](https://www.glassdoor.ca/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm) | snippet | incident, cust-priority |
| TSEA-92 | How would you implement LDAP, SAML and SSO? | Senior Technical Support Engineer | ServiceNow | technical | undated | glassdoor | [Glassdoor ServiceNow Sr TSE](https://www.glassdoor.com/Interview/ServiceNow-Sr-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,40.htm) | snippet | auth |
| TSEA-93 | REST versus SOAP | Senior Technical Support Engineer | ServiceNow | technical | undated | glassdoor | [Glassdoor ServiceNow Sr TSE](https://www.glassdoor.com/Interview/ServiceNow-Sr-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,40.htm) | snippet | api |
| TSEA-94 | Strengths, weaknesses, and how you handle customers | Technical Support Engineer | ServiceNow | behavioral | undated | glassdoor | [Glassdoor ServiceNow TSE](https://www.glassdoor.com/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm) | snippet | beh-story, cust-angry |
| TSEA-95 | Prioritization discussion (a round of its own, after technical) | Technical Support Engineer | ServiceNow | panel | undated | glassdoor | [Glassdoor ServiceNow TSE](https://www.glassdoor.com.au/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm) | snippet | cust-priority |
| TSEA-96 | DNS, HTTPS, certificates, IP address types, MAC addresses, and handshakes | Technical Support Engineer | Akamai | technical | undated | glassdoor | [Glassdoor Akamai TSE](https://www.glassdoor.com/Interview/Akamai-Technical-Support-Engineer-Interview-Questions-EI_IE9219.0,6_KO7,33.htm) | snippet | net-dns, net-tls, net-ip-subnet |
| TSEA-97 | Ten quick questions at the end of the first call: HTTP, HTTPS, DDoS, DNS, layer 4 protocols | Technical Support Engineer | Akamai | phone screen | undated | glassdoor | [Glassdoor Akamai TSE](https://www.glassdoor.co.in/Interview/Akamai-Technical-Support-Engineer-Interview-Questions-EI_IE9219.0,6_KO7,33.htm) | snippet | net-http, net-dns, net-tcp, security |
| TSEA-98 | What happens when you enter a website name in the browser? | Technical Support Engineer | Akamai | technical | undated | glassdoor | [Glassdoor Akamai TSE](https://www.glassdoor.ie/Interview/Akamai-Technical-Support-Engineer-Interview-Questions-EI_IE9219.0,6_KO7,33_IP2.htm) | snippet | net-url |
| TSEA-99 | How would you tell attack traffic from normal traffic? | Technical Support Engineer | Akamai | technical | undated | glassdoor | [Glassdoor Akamai TSE](https://www.glassdoor.com/Interview/Akamai-Technical-Support-Engineer-Interview-Questions-EI_IE9219.0,6_KO7,33.htm) | snippet | security, net-cdn |
| TSEA-100 | Topics: REST APIs, SQL, networking, SSO and SAML, front-end troubleshooting, scenarios | Technical Support Engineer | Atlassian | technical | undated (page updated 2025-12) | glassdoor | [Glassdoor Atlassian TSE](https://www.glassdoor.com/Interview/Atlassian-Technical-support-engineer-Interview-Questions-EI_IE115699.0,9_KO10,36.htm) | snippet | api, db-sql, auth |
| TSEA-101 | Troubleshooting scenario covering the SSL process and DNS | Technical Support Engineer | Atlassian | technical | undated | glassdoor | [Glassdoor Atlassian TSE](https://www.glassdoor.co.in/Interview/Atlassian-Interview-Questions-E115699.htm?filter.jobTitleExact=Technical+support-engineer) | snippet | net-tls, net-dns, ts-method |
| TSEA-102 | Java basics and JVM troubleshooting | Technical Support Engineer | Atlassian | technical | undated | glassdoor | [Glassdoor Atlassian TSE](https://www.glassdoor.co.in/Interview/Atlassian-Interview-Questions-E115699.htm?filter.jobTitleExact=Technical+support-engineer) | snippet | other:jvm |
| TSEA-103 | A website shows "page cannot be displayed": what do you do? | Technical Support Engineer | Atlassian | technical | undated | glassdoor | [Glassdoor Atlassian TSE](https://www.glassdoor.com/Interview/Atlassian-Technical-support-engineer-Interview-Questions-EI_IE115699.0,9_KO10,36.htm) | snippet | net-url, ts-method |
| TSEA-104 | How is a domain resolved when you open it in a browser? | Customer Support Engineer | Fastly | technical | undated | glassdoor | [Glassdoor Fastly CSE](https://www.glassdoor.com/Interview/Fastly-Customer-Support-Engineer-Interview-Questions-EI_IE814479.0,6_KO7,32.htm) | snippet | net-dns |
| TSEA-105 | Name some HTTP status codes and what they mean | Customer Support Engineer | Fastly | technical | undated | glassdoor | [Glassdoor Fastly CSE](https://www.glassdoor.com/Interview/Fastly-Customer-Support-Engineer-Interview-Questions-EI_IE814479.0,6_KO7,32.htm) | snippet | net-http |
| TSEA-106 | Explain the TLS protocol | Customer Support Engineer | Fastly | technical | undated | glassdoor | [Glassdoor Fastly CSE](https://www.glassdoor.co.uk/Interview/Fastly-Customer-Support-Engineer-Interview-Questions-EI_IE814479.0,6_KO7,32.htm) | snippet | net-tls |
| TSEA-107 | A customer service experience, as a customer, that left a lasting impression | Customer Support Engineer | Fastly | behavioral | undated | glassdoor | [Glassdoor Fastly CSE](https://www.glassdoor.com/Interview/Fastly-Customer-Support-Engineer-Interview-Questions-EI_IE814479.0,6_KO7,32.htm) | snippet | beh-story |
| TSEA-108 | Write a script that calls an API and does something with the result | Support Engineer | Plaid | take-home | undated | glassdoor | [Glassdoor Plaid SE](https://www.glassdoor.com/Interview/Plaid-Support-Engineer-Interview-Questions-EI_IE1156368.0,5_KO6,22.htm) | snippet | code-script, api |
| TSEA-109 | Your work style on cross-functional teams | Support Engineer | Plaid | unknown | undated | glassdoor | [Glassdoor Plaid SE](https://www.glassdoor.co.in/Interview/Plaid-Support-Engineer-Interview-Questions-EI_IE1156368.0,5_KO6,22.htm) | snippet | beh-onboard |
| TSEA-110 | Describe your experience in a customer-facing support role | Support Engineer | CircleCI | unknown | undated | glassdoor | [Glassdoor CircleCI SE](https://www.glassdoor.com/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm) | snippet | beh-resume |
| TSEA-111 | Have you worked remotely before? | Support Engineer | CircleCI | unknown | undated | glassdoor | [Glassdoor CircleCI SE](https://www.glassdoor.com/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm) | snippet | beh-onboard |
| TSEA-112 | Strengths and weaknesses | Technical Support Engineer | Postman | unknown | undated | glassdoor | [Glassdoor Postman TSE](https://www.glassdoor.com/Interview/Postman-Technical-Support-Engineer-Interview-Questions-EI_IE1926052.0,7_KO8,34.htm) | snippet | beh-resume |
| TSEA-113 | How would you solve a customer's issue when they struggle to explain it by email? | Technical Support Engineer | Postman | unknown | undated | glassdoor | [Glassdoor Postman](https://www.glassdoor.co.uk/Interview/Postman-Interview-Questions-E1926052.htm) | snippet | cust-explain, cust-roleplay |
| TSEA-114 | How do you keep up with technology? | Technical Support Engineer | Tailscale | unknown | undated | glassdoor | [Glassdoor Tailscale TSE](https://www.glassdoor.ca/Interview/Tailscale-Technical-Support-Engineer-Interview-Questions-EI_IE6841860.0,9_KO10,36.htm) | snippet | beh-learn |
| TSEA-115 | How do you contribute to a team? | Support Engineer | HashiCorp | behavioral | undated | glassdoor | [Glassdoor HashiCorp](https://www.glassdoor.co.in/Interview/HashiCorp-Interview-E1359860-RVW70118254.htm) | snippet | beh-story |
| TSEA-116 | Simulation: handle three customer cases with different problems at the same time | Customer Support | Shopify | hands-on | undated | glassdoor | [Glassdoor Shopify Customer Support](https://www.glassdoor.com/Interview/Shopify-Customer-Support-Interview-Questions-EI_IE675933.0,7_KO8,24.htm) | snippet | cust-priority, cust-roleplay |
| TSEA-117 | How do you handle angry customers? | Customer Support | Shopify | unknown | undated | glassdoor | [Glassdoor Shopify Customer Support](https://www.glassdoor.com/Interview/Shopify-Customer-Support-Interview-Questions-EI_IE675933.0,7_KO8,24.htm) | snippet | cust-angry |
| TSEA-118 | How do you handle feedback? | Customer Support | Shopify | unknown | undated | glassdoor | [Glassdoor Shopify Customer Support](https://www.glassdoor.com/Interview/Shopify-Customer-Support-Interview-Questions-EI_IE675933.0,7_KO8,24.htm) | snippet | beh-story |
| TSEA-119 | Life story interview: walk through your life and career | Customer Support | Shopify | behavioral | undated | glassdoor | [Glassdoor Shopify Customer Support](https://www.glassdoor.com/Interview/Shopify-Customer-Support-Interview-Questions-EI_IE675933.0,7_KO8,24.htm) | snippet | beh-resume |
| TSEA-120 | Give troubleshooting examples from your past work | Technical Support Engineer | Zoom | technical | undated | glassdoor | [Glassdoor Zoom TSE](https://www.glassdoor.ie/Interview/Zoom-Video-Communications-Technical-Support-Engineer-Interview-Questions-EI_IE924644.0,25_KO26,52.htm) | snippet | ts-method, beh-story |
| TSEA-121 | A challenging situation, or a time you failed | Technical Support Engineer | Zoom | behavioral | undated | glassdoor | [Glassdoor Zoom TSE](https://www.glassdoor.ie/Interview/Zoom-Video-Communications-Technical-Support-Engineer-Interview-Questions-EI_IE924644.0,25_KO26,52.htm) | snippet | beh-story |
| TSEA-122 | Why do you want to work at Zoom? | Technical Support Engineer | Zoom | unknown | undated | glassdoor | [Glassdoor Zoom TSE](https://www.glassdoor.ie/Interview/Zoom-Video-Communications-Technical-Support-Engineer-Interview-Questions-EI_IE924644.0,25_KO26,52.htm) | snippet | beh-why |
| TSEA-123 | Questions on Zoom's products, motto and culture principles | Technical Support Engineer | Zoom | unknown | undated | glassdoor | [Glassdoor Zoom TSE](https://www.glassdoor.co.in/Interview/Zoom-Communications-Technical-Support-Engineer-Interview-Questions-EI_IE924644.0,19_KO20,46.htm) | snippet | product, beh-why |

Note on the undated Glassdoor links: the search summaries name the page, and sometimes a review page, but not always the exact review a question came from. Where the summary named a page listing, that listing is linked.

## 3. Older, not counted (before 2024)

| ID | Question (paraphrase) | Role | Employer | Round | Date | Source type | Source | Read how | Tags |
|---|---|---|---|---|---|---|---|---|---|
| TSEA-124 | Answer about 10 real customer emails as if you were replying to the customers | Support Engineer | Stripe | assessment | 2014 to 2018 | glassdoor | [Glassdoor Stripe SE](https://www.glassdoor.com/Interview/Stripe-Support-Engineer-Interview-Questions-EI_IE671932.0,6_KO7,23.htm) | snippet | cust-roleplay |
| TSEA-125 | Take-home: answer general and code-debugging customer queries, citing Stripe's docs | Support Engineer | Stripe | take-home | 2014 to 2018 | glassdoor | [Glassdoor Stripe review](https://www.glassdoor.sg/Interview/Stripe-Interview-E671932-RVW4506775.htm) | snippet | cust-roleplay, api, code-script |
| TSEA-126 | How would you prioritize a set of customer queries? | Support Engineer | Stripe | unknown | 2014 to 2018 | glassdoor | [Glassdoor Stripe SE](https://www.glassdoor.co.in/Interview/Stripe-Support-Engineer-Interview-Questions-EI_IE671932.0,6_KO7,23.htm) | snippet | cust-priority |
| TSEA-127 | How would you improve the dashboard? (talk with a support team lead) | Support Engineer | Stripe | hiring manager | 2014 to 2018 | glassdoor | [Glassdoor Stripe SE](https://www.glassdoor.com/Interview/Stripe-Support-Engineer-Interview-Questions-EI_IE671932.0,6_KO7,23.htm) | snippet | product |
| TSEA-128 | A basic technical question about handling spaces, in a 45-minute video call | Support Engineer | Stripe | technical | 2014 to 2018 | glassdoor | [Glassdoor Stripe review](https://www.glassdoor.co.nz/Interview/Stripe-Interview-E671932-RVW10234143.htm) | snippet | other:unclear |
| TSEA-129 | A time you managed KPI and SLA expectations | Product Support Specialist | Stripe | behavioral | 2014 to 2018 | glassdoor | [Glassdoor Stripe](https://www.glassdoor.ca/Interview/Stripe-Interview-E671932-RVW17889830.htm) | snippet | itil-ticket, beh-story |
| TSEA-130 | Three technical interviews, easy to hard, on internet protocols and APIs, after a take-home | Technical Support Engineer | Twilio | technical | 2022-05 | glassdoor | [Glassdoor Twilio TSE I](https://clear.glassdoor.nl/Interview/Twilio-Technical-Support-Engineer-I-Interview-Questions-EI_IE410790.0,6_KO7,35_IP9.htm) | snippet | net-http, api |
| TSEA-131 | First step: about 10 mock-ticket questions on customer service, DNS and HTTP troubleshooting, CDN basics | Technical Support Engineer | Cloudflare | assessment | 2022 | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | cust-roleplay, net-dns, net-http, net-cdn |
| TSEA-132 | A 2-hour exam by email before any phone interview | Technical Support Engineer | Cloudflare | assessment | 2022 | glassdoor | [Glassdoor Cloudflare TSE](https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) | snippet | other:assessment |
| TSEA-133 | How does DNS work? | Solutions Engineer | Cloudflare | technical | 2021 | glassdoor | [Glassdoor QTN 4072122](https://www.glassdoor.com/Interview/How-does-DNS-work-Explain-a-TLS-connection-What-is-subnetting-Do-you-know-javascript-QTN_4072122.htm) | snippet | net-dns |
| TSEA-134 | Explain a TLS connection | Solutions Engineer | Cloudflare | technical | 2021 | glassdoor | [Glassdoor QTN 4072122](https://www.glassdoor.com/Interview/How-does-DNS-work-Explain-a-TLS-connection-What-is-subnetting-Do-you-know-javascript-QTN_4072122.htm) | snippet | net-tls |
| TSEA-135 | What is subnetting? | Solutions Engineer | Cloudflare | technical | 2021 | glassdoor | [Glassdoor QTN 4072122](https://www.glassdoor.com/Interview/How-does-DNS-work-Explain-a-TLS-connection-What-is-subnetting-Do-you-know-javascript-QTN_4072122.htm) | snippet | net-ip-subnet |
| TSEA-136 | Do you know JavaScript? | Solutions Engineer | Cloudflare | technical | 2021 | glassdoor | [Glassdoor QTN 4072122](https://www.glassdoor.com/Interview/How-does-DNS-work-Explain-a-TLS-connection-What-is-subnetting-Do-you-know-javascript-QTN_4072122.htm) | snippet | other:javascript |
| TSEA-137 | SAML and OAuth questions, plus a technical challenge in an Okta environment | Technical Support Engineer | Okta | technical | 2021 | glassdoor | [Glassdoor Okta](https://www.glassdoor.co.uk/Interview/Okta-Interview-E444756-RVW43657960.htm) | snippet | auth, product |
| TSEA-138 | Which tools do you use to diagnose blue screen errors? | Technical Support Engineer | Cloudflare | unknown | c. 2023-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | win-os |
| TSEA-139 | Security best practices when handling customer data | Technical Support Engineer | Cloudflare | unknown | c. 2023-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | security |
| TSEA-140 | How do Windows and Linux security features differ? | Technical Support Engineer | Cloudflare | unknown | c. 2023-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | security, win-os |
| TSEA-141 | How do you tell a software bug crash from a hardware failure? | Technical Support Engineer | Cloudflare | unknown | c. 2023-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | ts-method, hw-pc |
| TSEA-142 | What does a support engineer's typical day involve? | Technical Support Engineer | Cloudflare | unknown | c. 2023-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | beh-onboard |
| TSEA-143 | What checks do you run for an internet connection problem? | Technical Support Engineer | Cloudflare | unknown | c. 2023-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | net-tools, ts-method |
| TSEA-144 | Maximum transfer speed in a switched Fibre Channel network | Technical Support Engineer | Cloudflare | unknown | c. 2023-12 | vendor | [Prepfully Cloudflare TSE p2](https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2) | page | other:storage |

## 4. Counts (main counted table, TSEA-01 to TSEA-52)

Total counted: 52 (target 40 met; the 60 to 80 aim not met). Without the Salesforce page-level rows: 43.

By source type:

| Source type | Rows | Share |
|---|---|---|
| glassdoor | 31 | 60% |
| vendor (Prepfully) | 17 | 33% (32.7%, just under a third) |
| employer (GitLab handbook) | 4 | 8% |
| reddit, blind, medium, blog, youtube, leetcode | 0 | 0% |

By employer:

| Employer | Rows | Of which vendor |
|---|---|---|
| Cloudflare | 17 | 7 |
| Atlassian | 10 | 10 |
| Salesforce | 9 | 0 |
| Zendesk | 7 | 0 |
| GitLab | 4 | 0 |
| Supabase | 2 | 0 |
| Twilio | 2 | 0 |
| ServiceNow | 1 | 0 |
| Stripe, GitHub, HashiCorp, Okta, Auth0, Shopify, CircleCI, Chainguard, Tailscale, Fastly, Akamai, Postman, Sentry, Vercel, Netlify, Plaid, Zoom, Slack | 0 | 0 |

Of those 18 employers, Stripe, GitHub, HashiCorp, Okta, Shopify, CircleCI, Tailscale, Fastly, Akamai, Postman, Plaid and Zoom appear only in the undated or older tables. I found nothing for Chainguard, Sentry (support), Vercel (support), Netlify, Slack or Auth0 (support).

By round:

| Round | Rows |
|---|---|
| unknown | 24 (all 17 vendor rows, plus 7 Glassdoor rows) |
| technical | 16 |
| assessment | 3 |
| hands-on | 3 |
| phone screen | 2 |
| behavioral | 2 |
| take-home | 1 |
| coding | 1 |
| recruiter, panel, hiring manager, final | 0 |

By topic tag (one row can have several tags; 69 tags over 52 rows):

| Tag | Rows |
|---|---|
| ts-method | 8 |
| product | 7 |
| cust-angry | 5 |
| cust-priority | 4 |
| security | 4 |
| db-sql | 3 |
| api | 3 |
| cust-roleplay | 2 |
| cust-explain | 2 |
| beh-onboard | 2 |
| code-script | 2 |
| net-tools | 2 |
| other:assessment | 2 |
| other:oop | 2 |
| 1 row each | auth, beh-story, beh-resume, beh-learn, cust-unknown, net-cdn, net-tcp, net-dns, net-ip-subnet, net-osi, net-http, net-lb, net-dhcp, linux-ssh, linux-disk, linux-boot, linux-logs, incident, db-trouble, other:web-rendering, other:virtualization |

Grouped: support craft tags (ts-method, cust-*) 21; networking (net-*) 10; product 7; security and auth 5; data (db-*) 4; API 3; Linux 4; behavior (beh-*) 5.

For comparison, the 65 undated rows (TSEA-59 to TSEA-123) tilt the other way: networking tags appear 23 times (net-dns 6, net-http 5, net-tls 4, net-tcp 2, net-url 2, net-cdn 2, net-ip-subnet 1, net-dhcp 1), auth 7, api 6, product 7, ts-method 6, beh-story 13. So networking and sign-in are frequent in what candidates report. They just could not be dated here.

## 5. Depth notes: follow-up chains for the 8 most frequent tags

The reports rarely spell out a chain of follow-ups. Most snippets give one opening question or a topic list. Below, "Reported" is what the sources show and "Inference" is my reading. Use the inferences as study guidance, not as evidence.

### ts-method (8 rows)
- Reported: GitLab makes this a 90-minute live round. The candidate uses their own Bash terminal and SSH key, gets into a broken GitLab server, and fixes break-fix and bug-fix scenarios. Failing it ends the process before the behavioral panel ([GitLab job family](https://handbook.gitlab.com/job-families/engineering/support-engineer)). Candidates describe an Ubuntu box throwing several errors, and a page returning 500 (TSEA-71 to TSEA-73, undated). Zendesk used a written assessment of troubleshooting scenarios in 2025 (TSEA-14). A 2025 Zendesk principal-level question chained "how do you find the bug" into "how do you get it fixed while keeping engineering and the customer informed" (TSEA-15 to TSEA-16). Okta's third round reportedly went much deeper than the others, with a scenario on troubleshooting a customer's login (TSEA-82, undated).
- Chain seen: GitLab: connect over SSH, then read the errors, then fix the install, then a 500 on the web page. Zendesk: method, then communication while it is fixed.
- Depth: the deepest reported item in this file. It is hands-on on a real Linux server, not just a verbal walk-through.
- Inference: for a GitLab-style round, practice reading service status and logs on a Linux box, checking disk, memory and permissions, and restarting cleanly. Say each step aloud, because they score the customer scenario in the same session.

### product (7 rows)
- Reported: Cloudflare asked about its own products in 2024 (TSEA-02). Undated reports add whether you made a free Cloudflare account to test, and which Cloudflare product you like most (TSEA-60, TSEA-61). Salesforce TSE questions went into platform code: an Apex HTTP callout, LWC lifecycle hooks and triggers (TSEA-27 to TSEA-29). Supabase asked about Postgres row-level security (TSEA-19). GitLab's job family expects Rails console fluency and Linux skills near RHCE or LFCE level.
- Chain seen: none spelled out.
- Depth: at Salesforce and GitLab, product questions reach working code and admin level. At Cloudflare, they are framed as familiarity checks.
- Inference: before any of these loops, set up a free account or local install and break something on purpose. The Cloudflare "did you make a free account" question suggests they reward having done this.

### cust-angry (5 rows)
- Reported: difficult customers came up at Cloudflare (2024-01), Salesforce (2025 to 2026), and in vendor items for Atlassian and Cloudflare (calm a frustrated customer while still working the issue; make an upset customer feel heard; reassure when a fix is slow). Undated Twilio reports ask for calming an irate caller, and a difficult customer situation with what you did and the outcome (TSEA-66, TSEA-69).
- Chain seen: Twilio: situation, then your action, then the outcome.
- Depth: single STAR questions. No report shows a live angry-customer role play at these employers, except Shopify's three-case simulation for a non-engineering support role (TSEA-116, undated).
- Inference: have one story where the customer was right and one where they were wrong, each with a number for the outcome.

### cust-priority (4 rows)
- Reported: Zendesk (keep teams and customer informed while a bug is fixed, 2025-05), Salesforce (pressure and competing priorities), Atlassian vendor item (which task first), Cloudflare vendor item (when to escalate a highly technical issue). ServiceNow gives prioritization its own discussion round and asks P1 and P2 scenarios (TSEA-91, TSEA-95, undated). Stripe asked candidates to rank a set of customer queries (older, TSEA-126). Shopify ran a live simulation of three cases at once (undated).
- Chain seen: ServiceNow: behavioral round, then technical, then a separate prioritization discussion.
- Depth: at ServiceNow and Shopify this is an exercise, not just a question.
- Inference: practice ranking 5 to 6 mixed tickets (an outage, a security report, a billing question, a feature request) by impact and urgency, saying what you tell each customer while they wait.

### security (4 rows)
- Reported: Cloudflare: DDoS basics (2025). Supabase: row-level security (2025-08). Atlassian vendor: first steps on a suspected account breach. Cloudflare vendor: UEFI versus BIOS boot security. Undated: Akamai asked how to tell attack traffic from normal traffic (TSEA-99). Okta asked whether secret questions are as safe as MFA (TSEA-84).
- Chain seen: none spelled out.
- Depth: concept level in every report found.
- Inference: for CDN and edge employers (Cloudflare, Akamai, Fastly), expect DDoS to lead into the difference between network-layer and application-layer attacks, then how a CDN or rate limiting absorbs each. No report confirmed this chain.

### db-sql (3 rows)
- Reported: Supabase (2025-08): the screen asked about SQL skill and row-level security, and the candidate was told limited SQL would make the technical screen hard (TSEA-18, TSEA-19). Salesforce: basic SQL concepts. Undated ServiceNow: left join versus inner join, TRUNCATE versus DELETE (TSEA-88, TSEA-89). Atlassian vendor: speed up a query with several joins (TSEA-40).
- Chain seen: Supabase: SQL skill, then RLS, with a warning that the next round tests SQL in depth.
- Depth: Supabase is the one employer here where SQL looks like a gate. Elsewhere it is basic concepts.
- Inference: for Supabase, write and debug real Postgres queries and RLS policies before the screen.

### api (3 rows)
- Reported: Zendesk technical questions on APIs (2024). Salesforce: SOAP versus REST, and an HTTP callout from Apex. Undated: Twilio basic questions on TCP, UDP, HTTP codes and APIs (TSEA-65). Plaid asked for a script that calls an API and uses the result (TSEA-108). Okta asked about REST, SOAP and LDAP experience (TSEA-85). Stripe's older take-home mixed general customer queries with code-debugging ones, answered from Stripe's docs (TSEA-125).
- Chain seen: none spelled out.
- Depth: concept level, except Plaid's script and Stripe's code-debugging take-home.
- Gap: no report I could find, dated or not, names a failing webhook, rate limits and 429, reading a curl command, auth header errors or SDK errors. Vendor prep pages for Twilio do suggest webhook signature checks, handling the same webhook twice, and backoff under rate limits ([AlgoCademy Twilio](https://algocademy.com/blog/top-20-twilio-interview-questions-master-your-tech-interview/), [Copilot Interview Twilio](https://copilotinterview.com/blog/twilio-coding-interview-questions); vendor, aimed at software engineers, not counted). Per the owner's rule, a missing report is not proof the topic goes untested.

### cust-roleplay (2 rows)
- Reported: GitLab's written assessment has customer scenarios and checks written English. The 90-minute technical round also has a customer scenario (TSEA-32, TSEA-35). Undated Twilio take-homes asked for answers from Twilio's docs and a reply to a customer email (TSEA-62, TSEA-63). Older reports: Stripe asked for replies to about 10 real customer emails (TSEA-124), and Cloudflare in 2022 used about 10 mock-ticket questions mixing customer service with DNS and HTTP troubleshooting (TSEA-131).
- Chain seen: written test first, then live interviews (GitLab, Twilio, Cloudflare in 2022, Stripe).
- Depth: graded written work, judged on technical accuracy and on writing.
- Inference: the written reply is a frequent first gate at API and CDN companies. Practice a reply that restates the problem, gives the cause, lists steps with links to docs, and says what happens next.

### Networking and sign-in (frequent in undated reports)
Not in the top 8 of the dated table, but these are the most common topics in the undated rows, and they matter for the owner's target roles:
- DNS, HTTP, TLS and caching at Cloudflare (TSEA-59). DNS, HTTPS, certificates, handshakes and "what happens when you type a website" at Akamai (TSEA-96 to TSEA-98). Domain resolution, HTTP status codes and TLS at Fastly (TSEA-104 to TSEA-106). The SSL process, DNS and "page cannot be displayed" at Atlassian (TSEA-101, TSEA-103). The dated Cloudflare reports add TCP versus UDP, the OSI model and DDoS (2025), and a 2026 adjacent-role screen opened with "tell me everything about HTTP", then proxies.
- Sign-in: SAML and OAuth concepts, then a scenario on troubleshooting a customer's Okta login (TSEA-81, TSEA-82). MFA and Active Directory (TSEA-83). SSO at Zendesk (2024) and Atlassian (undated). A ServiceNow senior question on implementing LDAP, SAML and SSO (TSEA-92).
- Chain seen: Okta: concepts, then a login scenario, in a deeper third round. Cloudflare (2026): an open "everything about HTTP", then proxies. Akamai: ten quick fundamentals at the end of the first call, then deeper rounds.
- Gap: no report names Cloudflare 52x errors (origin unreachable, timeouts, TLS handshake failures at the origin) as a question. Given Cloudflare's mock-ticket format on DNS and HTTP troubleshooting (2022) and its posting asking for DNS, SSL/TLS and HTTP troubleshooting, a 5xx-at-the-edge ticket is a likely shape. That is inference, not evidence.

## 6. Process facts

| Employer | Fact | Source | Date |
|---|---|---|---|
| GitLab | Stages in order: technical assessment; 30-minute recruiter screen; 90-minute technical interview with a support team member (live break-fix and bug-fix scenarios plus customer scenarios; you need a Bash-capable terminal and a local SSH key pair, Git Bash on Windows; failing it cancels the behavioral round); optional question call with a support team member that does not affect the decision; 60-minute behavioral panel with a Support Engineering Manager and one other team member; 60-minute interview with a Senior Manager or Director of Support; reference checks; optional call with a team member resource group; offer. The page says the process usually has five stages, but it lists more steps than that. | [GitLab Support Engineer job family](https://handbook.gitlab.com/job-families/engineering/support-engineer) (page) | read 2026-12-23 |
| GitLab | Skills expected: Linux admin near LFCE or RHCE level, Git and CI/CD, strong Ruby on Rails console use (other MVC frameworks accepted), understanding of Kubernetes and serverless, DevOps basics, explaining technical topics to mixed audiences. Networking is not listed. | same | read 2026-12-23 |
| GitLab | The assessment holds customer scenarios, technical questions and a written English check, reviewed by support engineers. Candidates may hear back within about three business days of the technical interview. The panel includes at least one non-male interviewer. The full technical interview process is kept in the Support Team project. | [GitLab candidate FAQ](https://handbook.gitlab.com/handbook/hiring/candidate-faq), [Support Hiring](https://handbook.gitlab.com/handbook/support/managers/hiring) (snippet) | current pages |
| GitLab | A 2026 aggregator says some roles get a self-contained merge request to review before a 90-minute screen-share interview, and that AI help in prep is allowed if disclosed. Not confirmed for support roles. | [Hyring GitLab](https://hyring.com/jobseeker-toolkit/interview-questions/company/gitlab) (vendor, snippet) | 2026 |
| Cloudflare | Glassdoor aggregate for TSE: difficulty 2.8 of 5, 29% positive experiences, about 63 days on average to hire. 2025 reports: a 30-minute interview with a support lead mixing behavioral and technical questions; an Austin loop of back-to-back interviews over about 3 hours with different teams on one day; a take-home or skills test, which one candidate wished had come after the screen. Total time reported as about 2 to 5 months. | [Glassdoor Cloudflare TSE](https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) (snippet) | 2025 |
| Cloudflare | The TSE posting asks for 2 or more years in technical support and skill in troubleshooting DNS, SSL/TLS and HTTP and in website performance. | [Built In posting](https://builtin.com/job/technical-support-engineer/4002518) (snippet) | posting date not shown |
| Cloudflare | 2022: first contact was an email asking for a 2-hour exam; a Seattle first step was about 10 mock-ticket questions. | [Glassdoor Cloudflare TSE](https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm) (snippet) | 2022 (older) |
| Cloudflare | A prep vendor says the TSE loop usually has 5 rounds and tests TCP/IP, DNS and HTTP. | [Cleverprep](https://www.cleverprep.com/companies/cloudflare/technical-support-engineer) (vendor, snippet) | undated |
| Twilio | Glassdoor aggregate for TSE: difficulty about 3 of 5, 45% positive. Stages include phone screens, one-on-ones, presentations and skills tests. A 2025 review: recruiter, then a coding challenge, then about 5 team interviews. Others: a take-home with a list of resources must be passed before the interview rounds; one older report describes a 4-hour onsite with four employees. | [Glassdoor Twilio TSE](https://www.glassdoor.com/Interview/Twilio-Technical-Support-Engineer-Interview-Questions-EI_IE410790.0,6_KO7,33.htm) (snippet) | 2025 and undated |
| Stripe | A 2026 Blind comment on a similar Stripe role (posted under Metronome, which Stripe acquired in January 2026): recruiter, hiring manager, a behavioral take-home, 4 onsite behavioral and technical rounds, a skip-level manager, references. Whether this was a support role is unclear. | [Blind](https://www.teamblind.com/post/latest-interview-at-stripe-63femns7) (snippet) | 2026 |
| Stripe | Older support reports (2014 to 2018): a documentation-based written test answering customer queries, then technical, behavioral and support-oriented interviews, and a talk with a support team lead. A later Dublin TSE candidate found the docs-based assessment hard and the final-round expectations unclear (date not shown). | [Glassdoor Stripe SE](https://www.glassdoor.com/Interview/Stripe-Support-Engineer-Interview-Questions-EI_IE671932.0,6_KO7,23.htm) (snippet) | 2014 to 2018 |
| Zendesk | TSE difficulty 2.6 of 5 on a small sample; phone interview the most common stage. 2025 TSE: a technical knowledge assessment of troubleshooting scenarios plus a language test for a bilingual role. Another: recruiter, hiring manager, culture fit, then technical rounds. Premier Support Engineer (2025-11): about 4 weeks, three manager interviews, then one with two Premier Support Engineers. | [Glassdoor Zendesk TSE](https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm), [Premier SE](https://www.glassdoor.com/Interview/Zendesk-Premier-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,32.htm) (snippet) | 2024 to 2025 |
| Atlassian | A one-hour technical interview, then a one-hour troubleshooting interview run by technical leads, then two culture-fit interviews. A guide for the Jira Cloud support role stresses browser dev tools, front-end troubleshooting and HAR file analysis. | [Glassdoor Atlassian TSE](https://www.glassdoor.com/Interview/Atlassian-Technical-support-engineer-Interview-Questions-EI_IE115699.0,9_KO10,36.htm) (snippet, page updated 2025-12); [Naukri Code360 guide](https://www.naukri.com/code360/library/cloud-support-engineer-at-atlassian) (vendor-like, snippet) | 2025-12 page |
| Salesforce | TSE difficulty 3 of 5, about 77% positive. Rounds: screening or HR, technical (SQL, Java, JavaScript, Apex, Python concepts plus some behavioral), manager or behavioral. Some candidates also had a coding test or a communication assessment. | [Glassdoor Salesforce TSE](https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm) (snippet) | 2025 to 2026 page |
| ServiceNow | 2 to 4 rounds. One: manager, then technical, then senior management. Another (Orlando area): behavioral, then technical, then a prioritization discussion. A 2026 prep guide describes five rounds: recruiter, troubleshooting, customer scenario, technical panel, hiring manager. | [Glassdoor ServiceNow TSE](https://www.glassdoor.com/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm) (snippet); [NoraHQ guide](https://interview.norahq.com/interview-guides/servicenow-technical-support-engineer-interview-guide-2026) (vendor, snippet) | undated; 2026 |
| Akamai | TSE difficulty 3.1 of 5, 77% positive. Stage mix on small samples: IQ test 27%, one-on-one 18%, presentation 18% (5 interviews); another sample shows phone 26%, one-on-one 18%, skills test 13% (14 interviews). One February 2025 report is listed, with few details. | [Glassdoor Akamai TSE](https://www.glassdoor.com/Interview/Akamai-Technical-Support-Engineer-Interview-Questions-EI_IE9219.0,6_KO7,33.htm), [Associate TSE](https://www.glassdoor.com/Interview/Akamai-Associate-Technical-Support-Engineer-Interview-Questions-EI_IE9219.0,6_KO7,43.htm) (snippet) | 2025-02 and undated |
| Fastly | London Senior Customer Support Engineer: 5 stages (technical interview, values interview, HR, two team-member interviews). | [Glassdoor Fastly CSE](https://www.glassdoor.com/Interview/Fastly-Customer-Support-Engineer-Interview-Questions-EI_IE814479.0,6_KO7,32.htm) (snippet) | undated |
| Plaid | Recruiter screen, take-home coding exercise, onsite panel with a technical exercise. A TSE reviewer said the take-home was followed only by a next-step or rejection email, and that the same assessment had been in use for years. | [Glassdoor Plaid SE](https://www.glassdoor.com/Interview/Plaid-Support-Engineer-Interview-Questions-EI_IE1156368.0,5_KO6,22.htm), [Plaid TSE](https://www.glassdoor.com/Interview/Plaid-Technical-Support-Engineer-Interview-Questions-EI_IE1156368.0,5_KO6,32.htm) (snippet) | undated |
| CircleCI | Interviews about 45 minutes each, described as friendly (3 reviews). | [Glassdoor CircleCI SE](https://www.glassdoor.com/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm) (snippet) | undated |
| Supabase | Support Engineer process took about a week (2025-08), with SQL and row-level security up front. A prep site says no fixed interview sequence or take-home is confirmed. | [Glassdoor Supabase SE](https://www.glassdoor.ca/Interview/Supabase-Support-Engineer-Interview-Questions-EI_IE7639911.0,8_KO9,25.htm) (snippet); [PracHub](https://prachub.com/resources/supabase-support-engineer-interview-preparation-postgres-troubleshooting-and-customer-answers) (vendor) | 2025-08 |
| Shopify | Customer Support: an email with a few questions, a general first interview, then a simulation of three cases at once. Another report: a life-story interview, a technical test, and a panel with the team lead. | [Glassdoor Shopify Customer Support](https://www.glassdoor.com/Interview/Shopify-Customer-Support-Interview-Questions-EI_IE675933.0,7_KO8,24.htm) (snippet) | undated (some 2025) |
| HashiCorp | The Sr. Support Engineer (Vault) posting expects you to stand up and bootstrap a Vault cluster without help, and to start preparing for the Vault certification. Behavioral reports use STAR-style competency questions. | [HashiCorp careers posting](https://hashicorp.com/career/6461926) (snippet); [Glassdoor HashiCorp](https://www.glassdoor.co.in/Interview/HashiCorp-Interview-E1359860-RVW70118254.htm) (snippet) | undated |
| Okta | Technical Support Engineer: the third round was technical and much deeper than the earlier ones. | [Glassdoor Okta TSE](https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm) (snippet) | undated |
| GitHub | Support Engineer: one report describes a two-part interview with a recruiter and a written evaluation. The Glassdoor page held only 11 questions and 8 reviews. A Staff Software Engineer (not support) did a live check-out of Ruby code, deployed GitHub Enterprise Server and troubleshot it. | [Glassdoor GitHub SE](https://www.glassdoor.com/Interview/GitHub-Support-Engineer-Interview-Questions-EI_IE671945.0,6_KO7,23.htm) (snippet) | undated |
| Zoom | TSE: presentation and one-on-one are the common stages (one submitted interview). One Amsterdam entry is dated 2024-01. | [Glassdoor Zoom TSE](https://www.glassdoor.co.in/Interview/Zoom-Communications-Technical-Support-Engineer-Interview-Questions-EI_IE924644.0,19_KO20,46.htm) (snippet) | 2024-01 and undated |

Gaps in process facts: I found no published support hiring page for Cloudflare, Stripe, Twilio or HashiCorp. Searches for them returned only Glassdoor and prep vendors, and the Cloudflare TV recruiting page had no interview text. Nothing was found for Chainguard, Sentry, Vercel, Netlify, Slack or Auth0 support roles.

## 7. Source list

Employer pages:
- GitLab, Support Engineer job family: https://handbook.gitlab.com/job-families/engineering/support-engineer (read in full 2026-12-23)
- GitLab, Candidate FAQ: https://handbook.gitlab.com/handbook/hiring/candidate-faq (snippet; current)
- GitLab, Support Hiring: https://handbook.gitlab.com/handbook/support/managers/hiring (snippet; page body did not load)
- GitLab, Interviewing for Customer Support: https://handbook.gitlab.com/handbook/hiring/interviewing/customer-support-interviewing (snippet; page body did not load)
- GitLab Support Engineer posting: https://boards.greenhouse.io/gitlab/jobs/5112746002 (snippet: says a Bash terminal is needed; fetch timed out)
- Cloudflare TSE posting on Built In: https://builtin.com/job/technical-support-engineer/4002518 (snippet; date not shown)
- HashiCorp Sr. Support Engineer (Vault) posting: https://hashicorp.com/career/6461926 (snippet; date not shown)

Glassdoor (all read as search snippets; Glassdoor blocks fetches and shows a sign-in wall):
- Cloudflare TSE: https://www.glassdoor.com/Interview/Cloudflare-Technical-Support-Engineer-Interview-Questions-EI_IE430862.0,10_KO11,37.htm (reviews 2022 to 2025)
- Cloudflare review RVW99022246 (Solutions Engineer, 2026-04-12): https://www.glassdoor.com.au/Interview/Cloudflare-Interview-E430862-RVW99022246.htm
- Cloudflare review RVW76898519: https://www.glassdoor.com/Interview/Cloudflare-Interview-E430862-RVW76898519.htm
- Cloudflare question QTN 4072122 (2021): https://www.glassdoor.com/Interview/How-does-DNS-work-Explain-a-TLS-connection-What-is-subnetting-Do-you-know-javascript-QTN_4072122.htm
- Twilio TSE: https://www.glassdoor.com/Interview/Twilio-Technical-Support-Engineer-Interview-Questions-EI_IE410790.0,6_KO7,33.htm
- Twilio TSE I (2022-05 Madrid): https://clear.glassdoor.nl/Interview/Twilio-Technical-Support-Engineer-I-Interview-Questions-EI_IE410790.0,6_KO7,35_IP9.htm
- Twilio reviews: https://www.glassdoor.com/Interview/Twilio-Interview-E410790-RVW14688742.htm, https://www.glassdoor.ca/Interview/Twilio-Interview-E410790-RVW64593332.htm, https://www.glassdoor.com.au/Interview/Twilio-Interview-E410790-RVW28310878.htm, https://www.glassdoor.ca/Interview/Twilio-Interview-E410790-RVW36536012.htm, https://www.glassdoor.com/Interview/Twilio-Interview-E410790-RVW44136832.htm
- Stripe Support Engineer: https://www.glassdoor.com/Interview/Stripe-Support-Engineer-Interview-Questions-EI_IE671932.0,6_KO7,23.htm and https://www.glassdoor.co.in/Interview/Stripe-Support-Engineer-Interview-Questions-EI_IE671932.0,6_KO7,23.htm (2014 to 2018)
- Stripe reviews: https://www.glassdoor.sg/Interview/Stripe-Interview-E671932-RVW4506775.htm, https://www.glassdoor.co.nz/Interview/Stripe-Interview-E671932-RVW10234143.htm, https://www.glassdoor.ca/Interview/Stripe-Interview-E671932-RVW17889830.htm
- GitLab Support Engineer: https://www.glassdoor.com/Interview/GitLab-Support-Engineer-Interview-Questions-EI_IE1296544.0,6_KO7,23.htm; GitLab TSE: https://www.glassdoor.com.au/Interview/GitLab-Technical-Support-Engineer-Interview-Questions-EI_IE1296544.0,6_KO7,33.htm
- GitHub Support Engineer: https://www.glassdoor.com/Interview/GitHub-Support-Engineer-Interview-Questions-EI_IE671945.0,6_KO7,23.htm; Enterprise Support Engineer: https://www.glassdoor.com/Interview/GitHub-Enterprise-Support-Engineer-Interview-Questions-EI_IE671945.0,6_KO7,34.htm
- HashiCorp review: https://www.glassdoor.co.in/Interview/HashiCorp-Interview-E1359860-RVW70118254.htm
- Okta TSE: https://www.glassdoor.com/Interview/Okta-Technical-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm; Developer Support Engineer: https://www.glassdoor.com/Interview/Okta-Developer-Support-Engineer-Interview-Questions-EI_IE444756.0,4_KO5,31.htm; reviews: https://www.glassdoor.co.in/Interview/Okta-Interview-E444756-RVW64757693.htm, https://www.glassdoor.co.in/Interview/Okta-Interview-E444756-RVW73945759.htm, https://www.glassdoor.co.uk/Interview/Okta-Interview-E444756-RVW43657960.htm (2021)
- Zendesk TSE: https://www.glassdoor.com/Interview/Zendesk-Technical-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,34.htm; Premier Support Engineer: https://www.glassdoor.com/Interview/Zendesk-Premier-Support-Engineer-Interview-Questions-EI_IE360923.0,7_KO8,32.htm (2024 to 2025)
- Shopify Customer Support: https://www.glassdoor.com/Interview/Shopify-Customer-Support-Interview-Questions-EI_IE675933.0,7_KO8,24.htm
- Supabase Support Engineer: https://www.glassdoor.ca/Interview/Supabase-Support-Engineer-Interview-Questions-EI_IE7639911.0,8_KO9,25.htm (2025-08)
- Salesforce TSE: https://www.glassdoor.com/Interview/Salesforce-Technical-Support-Engineer-Interview-Questions-EI_IE11159.0,10_KO11,37.htm (2025 to 2026 page)
- ServiceNow TSE: https://www.glassdoor.com/Interview/ServiceNow-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,37.htm; Sr TSE: https://www.glassdoor.com/Interview/ServiceNow-Sr-Technical-Support-Engineer-Interview-Questions-EI_IE403326.0,10_KO11,40.htm
- Akamai TSE: https://www.glassdoor.com/Interview/Akamai-Technical-Support-Engineer-Interview-Questions-EI_IE9219.0,6_KO7,33.htm; Associate TSE: https://www.glassdoor.com/Interview/Akamai-Associate-Technical-Support-Engineer-Interview-Questions-EI_IE9219.0,6_KO7,43.htm
- Atlassian TSE: https://www.glassdoor.com/Interview/Atlassian-Technical-support-engineer-Interview-Questions-EI_IE115699.0,9_KO10,36.htm and https://www.glassdoor.co.in/Interview/Atlassian-Interview-Questions-E115699.htm?filter.jobTitleExact=Technical+support-engineer (page updated 2025-12)
- Fastly Customer Support Engineer: https://www.glassdoor.com/Interview/Fastly-Customer-Support-Engineer-Interview-Questions-EI_IE814479.0,6_KO7,32.htm
- Plaid Support Engineer: https://www.glassdoor.com/Interview/Plaid-Support-Engineer-Interview-Questions-EI_IE1156368.0,5_KO6,22.htm; Plaid TSE: https://www.glassdoor.com/Interview/Plaid-Technical-Support-Engineer-Interview-Questions-EI_IE1156368.0,5_KO6,32.htm
- CircleCI Support Engineer: https://www.glassdoor.com/Interview/CircleCI-Support-Engineer-Interview-Questions-EI_IE919755.0,8_KO9,25.htm
- Postman TSE: https://www.glassdoor.com/Interview/Postman-Technical-Support-Engineer-Interview-Questions-EI_IE1926052.0,7_KO8,34.htm; Postman all: https://www.glassdoor.co.uk/Interview/Postman-Interview-Questions-E1926052.htm
- Tailscale TSE: https://www.glassdoor.ca/Interview/Tailscale-Technical-Support-Engineer-Interview-Questions-EI_IE6841860.0,9_KO10,36.htm
- Zoom TSE: https://www.glassdoor.co.in/Interview/Zoom-Communications-Technical-Support-Engineer-Interview-Questions-EI_IE924644.0,19_KO20,46.htm and https://www.glassdoor.ie/Interview/Zoom-Video-Communications-Technical-Support-Engineer-Interview-Questions-EI_IE924644.0,25_KO26,52.htm

Blind and Hacker News:
- Blind, Stripe-related process (2026, Metronome): https://www.teamblind.com/post/latest-interview-at-stripe-63femns7 (snippet)
- Blind, Stripe backend (2019, not support, not used): https://www.teamblind.com/post/stripe-interview-experience-vvjmavis (page)
- Hacker News comment 41306854 (2024-08-21): a support team using a pseudo-code "bug squash" exercise, employer not named, so not used: https://news.ycombinator.com/item?id=41306854

Prep vendors (marked vendor):
- Prepfully, Cloudflare TSE: https://prepfully.com/interview-questions/cloudflare/technical-support-engineer and https://prepfully.com/interview-questions/cloudflare/technical-support-engineer?page=2 (read 2026-12-23; 36 questions listed, 20 seen)
- Prepfully, Atlassian Support Engineer: https://prepfully.com/interview-questions/atlassian/support-engineer (read 2026-12-23; 40 listed, 10 seen)
- Prepfully, Twilio and Okta support pages: empty on 2026-12-23
- Cleverprep, Cloudflare TSE: https://www.cleverprep.com/companies/cloudflare/technical-support-engineer
- Hyring, GitLab: https://hyring.com/jobseeker-toolkit/interview-questions/company/gitlab (2026)
- NoraHQ, ServiceNow TSE guide: https://interview.norahq.com/interview-guides/servicenow-technical-support-engineer-interview-guide-2026 (2026)
- PracHub, Supabase support prep: https://prachub.com/resources/supabase-support-engineer-interview-preparation-postgres-troubleshooting-and-customer-answers
- Naukri Code360, Atlassian cloud support: https://www.naukri.com/code360/library/cloud-support-engineer-at-atlassian
- AlgoCademy, Twilio: https://algocademy.com/blog/top-20-twilio-interview-questions-master-your-tech-interview/ (not counted)
- Copilot Interview, Twilio coding: https://copilotinterview.com/blog/twilio-coding-interview-questions (not counted)

Out of scope pointer:
- Glassdoor, Datadog TSE: https://clear.glassdoor.nl/Interview/Datadog-Technical-Support-Engineer-Interview-Questions-EI_IE762009.0,7_KO8,34_IP4.htm

### Gaps to close in a later pass
- Dates for the 65 undated rows. Only Glassdoor holds them, and it needs a signed-in human reader. If the owner can read the Glassdoor pages for Cloudflare, Fastly, Akamai, Okta and Atlassian support roles while signed in, many undated rows could move into the counted table.
- Five searches were planned but not run once the search budget ran out (see section 1).
- No candidate blog, Medium, YouTube or Reddit write-up turned up for any of the 26 employers' support roles. A search on YouTube by title (for example "Cloudflare technical support engineer interview") could still find some.
- No dated or undated report of webhook, 429, curl, SDK error or Cloudflare 52x questions.
