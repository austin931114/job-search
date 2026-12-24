# Review of the industry topics, 2026-12-23

What was reviewed: the 35 sections, 76 quiz questions and 203 term cards in `site/data/guide/gaps-industries.js`, `site/data/q/gaps-industries.js` and `site/data/t/gaps-industries.js`, with their research note `research/52-gaps-industries-2026-12-23.md`.

How: eight checkers opened the source behind each claim. A second person confirmed each correction before it was applied. The last pass opened the sources of the second checkers' own additions again.

## Counts

The columns Wrong to Wording count places in the text, so one fact can count more than once. The number of claims is approximate, because each checker counted in its own units.

| Part | Checked | Wrong | Outdated | Unsupported | Wording | Applied as proposed | Applied in other words | Kept as it was | Left unconfirmed by the checkers |
|---|---|---|---|---|---|---|---|---|---|
| 1 | 150 | 6 | 6 | 10 | 3 | 18 | 7 | 0 | 8 |
| 2 | 205 | 3 | 2 | 6 | 4 | 11 | 4 | 0 | 3 |
| 3 | 165 | 13 | 0 | 3 | 5 | 14 | 3 | 4 | 2 |
| 4 | 188 | 12 | 3 | 8 | 1 | 16 | 8 | 0 | 4 |
| 5 | 420 | 8 | 22 | 9 | 7 | 41 | 4 | 1 | 3 |
| 6 | 139 | 11 | 5 | 3 | 2 | 18 | 3 | 0 | 5 |
| 7 | 268 | 16 | 0 | 16 | 1 | 27 | 6 | 0 | 4 |
| 8 | 292 | 6 | 8 | 1 | 1 | 12 | 4 | 0 | 1 |
| All | 1827 | 75 | 46 | 56 | 24 | 157 | 39 | 5 | 30 |

- Fixed: 196 of the 201 proposed corrections. The other 5 were rejected, and the old text stays.
- The last pass made 39 more small edits, mostly the same facts in other words, and added 10 sources.
- The last pass settled several of the 30 unconfirmed claims. What remains is listed below.

## Every correction

Each line gives the section, question or term, the place, the reason and the source.

### Part 1

- `gi-vo-phone`, blocks[10].table.rows[1][2] (wrong): Call queues are recorded through a separate template, Microsoft does not support user recording policies for agent-answered queue calls, and the two strict settings are optional switches in that template. Source: https://learn.microsoft.com/en-us/microsoftteams/aa-cq-setup-call-queue-template-recording-compliance
- `gi-vo-loop`, blocks[9].ol[7] (wrong): ElevenLabs lists only cold transfers for SIP trunk calls; the warm transfer exists for its Twilio and Exotel integrations. Source: https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number
- `gi-vo-loop`, blocks[2].ul[3] (unsupported): The 0.5 to 8 second filler (soft timeout) is documented for a slow language model reply; for tools ElevenLabs documents pre-tool speech and tool call sounds. Source: https://elevenlabs.io/docs/eleven-agents/customization/tools/tool-configuration/tool-call-sounds
- `cbp-detention`, test (wrong): CBP separates the two routes: tracing evidence supports an applicability review, while an exception is for goods the law does cover and needs clear and convincing evidence. Source: https://www.cbp.gov/sites/default/files/2026-06/fld_importer_guidance_final_06092026_0.pdf
- `gi-vo-phone`, blocks[14].ul[2] (outdated): OMB approval was announced in January 2026 and the first recertification was due 2026-03-01; FCC 26-49 (July 2026) says the $100 fee has not taken effect, and 47 CFR 1.1105 as of 2026-12-18 does not list it. Add DA 26-72 to the sources. Source: https://www.govinfo.gov/content/pkg/FR-2026-02-05/html/2026-02311.htm ; https://www.ecfr.gov/current/title-47/section-1.1105
- `gi-vo-phone`, blocks[10].table.rows[0][2] (unsupported): The row covers calls and meetings, but for meetings the default removes only the recorded user and the meeting continues. Source: https://learn.microsoft.com/en-us/powershell/module/microsoftteams/set-csteamscompliancerecordingapplication
- `gi-vo-loop`, blocks[13].p (unsupported): The documented soft timeout timer waits for the language model's reply, not for a tool; tool call sounds cover the tool. Source: https://elevenlabs.io/docs/eleven-agents/customization/conversation-flow
- `gi-vo-loop`, blocks[8].ul[1] (unsupported): The posting never names voice, chat or handover, and NICE publishes no interview steps for this job. Source: https://job-boards.eu.greenhouse.io/nice/jobs/5082190101
- `cost-sharing`, match[0] (wording): The card is not local, so its spelling opens the grants card on health plan text such as 'Part A cost sharing' in ghr-medicare-ab, ghr-pbm, ghr-network-provider and questions ghr-07, ghr-21 and ghr-32. Source: site/gloss.js pick() and site/data/guide/gaps-health-risk.js (files read, no web source)
- `gi-vo-phone`, blocks[15].ul[3] (wrong): Twilio counts these limits in SMS segments, and one long text uses several segments. Source: https://www.twilio.com/docs/messaging/compliance/a2p-10dlc
- `gi-vo-phone`, sources[19].title (outdated): The page is now titled Transfer to number and the old address redirects to https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number, so change the url too. Source: https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number
- `gi-vo-loop`, blocks[13].p (wrong): The figure belongs to two models (Eleven v4 Turbo and Flash v2.5), and the same page ranks voices separately. Source: https://elevenlabs.io/docs/eleven-api/guides/how-to/best-practices/latency-optimization
- `gi-vo-loop`, sources[2].title (outdated): The page is now titled Transfer to number and the old address redirects to https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number, so change the url too. Source: https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number
- `gi-vo-center`, blocks[9].ol[3] (unsupported): NICE's page lists longest idle, skills and AI-assisted routing but not preferred agent or best skill match; those two are on the Genesys page. Source: https://help.genesys.cloud/articles/acd-evaluation-routing-methods/
- `gi-vo-center`, blocks[8].ul[1] (unsupported): The posting does not say this about every agent; NICE's home page supports only the product claim. Source: https://www.nice.com/
- `gi-vo-center`, blocks[8].ul[4] (unsupported): The posting says the role advises on department and operations KPIs and that the team runs a service desk; it does not set service desk measures. Source: https://job-boards.greenhouse.io/alarmcom/jobs/8967031002
- `gi-vo-center`, blocks[12].ul[0] (wording): The answer has 44 words, and a follow-up answer has at most 30. Source: https://docs.aws.amazon.com/connect/latest/adminguide/metrics-definitions.html
- `gi-ctv-03`, o[2] (wording): The right option is the longest one (60 characters against 56, 53 and 50). Source: https://raw.githubusercontent.com/InteractiveAdvertisingBureau/openrtb2.x/main/2.6.md
- `uniform-guidance`, ex (unsupported): 2 CFR 200.344 gives 120 days to recipients and 90 days to subrecipients. Source: https://www.ecfr.gov/current/title-2/section-200.344
- `gi-vo-phone`, sources[19].url (outdated): The old address redirects to the new one. Source: https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number
- `gi-vo-loop`, sources[2].url (outdated): The old address redirects to the new one. Source: https://elevenlabs.io/docs/eleven-agents/customization/tools/system-tools/transfer-to-number
- `gi-vo-center`, blocks[13].table.rows[4][2] (unsupported): The product page gives 23M+ customer interactions handled daily, with no period and no average. Source: https://aws.amazon.com/products/connect/customer/
- `gi-vo-center`, sources[5].why (unsupported): The product page gives no period for the figure. Source: https://aws.amazon.com/products/connect/customer/
- `gi-vo-loop`, sources[3].why (wrong): The figure belongs to two models, not to voices, as in blocks[13].p. Source: https://elevenlabs.io/docs/eleven-api/guides/how-to/best-practices/latency-optimization
- `withhold-release-order`, test (outdated): CBP's June 2026 guidance gives three choices in the same three months: export, destroy, or request an admissibility review. Source: https://www.cbp.gov/sites/default/files/2026-06/fld_importer_guidance_final_06092026_0.pdf

