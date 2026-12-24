# Market primer notes: Appfire

Slug `appfire`, section `mkt-appfire`, order 155, roles `solutions`. Job: Customer Success Manager, tracker #202 (Applied 2026-12-23, batch 5; base $71,925 to $102,750, on-target earnings $95,900 to $139,000). Draft: `/private/tmp/claude-501/s/370064233726/scratchpad/primers/appfire.json` (validator: no problems, no warnings; about 917 words of blocks by its count). Researched 2026-12-23.

Note on method: the web search budget shared by the agents in this session was used up before this employer. Every fact here comes from opening known pages directly: Atlassian's own pages and SEC filing, Appfire's releases on PR Newswire, the owners' and competitors' own sites. No search engine was queried another way. Appfire's own site (appfire.com) answers automated reads with HTTP 429 and a "Vercel Security Checkpoint" page, which is bot detection; it was not bypassed, so nothing here comes from appfire.com directly.

## What I read

Repository (read only): the interview card `career-data/interview-prep/appfire-customer-success-manager.md` (header, 15-minute version, company facts, "Missing from the site"); tracker row #202 in `career-data/data/applications.md`; `site/data/interview/industry-saas.js` (the topic "How SaaS makes money: seats, usage and outcomes", whose subject title is "B2B SaaS: seats, usage and outcome prices", with NRR, GRR, churn, expansion and a Marketplaces row on take rate; Appfire appears there only as "apps for Atlassian tools such as Jira"); `site/data/guide/changes.js` (Opsgenie and Rovo lines; no Data Center or Marketplace text); `subjects.txt`; `existing-terms.txt` (no card for Atlassian Marketplace, Forge, Connect, Data Center, JCMA or migration assistant). The glossary cards that match "agent" and "migration" are local to their own topics, so they do not underline those words here; "churn" and "NRR" link to the existing global cards, which fits.

Web (all read 2026-12-23):
1. Posting, Appfire on Greenhouse, https://job-boards.greenhouse.io/appfire/jobs/4766281005 (opened once during Step 0; open, "Applications are accepted on a rolling basis until the role is filled").
2. Atlassian developer blog, "From Data Center to Cloud: the next chapter for Marketplace apps", 2025-09-08, https://www.atlassian.com/blog/developer/from-data-center-to-cloud-the-next-chapter-for-marketplace-apps
3. Atlassian developer docs, Pricing, payment and billing, https://developer.atlassian.com/platform/marketplace/pricing-payment-and-billing/ (revenue share; read twice, the second time for the exact wording).
4. Atlassian developer docs, Marketplace home, https://developer.atlassian.com/platform/marketplace/ (undated figures).
5. Atlassian developer docs, Moving your apps and customers to cloud, https://developer.atlassian.com/platform/marketplace/moving-apps-and-customers-to-cloud/ (last updated 2024-04-09).
6. Atlassian developer docs, Listing a Forge successor to a Connect app, https://developer.atlassian.com/platform/marketplace/listing-forge-successor-to-connect-apps
7. Atlassian developer blog, "Announcing Connect end of support timeline and next steps", 2025-03-17, https://www.atlassian.com/blog/developer/announcing-connect-end-of-support-timeline-and-next-steps
8. Atlassian Support, What gets migrated with the Jira Cloud Migration Assistant, https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/ (no page date).
9. Atlassian Corp, Form 10-K for the fiscal year ended 2026-06-30, filed 2026-08-14, https://www.sec.gov/Archives/edgar/data/1650372/000165037226000036/team-20260630.htm (found through the SEC's own filing list for CIK 1650372).
10. PR Newswire, Appfire's release list, https://www.prnewswire.com/news/appfire/ and its second page (releases from 2022-11-09 to 2026-11-18).
11. Appfire release, fifth Deloitte Technology Fast 500 listing, 2026-11-18, https://www.prnewswire.com/news-releases/appfires-continued-growth-earns-fifth-consecutive-deloitte-technology-fast-500-recognition-302943094.html
12. Appfire release, new AI-native solutions, 2026-10-05, https://www.prnewswire.com/news-releases/appfire-expands-its-portfolio-with-new-ai-native-solutions-built-for-knowledge-workers-and-agents-302896652.html
13. Appfire release, Cloud Advantage Alliance, 2025-04-07, https://www.prnewswire.com/news-releases/appfire-launches-cloud-advantage-alliance-to-optimize-atlassian-ecosystem-transitions-and-drive-customers-sustained-success-in-the-cloud-302421328.html
14. TA Associates, Appfire portfolio page, https://www.ta.com/portfolio/investments/appfire/
15. Silversmith Capital Partners, portfolio page, https://www.silversmith.com/portfolio/
16. Tempo, Custom Charts and dashboards page, https://www.tempo.io/products/project-dashboards-for-jira (reached because oldstreetsolutions.com answers with a 308 redirect to it).
17. Elevatic, home page, https://elevatic.com/ (reached because elements-apps.com answers with a 301 redirect to it).
18. The Adaptavist Group, home page, https://www.adaptavist.com/ (its /about address returned 404).

