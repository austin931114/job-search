# Shipments and trade risk (gaps-industries, slug `logistics`, codes `sh` and `tr`)

Working notes, 2026-12-23. The draft goes to the coordinator, who merges it into the site.

- Sections: `gi-sh-tms` (Freight records: tender, rating, invoice and audit exceptions), `gi-sh-track` (Shipment tracking: events, ETAs, dock slots and RMA returns), `gi-sh-lastmile` (Last-mile delivery platforms: quotes, dispatch, courier events and proof of delivery), `gi-tr-suppliers` (Supplier risk: sub-tier suppliers, forced labor, sanctions and screening), `gi-tr-export` (Export controls and customs for GPU servers).
- Questions: `gi-sh-01` to `gi-sh-06`, `gi-tr-01` to `gi-tr-06`.
- Terms (24, all new): `tms`, `audit-exception`, `freight-accrual`, `visibility-platform`, `tracking-milestone`, `predicted-eta`, `eld`, `dock-appointment`, `advance-replacement`, `proof-of-delivery`, `dispatch-strategy`, `sub-tier-supplier`, `uflpa`, `withhold-release-order`, `cbp-detention`, `sdn-list` (also opens on "OFAC"; marked local, so it opens only on pages of its own topic, and it points to the site card `ofac-sdn-list`, which keeps the rest of the site), `fifty-percent-rule`, `entity-list`, `consolidated-screening-list`, `ear`, `eccn`, `deemed-export`, `country-of-origin`, `section-301`.
- Subjects (group `buying`): `ship-data` "Shipment data: TMS records, tracking and returns", `last-mile` "Last-mile delivery platforms", `trade-risk` "Supplier risk, sanctions and export controls". Last-mile is its own subject so that the support sheet does not pull in TMS and freight audit material.

## Why the topics

- Legrand, Logistics Analyst (tracker row 12). The posting asks for TMS, ERP and freight audit and payment data, accrual analysis and billing issue triage. Legrand's own page says the manager interview confirms technical skills. The card lists how a TMS and a freight audit provider structure the data as missing, and its likely questions include accruing freight that moved but is not billed.
- Nebius, Logistics Planning Specialist (row 97). The posting requires working knowledge of a TMS and Project44, tracks shipments on Taiwan to EMEA, Taiwan to US and APAC lanes, hands confirmed deliveries to Transport Coordination "for slot booking and security pre-arrival information", counts RMA as a demand source, and lists freight, customs and trade compliance and GPU infrastructure as a bonus. The card adds that a sister logistics project manager posting names export controls and licensing for GPU shipments.
- Nash, Technical Support Specialist (row 85). The posting's first duty is diagnosing configuration questions, known error patterns, API and webhook issues and provider behavior on its delivery orchestration platform. The card lists last-mile basics as missing and infers a technical interview and a ticket or incident exercise.
- Exiger, Technical Account Manager (row 80). The posting calls Exiger a two-time Leader in Gartner's Magic Quadrant for Supplier Risk Management. The card lists suppliers below the first tier and forced labor screening as words its clients use; candidate reports for other Exiger roles describe a phone screen on industry knowledge.
- TTM Technologies, Procurement Buyer (row 103, approved, not yet submitted) was used as posting evidence only: its export statement names ITAR, EAR and OFAC compliance.

## What the site had (checked 2026-12-23)