### Part 2

- `gi-fed-vehicles`, blocks[9].ol[5] (outdated): GSA retired the FPDS.gov search in February 2026 and FPDS.gov now sends visitors to SAM.gov, as this site's own FPDS card already says. Source: https://www.fpds.gov/
- `gi-fed-vehicles`, blocks[2].ul[2] (unsupported): The March 6, 2025 memo makes them the default only for buys under the Software Acquisition Pathway, not for all commercial software. Source: https://arpa-h.gov/sites/default/files/2025-03/DoD%20-%20Acqusition%20Preference%20for%20OTs%20and%20CSOs%20-%203-6-2025.pdf
- `gi-hs-county`, blocks[7].p (wrong): Loudoun's page says the CSB advises the Board of Supervisors and the county department delivers the services, so the department does not run the CSB; the section's own first deep dive says the same. Source: https://www.governmentjobs.com/careers/loudoun/jobs/5503455/data-analyst
- `acp`, vs (outdated): The ACP repository lists cart, feed, orders and authentication in its 2026-04-17 release, and Stripe's ACP page lists the same building blocks. Source: https://docs.stripe.com/agentic-commerce/protocols/acp.md
- `gi-gr-reports`, blocks[2].ul[4] (unsupported): The proposal lets an agency end an award when that is in its interest, and says it clarifies a power that 2 CFR 200.340(a)(4) already gives; it compares this with contract termination for convenience but does not use that name for grants. Source: https://www.federalregister.gov/documents/full_text/text/2026/05/29/2026-10817.txt
- `gi-gr-eval`, blocks[9].table.rows[2][3] (arithmetic): 66 divided by 80 is 82.5 percent. Source: computed: 66 / 80 = 0.825
- `gi-gr-eval`, check[0].a (unsupported): CDC says groups that were not randomly assigned need extra analysis to control for other factors, so a similar group alone does not rule them out. Source: https://www.cdc.gov/evaluation/php/evaluation-framework-action-guide/step-3-focus-the-evaluation-questions-and-design.html
- `gi-ctv-04`, o[1] (wrong): In VAST 4.4, 406 means the mezzanine was not provided and 407 means it is being downloaded for the first time; the option stays wrong, but it should not teach the wrong code. Source: https://raw.githubusercontent.com/InteractiveAdvertisingBureau/VAST4.x/main/4.4.md
- `gi-hs-02`, o[1] (wording): The right option is the longest one. Source: computed: option lengths 47, 52, 54, 57
- `gi-vo-05`, o[2] (wording): The right option is the longest one. Source: computed: option lengths 55, 62, 63, 65
- `gi-vo-06`, o[1] (wording): The right option is the longest one. Source: computed: option lengths 52, 50, 54, 52
- `gi-fed-revenue`, blocks[8].ol[5] (unsupported): Month by month recognition fits hosted subscriptions; distinct licenses for software the customer runs itself are recognized when the software is made available. Source: https://www.microsoft.com/investor/reports/ar26/index.html
- `gi-fed-revenue`, blocks[2].ul[4] (unsupported): The old words state one method as if it held for every license. Source: https://www.microsoft.com/investor/reports/ar26/index.html
- `eccn`, vs (wrong): Items that are not on the Commerce Control List are EAR99 and fit no ECCN, as this card's own test says. Source: https://www.ecfr.gov/current/title-15/section-734.3
- `gi-hs-county`, blocks[0].p (unsupported): The 45-day finding is in the Code of Virginia, but the five-business-day entry rule comes from the state's CPS guidance manual. Source: https://www.dss.virginia.gov/media/vdss/family-services/documents/protection-and-prevention-/cps-manuals/03-2025/March_2025__section_4_assessments_investigations.pdf

### Part 3

