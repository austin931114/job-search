# Market primer notes: RFA

Slug `rfa`, section `mkt-rfa`, order 140, roles `devops` and `data-ai`. Job: Automation Engineer (Remote, United States), tracker #149 (Applied 2026-12-23, batch 4; pay not posted). Draft: `/private/tmp/claude-501/s/370064233726/scratchpad/primers/rfa.json`. Researched 2026-12-23.

How it was researched: the shared web search budget for this run was used up during the RainFocus research, so every RFA source was opened directly from a known address (the card's sources, links on the pages themselves, or the companies' own sites). For the two Federal Register notices I listed SEC documents by date and type through the Federal Register's own document API (no free-text search) and then read the texts on govinfo.gov.

## What I read

Repository (read only):
- Interview card `career-data/interview-prep/rfa-automation-engineer.md` (header, 15-minute version, company facts, "Missing from the site").
- Tracker row #149 in `career-data/data/applications.md`.
- Site texts: `site/data/interview/industry-sec.js` (how security companies keep renewals and which flaws to fix first; not repeated, named by its title "Security and identity"), `subjects.txt`, `existing-terms.txt`, `site/data/t/design.js` (the `tenant` card), `site/gloss.js` (how term words are matched: leftmost, then longest).
- Term clashes avoided in the text: "service provider" is an alias of the SAML card, so the text says "managed service provider" (matched by the new MSP card) or "vendor"; "endpoint" (API card), "agent" for the program on each machine (AI agent card), "playbook", "MSSP", "DORA" (DevOps metrics card), "roll back" and "turnover" are not used.

Web (all read 2026-12-23 unless noted):
1. Posting, RFA on Lever, "Automation Engineer", https://jobs.lever.co/rfa-2/865ae573-f2bb-457f-be9c-d2a62effd498 . Open. Full text and the other 9 postings also read through https://api.lever.co/v0/postings/rfa-2?mode=json .
2. RFA, home page, https://www.rfa.com/
3. RFA, About, https://www.rfa.com/about
4. RFA, Titan platform, https://www.rfa.com/titan
5. RFA, Managed IT Services, https://www.rfa.com/services/managed-it
6. RFA, Managed Cybersecurity, https://www.rfa.com/services/cybersecurity
7. RFA, Compliance and Advisory, https://www.rfa.com/services/compliance
8. RFA, Locations, https://www.rfa.com/locations
9. RFA, Trust Center, https://www.rfa.com/trust-center
10. RFA, Blog index, https://www.rfa.com/blog
11. RFA, "Build vs. Buy vs. Outsource: An IT Decision Framework for Investment Managers", 2026-01-21, https://www.rfa.com/post/build-vs-buy-vs-outsource-an-it-decision-framework-for-investment-managers
12. RFA, "What to Look for in a Managed Service Provider in 2026", 2026-01-23, https://www.rfa.com/post/what-to-look-for-in-a-managed-service-provider-in-2026-a-buyer-s-guide-for-alternative-investment-f
13. PR Newswire, RFA's AI-native MSP launch, 2026-08-04, https://www.prnewswire.com/nl/persberichten/rfa-unveils-its-next-chapter-the-first-ai-native-msp-redefining-it-services-for-financial-institutions-302842193.html (the English address of the same release is linked from RFA's blog; not opened)
14. PR Newswire, RFA releases list, https://www.prnewswire.com/news/rfa/
15. General Catalyst, "Our investment in Titan", 2025-08-12, https://www.generalcatalyst.com/stories/our-investment-in-titan
16. Hedgeweek, Titan backs RFA with a $74 million round, 2025-08-13, https://hedgeweek.com/news/titan-backs-rfa-secures-74m-general-catalyst-led-funding-round (press)
17. SEC, Press release 2024-58, 2024-05-16, https://www.sec.gov/newsroom/press-releases/2024-58
18. Federal Register, Regulation S-P final rule, FR Doc 2024-11116, 89 FR 47688, 2024-06-03, https://www.govinfo.gov/content/pkg/FR-2024-06-03/html/2024-11116.htm
19. Federal Register, SEC "Withdrawal of Proposed Regulatory Actions", FR Doc 2025-11110, 90 FR 25531, 2025-06-17, https://www.govinfo.gov/content/pkg/FR-2025-06-17/html/2025-11110.htm
20. Federal Register API listings used to find the two documents: https://www.federalregister.gov/api/v1/documents.json (filtered by agency SEC, date range and type)
21. Grand View Research, "Managed Services Market Size and Share Report, 2026-2033", June 2026 edition, https://www.grandviewresearch.com/industry-analysis/managed-services-market (analyst)
22. NinjaOne, "MSP Pricing Guide", updated 2026-10-01, https://www.ninjaone.com/blog/msp-pricing-models/ (vendor guide)
23. NinjaOne, RMM product page, https://www.ninjaone.com/rmm/ (vendor)
24. ConnectWise, PSA product page, https://www.connectwise.com/platform/psa (vendor)
25. IT Glue, home page, https://www.itglue.com/ (vendor)
26. ECI, home page, https://www.eci.com/ ; Who we are, https://www.eci.com/who-eci ; Press releases, https://www.eci.com/press-releases
27. Options Technology, home page, https://www.options-it.com/
28. Abacus: https://abacusgroupllc.com/ now redirects (301) to https://abacustechnology.com/ ; read the home page and https://abacustechnology.com/about/
29. Agio: https://agio.com/ failed (expired certificate); https://www.agio.com/ redirects (301) to https://www.netrio.com/ ; read Netrio's home page. https://www.netrio.com/about-us returned HTTP 500.