Failed: https://developer.atlassian.com/platform/marketplace/revenue-share/ (404); https://www.atlassian.com/migration (the page text was navigation only); https://www.tempo.io/about (the fetch tool refused that one call with a usage limit message; later calls worked); the third page of the PR Newswire list (empty).

## Facts used, with dates

- Data Center timeline (Atlassian, 2025-09-08): no new Data Center apps submitted after 2025-12-16; no new Data Center subscriptions or Marketplace apps for new customers from 2026-03-30; 2028-03-30 is the last date for existing customers to buy new Data Center licenses, Marketplace apps and expansions; on 2029-03-28 Data Center licenses and their app licenses expire and become read-only. Bitbucket Data Center apps are exempt.
- The 10-K (filed 2026-08-14) confirms the plan was announced in September 2025, with sales to new customers stopped as of March 2026, no term licenses or expansions for existing customers after March 2028, and maintenance and support ending in March 2029, "subject to limited exceptions"; it adds an approximately three-year extended maintenance period for certain customers who face unique requirements or challenges.
- Revenue share (Atlassian pricing page): the vendor receives a percentage of gross revenue for Jira, Jira Service Management and Confluence apps paid through Atlassian. From 2026-04-01: Forge 84%, Connect 80%, Data Center 75%. From 2026-10-01: Forge 83%, Connect 75%, Data Center 75%. From 2026-01-01, 100% of a vendor's first $1 million of lifetime Forge revenue (Forge-only apps). Payment arrives within 30 days after the month in which the vendor's balance reaches $500.
- Connect and Forge (Atlassian, 2025-03-17): only Forge apps can be submitted as new Marketplace apps from 2025-09-17; Connect descriptor updates blocked from March 2026; Connect end of support enforced from the fourth quarter of 2026, with only critical and security fixes. All new extension features come only on Forge (Forge successor page).
- Marketplace size: more than 6,000 third-party apps and integrations (10-K, 2026-08-14); more than $6 billion in lifetime sales and more than 2,000 vendors (developer Marketplace page, undated, read 2026-12-23).
- Atlassian's year to 2026-06-30 (10-K): total revenue $6,572.3 million, up 26%; Cloud $4,410.6 million, up 28%; Data Center $1,830.9 million, up 25%; Marketplace and other $330.7 million, up 10%, mainly fees on third-party app sales, booked net because Atlassian acts as the agent. More than 350,000 customers. Over half of revenue came through channel partners (not used).
- Jira Cloud Migration Assistant (Atlassian Support): moves users and groups, projects, issues with comments, attachments, links, history and work logs, and workflow schemes; also filters, dashboards and webhooks (corrected on 2026-12-23 from https://support.atlassian.com/migration/docs/what-gets-migrated-with-the-jira-cloud-migration-assistant/); skips global permissions, avatars and some notifications; moves Marketplace app data only where the vendor provides an automated migration path.
- Appfire: more than 25,000 customer companies, including more than 55% of the Fortune 500 (releases 2026-10-05 and 2026-11-18); on the Marketplace since 2012 and more than one million users (release 2025-04-07); platforms Atlassian, Salesforce and Microsoft (2026-11-18); ServiceRocket app suite bought for the Salesforce ecosystem (2023-01-11) and a monday.com marketplace partnership (2023-02-13), both release headlines; Flow bought (2025-02-05); annual recurring revenue over $150 million (2022-12-20) and over $200 million (2024-01-30), release headlines; 2026 products BigPicture Advanced (2026-08-04), LiveRisk and QueueZero (generally available 2026-10-05) and JMWE Advanced (early access).
- Cloud Advantage Alliance (2025-04-07): invitation-only group of Appfire's most experienced solution partners, seven at launch; customers get help with large moves; tools named are Appfire's Configuration Manager for Jira (many instances, large datasets, phased moves) and Atlassian's Jira Cloud Migration Assistant.
- Owners: TA Associates lists Appfire as a current investment from 2021, with more than 200,000 active installations; Silversmith Capital Partners lists it as "Partially Realized" with no year (both read 2026-12-23).
- Competitors: Tempo, "trusted by 30,000+ global companies", with Timesheets, Structure PPM, Capacity Planner and Custom Charts for Jira; Elevatic Software GmbH, Dresden, "10,000+ customers in 105 countries", 30+ apps sold under the Elements name, Platinum Marketplace Partner; The Adaptavist Group, London, a Platinum Atlassian Partner with its own apps and services (all read 2026-12-23).

## Could not confirm

- Whether Tempo bought Old Street Solutions, and when. Old Street's web address now forwards to Tempo's Custom Charts page, but no page I read says so. The primer leaves Old Street out.
- Whether Elements renamed itself Elevatic, and when. The old address forwards to Elevatic, which sells the Elements apps; the primer says only "Elevatic, maker of the Elements apps".
- Adaptavist's best-known app (ScriptRunner) is not named on the home page I could read, so the primer names no Adaptavist app.
- Whether Atlassian's migration assistants are free: not stated on the page read. The primer does not say.
- Appfire's revenue after January 2024, and Reuters' 2024-08-16 report that the owners weighed selling a stake of up to 60% (from the card; I could not open it). The primer says only "owned by private equity" and gives the 2024 figure as the newest found.
- The card's search-summary fact that Appfire's Configuration Manager Cloud Migration Tool retires on 2027-01-27: not on any page I could open. Left out.
- Atlassian's revenue share before 2026-04-01: not on the page. The primer says the cut "rose" on 2026-10-01, measured against the April 2026 rates.
- Connect support ends on 2027-01-31 (Atlassian, https://www.atlassian.com/blog/developer/getting-ready-for-connect-end-of-support, read on 2026-12-23).

## Left out, and why

- Renewal forecasting, channel and solution partner methods, and what each flagship app does: the brief says to leave them out; the apps are named in one line.
- Renewals, NRR, GRR and churn: explained in "B2B SaaS: seats, usage and outcome prices", named by title instead.
- Atlassian's channel partner share of revenue, the payment schedule and the Fortune 500 share: true but not needed for the market picture.
- Appfire's AI products (LiveRisk, QueueZero): dated in these notes, left out of the primer to keep it near 900 words.

## Differences from the card

- Customer count: the card gives more than 27,000 organizations (CRO release, 2026-04-01). Appfire's two newest releases (2026-10-05 and 2026-11-18) say more than 25,000 companies. The primer uses the newer 25,000 figure; the two may count differently (organizations against companies).
- The Fortune 500 share the card would not quote is clear in the 2026-11-18 release: more than 55%.
- Headquarters: the releases are datelined Boston; TA Associates lists Burlington, Massachusetts. The primer does not name a headquarters.
- The card's Data Center facts match Atlassian's pages. The card does not have the revenue share rates, the Connect timeline, Atlassian's 10-K figures or the extended maintenance for some customers.