- `gi-sh-track`, blocks[1].ul[1] (wrong): Project44's truckload identifier types are mobile phone, vehicle ID, license plate and device IDs, not a trailer number, and these problems are events that put the shipment in an action required state. Source: https://developers.project44.com/guides/shippers/visibility/ftl/appendix ; https://developers.project44.com/guides/shippers/visibility/ftl/create-shipment
- `gi-sh-track`, check[0].a (wrong): Same reason as the key point: no trailer identifier type exists there, and the state is action required. Source: https://developers.project44.com/guides/shippers/visibility/ftl/appendix ; https://developers.project44.com/guides/shippers/visibility/ftl/create-shipment
- `gi-sh-track`, blocks[13].table.rows[4][2] (wrong): The identifier types are mobile phone, vehicle ID, license plate and device IDs. Source: https://developers.project44.com/guides/shippers/visibility/ftl/create-shipment
- `gi-sh-track`, blocks[8].p (wrong): The posting lists these as examples of tools and ends with similar tools, so Project44 is not a fixed requirement (read in the repository's saved copy, career-data/jds/097, not on the live page). Source: https://job-boards.greenhouse.io/nebius/jobs/5032878101
- `gi-sh-lastmile`, blocks[2].ul[4] (wrong): In Nash a provider's cancellation ends that delivery task, and the job can still be reassigned by hand. Source: https://docs.usenash.com/reference/webhooks ; https://docs.usenash.com/reference/how-nash-works
- `gi-sh-lastmile`, blocks[5].trap (unsupported): Nash's error page lists causes but gives no share for any of them. Source: https://docs.usenash.com/reference/errors
- `gi-tr-suppliers`, blocks[8].p (wording): Personal detail that a study text does not need was cut.
- `gi-tr-suppliers`, blocks[12].ul[4] (unsupported): The sentence can be read as saying the EU ban is in force today, but Regulation (EU) 2024/3015 applies from December 14, 2027. Source: https://single-market-economy.ec.europa.eu/single-market/goods/forced-labour-regulation_en
- `section-301`, vs (unsupported): The proclamation exempts covered chips imported for use in US data centers, which is the case a data center role would be asked about, and the card leaves it out. Source: https://www.federalregister.gov/documents/full_text/text/2026/01/20/2026-01052.txt
- `gwac`, ex (wrong): The NITAAC notice sets the December 31, 2028 end for all orders awarded on or after June 8, 2026, by any agency, not for HHS orders only. Source: https://nitaac.nih.gov/resources/news/important-notice-nitaac-gwacs-cio-sp3-cio-sp3-sb-and-cio-cs
- `slashing`, vs (wrong): The Cosmos Hub's live parameters slash 0.01 percent for downtime and 5 percent for double signing, and ATOM is the asset these cards use. Source: https://raw.githubusercontent.com/cosmos/gaia/v22.0.0/docs/docs/validators/validator-faq.md ; https://cosmos-api.polkachu.com/cosmos/slashing/v1beta1/params
- `gi-sh-tms`, blocks[1].ul[3] (wrong): Oracle's guide checks the invoice total before the lines, so the stated order is not general. Source: https://docs.oracle.com/en/cloud/saas/transportation/26b/otmol/settlement/auto_approve_rule_mgr/new_auto_approve_rule.htm
- `gi-sh-tms`, blocks[3].trap (wrong): Same reason: the order given is the reverse of Oracle's. Source: https://docs.oracle.com/en/cloud/saas/transportation/26b/otmol/settlement/auto_approve_rule_mgr/new_auto_approve_rule.htm
- `gi-hs-04`, o[0] (wording): The right option is the longest (45 characters; the longest wrong one has 42). Source: counted
- `gi-ec-02`, o[3] (wording): The right option is the longest (71 characters; the longest wrong one has 68). Source: https://shopify.dev/docs/apps/build/functions
- `gi-ec-03`, o[0] (wording): The right option is the longest (85 characters; the longest wrong one has 83). Source: counted
- `slashing`, short (wrong): Slashing is not only for cheating: the Cosmos Hub slashes long downtime, and Coinbase's fiscal 2025 annual report names extended downtime as a cause. Source: https://www.sec.gov/Archives/edgar/data/1679788/000167978826000015/coin-20251231.htm ; https://raw.githubusercontent.com/cosmos/gaia/v22.0.0/docs/docs/validators/validator-faq.md

### Part 4

- `gi-tr-export`, blocks[12].ul[1] (wrong): CBP's exemption list for heading 9903.05.86 names 8471.50.01, 8471.80, 8473.30, 8517.62 and 8542.31, so the 10 percent rule does not hit a server, and the Section 232 exemption covers only a facility with more than 100 MW of new AI load; the old answer also has 77 words against a limit of 30 (the proposed Section 301 duties stay in the table below). Source: https://content.govdelivery.com/attachments/USDHSCBP/2026/07/23/file_attachments/3723786/Forced%20Labor%20HTS%20LIST.pdf and https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318 and https://www.whitehouse.gov/fact-sheets/2026/01/fact-sheet-president-donald-j.-trump-takes-action-on-certain-advanced-computing-chips-to-protect-americas-economic-and-national-security/
- `gi-tr-export`, blocks[14].table.rows[3][2] (unsupported): The one product this section is about is on CBP's exempt list, and the cell leaves that out. Source: https://content.govdelivery.com/attachments/USDHSCBP/2026/07/23/file_attachments/3723786/Forced%20Labor%20HTS%20LIST.pdf
- `gi-tr-export`, blocks[14].table.rows[2][2] (wrong): CBP defines a US data center for this exemption as a facility needing more than 100 MW of new load dedicated to AI work. Source: https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318 and https://www.whitehouse.gov/fact-sheets/2026/01/fact-sheet-president-donald-j.-trump-takes-action-on-certain-advanced-computing-chips-to-protect-americas-economic-and-national-security/
- `gi-tr-export`, blocks[2].ul[3] (wrong): Section 740.2(a)(9)(ii) still leaves RPL, parts of TMP, GOV and TSU, and ACM open for 3A090 and 4A090 items, so a flat no is too strong for a team that ships RMA parts. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-15.xml?part=740
- `gi-tr-export`, blocks[1].ul[2] (wrong): Section 744.24(a)(1) names Macau and every Country Group D:5 destination, which also includes Russia, Belarus, Iran and Venezuela, not China alone. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-15.xml?part=744
- `gi-tr-export`, blocks[0].p (wrong): Sections 744.23 and 744.24 cover companies headquartered in Macau or any Country Group D:5 destination, not only China and Macau. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-15.xml?part=744
- `gi-tr-export`, blocks[4].trap (wrong): The headquarters rules cover Macau and all of Country Group D:5. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-15.xml?part=744
- `gi-tr-export`, blocks[13].table.rows[4][2] (wrong): The rule says they must obtain a license within 90 days of November 19, 2026, and 90 days later is February 17, 2027, so the period is still running. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-15.xml?part=744
- `gi-tr-export`, blocks[1].ul[1] (unsupported): The exclusion holds only if the exporter files the monthly reports of section 743.10, which a planner would have to supply data for. Source: https://www.ecfr.gov/api/versioner/v1/full/2026-12-21/title-15.xml?part=742
- `gi-tr-export`, blocks[12].ul[0] (wrong): The data center validated end user program came from a rule of October 2, 2024, not from the AI Diffusion rule; the old answer is also 35 words against a limit of 30. Source: https://www.govinfo.gov/content/pkg/FR-2026-11-19/html/2026-23529.htm
- `gi-tr-export`, blocks[9].ol[2] (outdated): Only OFAC's 50 percent rule applies in December 2026, since BIS extended the suspension of its affiliates rule (91 FR 70789). Source: https://www.govinfo.gov/content/pkg/FR-2026-11-09/html/2026-22793.htm and https://ofac.treasury.gov/faqs/401
- `gi-rt-sales`, blocks[12].code (wrong): The inputs are order lines and item, store and week rows, and the query groups them, so the comment contradicts the code in a section that teaches grain. Source: The SQL, run again in sqlite3 with sample rows
- `gi-rt-sales`, blocks[2].ul[3] (unsupported): Oracle lists the account types of Sales (Invoiced) as income, other income, deferred revenue and unbilled receivable, so it is not income accounts only. Source: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_160613422965.html
- `gi-rt-sales`, sources[5].why (unsupported): The same Oracle page lists more account types than income. Source: https://docs.oracle.com/en/cloud/saas/netsuite/ns-online-help/section_160613422965.html
- `gi-ec-shopify`, blocks[2].ul[3] (wrong): Shopify gives logo, color and font changes to Basic and higher plans, and any plan can install public apps that contain Functions. Source: https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations and https://shopify.dev/docs/apps/build/functions.md
- `gi-ec-shopify`, check[1].a (unsupported): Shopify allows any language that compiles to WebAssembly and strongly prefers Rust. Source: https://shopify.dev/docs/apps/build/functions.md
- `gi-ec-shopify`, blocks[1].ul[3] (unsupported): Shopify allows any language that compiles to WebAssembly and strongly prefers Rust. Source: https://shopify.dev/docs/apps/build/functions.md
- `gi-ec-shopify`, blocks[12].ul[3] (unsupported): Shopify's page tells apps on the deprecated single-market endpoints to migrate to market metafields; conditions define a market, they are not its advice for targeting. Source: https://shopify.dev/docs/apps/build/markets/migrate-to-market-metafields
- `gi-ec-shopify`, sources[6].url (outdated): The old address redirects to this page. Source: https://help.shopify.com/en/manual/checkout-settings/customize-checkout-configurations
- `gi-ec-shopify`, sources[7].url (outdated): The old address redirects to this page. Source: https://help.shopify.com/en/manual/apps/extensions-and-functions
- `gi-tx-02`, q (wrong): The merchant buys the label, not the carrier. Source: https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/ddp-ddu and https://help.shopify.com/en/manual/international/duties-and-import-taxes/additional-tasks
- `evm-event-log`, match[1] (wording): The card is local, yet its topics are crypto and industry, and in those topics the word matches "rarely logs in" (gi-hs-county), "Klaviyo logs marketing events" (gi-rt-sales) and "run logs" (gi-tx-einvoice). Source: site/gloss.js and site/data/guide/gaps-industries.js, read on 2026-12-23
- `gi-ec-shopify`, blocks[10].code (unsupported): The comment says times are UTC, but Shopify does not say how it reads a date without a time; its orders page shows a full timestamp with Z in single quotes, which removes the doubt. Source: https://shopify.dev/docs/api/admin-graphql/latest/queries/orders.md
- `gi-tr-export`, blocks[14].table.rows[3][0] (wrong): The notice adds duty only until the normal duty plus the Section 301 duty is 10 percent; a normal duty above 10 percent stays, so 10 percent is not a cap. Source: https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm

### Part 5

- `gi-tx-einvoice`, blocks[1].ul[3] (outdated): The act of 2026-11-06 (Dz.U. 2026 item 1745, signed 2026-12-16, in force 2026-12-31) moves the KSeF penalty rules from 2027-01-01 to 2028-01-01. Source: https://api.sejm.gov.pl/eli/acts/DU/2026/1745/text.pdf
- `gi-tx-einvoice`, blocks[15].table.rows[3][3] (outdated): The same act defers only the penalties; the smallest sellers still start on 2027-01-01. Source: https://api.sejm.gov.pl/eli/acts/DU/2026/1745/text.pdf
- `gi-tx-einvoice`, blocks[2].ul[4] (wrong): The Agenzia delle Entrate technical specifications list code 00200 for a file that does not conform to the format, and EN00 appears nowhere in them. Source: https://www.agenziaentrate.gov.it/portale/documents/d/guest/appendix-a-technical-specifications-vers-1-9
- `gi-tx-einvoice`, sources[14].url (unsupported): The cited FAQ page never mentions rejection notices or codes; the technical specifications (Allegato A) do. Also change the title to 'Allegato A, Specifiche tecniche, Agenzia delle Entrate (Italy)'. Source: https://www.agenziaentrate.gov.it/portale/documents/d/guest/appendix-a-technical-specifications-vers-1-9
- `gi-tx-einvoice`, sources[15].why (unsupported): The cited SAT press page says nothing about a PAC or the stamp; articles 29 and 29 Bis of the tax code do. Source: https://www.diputados.gob.mx/LeyesBiblio/pdf/CFF.pdf
- `gi-tx-einvoice`, blocks[15].table.rows[0][3] (outdated): Under a finance ministry position reported in December 2026, sales made in 2025 and 2026 may still be invoiced on paper or PDF until 2027-06-30. Source: https://www.gesetze-im-internet.de/ustg_1980/__27.html
- `gi-tx-vat`, blocks[10].p (wrong): Irish Revenue's FAQ says no VAT is charged on the €3 duty where the IOSS is used, and that the duty joins the VAT base only where it is not. Source: https://vat-one-stop-shop.ec.europa.eu/document/download/3086db0e-7b4a-4202-9f38-d32bd774f5a8_en
- `gi-tx-vat`, blocks[11].table.rows[0][1] (wrong): The example uses the IOSS, where no VAT is charged on the €3 duty. Source: https://vat-one-stop-shop.ec.europa.eu/document/download/3086db0e-7b4a-4202-9f38-d32bd774f5a8_en
- `gi-tx-vat`, blocks[9].ol[1] (wrong): Global-e's terms guarantee the taxes and duties to merchant and shopper when a contracted carrier delivers, and Shopify's changelog says neither pays more later. Source: https://changelog.shopify.com/posts/new-3-eu-import-customs-duty-arrives-july-1
- `gi-tx-vat`, blocks[2].ul[2] (wrong): The answer is right for a store's own duty collection but not for Managed Markets, where the checkout amount is guaranteed. Source: https://s3.global-e.com/policies/shopify/ww-merchant-terms-v3.html
- `gi-ec-agentic`, blocks[11].ul[4] (outdated): Google's post of 2026-12-10 replaces the May status and also brings UCP checkout to YouTube Ads in the US. Source: https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/
- `gi-ec-agentic`, blocks[0].p (outdated): ACP version 2026-04-17 added a product feed, cart, orders, authentication and MCP to checkout. Source: https://raw.githubusercontent.com/agentic-commerce-protocol/agentic-commerce-protocol/main/changelog/2026-04-17.md
- `gi-ec-agentic`, blocks[7].table.rows[1][2] (outdated): The repository lists these parts for version 2026-04-17. Source: https://raw.githubusercontent.com/agentic-commerce-protocol/agentic-commerce-protocol/main/changelog/2026-04-17.md
- `gi-ec-agentic`, blocks[7].table.rows[1][3] (outdated): The repository states that the specification is in beta and who maintains it. Source: https://developers.openai.com/commerce/llms-full.txt
- `gi-ec-agentic`, check[0].a (outdated): The answer describes ACP as it was before version 2026-04-17. Source: https://raw.githubusercontent.com/agentic-commerce-protocol/agentic-commerce-protocol/main/changelog/2026-04-17.md
- `gi-ec-agentic`, blocks[8].p (outdated): Shopify marks this item early access. Source: https://www.shopify.com/editions/fall2026
- `gi-ec-agentic`, blocks[12].ul[0] (wording): The answer has 31 words and the limit is 30. Source: computed word count
- `gi-tx-sales`, sources[10].url (unsupported): The filing partners page is the one that states the last returns filed. Also change the title to 'Automated filing: filing partners, Shopify Help Center'. Source: https://help.shopify.com/en/manual/taxes/shopify-tax/automated-filing/filing-partners
- `gi-tx-sales`, blocks[14].table.rows[1][2] (outdated): Shopify also files New York's quarterly return for December 2026 to February 2027. Source: https://help.shopify.com/en/manual/taxes/shopify-tax/automated-filing/filing-partners
- `gi-ec-feeds`, blocks[1].ul[2] (wrong): Google says a mismatched product may be disapproved, and it can correct the price instead. Source: https://support.google.com/merchants/answer/6098334
- `gi-ec-feeds`, check[1].a (wrong): Google says a mismatched product may be disapproved, and the same answer says it can be corrected instead. Source: https://support.google.com/merchants/answer/6098334
- `check-digit`, short (wording): The card opens on 'check digit' in the health care provider data section and in the NPI card, where it describes only GTINs. Source: local file site/data/guide/gaps-health-risk.js:2573 and 2732
- `sip`, local (wording): SIP on the Databento card means the securities information processor, and a card that is not local opens there as Session Initiation Protocol. Source: local files site/gloss.js:122 and site/data/card/databento-technical-support-engineer-l1.js:82
- `gi-tx-vat`, blocks[1].ul[2] (outdated): Delegated Regulation (EU) 2026/2152 sets the Union handling fee at €2 per item from 2026-11-01. Source: https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng
- `gi-tx-vat`, blocks[11].table.rows[1][2] (outdated): The €2 handling fee applies since 2026-11-01, and the delivery company collects it when the seller did not. Source: https://www.revenue.ie/en/customs/individuals/union-handling-fee/what-does-this-mean.aspx
- `gi-tx-vat`, blocks[14].table.rows[1][2] (outdated): The table shows the state in December 2026 and misses the fee. Source: https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng
- `gi-tx-vat`, sources[4].why (outdated): The fee needs a source, and this page only announced it. Source: https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng
- `gi-tx-vat`, sources[3].why (unsupported): The worked example rests on this addendum, which the sources do not name. Source: https://vat-one-stop-shop.ec.europa.eu/document/download/3086db0e-7b4a-4202-9f38-d32bd774f5a8_en
- `gi-tx-einvoice`, blocks[14].ul[0] (outdated): The Belgian Chamber adopted the bill on 2026-12-03; the law is dated 2026-12-10 and was published on 2026-12-21. Source: https://www.lachambre.be/kvvcr/showpage.cfm?section=/flwb&language=fr&cfm=/site/wwwcfm/flwb/flwbn.cfm?legislist=legisnr&dossierID=1846
- `gi-tx-einvoice`, blocks[15].table.rows[1][3] (outdated): Same law. Source: https://www.lachambre.be/kvvcr/showpage.cfm?section=/flwb&language=fr&cfm=/site/wwwcfm/flwb/flwbn.cfm?legislist=legisnr&dossierID=1846
- `gi-tx-einvoice`, sources[8].why (outdated): The cited FAQ page is older than the law. Source: https://www.lachambre.be/kvvcr/showpage.cfm?section=/flwb&language=fr&cfm=/site/wwwcfm/flwb/flwbn.cfm?legislist=legisnr&dossierID=1846
- `gi-tx-05`, w[2] (outdated): The law is published; only the start is still ahead. Source: https://www.lachambre.be/kvvcr/showpage.cfm?section=/flwb&language=fr&cfm=/site/wwwcfm/flwb/flwbn.cfm?legislist=legisnr&dossierID=1846
- `gi-tx-05`, s (unsupported): The FAQ page says nothing about rejection; the specifications do. Source: https://www.agenziaentrate.gov.it/portale/documents/d/guest/appendix-a-technical-specifications-vers-1-9
- `gi-tx-einvoice`, sources[14].title (unsupported): The title must match the new link. Source: https://www.agenziaentrate.gov.it/portale/documents/d/guest/appendix-a-technical-specifications-vers-1-9
- `gi-tx-einvoice`, sources[14].why (unsupported): The new link supports the checks, the rejection and the codes. Source: https://www.agenziaentrate.gov.it/portale/documents/d/guest/appendix-a-technical-specifications-vers-1-9
- `gi-tx-einvoice`, sources[9].why (outdated): The new penalty date needs a source. Source: https://api.sejm.gov.pl/eli/acts/DU/2026/1745/text.pdf
- `gi-ec-agentic`, blocks[7].table.rows[0][3] (outdated): Google announced general availability in YouTube Ads in the US on 2026-12-10. Source: https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/
- `gi-ec-agentic`, sources[1].why (outdated): The new status rests on a later post. Source: https://blog.google/products-and-platforms/products/shopping/ucp-checkout-expansion/
- `gi-ec-agentic`, sources[8].why (outdated): The site page does not list the new parts. Source: https://raw.githubusercontent.com/agentic-commerce-protocol/agentic-commerce-protocol/main/changelog/2026-04-17.md
- `gi-tx-sales`, sources[10].title (unsupported): This is the title on the new page. Source: https://help.shopify.com/en/manual/taxes/shopify-tax/automated-filing/filing-partners
- `gi-tx-sales`, sources[10].why (unsupported): The new page does not say that enrollment is closed; the old one does. Source: https://help.shopify.com/en/manual/taxes/shopify-tax/automated-filing/filing-partners
- `gi-fed-01`, o[2] (wording): The right option was the longest of the four. Source: counted
- `gi-fed-02`, o[0] (wording): The right option was the longest of the four. Source: counted
- `gi-tx-03`, o[3] (wording): The right option was the longest of the four. Source: counted
- `gi-cr-01`, o[1] (wording): The right option was the longest of the four. Source: counted

### Part 6

- `gi-cr-staking`, blocks[1].ul[1] (wrong): Coinbase's Prime developer docs say ETH rewards continue while the request waits in the Ethereum exit queue, so the rule does not hold for every asset. Source: https://docs.cdp.coinbase.com/prime/concepts/staking/staking-lifecycle.md
- `gi-cr-staking`, check[0].a (wrong): The same Coinbase page says ETH rewards continue during the exit queue. Source: https://docs.cdp.coinbase.com/prime/concepts/staking/staking-lifecycle.md
- `gi-cr-staking`, blocks[7].ol[3] (wrong): The same Coinbase page says ETH rewards continue during the exit queue. Source: https://docs.cdp.coinbase.com/prime/concepts/staking/staking-lifecycle.md
- `gi-cr-staking`, blocks[3].trap (wrong): Since Pectra a validator above 32 ETH can request a partial withdrawal without leaving the validator set, and the spec puts that request through the same exit churn. Source: https://docs.cdp.coinbase.com/prime/concepts/staking/staking-lifecycle.md
- `gi-cr-staking`, blocks[2].ul[2] (outdated): The SEC's March 2026 interpretation lists liquid staking as a covered type and excludes restaking. Source: https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05635.htm
- `gi-cr-staking`, blocks[9].ul[2] (outdated): The later Commission interpretation covers liquid staking, so the May 2025 staff statement is no longer the last word. Source: https://www.govinfo.gov/content/pkg/FR-2026-03-23/html/2026-05635.htm
- `gi-cr-custody`, blocks[12].ul[1] (outdated): The OCC's letter of 2026-11-06 grants final conditional approval and lets the bank open on 2026-11-09, and its April decision says the whole custody business will migrate over three years. Source: https://www.occ.gov/topics/charters-and-licensing/interpretations-and-actions/2026/cd1370.pdf
- `gi-cr-custody`, blocks[2].ul[4] (outdated): The old words are true but miss a second SEC custody proposal, for broker-dealers, dated 2026-12-08. Source: https://www.federalregister.gov/documents/2026/12/17/2026-25711/broker-dealer-financial-responsibility-rules-as-applied-to-tokenized-securities-and-non-security
- `topic0`, test (wrong): ERC-721 declares Transfer with the same types, so its hash is the same, and its third indexed field fills topic3. Source: https://eips.ethereum.org/EIPS/eip-721
- `gi-cr-03`, e (unsupported): Coinbase's migration notice gives the withdrawal option for AERO, not for VELO. Source: https://status.prime.coinbase.com/history.rss
- `gi-cr-03`, o[0] (wording): The right option is the longest of the four, 73 characters against 72. Source: counted
- `gi-cr-custody`, blocks[8].p (wrong): The posting joins the three areas with "or", so custody knowledge alone is not a must. Source: https://boards-api.greenhouse.io/v1/boards/coinbase/jobs/8477722
- `gi-cr-basics`, blocks[7].p (wrong): The posting joins the three areas with "or". Source: https://boards-api.greenhouse.io/v1/boards/coinbase/jobs/8477722
- `gi-cr-basics`, blocks[7].p (unsupported): The posting also accepts clear evidence of learning it fast, so prior knowledge is not a strict must. Source: https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5
- `gi-cr-onchain`, blocks[8].p (unsupported): The posting also accepts clear evidence of learning it fast. Source: https://jobs.ashbyhq.com/dune/bdbaa819-db6e-46d7-9aab-cb2c824dacb5
- `gi-cr-onchain`, blocks[5].trap (wrong): A native ETH move emits no Transfer log today, so a swap with native ETH on one side can have only one. Source: https://eips.ethereum.org/EIPS/eip-7773
- `gi-cr-onchain`, blocks[10].code (arithmetic): The filter from CURRENT_DATE minus 30 days returns 31 dates, counted with a date series in SQLite. Source: computed
- `teams-compliance-recording`, short (wrong): Call queues are set up for recording on their own, not through the policy on chosen users. Source: https://learn.microsoft.com/en-us/microsoftteams/teams-recording-compliance
- `landed-cost`, ex (outdated): Since 2026-11-01 the EU also charges a handling fee of €2 per item on distance sales, and it is part of the VAT base when the shopper pays it at checkout: 20% of 105 is 21, and 105 plus 21 is 126. Source: https://eur-lex.europa.eu/eli/reg_del/2026/2152/oj/eng
- `gi-cr-staking`, blocks[4].trap (wrong): A slashed validator keeps losing stake during its 36-day removal period, even when it is slashed alone. Source: https://ethereum.org/en/developers/docs/consensus-mechanisms/pos/rewards-and-penalties/
- `gi-cr-onchain`, blocks[1].ul[3] (wrong): Dune's dex.trades covers EVM chains only, so a volume query on it leaves out every Solana exchange. Source: https://docs.dune.com/data-catalog/curated/dex-trades/overview.md

### Part 7

- `gi-cr-assets`, blocks[1].ul[1] (wrong): The notice offers withdrawal to a self-custody wallet only for AERO; for VELO it says only to move the tokens to Prime Trading. Source: https://status.prime.coinbase.com/history.rss
- `gi-cr-assets`, blocks[1].ul[2] (wrong): The ZetaChain notice says on or after December 7, 2026 and gives no time or time zone, so it is an example of the gap, not of the rule. Source: https://status.prime.coinbase.com/history.rss
- `gi-cr-assets`, blocks[2].ul[1] (wrong): Withdrawal was offered for AERO only. Source: https://status.prime.coinbase.com/history.rss
- `gi-cr-assets`, blocks[2].ul[4] (unsupported): The answer leaves out the sign-off itself: the guidance escalates a delisting to the Governing Authority for final approval. Source: https://www.dfs.ny.gov/industry_guidance/industry_letters/il20231115_listing_virtual_currencies
- `gi-cr-assets`, blocks[10].p (wrong): The notice treats the two tokens differently: AERO could be withdrawn and was delisted from Prime Vault on November 2, while VELO had only the move to Prime Trading and kept send and receive support. Source: https://status.prime.coinbase.com/history.rss
- `gi-cr-assets`, blocks[13].table.rows[0][0] (wrong): The column gives notice dates, and the notice was posted on October 6; October 20 is when BLAST trading was suspended. Source: https://status.prime.coinbase.com/history.rss
- `gi-cr-assets`, blocks[13].table.rows[1][2] (wrong): Withdrawal was offered for AERO only. Source: https://status.prime.coinbase.com/history.rss
- `gi-cr-assets`, blocks[13].table.rows[2][0] (wrong): The column gives notice dates; the notice was posted on November 22 about a suspension on November 20. Source: https://status.prime.coinbase.com/history.rss
- `gi-mk-book`, blocks[2].ul[2] (unsupported): Databento says the book is still updating between records without F_LAST, so a mid-event read comes before a data gap as the cause; its futures guide also names trading halts. Source: https://databento.com/docs/examples/basics-historical/halts
- `gi-mk-book`, check[2].a (unsupported): CME lists three changes that lose priority, and the account number is the third. Source: https://cmegroupclientsite.atlassian.net/wiki/spaces/EPICSANDBOX/pages/457218479/Supported+Matching+Algorithms
- `gi-mk-data`, blocks[1].ul[3] (wrong): Databento promises only that ts_recv is monotonic for a symbol; its own order-actions example prints several records of one instrument with the same ts_recv, and its CME notes say records can share timestamps. Source: https://databento.com/docs/standards-and-conventions/common-fields-enums-types
- `gi-mk-data`, blocks[3].trap (wrong): Databento promises only that ts_recv is monotonic for a symbol; its own order-actions example prints several records of one instrument with the same ts_recv, and its CME notes say records can share timestamps. Source: https://databento.com/docs/standards-and-conventions/common-fields-enums-types
- `gi-mk-data`, blocks[2].ul[0] (unsupported): Databento says ohlcv-1d is based on UTC dates and can differ from official settlement prices, so its close is not the exchange's daily close. Source: https://databento.com/docs/schemas-and-data-formats/ohlcv
- `gi-mk-data`, blocks[10].table.rows[0][2] (unsupported): ohlcv-1d follows UTC dates, not exchange sessions. Source: https://databento.com/docs/schemas-and-data-formats/ohlcv
- `gi-mk-data`, blocks[2].ul[2] (wrong): Skip is the default only for the MBP, BBO, CMBP and CBBO schemas; every other schema always uses Warn, which skips nothing. Source: https://databento.com/docs/api-reference-live
- `gi-mk-data`, blocks[11].ul[5] (wrong): Records are skipped only for the MBP, BBO, CMBP and CBBO schemas. Source: https://databento.com/docs/api-reference-live
- `gi-mk-data`, blocks[7].p (unsupported): Databento groups definitions, statistics and status under L0, and lists corporate actions, adjustment factors and security data separately. Source: https://databento.com/docs/schemas-and-data-formats
- `gi-mk-symbols`, blocks[1].ul[1] (unsupported): The docs say ES.FUT covers futures and futures spreads, so spread instruments come back with the contracts. Source: https://databento.com/docs/faqs/instruments-and-products
- `gi-mk-symbols`, blocks[13].table.rows[2][2] (unsupported): Parent symbols also return futures spreads and option spreads. Source: https://databento.com/docs/faqs/instruments-and-products
- `gi-mk-symbols`, blocks[2].ul[2] (unsupported): The partial list holds symbols that resolved for only part of the date range, so status 1 is not only about some symbols failing. Source: https://databento.com/docs/standards-and-conventions/symbology
- `gi-mk-symbols`, check[2].a (unsupported): One symbol that resolves for only part of the range also counts as partly resolved. Source: https://databento.com/docs/standards-and-conventions/symbology
- `gi-ctv-vast`, blocks[9].code (wrong): VAST 4 asks for an adaptive file or at least three MediaFiles, and the example has two; its element order and missing namespace also fail the VAST 4.2 schema. Source: https://github.com/InteractiveAdvertisingBureau/vast/blob/master/VAST_4.2_schema.xsd
- `gi-mk-02`, o[3] (wording): The right option is the longest of the four, by one character. Source: https://databento.com/docs/standards-and-conventions/common-fields-enums-types
- `gi-mk-04`, o[0] (wrong): Databento promises only that ts_recv is monotonic for a symbol; its own order-actions example prints several records of one instrument with the same ts_recv, and its CME notes say records can share timestamps. Source: https://databento.com/docs/standards-and-conventions/common-fields-enums-types
- `gi-mk-04`, e (wrong): Databento promises only that ts_recv is monotonic for a symbol; its own order-actions example prints several records of one instrument with the same ts_recv, and its CME notes say records can share timestamps. Source: https://databento.com/docs/standards-and-conventions/common-fields-enums-types
- `dex`, test (wrong): Uniswap v4 pools can hold native ETH, so a swap can leave only one token Transfer log. Source: https://developers.uniswap.org/docs/protocols/v4/concepts/architecture
- `gi-mk-symbols`, blocks[1].ul[1] (unsupported): Databento ranks by the open interest at the previous day's close and by the previous day's trading volume, so the choice uses no same-day data. Source: https://databento.com/docs/standards-and-conventions/symbology
- `gi-mk-symbols`, blocks[13].table.rows[3][2] (unsupported): Databento ranks by the open interest at the previous day's close and by the previous day's trading volume, so the choice uses no same-day data. Source: https://databento.com/docs/standards-and-conventions/symbology
- `gi-mk-symbols`, blocks[12].ul[1] (unsupported): Databento ranks by the open interest at the previous day's close and by the previous day's trading volume, so the choice uses no same-day data. Source: https://databento.com/docs/standards-and-conventions/symbology
- `gi-cr-assets`, check[1].a (wrong): The guidance also requires the company to submit the delisting policy to NYDFS for approval, so the answer named only one of the two approvers. Source: https://www.dfs.ny.gov/industry_guidance/industry_letters/il20231115_listing_virtual_currencies
- `gi-cr-assets`, blocks[1].ul[3] (unsupported): The delisting policy must be submitted to NYDFS for approval. Source: https://www.dfs.ny.gov/industry_guidance/industry_letters/il20231115_listing_virtual_currencies
- `gi-cr-assets`, blocks[2].ul[3] (unsupported): The notice speaks of the BLAST token only, not of every asset on the network. Source: https://status.prime.coinbase.com/history.rss
- `gi-cr-assets`, blocks[13].table.rows[0][2] (unsupported): The notice speaks of the BLAST token only. Source: https://status.prime.coinbase.com/history.rss

### Part 8

- `e-reporting`, test (outdated): The Belgian Chamber's file shows the bill adopted on 2026-12-03, the law dated 2026-12-10 and published on 2026-12-21; the start date of 2028-01-01 comes from the bill's news coverage (corporate.be). Source: https://www.corporate.be/news/tva-le-listing-annuel-des-clients-assujettis-disparaitra-en-2028.html
- `gi-cap-workplace`, blocks[6].p (outdated): The factor comes from undated slides that call it a proposed approach on a 180 square feet base; OMB memo M-25-25 and GSA order OAS 7005.1B now set 150 square feet per person. The 1.2 ratio also gives the reader a real desk ratio to quote. Source: https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-25-Implementation-of-the-Utilizing-Space-Efficiently-and-Improving-Technologies-Act.pdf
- `gi-cap-workplace`, blocks[13].h (outdated): The table's numbers match the slides, but its 180 square feet base has been replaced by 150, so it must not read as the current rule. Source: https://www.gsa.gov/system/files/our-approach-to-occupancy.pdf
- `gi-cap-changes`, blocks[1].ul[4] (outdated): Procore's current support page and its own Helix page say Procore AI and do not use the name Helix; the name dates from the October 2025 launch. Source: https://www.procore.com/blog/groundbreak-2026-putting-the-future-of-construction-to-work
- `gi-cap-changes`, blocks[5].trap (outdated): Procore's current pages call the product Procore AI and do not use the name Helix. Source: https://www.procore.com/blog/groundbreak-2026-putting-the-future-of-construction-to-work
- `prime-contract-change-order`, short (wrong): AIA A201-2017 section 9.3.1.1 also lets a pay application include changes authorized by a construction change directive and not yet in a change order, so "only then" is too strong. Source: https://www.rochesternh.gov/sites/g/files/vyhlif9211/f/bids/att_3_a201_2017_sample.pdf
- `gi-ctv-pods`, blocks[1].ul[0] (wrong): The podid identifies one pod; impressions with the same podid belong to the same pod, and different pods have different ids. Source: https://raw.githubusercontent.com/InteractiveAdvertisingBureau/openrtb2.x/main/2.6.md
- `gi-ctv-test`, blocks[1].ul[4] (wrong): Android skips pinning when the certificate chain uses a debug-only trust anchor, so a debug build of a pinned app can accept the proxy. Source: https://developer.android.com/privacy-and-security/security-config
- `gi-ctv-test`, blocks[3].trap (wrong): Android skips pinning for debug-only trust anchors, and the section itself tells the tester to ask for such a build. Source: https://developer.android.com/privacy-and-security/security-config
- `gi-mk-05`, e (wrong): Databento says ES.FUT covers the futures and the futures spreads, so a customer must filter on instrument_class to get outright futures only. Source: https://databento.com/docs/conventions/symbology
- `gi-cap-03`, o[1] (wording): The right option is the longest of the four (57 characters against 55, 54 and 46); the new words have 52. Source: https://help.aiacontracts.com/hc/en-us/articles/1500009308302-instructions-g703-1992-continuation-sheet
- `gi-cap-mep`, sources[2].url (outdated): The old address now redirects to this sample, which was read on 2026-12-23 and shows line 5a, completed work, and 5b, stored material. Source: https://aiacontracts.com/samples/aia-g702-1992-pay-application-sample.pdf
- `gi-ctv-test`, blocks[3].trap (wrong): Roku tells the reader to put a CA certificate inside the player and to load the private key in Wireshark; it does not say to build it into the app. Source: https://developer.roku.com/dev/docs/capturing-and-decrypting-ssl-packets.md
- `gi-cap-workplace`, sources[3].why (outdated): The PDF properties give a creation date of 2024-11-14, before the USE IT Act of January 2025. Source: https://www.gsa.gov/system/files/our-approach-to-occupancy.pdf
- `gi-cap-workplace`, sources[] (add one entry) (unsupported): The new sentence in blocks[6].p has no source in the section list. Source: https://www.gsa.gov/directives/files?file=2026-06%2FOAS+7005.1B%2C+Internal+Space+Allocation%2C+Design%2C+and+Management+Policy.pdf
- `gi-cap-mep`, sources[2].why (outdated): The new address opens and was read, so the search summary remark no longer applies. Source: https://aiacontracts.com/samples/aia-g702-1992-pay-application-sample.pdf

### Last pass

- `gi-tr-suppliers`, `gi-tr-02`, `withhold-release-order`: an importer can export or destroy held goods, or prove its case; an applicability review and an exception are two different routes. Source: https://www.cbp.gov/sites/default/files/2026-06/fld_importer_guidance_final_06092026_0.pdf
- `section-301`: the tariff brings a lower total up to 10 percent, and servers are exempt. Source: https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-a and CBP's exemption list.
- `gi-tr-export`, blocks[8].p: the same kind of detail was cut.
- `gi-cr-staking`, `crypto-staking`, `unbonding-period`: ETH can keep earning in the exit queue, and the custodian keeps the withdrawal keys. Source: https://docs.cdp.coinbase.com/prime/concepts/staking/staking-lifecycle
- `token-migration`: moving the tokens in time gets them converted. Source: https://status.prime.coinbase.com/history.rss
- `ts-event-recv`: ts_recv never goes backwards for a symbol, but records can share one. Source: https://databento.com/docs/standards-and-conventions/common-fields-enums-types
- `continuous-contract`, `open-interest`, `gi-mk-symbols`: the ranking uses the previous day's open interest and volume. Source: https://databento.com/docs/standards-and-conventions/symbology
- `gi-tx-vat`, trap: for orders whose duties were collected, Shopify sells only DDP labels. Source: https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/ddp-ddu
- `shopify-functions`: other languages that compile to WebAssembly work too. Source: https://shopify.dev/docs/apps/build/functions
- `gi-cr-onchain`, table: dex.trades covers EVM chains. Source: https://dune.com/docs/data-catalog/curated/dex-trades/overview
- `gi-fed-revenue`: revenue is not always recognized month by month. Source: https://www.microsoft.com/investor/reports/ar26/index.html
- `visibility-platform`: an example of the equipment identifier. `gi-vo-loop`: a sound or a short line fills the silence.
- `gi-vo-loop`, `gi-vo-center`, `gi-vo-phone`: interview claims are marked as candidate reports.
- `gi-ctv-test`, `gi-ctv-06`: only what Roku's pages confirm. Source: https://developer.roku.com/dev/docs/integrating-roku-advertising-framework
- `gi-gr-05`, `gi-ec-06`: the right option is no longer the longest.

### Proposed and rejected

- `gi-sh-track`, blocks[13].table.rows[4][1]: Project44 lists it as an event type, but "exception" is the normal freight word for such an event, and the table title and step 2 of the section use it too.
- `gi-sh-track`, blocks[13].table.rows[5][1]: Project44 lists it as an event type, but "exception" is the normal freight word for such an event, and the table title and step 2 of the section use it too.
- `gi-sh-track`, blocks[13].table.rows[6][1]: Project44 lists it as an event type, but "exception" is the normal freight word for such an event, and the table title and step 2 of the section use it too.
- `gi-ec-04`, o[2]: Without the code marks the reader sees 63 characters, and the longest wrong option has 68, so it is not the longest.
- `gi-tx-vat`, sources[2].why: The Commission's addendum supports the old words; the Irish answer covers a duty that is not charged at the sale.

## Tags

Two sections are Less important for every role they have. The saved postings in `career-data/jds/` were searched for both subjects on 2026-12-23. Nothing was removed.

- `gi-ec-agentic` (solutions): no posting names agentic commerce, UCP, ACP or AP2. Shopify's (#24) asks for building with AI in general. The tag stays Less.
- `gi-cr-staking` (pm): no posting names staking, Coinbase's (#138) included. The tag stays Less.

## What stays unconfirmed

- **Section 301 forced labor tariffs (`gi-tr-05`, `gi-tr-export`).** Whether they were still in force on 2026-12-23. A trade court heard a case on 2026-09-30, and no ruling was found. The appeal on the expired Section 122 surcharge is also open. Look again before an interview.
- **FCC proposals 26-32 and 26-49 (`gi-vo-phone`).** No adoption was found. The text calls them proposals.
- **Interview rounds.** Reports about ElevenLabs, Talkdesk, Telnyx and Exiger rest on candidates only, and NICE publishes no steps. The text now says so.
- **Coinbase Help Center (`gi-cr-custody`, `gi-cr-assets`, `gi-cr-01`, `cold-storage`, `prime-vault`, `mpc-wallet`).** Batches of two to three hours, a missed cut-off, the video call, withdrawal speeds, no staking from the omnibus wallet and the 2 of 2 key split. The writer read these pages in a browser on 2026-12-23, but they refused our tools, so nobody confirmed them a second time.
- **Coinbase staking.** The claim that assets never leave the Vault could not be confirmed, so it was cut.
- **Coinbase work trial (`gi-cr-custody`).** That it is the last part of most panels was read by the writer only.
- **Germany's finance ministry FAQ (`gi-tx-einvoice`).** The page refused our tools. The dates are confirmed in the VAT act.
- **CME expiry rule (`gi-mk-symbols`).** That ES stops trading at 9:30 a.m. ET on the third Friday was read in a browser by the writer; cmegroup.com refused our tools.
- **Databento (`gi-mk-symbols`).** Whether a request with the wrong symbol type returns no data or an error. The text now says either can happen.
- **Roku (`gi-ctv-test`, `gi-ctv-06`).** Roku confirms debug logging and trackers in the console. That it also prints the ad XML is not confirmed, and the text says so.
- **Virginia's OASIS replacement (`gi-hs-county`).** No award was found. The text says it is planned.
- **Trader turrets (`turret`).** Private lines to other firms rest on vendor and trade texts only.

## Code that was not run

- The two DuneSQL queries in `gi-cr-onchain` and the code in `gi-cr-05`. They need a Dune account.
- Shopify's GraphQL query in `gi-ec-shopify` and the SQL in `gi-rt-sales`. They were read against the documents only.
- The sample VAST response in `gi-ctv-vast` was checked with an XML parser and is well formed.

## Changes other files need

None of these files was changed.

- The list "Changes that existing texts need" in `research/52-gaps-industries-2026-12-23.md` still applies: the Shopify and ECRS cards, one index, 12 term cards, links between subjects, and `site/sections.js`. Other sessions may have done part of it.

## Checks

- `node check-data.js` names no problem in the three files. It still fails on other sessions' unfinished files: `data/q/faults-infra.js`, `data/q/program-work.js` and `data/q/ai-analyst-rounds.js` are not listed in `data/files.js`, and the quiz topic `hiring` has no subject.
- `node tests/serve-test.js`: 58 passed. `node tests/plan-test.js`: 57 passed. `node tests/learn-test.js`: 14 passed. `node tests/pages-test.js`: 57 passed.
- `node tools/study-modes.js`: none of the 35 sections lacks a part.
- 8 of the changed subject pages were opened in a headless browser with a scratch answer log: all their sections showed, with no console errors.
- Quiz options: the right option is the longest in none of the 76 questions.