Failed or not found: https://www.sec.gov/rules-regulations/2024/05/s7-05-23 and https://www.sec.gov/rules-regulations/2022/02/s7-04-22 (404); https://www.eci.com/about (404). The Federal Register texts on govinfo replaced the SEC pages.

## Facts used, with dates

- RFA: Richard Fleischman & Associates, founded in New York in 1989; managed IT, cybersecurity, cloud (Azure, AWS, Microsoft 365), Managed AI, Compliance and Advisory (vCISO), Development; clients are private equity firms and their portfolio companies, hedge funds, asset managers, venture capital, family offices, private credit, law firms and fund administrators; "700+" financial firms, "$1.5T+" client assets, "99.2%" satisfaction, "98.4%" response SLA attainment, "40%" fewer tickets in the first year once root causes are fixed (home, About). About adds a 7 minute median first response and 3.6 hours median time to resolve.
- Titan bought RFA in 2025 after a $74 million round led by General Catalyst (About; Hedgeweek 2025-08-13 says about 300 employees and over 400 fully outsourced clients, and that General Catalyst sees up to 30% of the workload streamlined). General Catalyst (2025-08-12): labor is typically the largest cost; Titan's model "has the potential to drive a 3x increase in net margins"; over 40,000 MSPs in the US (citing ExpertInsights).
- Relaunch on 2026-08-04 as "the first AI-native MSP": client portal with security dashboard, live chat and billing view; Managed AI on Claude, ChatGPT and Microsoft Copilot; new leadership roles (PR Newswire). Titan page: four agents (ticket triage and diagnostics, phishing takedown, infrastructure anomaly watch, patch compliance sweep); "Agents draft; RFA engineers approve and escalate"; every action logged.
- Locations page: six listed offices (New York, London, Luxembourg, San Francisco, Miami, Paris) and engineers in Connecticut, Boston, Toronto, Raleigh and Singapore; three regional desks.
- Trust Center: SOC 2 Type II and ISO 27001; agents need human approval; "contractual notification windows" for incidents, no hours given.
- Pricing: RFA's 2026-01-21 post describes outsourcing as a per-user monthly fee; no RFA page gives prices. NinjaOne's guide (2026-10-01) lists per-device, per-user, tiered, all-inclusive, monitoring-only and a la carte models. Co-managed IT is not described in any source read; the primer labels it general practice.
- Posting (2026-12-23): automations across RMM (NinjaOne, ConnectWise Automate), PSA, security and cloud; AI workflows for ticket triage; integrations of PSA, RMM and documentation tools through APIs and webhooks; guardrails "including human-in-the-loop review, testing, version control, logging"; ConnectWise PSA, IT Glue and Microsoft Graph integration are nice to have; aim to "reduce ticket volume". Other postings: service desk, network and SOC roles in Quezon City, systems in India, a vCTO in London, a client services engineer in New York.
- Regulation S-P amendments: adopted 2024-05-16 (SEC 2024-58); published 2024-06-03; effective 2024-08-02; incident response program; notice to affected individuals within 30 days; covered institutions must ensure their vendors notify them "as soon as possible, but no later than 72 hours"; 18 months to comply for larger entities and 24 months for smaller ones after publication, so 2025-12-03 and 2026-06-03 (dates are my arithmetic from the published periods); a larger adviser has $1.5 billion or more under management (the SEC estimated 23% of advisers as of September 2023).
- Withdrawal: notice dated 2025-06-12, effective 2025-06-17, withdrew 14 proposals, including "Cybersecurity Risk Management for Investment Advisers, Registered Investment Companies, and Business Development Companies" (published 2022-03-09) and the 2023 cyber rule for broker-dealers; the SEC "does not intend to issue final rules".
- Market: Grand View Research, global managed services USD 401.2 billion in 2025, USD 847.4 billion by 2033, 9.9% a year 2026 to 2033; includes business process outsourcing (40% of its managed information service category).
- Competitors: ECI (30 years, "$3T+" client assets, 15 offices, "more than 1000 global clients"; joined Anthropic's Claude Partner Network 2026-06-04); Abacus Technology ("In 2025, Abacus Group and Medicus IT merged"; 1200+ clients; 95% in financial services and healthcare); Options Technology (managed infrastructure for the financial sector; New York, Toronto, London, Hong Kong, Belfast); Agio's address leads to Netrio (1,000+ organizations; offers a Reg S-P readiness kit).
- Tools: NinjaOne RMM monitors, patches, scripts and remotely accesses Windows, macOS and Linux machines; ConnectWise PSA links tickets, projects, time, agreements and billing and tracks SLA targets; IT Glue is "a Kaseya company" for IT documentation.

## Could not confirm

- RFA's prices, contract length and revenue (private; no pricing on any page).
- Why Agio's address leads to Netrio: neither site explains it, and Netrio's about page failed. The primer states only what was observed.
- ECI's owner and its former name "Eze Castle Integration": ECI's pages no longer use the old name (its client portal path is still "EZEPortal"). The card's name is kept, with this caveat here.
- Owners of Options Technology and Abacus Technology: not stated on their sites.
- Co-managed IT pricing: no source read; labelled general practice.
- Which RFA clients are SEC-registered (and so covered by Regulation S-P): not public.

## Left out, and why

- Card items on patching at scale, PowerShell, Intune, SOAR design, Rewst, Logic Apps and Graph: technical, not market items; named once in vocabulary only.
- EU and New York rules that RFA names (the EU Digital Operational Resilience Act, NYDFS Part 500): not checked against primary sources in this run.
- RFA's security numbers (4.2 billion events a day, 47-second detection): company claims, not needed for the market story.
- Leadership names: the brief allows only the CEO and founders; no RFA CEO is named on its pages, and Titan's co-founders are not needed.

## Differences from the card

- The card says "General Catalyst argues such AI roll-ups could triple MSP net margins". The post frames it more narrowly: Titan's AI-enabled model "has the potential to drive a 3x increase in net margins", with no baseline or time frame. The primer does not use the figure.
- RFA's own numbers disagree, as the card notes: 700+ firms (home page), "over 800 financial firms" and "over 200 financial IT specialists" (blog post of 2026-01-23), about 300 employees (Hedgeweek, 2025). The primer uses 700+ as RFA's current claim.
- The card's competitor names are dated: Abacus Group is now Abacus Technology after a 2025 merger, and Agio's web address now opens Netrio's site.
- Nothing on the card looked wrong.