- `dcc-freight` ("Freight cost analysis") already defines the ERP, the TMS and freight audit and payment, lists EDI 204, 990, 214, 210 (and a carrier's 211), shows invoice matching with PRO and bill of lading cleaning, and covers customs holds, the notice of detention, the MPF and HMF and de minimis. So `gi-sh-tms` does not repeat those definitions; it adds the record structure, tolerance rules, exception types and the accrual, and names "Freight cost analysis" where it relies on it.
- `dcc-supply` ("Lead times, stock and freight"): Incoterms, HTS and the bill of lading. `dcc-forecast` ("Delivery and capacity forecasts"): the Nebius rolling forecast and gap types. `dcc-case` ("Supply chain cases out loud"): the last mile, proof of delivery records, the ASN, WMS, 3PL and dock to stock time. `capex`: accruals in general. `vendors`: a Less important part on ITAR. `ind-sec`: third-party risk, SBOM and FedRAMP. `ind-dc`: Proclamation 11002 and the IEEPA ruling. `qmsr`: supplier controls in regulated buying.
- Existing terms reused, not remade: freight-audit, bill-of-lading, accessorial, ltl, freight-class, routing-guide, tender-acceptance, demurrage, rma, fru, incoterms, hts, itar, third-party-risk (it also opens on "supplier risk"), webhook, idempotency-key, milestone (planning).
- Another writer owns the general EDI card (commerce draft) and the importer of record card (tax draft, id `importer-of-record`), so this draft names EDI messages in text and points to `importer-of-record` from its own cards.
- Wrong links found with a copy of the site's matching rules (site/gloss.js) run over the draft: "X12" opens the health care X12 card; "detention" opens the demurrage card; "CFR" opens the Incoterms card; "301" opens the HTTP redirect card; "dues" opens the `du` command card; "a record", "at least once", "certificate", "snapshot", "four keys", "in the sandbox" and "status update" open cards from networking, design, databases, DevOps, AWS and project work. The draft was reworded to avoid all of them, and the first three are listed under `existing_text_changes`.

## Tags

Owner's rule, as corrected by the coordinator on 2026-12-23: when the round evidence is thin, More important if the posting names the topic, otherwise Less important. No Can skip tags.

| Item | Role | Tag | Evidence |
|---|---|---|---|
| `gi-sh-tms`, its questions and terms | dc-capacity | More | Legrand posting names TMS, freight audit and payment data and accruals; manager interview confirms technical skills |
| `gi-sh-track` and its terms | dc-capacity | More | Nebius posting requires TMS and Project44, names slot booking, pre-arrival information and RMA demand |
| ELD block and `eld` | dc-capacity | Less | No posting names truck logging devices; project44's appendix does not name its data sources |
| `gi-sh-lastmile`, `gi-sh-05`, `gi-sh-06` | support | More | Nash posting names API, webhook and provider issues on its delivery platform; card lists last-mile basics |
| `proof-of-delivery` | dc-capacity | Less | No logistics posting names it |
| `gi-tr-suppliers`, `gi-tr-01` to `03` | solutions | More | Exiger posting names supplier risk management; card names sub-tier suppliers and forced labor screening |
| `gi-tr-suppliers`, `gi-tr-01` to `03` | dc-capacity | More | TTM posting names OFAC; Nebius posting names customs and trade compliance |
| `gi-tr-export`, `gi-tr-04` to `06` | dc-capacity | More | Nebius names customs and trade compliance; TTM names EAR |
| `gi-tr-export` and export terms | solutions | Less | Exiger's posting does not name export rules (its platform pages name trade compliance) |
| `sub-tier-supplier` | dc-capacity | Less | Neither Nebius nor TTM names sub-tier mapping |
| `deemed-export` | dc-capacity, solutions | Less | No posting names deemed exports |

Sheets proposed, all More important: `logistics` round `tech` for `ship-data` (Legrand first, Nebius) and `trade-risk` (Nebius); `support` rounds `tech` and `customer` for `last-mile` (Nash); `implementation` round `recruiter` for `trade-risk` (Exiger); `procure` round `tech` for `trade-risk` (TTM).

## Facts and sources (all read 2026-12-23)

Freight records
- X12 transaction sets: 204 Motor Carrier Load Tender, 990 Response to a Load Tender, 214 Transportation Carrier Shipment Status Message, 210 Motor Carrier Freight Details and Invoice, 211 Bill of Lading, 820 Payment Order/Remittance Advice, 856 Ship Notice/Manifest. https://x12.org/products/transaction-sets
- Oracle Transportation Management 26B, Invoice Approve Rule Manager: the invoice is compared with the matched buy shipment at header and line level by cost type; with both a percent and an amount set, the more restrictive tolerance applies; a blank tolerance means an exact match; an overall cost deviation rule exists too. https://docs.oracle.com/en/cloud/saas/transportation/26b/otmol/settlement/auto_approve_rule_mgr/new_auto_approve_rule.htm
- Cass Information Systems, Freight Invoice Management (page shows 2023): EDI as the receiving goal, contract and duplicate audit, balance dues, separately billed accessorials and corrected invoices, exception review by the customer, cost allocation, accrual files, electronic carrier payment. https://www.cassinfo.com/freight-audit-payment/services/freight-invoice-management/

Tracking, dock slots and returns
- project44 truckload appendix: events (TRACKING_START, ARRIVAL_AT_STOP, DEPARTURE_FROM_STOP, LOAD, UNLOAD_FROM_VEHICLE, DELIVERY, IDLE, DRIVER_DENY_TRACKING, TRACKING_FAILED and others), setup exceptions (MISSING_CARRIER, MISSING_EQUIPMENT_IDENTIFIER, UNKNOWN_EQUIPMENT_IDENTIFIER, MISSING_APPOINTMENT_WINDOWS), and states (SCHEDULED, IN_TRANSIT, AT_STOP, COMPLETED, IDLE, ACTION_REQUIRED). It does not name ELDs, GPS or apps as sources. https://developers.project44.com/guides/shippers/visibility/ftl/appendix
- project44 ocean ETA: the ETA sits in estimateDateTime on the ARRIVAL_AT_STOP event with estimateLastCalculatedDateTime, and needs an event at the previous stop. https://developers.project44.com/guides/shippers/visibility/ocean/ete-eta-ocean
- 49 CFR 395.26 (eCFR current to 2026-12-22): an ELD records date, time, location, engine hours, miles and driver, vehicle and carrier IDs at each change of duty status, and every 60 minutes while the vehicle moves; personal use location to about a 10-mile radius. https://www.ecfr.gov/current/title-49/section-395.26
- Equinix, Inbound Shipments to an IBX: order at least 24 hours ahead with carrier, up to 10 tracking numbers, expected date, receiving company, size, weight, box or pallet count, special handling and cage; label with the company, "c/o Equinix", address and order number; an order is needed within five days for a shipment that arrives without one; large unannounced shipments rejected unless one air bill, at most 5 packages, at most 60 lb, carried by one person, with a shipped-from address; IBX staff do not load or unload vehicles; storage 5 business days; RMA boxes up to 5 business days. https://docs.equinix.com/smart-hands/shipping-receiving/sh-inbound-shipments/
- Dell Limited Hardware Warranty (Rev. 06072018): a replacement part may ship before the original returns; the original is due within 10 days of receipt of the replacement, or support may be suspended or the part charged; the customer removes confidential data. https://www.dell.com/en-us/legal/lp/art-limited-hardware-warranties
- NVIDIA Enterprise Support, Support Details: an RMA starts only after a support engineer confirms entitlement and need through troubleshooting; advanced RMA shipping with next business day delivery and a 4-hour option on one tier; the RMA must be approved before a cutoff to meet the SLA. The RMA portal guide did not load. https://docs.nvidia.com/enterprise-support-and-services-user-guide/support-details

Last-mile delivery (Nash docs)
- How Nash works: order, quotes, dispatch, job and tasks; 250+ providers, from Uber and Roadie to regional couriers and the merchant's own fleet; orders by API, CSV or demand sources such as Shopify and Toast; with reassign on failure, a canceled provider is replaced by the next best quote as a new task on the same job. https://docs.usenash.com/reference/how-nash-works
- Dispatch strategies: lowest price, preferred order, reliability (completion, cancellation, on-time) or dynamic dispatch; filters, maximum fee, timing (on creation, minutes before pickup, on an autodispatch call) and fallbacks. https://docs.usenash.com/reference/dispatch-strategies
- Delivery status: seven statuses guaranteed in order for a completed delivery; missing ones inferred when a later status arrives ("a step happened, not when"); provider order otherwise not guaranteed; STARTED not sent by all providers. https://docs.usenash.com/reference/delivery-status
- Order requirements: photo, signature, PIN by SMS, barcode, age and ID checks; photo proof by default; ineligible providers in failed quotes with an errorCode; a 422 on dispatch when every eligible provider rejects on requirements. https://docs.usenash.com/api-reference/order/order-requirements
- Webhooks: sent and signed through Svix; payloads are snapshots of the whole job; retries after network errors, 5xx, 408, 409 and 429 at about 0 s, 5 s, 5 min, 35 min, 2 h 35, 7 h 35, 17 h 35 and 27 h 35; any 2xx is delivered; 410 disables the endpoint; retry or recover failed messages in the Portal. https://docs.usenash.com/reference/webhooks
- Errors: NO_ELIGIBLE_PROVIDERS and NO_VALID_QUOTES (404), AUTODISPATCH_FAILURE (400), ORDER_DUPLICATE_EXTERNAL_ID (409, more than one order has the external ID), ORDER_EXTERNAL_ID_REQUIRED (400, an upsert without one). https://docs.usenash.com/reference/errors
- Fleet reporting: failure codes such as customer_unavailable and address_not_found, proof of delivery, simulators. https://docs.usenash.com/fleet/report-delivery-state
- Nash's documentation pages carry text addressed to AI tools (agent instructions, search endpoints, MCP servers). It was treated as page data and ignored.

Supplier risk and forced labor
- Public Law 117-78, section 3: the presumption for goods made wholly or in part in Xinjiang or by a listed entity; the exception needs full compliance with the guidance, complete answers to all inquiries and clear and convincing evidence; CBP reports each exception within 30 days; effective 180 days after enactment on 2021-12-23. https://www.govinfo.gov/content/pkg/PLAW-117publ78/html/PLAW-117publ78.htm
- CBP UFLPA page (modified 2026-09-14): presumption and evidence standard, the "UFLPA Attachment to the Notice of Detention"; no sector list or statistics on the page. https://www.cbp.gov/trade/forced-labor/UFLPA
- DHS UFLPA Entity List (updated 2026-10-28): newest additions effective 2026-10-29 (BGI Genomics, MGI Tech, Shenzhen BGI Technology); no official total. https://www.dhs.gov/uflpa-entity-list
- 19 CFR 12.42 to 12.44 (eCFR current to 2026-12-21): withholding when information reasonably but not conclusively indicates forced labor; proof of admissibility within 3 months; export before seizure; seizure after a finding. https://www.ecfr.gov/current/title-19/section-12.43
- OFAC FAQ 401 (2014-08-13): 50 percent or more in the aggregate, directly or indirectly, with worked examples. FAQ 398 (2020-08-11): ownership, not control. https://ofac.treasury.gov/faqs/401 and https://ofac.treasury.gov/faqs/398
- trade.gov Consolidated Screening List: 13 lists (Commerce: Denied Persons, Unverified, Entity, Military End User; State: Nonproliferation Sanctions, AECA Debarred; Treasury: SDN, FSE, SSI, CAPTA, NS-MBS, NS-CMIC, PLC); fuzzy search and API; daily update at 5 AM ET; check the official lists. https://www.trade.gov/consolidated-screening-list
- BIS Affiliates rule: 90 FR 47201 (published 2025-09-30, in force 2025-09-29); suspended 2025-11-10 (90 FR 50857); suspension extended to 2027-01-10 (91 FR 70789, 2026-11-09). https://www.federalregister.gov/documents/2026/11/09/2026-22793/extension-of-the-suspension-of-expansion-of-end-user-controls-for-affiliates-of-certain-listed
- USTR Section 301 forced labor action (91 FR 47318, 2026-07-28): 60 investigations; six economies (Canada, Ecuador, the EU, Indonesia, Mexico, Pakistan) do not effectively enforce a ban; all 60 fail both factors; tariffs on goods entered from 2026-07-24, 10 percent for a listed group, a 10 percent total with the normal duty for the EU and Taiwan, 12.5 percent otherwise, with annex exemptions. https://www.federalregister.gov/documents/2026/07/28/2026-15181/notice-of-actions-in-section-301-investigations-of-acts-policies-and-practices-of-various-economies
- Exiger: forcedlabor.ai announced 2026-01-20 at Davos (state-sponsored forced labor, UFLPA risk, WRO exposure; the page metadata shows a later date); supply chain mapping "down to the fourth, fifth, or nth tier" (2024-07-05). https://www.exiger.com/perspectives/exiger-free-forced-labor-detection-tool and https://www.exiger.com/perspectives/what-your-business-should-know-about-supply-chain-mapping

Export controls and customs (eCFR title 15 current to 2026-12-22)
- 15 CFR 742.6(a)(6)(iii): license for 3A090, 4A090 and related items to Indonesia, Malaysia, Singapore, Brazil and Thailand (not when the consignee or end user, or its ultimate parent, is headquartered in the US and reports under 743.10), and to D:1, D:4 and D:5 countries (less A:5 and A:6) or the UAE (less approved UAE entities); (a)(6)(iv) excludes deemed exports; review policy (b)(10). https://www.ecfr.gov/current/title-15/section-742.6
- 91 FR 74970 (2026-11-19, effective that day): new 744.24 for data centers giving more than 12,000,000 aggregate TPP to companies headquartered in D:5 or Macau; 90 days for existing ones; AI Diffusion remains removed; shipments en route had until 2026-12-21. https://www.federalregister.gov/documents/2026/11/19/2026-23529/addressing-remote-access-to-advanced-semiconductors
- Supplement no. 3 to part 732: Know Your Customer steps and red flags; the affiliates item stayed to 2027-01-10. 734.13: deemed export definition. Part 740: NAC and ACA exclude data center 3A090.a items; NAC needs a 25-day notice.
- 91 FR 1684 (2026-01-15): case-by-case review for chips up to the H200 class to China and Macau, with certifications. 91 FR 43034 (effective 2026-07-10): UAE to A:5.
- Customs: 19 U.S.C. 1484 (reasonable care; value, classification, rate); 19 CFR 134.1 (origin and substantial transformation).
- Duties: Proclamation 11002 (91 FR 2443): 25 percent on certain advanced chips from 2026-01-15, not for US data centers and other listed uses. The duty covers two narrow performance ranges, and the data center exemption needs a site with more than 100 MW of new AI load (CBP guidance, https://content.govdelivery.com/accounts/USDHSCBP/bulletins/4047318, read 2026-12-23). Section 122 surcharge (91 FR 9339): 10 percent, 2026-02-24 to 2026-07-24; no extension found. "Ending Certain Tariff Actions" (91 FR 9437) after the 2026-02-20 Supreme Court ruling. Section 301 proposals of 2026-12-03 on structural excess capacity in manufacturing (Federal Register 2026-24542 to 2026-24559; Taiwan's is 2026-24558, 91 FR 79022): additional duties on all products, with exceptions, of Bangladesh, Cambodia, China, the EU, India, Indonesia, Japan, Malaysia, Singapore, South Korea, Switzerland, Taiwan, Thailand and Vietnam; proposals with comments open, not in force; Taiwan's hearing requests due 2027-01-05. Found with a Federal Register API search of USTR documents since 2026-03-01, run 2026-12-23 (newest USTR document then: 2026-12-16).
- BIS rule 2026-25447 (2026-12-15, effective that day): adds four ECCNs and revises four, for large helium refrigeration systems, Cryo-ECAD software, ultra stable resonator cavities and backside power delivery. The coordinating session read it and found that it does not touch 3A090 or 4A090, so no section changes.

## Could not confirm for December 2026

- Answered in the review of 2026-12-23: servers and chips are exempt from the July 2026 Section 301 forced labor tariff. CBP's list for heading 9903.05.86 names HTS 8471.41, 8471.49, 8471.50, 8471.80, 8473.30, 8517.62 and 8542.31 to 8542.90. https://content.govdelivery.com/attachments/USDHSCBP/2026/07/23/file_attachments/3723786/Forced%20Labor%20HTS%20LIST.pdf . Check the code of each part with the customs broker.
- NVIDIA's RMA portal guide (failure analysis RMA types) did not load; only search snippets mention them, so the text says "sometimes for failure analysis".
- The DHS UFLPA strategy page (latest update 2025-08-19) lists no sectors on the page itself, so the draft does not claim a sector list; polysilicon appears only as an example input.

## Left out

- Taiwan's own export rules, the EU forced labour regulation (EU) 2024/3015 (EUR-Lex did not load), per-chip TPP numbers, a total for the UFLPA Entity List, export filing detail (EEI in AES) and record keeping, IEEPA refunds, and Nebius's own pre-arrival list (not public).

## Study modes pass (2026-12-23, evening)

- Each section now has an interview question (`ask`) on a short answer of at most 75 words, one-sentence key points, at most 5 follow-ups with answers of at most 30 words, at most 4 traps of at most 40 words, and 3 self-test questions (`check`). `when` is gone.
- Extra follow-ups moved to a "Deep dive: more follow-up questions" block: freight spend, where an ETA comes from, testing in the sandbox, why owners matter, the AI Diffusion rule, and duties on a server from Taiwan. A new quick follow-up asks who works out the import duty.
- Detail cut from the quick review moved into the deep dive: the Oracle tolerance rule and the balance due definition, the project44 ocean ETA rule and the Equinix inbound fields, the Svix retry codes, the 30-day UFLPA report and seizure after a finding, deemed exports and the case-by-case review under 744.24.
- The duties table names the 2026-12-03 Section 301 proposals in full. `sdn-list` is local and points to `ofac-sdn-list`. The X12 source title now reads "EDI transaction sets ... (x12.org)", so no bare X12 shows.

## Checks run

- `validate-draft.js` on the draft: OK, 0 warnings before the study modes pass. After it (the study modes version of the validator): 0 problems and 3 warnings, all about `sdn-list` spellings that the site card `ofac-sdn-list` also uses; kept on purpose, since `sdn-list` is local.
- A copy of the site's term matching (topic industry, site terms plus all drafts) over every text of the draft, to find cards that would open with the wrong meaning; fixed as listed in "What the site had". Rerun after the study modes pass: no new cards open.
