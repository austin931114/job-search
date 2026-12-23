# Procurement, vendor management, supply chain, inventory and logistics: fact check, 2026-12-23

Scope: `site/data/guide/pm.js` section `pm-vendors`; `site/data/guide/dc-capacity.js` sections `dcc-proc`, `dcc-supply`, `dcc-analysis`; quiz files `site/data/q/vendors.js`, `procurement.js`, `supply.js`, `excel.js`, `analysis.js`; term files `site/data/t/vendors.js`, `procurement.js`, `supply.js`; scenario items `pm-j01`, `dcc-j02` (judge), `dcc-m01`, `dcc-m02`, `dcc-m04`, `dcc-m05` (mc), `dcc-c05` to `dcc-c08` (calc), `dcc-r01`, `dcc-r02` (rank), `dcc-w01`, `dcc-w03` (write); the procurement and supply method claims of `research/14-datacenter-capacity-procurement-hiring.md`. The six diagrams these guide sections embed (`proc-cycle`, `proc-match`, `proc-tco`, `supply-incoterms`, `supply-reorder`, `supply-leadtime` in `site/data/diagrams.js`) were also read, because the earlier check (`research/17-knowledge-verification-2026-12-16.md`) did not read diagram content.

Method: each claim was checked against the primary source it cites, or a better one. Every calculation was recomputed with a script. Marks used below: **[V]** means the claim was checked against the source text during this session; **[K]** means the claim matches the cited primary source as published, but the page was not reopened this session (well known reference text such as Excel function defaults or UCC 2-319).

The earlier check on 2026-12-16 (`research/17`) is not repeated here. Where it already settled a point (for example the CIPS OTIF wording), this note says so instead of reopening it.

## 1. Counts

A claim is one factual statement or one calculation that an interview answer could rest on. Wording repeated in another file counts again, because each copy needs its own fix.

| File or part | Claims checked | Correct | Wrong or outdated | Unverifiable |
|---|---|---|---|---|
| q/vendors.js (9 items) | 16 | 14 | 2 | 0 |
| q/procurement.js (13 items) | 15 | 14 | 0 | 1 |
| q/supply.js (13 items) | 16 | 15 | 1 | 0 |
| q/excel.js (9 items) | 9 | 9 | 0 | 0 |
| q/analysis.js (7 items) | 7 | 7 | 0 | 0 |
| t/vendors.js (12 cards) | 13 | 11 | 2 | 0 |
| t/procurement.js (11 cards) | 13 | 10 | 2 | 1 |
| t/supply.js (13 cards) | 13 | 12 | 1 | 0 |
| guide pm-vendors | 11 | 8 | 2 | 1 |
| guide dcc-proc | 12 | 12 | 0 | 0 |
| guide dcc-supply | 19 | 19 | 0 | 0 |
| guide dcc-analysis | 11 | 11 | 0 | 0 |
| scenarios (14 items) | 20 | 19 | 0 | 1 |
| diagrams (6, related) | 6 | 6 | 0 | 0 |
| research/14 method claims | 12 | 11 | 0 | 1 |
| **Total** | **193** | **178** | **10** | **5** |

- No answer key is wrong. Every calculation is right (section 3 lists the recomputed values).
- The 10 wrong or outdated claims are listed in table 2a. Seven are imprecise wording of a FAR or FMC rule; one (vend-09) breaks the rule it tests; two are definitions that contradict another card or the cited body.
- Of the 178 correct claims, 7 could be sharper (table 2b) and 3 facts changed in 2025 or 2026 without making the text wrong, which touches 7 places (table 2c).

## 2. Fixes table

### 2a. Must fix

| File | Item | Current text (short exact quote) | Corrected text | Primary source | Why |
|---|---|---|---|---|---|
| site/data/q/vendors.js | vend-09, field `q` | "a site lead verbally asked the contractor to add extra cable tray" | "the contracting officer verbally told the contractor to add extra cable tray" | https://www.acquisition.gov/far/52.243-4 | Paragraph (b) of the clause covers only a written or oral order "from the Contracting Officer". A site lead's request is not a change order under this clause at all, so the keyed answer (the 20-day rule) does not follow from the question as written. [V] |
| site/data/q/vendors.js | vend-09, `o[0]` | "All costs are paid because the site lead asked for the work" | "All costs are paid because the contracting officer asked for the work" | https://www.acquisition.gov/far/52.243-4 | Keeps the option consistent with the corrected question. |
| site/data/q/vendors.js | vend-09, `e` (add at the end) | "route every scope change through a written change order right away." | Add: "The clause covers only orders from the contracting officer, so direction from a site lead without that authority does not count as a change under it." | https://www.acquisition.gov/far/52.243-4 | Teaches the authority point the question now relies on. |
| site/data/q/vendors.js | vend-07, `e` | "give the contractor a set period (14 calendar days) to comment" | "give the contractor a set period (up to 14 calendar days) to comment" | https://www.acquisition.gov/far/42.1503 | FAR 42.1503(d) says contractors "shall be afforded up to 14 calendar days from the date of notification". The overhaul text (42.1103(d)(2)) says the same. [V] |
| site/data/guide/pm.js | pm-vendors, block "Scorecards, late suppliers and single sources" | "and give the contractor 14 calendar days to comment." | "and give the contractor up to 14 calendar days to comment." | https://www.acquisition.gov/far/42.1503 | Same as vend-07. [V] |
| site/data/t/procurement.js | supplier-scorecard, `also[0].more` | "give the contractor 14 calendar days to comment." | "give the contractor up to 14 calendar days to comment." | https://www.acquisition.gov/far/42.1503 | Same as vend-07. [V] |
| site/data/guide/pm.js | pm-vendors, block "Submittals, change orders and acceptance" | "an informal order counts as a change only after the contractor gives written notice" | "an informal order from the contracting officer counts as a change only if the contractor gives written notice" | https://www.acquisition.gov/far/52.243-4 | The order must come from the contracting officer. "Only after" is also wrong: the clause allows costs from up to 20 days before the notice, which the same sentence goes on to say. [V] |
| site/data/t/vendors.js | change-order, `more` | "an informal order counts as a change only after the contractor gives written notice" | "an informal order from the contracting officer counts as a change only if the contractor gives written notice" | https://www.acquisition.gov/far/52.243-4 | Same as the pm-vendors block. [V] |
| site/data/q/supply.js | su-11, `e` | "Its 2020 rule defines them by the asset that is the source of the charge, land or container." | "Its 2020 interpretive rule treats the two terms together: any charges, including per diem, for the use of marine terminal space (land) or shipping containers, not including freight charges." | https://www.law.cornell.edu/cfr/text/46/545.5 | 46 CFR 545.5(b) does not define each term by its own asset. It says the terms "encompass any charges ... related to the use of marine terminal space (e.g., land) or shipping containers". The 2024 billing rule (46 CFR 541.3) uses the same joint definition. The separate descriptions in the first sentence of `e` come from the FMC web page and are right. [V] |
| site/data/t/supply.js | demurrage, `more` | "The FMC defines them by the asset that is the source of the charge: land or container." | "FMC rules treat the two together as charges for the use of marine terminal space (land) or shipping containers, not including freight." | https://www.law.cornell.edu/cfr/text/46/545.5 and https://www.law.cornell.edu/cfr/text/46/541.3 | Same as su-11. [V] |
| site/data/t/procurement.js | procure-to-pay, `short` | "requisition, sourcing, PO, receipt, invoice, match, payment." | "requisition, approval, PO, receipt, invoice, match, payment." | https://1prd-dxp.cips.org/intelligence-hub/procurement-technology/procure-to-pay-process | CIPS lists the procure to pay steps as identify needs, requisition, requisition approval, PO, PO approval, goods receipt, supplier performance, invoice and payment, with no sourcing step. The card's own `vs` line ("Source to pay adds the sourcing and contract steps at the front") and the `proc-cycle` diagram also keep sourcing out of P2P. [V] |
| site/data/t/vendors.js | single-source, `short` | "A part or service that you get from only one supplier or one facility." | "A part or service that comes from only one supplier or one facility." | https://www.gao.gov/products/gao-17-768 | Small wording change so the card describes the supply risk, which matches GAO's usage ("a single source of supply (e.g., one manufacturing facility)"). [V] |
| site/data/t/vendors.js | single-source, new `vs` field | (none) | "CIPS uses single sourcing for choosing one supplier when others exist, and sole sourcing for when only one supplier exists. GAO's supply chain reports use single source of supply for any part that comes from one supplier or facility." | https://1prd-dxp.cips.org/intelligence-hub/sourcing/single-sourcing-vs-sole-sourcing | The card's `match` list includes "sole-source", so on PM pages "sole source" opens this card, which never states the single versus sole distinction that the `sole-source` card (t/procurement.js) teaches. CIPS: single sourcing is "where a particular supplier is chosen by an organisation, even when other suppliers are available"; sole sourcing is "where there is only one supplier available". [V] |
| site/data/t/vendors.js | single-source, `match` | "sole-source" (in the list) | Remove "sole-source" from this card's `match` list. | https://1prd-dxp.cips.org/intelligence-hub/sourcing/single-sourcing-vs-sole-sourcing | `gloss.js` picks a card by role first, so in the pm role this card wins for "sole-source" even though the `sole-source` card defines it. |

### 2b. Optional precision edits (the current text is not wrong)

| File | Item | Current text (short exact quote) | Corrected text | Primary source | Why |
|---|---|---|---|---|---|
| site/data/q/procurement.js | pr-13, `e` | "22 kW × 8,760 hours × $0.08 = about $15,400 a year, or about $154,000 over 10 years" | "21.7 kW × 8,760 hours × $0.08 = about $15,200 a year, or about $152,000 over 10 years" | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | Script: 1,000 ÷ 0.95 minus 1,000 ÷ 0.97 = 21.70 kW, so $15,210 a year and $152,100 over 10 years. The current figures use the rounded 22 kW. The conclusion and the "more than $100,000" reason (net $112,100) are unchanged. |
| site/data/t/procurement.js | tco, `ex` | "A UPS 2 points more efficient saves about $15,000 a year" | "A UPS at 97% efficiency instead of 95% saves about $15,000 a year" | https://www.energy.gov/femp/purchasing-energy-efficient-uninterruptible-power-supplies | The saving from 2 points depends on where they start: 90% to 92% on the same load saves about $16,900 a year (script). |
| site/data/guide/dc-capacity.js | dcc-proc, table "Terms that come up", row TCO | "For a 1,000 kW UPS, 2 points of efficiency is worth about $15,000 a year at $0.08 per kWh" | "For a 1,000 kW UPS load, 97% instead of 95% efficiency is worth about $15,000 a year at $0.08 per kWh" | same | Same as the tco card. |
| site/data/q/procurement.js | pr-06, `e` | "The FAR defines it as a written order signed by the contracting officer." | "The FAR defines it as a written order signed by the contracting officer alone. The price agreed for the change is then recorded in a bilateral modification that both sides sign." | https://www.acquisition.gov/far/2.101 and https://www.acquisition.gov/far/43.103 | FAR 2.101: a change order is ordered "without the contractor's consent". FAR 43.103: bilateral modifications "make negotiated equitable adjustments resulting from the issuance of a change order". The question describes a change the contractor asked for, so without this sentence the FAR quote can confuse. [V] |
| site/data/q/supply.js | su-13, `e` | "Federal rules require every for-hire motor carrier to issue a receipt or bill of lading for property it accepts" | "Federal rules require every for-hire, non-exempt motor carrier to issue a receipt or bill of lading for property tendered to it in interstate or foreign commerce" | https://www.law.cornell.edu/cfr/text/49/373.101 | The section heading is "For-hire, non-exempt motor carrier bills of lading". The list of contents in the item is right. [V] |
| site/data/t/supply.js | bill-of-lading, `more` | "Federal rules require for-hire motor carriers to issue one." | "Federal rules require for-hire, non-exempt motor carriers to issue one." | https://www.law.cornell.edu/cfr/text/49/373.101 | Same as su-13. [V] |
| site/data/diagrams.js | proc-cycle, second row label under "Purchase order" | 'binding order' | 'order to supplier' | https://www.acquisition.gov/far/13.004 | A PO is the buyer's offer until the supplier accepts it, which is what pr-03 teaches. FAR 13.004(a): "A contract is established when the supplier accepts the offer." Outside the listed files, but it is shown inside `dcc-proc`. [V] |

### 2c. Dated updates: facts that changed in 2025 or 2026 (current text still correct)

| File | Item | Current text (short exact quote) | Text to add | Primary source | What changed |
|---|---|---|---|---|---|
| site/data/q/supply.js | su-05, `e` (add at the end) | "DPU replaced the old DAT rule and requires the seller to unload." | "Incoterms 2020 is still the current edition. In 2026 the ICC began the revision that will lead to Incoterms 2030, so always name the edition in a contract." | https://iccwbo.org/wp-content/uploads/sites/3/2026/01/2026_ICC_Global-Policy-Commissions_Workplan.pdf | **Changed 2026.** The ICC's 2026 workplan says: "Begin work on the revision of the Incoterms rules, laying the groundwork for Incoterms 2030." No new text and no publication date yet. [V] |
| site/data/q/supply.js | su-08, `e` (add at the end) | "Misclassified freight can be reclassified and rebilled." | "On July 19, 2025, NMFC Docket 2025-1 moved about 2,000 items to density-based classes on a new 13-step density scale, so check the current NMFC item before you quote a class." | https://nmfta.org/news/nmfta-implements-historic-nmfc-changes-launches-classit-to-support-industry-in-adapting-to-new-classification-standards/ (effective date); https://www.odfl.com/us/en/resources/freight-knowledge/odfl-blog/nmfc-class-changes.html (13 tiers, about 2,000 items) | **Changed 2025.** NMFTA: the docket "officially went into effect on July 19, 2025". ODFL (an LTL carrier): about 2,000 listings consolidated to density-based classes, 13-tier scale replacing the 11-tier one, classes 50 and 55 added. Later dockets (2025-2 on Dec 6, 2025; 2026-1 on May 23, 2026; 2026-2 on Dec 12, 2026) cancelled or consolidated more items, and 2026-2 moved glassware and building woodwork to the density scale. The four characteristics still hold (NMFTA page https://info.nmfta.org/2025-nmfc-changes), and research/17 found "from 50 to 500" on NMFTA's NMFC page on 2026-12-16. [V] |
| site/data/t/supply.js | freight-class, `more` (add at the end) | "Lower classes usually cost less per pound." | "Since July 19, 2025 (NMFC Docket 2025-1), many more items are classed by density alone, on a 13-step density scale." | same | Same as su-08. |
| site/data/guide/dc-capacity.js | dcc-supply, table "Freight and trade", row Freight class | "NMFC class 50 to 500, set by density, handling, stowability, and liability" | Add: ". Since July 2025 many items are classed by density alone" | same | Same as su-08. |
| site/data/t/vendors.js | firm-fixed-price, `more` (add at the end) | "It fits work whose risk is small or can be predicted." | "In the FAR overhaul text that federal agencies have been adopting in 2026, fixed price is the default and preferred contract type, and since a 2026 executive order the agency head must approve a written justification for other types above set dollar limits." | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 | **Changed 2026.** Overhaul 16.102(b): "Fixed-price contract types are the default and preferred contract types." 16.104 implements Executive Order 14402 (April 30, 2026): a written justification approved by the agency head for other than fixed price contracts above $100 million (DoD), $35 million (NASA), $25 million (DHS) or $10 million (other agencies). [V] |
| site/data/guide/pm.js | pm-vendors, first `p` block (add at the end) | "Commercial contracts use the same ideas with different wording." | "The FAR Council is rewriting the FAR in the Revolutionary FAR Overhaul, and agencies have been adopting the new text through class deviations. The new text keeps the rules described here for proposals, contract types and past performance, but renumbers some sections. The section numbers here are those of the official FAR." | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-15, https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16, https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-42 and https://www.acquisition.gov/far/16.202-1 | **Changed 2025 and 2026.** The official FAR (FAC 2026-01, effective 2026-03-13) still has every section the site cites, with the quoted wording. The overhaul text of Parts 15, 16 and 42 keeps the same rules and moves several of them (see section 4). The overhaul text of Parts 11, 37, 46 and 52 was not checked. [V] |
| site/data/q/vendors.js | vend-02, `e` (optional, add at the end) | "It suits work whose risk is minimal or can be predicted, as with a fully drawn scope." | "Federal rules now also make fixed price the default type." | https://www.acquisition.gov/far-overhaul/far-part-deviation-guide/far-overhaul-part-16 | Same as the firm-fixed-price card. Optional; the item is right without it. |

Search for old words (AGENTS.md rule): every old wording in table 2a and 2b was searched for in `site/`, `research/`, `reports/`, `research_notes/` and `private/`. All copies are in the files named above. The only other hit is `research/17-knowledge-verification-2026-12-16.md` line 206, a change log of an earlier OTIF edit, which records history and should stay as it is.

## 3. Checked OK

### q/vendors.js

- **vend-01** [K] FAR 37.602: describe work as required results, assessable against measurable standards.
- **vend-02** [V] FAR 16.202-1 (FAC 2026-01): firm fixed price "places upon the contractor maximum risk and full responsibility for all costs" and the resulting profit or loss. Risk "minimal or can be predicted" is codified 16.103(b) and overhaul 16.102(c). Reasons for cost reimbursable, T&M and award fee are right (overhaul 16.301-1, 16.601-1, 16.402-4).
- **vend-03** [V] T&M: "no positive profit incentive to the contractor for cost control or labor efficiency", surveillance required, ceiling price "that the contractor exceeds at its own risk", use only when extent or duration cannot be estimated (overhaul 16.601-1 to 16.601-3 [V]; codified 16.601 says the same [K]).
- **vend-05** [V] Tradeoff: benefits of the higher priced proposal must merit the cost, factors and relative importance stated in the solicitation, rationale documented, LPTA permits no tradeoffs (overhaul 15.103-1, 15.103-2, 15.104, 15.205 [V]; codified 15.101-1, 15.101-2 [K]). $460,000 is 8% below $500,000 (script).
- **vend-06** [V] AWS EC2 region-level SLA (last updated May 25, 2022): 10% for below 99.99% down to 99.0%, 30% for below 99.0% down to 95.0%, 100% below 95.0%; claim "by the end of the second billing cycle"; SLA is the "sole and exclusive" remedy. 30% × $20,000 = $6,000; 1.3% × $20,000 = $260 (script).
- **vend-07** [V] factors and five-level scale right (FAR 42.1503(b)(2), (b)(4)); only the 14 days wording needs the fix in 2a.
- **vend-08** [V] FAR 52.236-21 (FEB 1997): contractor coordinates and reviews shop drawings; approval does not relieve it of errors "except with respect to variations described and approved"; variations described "in writing, separate from the drawings, at the time of submission". (In the current clause these are paragraphs (e) and (f).)
- **vend-09** [V] the 20-day rule and the written notice rule are right (FAR 52.243-4(b), (d)); only the authority point needs the fix in 2a.
- **vend-10** [V] FAR 42.1106(c): the delay report is "in writing", "in sufficient time for the contracting officer to take necessary action", and gives "a definite recommendation". Single source risk matches GAO-17-768.

### q/procurement.js

- **pr-01** [V] FAR 15.201(e): RFIs for planning when there is no present intent to award; "Responses to these notices are not offers". Overhaul 15.101(c)(2) says the same.
- **pr-02** [V] RFPs "communicate Government requirements to prospective contractors" and solicit proposals (codified 15.203(a) [K]; overhaul 15.100 [V]).
- **pr-03** [V] FAR 13.004(a), word for word.
- **pr-04** [K] bid leveling is standard practice; no standards body defines it.
- **pr-05** [V] FAR 11.501(a) and (b): "The time of delivery or timely performance is so important that the Government may reasonably expect to suffer damage", damage "difficult or impossible to estimate accurately or prove", "not punitive". Clauses exist for supplies and services (52.211-11) and construction (52.211-12) [K].
- **pr-06** [V] FAR 2.101 change order definition (see 2b for an optional nuance).
- **pr-07** [K] three-way match and two-way match; FAR 32.905 receiving report before payment.
- **pr-08, pr-09** [V] RICS Construction Journal, 13 May 2026: the owner "procures specific equipment or materials directly" and the contractor installs; long lead gear often "exceeding six months"; the owner takes more procurement risk.
- **pr-10** [V] FAR 2.101: sole source acquisition is entered into "after soliciting and negotiating with only one source".
- **pr-11** [K] UCC 2-319(1)(a) and (b).
- **pr-12** [V] factors match FAR 42.1503(b)(2) and [K] FAR 42.1501.
- **pr-13** [V] math (script): inputs 1,030.9 and 1,052.6 kW; difference 21.7 kW; $15,210 a year; $152,100 over 10 years; net of the $40,000 price gap $112,100. The DOE FEMP page exists (updated October 24, 2025) and says an efficient product "is cost effective when the lifetime energy savings exceed the up-front cost premium".

### q/supply.js

- **su-01** [V] CRE Finance Council e-primer, © 2026 (file dated February 11, 2026): switchgear 52 to 70 weeks, transformers 70 to 100, generators 40 to 52, advanced cooling 35 to 40, with no source given.
- **su-02** [V] 96 minus 6 minus 10 minus 60 = 20; distractors 36, 30, 26 match their reasons. NC State SCRC quotes the APICS dictionary (10th ed.): lead time is "the time between recognition of the need for an order and the receipt of goods".
- **su-03** [V] 6 × 10 + 20 = 80; distractors 60, 26, 200 match. NC State SCRC: safety stock is "Additional inventory beyond amount needed to meet 'average' demand during lead time".
- **su-04** [V] EOQ = 2,500; 100 orders; ordering cost $15,000 = holding cost $15,000 (script).
- **su-05** [V] ITA: 11 rules, seven for any mode, four for sea and inland waterway; DPU "replaces the old DAT, with additional requirements for the seller to unload".
- **su-06** [V] ITA: Incoterms do not say when title passes, the method or timing of payment, the price, or liability for nonconforming or late delivery.
- **su-07** [K] DDP most and EXW least seller obligation; [V] FOB risk passes "once the goods are loaded onto the vessel at the named port of shipment" (ICC Academy, November 19, 2024).
- **su-08** [V] NMFTA: classes based on "density, stowability, handling, and liability"; 50 to 500 confirmed by research/17 on the NMFTA NMFC page. See 2c for the 2025 docket.
- **su-09** [V] NMFTA: "shipments of one to six pallets are considered LTL"; FTL "one shipping trailer contracts to a single shipper".
- **su-10** [K] accessorial charges.
- **su-11** [V] FMC page: "demurrage accrues when a container exceeds free time on a marine terminal"; "Detention is charged for extended use of intermodal equipment". Only the second sentence needs the fix in 2a.
- **su-12** [K] ITA HS codes: 6 digits international, 10 digits in the US; HTS for imports, Schedule B for exports.
- **su-13** [V] 49 CFR 373.101 contents (see 2b for an optional wording edit).

### q/excel.js

- **ex-01** [K] VLOOKUP range_lookup defaults to approximate match.
- **ex-02** [V] XLOOKUP: separate lookup and return arrays; match_mode "0 - Exact match ... This is the default"; if_not_found.
- **ex-04** [K] absolute and mixed references; F4.
- **ex-05** [K] MATCH match_type 1 (default), 0, minus 1.
- **ex-06** [K] TRIM; "Acme Corp" has 9 characters.
- **ex-07** [K] Show Values As, % of Grand Total.
- **ex-08** [K] UNIQUE; no DISTINCT worksheet function.
- **ae-ex-01** [V] XLOOKUP search_mode "1 - Perform a search starting at the first item. This is the default", so a repeated key returns the first match.
- **ae-ex-02** [K] Power Query refreshable steps.

### q/analysis.js

- **dcc-an-01** [V] XLOOKUP; VLOOKUP column 2 of A:C is column B.
- **dcc-an-02** [K] SUMIFS sum range first; SUMIF sum range last.
- **dcc-an-04** [K] PivotTable; conditional formatting does not summarize.
- **dcc-an-05** [V] FORECAST.ETS uses "the AAA version of the Exponential Smoothing (ETS) algorithm"; default seasonality "detects seasonality automatically". "Exponential triple smoothing" is an accurate name for AAA ETS.
- **dcc-an-06** [K] LEFT JOIN; cross join 500 × 900 = 450,000 rows (script).
- **dcc-an-08** [K] window function keeps rows.
- **an-10** [K] IFERROR traps #N/A, #VALUE!, #REF!, #DIV/0!, #NUM!, #NAME? and #NULL!.

### t/vendors.js

- **statement-of-work** [K] FAR 37.602. **firm-fixed-price** [V] (see 2c). **cost-reimbursable** [V] overhaul 16.301-2. **time-and-materials** [V]. **request-for-information** [V] (and its `also` block). **request-for-proposal** [V] (datacenter `also` block); the GitLab `also` block is outside this scope and was not checked. **request-for-quotation** [V] (and `also`). **best-value-tradeoff** [V]. **service-level-agreement** [V] main card and datacenter `also` block; the GitLab support SLA block is outside this scope and was not checked. **submittal** [V]. **acceptance-criteria** [K] FAR 46.501 ("Acceptance constitutes acknowledgment that the supplies or services conform with applicable contract quality and quantity requirements"). **change-order** `also` block [V] FAR 2.101.

### t/procurement.js

- **bid-leveling** [K]. **tco** [V] math (see 2b). **weighted-scorecard** [K]; weights stated before bids matches overhaul 15.104(a) [V]. **purchase-order** [K]. **back-charge** [K]. **liquidated-damages** [V] FAR 11.501; the 10% cap example fits 11.501(b) ("Use a maximum amount or a maximum period"). **three-way-match** [K]; example (PO $480, invoice $500, receipt 8 of 10) is held correctly. **ofci** [V] RICS. **sole-source** [V] CIPS single versus sole sourcing; FAR 2.101. **supplier-scorecard** main card [K]; OTIF wording see section 4.

### t/supply.js

- **long-lead** [V] CREFC 2026 primer. **back-schedule** [V] arithmetic. **reorder-point** [V]. **eoq** [V]. **abc** [K] the 10% to 20% of items and 50% to 70% of value split is the APICS dictionary's wording as reproduced in secondary glossaries (see section 4). **cycle-count** [K]. **fob** [V] UCC and Incoterms FOB difference (ICC Academy). **ltl** [V] NMFTA. **freight-class** [V] (see 2c). **accessorial** [K]. **hts** [K]. **bill-of-lading** [V] (see 2b).

### Guide sections

- **pm-vendors** [V]: lifecycle; RFI, RFP and RFQ table; contract type table (FFP, cost reimbursable, T&M rows match FAR 16.202-1, overhaul 16.301-2, 16.301-3, 16.601); trap on protracted T&M (codified 16.103(c) [K], overhaul 16.102 "avoid extended use of a cost-reimbursement or time-and-materials contract" [V]); FAR 37.602 paragraph [K]; tradeoff and LPTA [V]; past performance as a standard factor (overhaul 15.104(b)(3)(i) "must be evaluated in every competitive source selection") [V]; SLA worked example [V]; submittals and acceptance [V]; production surveillance purpose (FAR 42.1101 "to identify any factors that may delay performance") [V]; early written delay report with a recommendation (42.1106(c)) [V]; GAO single sources [V]. The FAR source links opened this session (16.202-1, 15.201, 13.004, 52.236-21, 52.243-4, 42.1503, subpart 42.11) resolve to current pages (FAC 2026-01); part-16, 16.601, 15.101-1, 37.602, 46.501 and the NITAAC template were not opened.
- **dcc-proc** [V]: every row, the sourcing cycle and the purchase to pay sequence (matches CIPS P2P steps). TCO row correct for 95% to 97% (see 2b).
- **dcc-supply** [V]: back-schedule formula; ROP, EOQ, ABC, cycle counting rows; Incoterms rows; UCC FOB; LTL; freight class; accessorials; demurrage and detention row (worded like the FMC page, correct); HTS; BOL; trap "for a container or a truck, FCA is usually the right choice" (ICC Academy: "FCA Incoterms is the appropriate rule when goods are transported in containers or pallets"); the three check answers.
- **dcc-analysis** [K]: every row; WHERE before grouping and HAVING after; COALESCE.

### Scenarios (all recomputed with a script)

- **dcc-c05**: ROP 20 × 6 + 30 = 150; EOQ √(2 × 1,040 × 200 ÷ 25) = √16,640 = 129.0; ROP at 10 weeks = 230. Correct.
- **dcc-c06**: A losses 51.06 kW, $35,786 a year, 10-year total $937,855; B losses 29.02 kW, $20,334 a year, $783,341; difference $154,514; payback $60,000 ÷ ($15,451 + $6,000) = 2.8 years. Correct.
- **dcc-c07**: 115,200 cubic inches ÷ 1,728 = 66.67 cubic feet; 6.75 lb per cubic foot; $1.42 per pound. Correct.
- **dcc-c08**: 6 + 40 + 2 + 3 = 51, order by week 1; 4-week slip gives week 56. Correct.
- **dcc-m01**: X 3.7, Y 4.0, Z 3.5; the exhibit's 3.7 for Z is a deliberate error that the worked answer catches. Correct. Source FAR 15.305 [K].
- **dcc-m02, dcc-r02, pm-j01, dcc-j02, dcc-w01**: judgment and writing items; no factual claim beyond liquidated damages (FAR 11.501, [V]).
- **dcc-m04**: 40 billed, 36 received, price matches, so the quantity match fails; net 30 practice [K]. Correct.
- **dcc-m05** [V]: FOB risk passes on board at the port of loading (ICC Academy); buyer insures the ocean leg. Correct.
- **dcc-r01**: order of a sourcing event is sound practice; source link see section 4.
- **dcc-w03**: numbers match dcc-m01. Correct.

### Diagrams in diagrams.js shown in these sections

- **proc-cycle** correct except the optional label edit in 2b. **proc-match** matches dcc-m04. **proc-tco** A = 400 + 60 + 520 + 180 + 30 = $1,190k; B = 460 + 60 + 380 + 120 + 30 = $1,050k. Correct. **supply-incoterms** every cell right for EXW, FCA, FOB, CIF, DAP, DDP [K, ICC rules]; CIF risk at the origin port and CIP as the any-mode insured rule are right. **supply-reorder** 20 × 6 + 30 = 150; order size 240 and the drawn slopes are consistent. **supply-leadtime** 8 + 40 + 2 + 2 = 52 weeks, labeled as an example (it differs from dcc-c08 on purpose).

### research/14 procurement and supply method claims

- Correct as written: FAR 15.201, 15.203, 13.004 (line 84); FAR 2.101, 11.501, 42.1501 (85); three-way match (86, first half); RICS OFCI over 6 months (87); FEMP UPS page (88, but see section 4); Incoterms 2020 facts (91); UCC 2-319 (92); NC State and EOQ sources (93); NMFC 50 to 500 and LTL 1 to 6 pallets (94); accessorials, FMC 46 CFR 545.5, HTS, 49 CFR 373.101 (95); CREFC lead times, 2026, unsourced (80, 110).

### Reference facts verified this session, by key question (for any new text)

- **RFI, RFP, RFQ, sealed bids.** RFI: planning only, responses "are not offers" (FAR 15.201(e), [V]). RFP: used "in negotiated acquisitions to communicate Government requirements" (overhaul 15.100, [V]). Quotation: "not an offer"; the order is the offer; contract when the supplier accepts (FAR 13.004(a), [V]); overhaul 12.201-1(b) says "Neither a quotation nor the purchase order issued by the Government in response to a quotation form a binding contract" [V]. Sealed bids are required when time permits, award is "on the basis of price and other price-related factors", discussions are not needed, and more than one bid is expected (FAR 6.401(a), [V]); otherwise competitive proposals (6.401(b)). An IFB is the solicitation used for sealed bidding (FAR Part 14, [K]).
- **Contract types and risk.** FFP: contractor carries "maximum risk and full responsibility for all costs" (FAR 16.202-1, [V]). Cost reimbursement: "reimbursement of allowable incurred costs" (overhaul 16.301-1), only when requirements cannot be defined or costs estimated (16.301-2), not allowed for commercial products and services (16.301-3) [V]. CPFF: "a cost-reimbursement contract that includes payment of an agreed upon fixed-fee" (16.304-1, [V]). CPIF: fee adjusted "based on a formula comparing total allowable costs to total target costs" (16.405, [V]). Cost plus a percentage of cost "must not be used" (16.101(b), [V]). T&M and labor-hour (16.601, 16.602, [V]): "Time-and-materials contracts and labor-hour contracts are not fixed-price contracts" (16.201(c), [V]).
- **Procure to pay and controls.** CIPS step list (see 2a). Three-way match [K]. Sole versus single sourcing (CIPS, [V]).
- **Inventory formulas.** ROP = demand during lead time + safety stock [V]; EOQ = √(2DS ÷ H) [V]; NC State gives Z = 1.65 for a "95% cycle service level" [V].
- **Incoterms.** Incoterms 2020 is current; revision toward Incoterms 2030 began in 2026 (ICC workplan, [V]). Rule split and exclusions (ITA, [V]). FCA for containers and pallets (ICC Academy, [V]).
- **Logistics.** LTL versus FTL (NMFTA, [V]); bill of lading contents (49 CFR 373.101, [V]); demurrage and detention (FMC page and 46 CFR 545.5, 541.3, [V]).
- **Excel.** XLOOKUP defaults and versions: Microsoft says "XLOOKUP is not available in Excel 2016 and Excel 2019" [V]; FORECAST.ETS [V].

## 4. Unverifiable or judgment calls

### Unverifiable this session (5)

1. **supplier-scorecard `more`, "CIPS defines OTIF as delivery of the whole order on the promised date and time."** The CIPS glossary returned HTTP 403. `research/17` (2026-12-16) records the glossary wording as "The complete delivery of the whole order in line with the promised delivery date and time", which the card matches. No fix proposed.
2. **pr-01 `e`, "Private buyers use the term the same way."** No primary commercial definition was opened. Consistent with general practice.
3. **pm-vendors, SOW contents list.** The NIH NITAAC template PDF was not opened.
4. **dcc-r01 `src`** (CIPS category management cycle) returns 403 here. `research/17` says it loads in a browser and supports the order.
5. **research/14 line 86, "CIPS glossary for RFI, RFP, RFQ, TCO, OTIF, scorecard".** Glossary returns 403 here.

Also not re-checked: the employer posting claims inside these items (Aligned in pr-04 and bid-leveling; Microsoft and Vantage in pr-06, pr-08, pr-12, change-order, back-charge, ofci; Legrand in su-10, ltl, accessorial; Nebius in procure-to-pay). They are not interview facts, and `research/17` checked the employer data on 2026-12-16. **abc**: the ASCM Supply Chain Dictionary is behind a paywall. The 10% to 20% of items and 50% to 70% of value split appears as the APICS dictionary's wording in an unofficial copy of the 13th edition and in other glossaries; I could not open ASCM's own text.

### Judgment calls

- **FAR overhaul numbering.** The official FAR (FAC 2026-01, effective 2026-03-13) still contains every section and quote the site uses. Agencies have been adopting the overhaul text through class deviations (for example DOE PF 2026-21 for Part 16, seen only as a search listing: https://www.energy.gov/management/pf-2026-21-class-deviation-adopt-revolutionary-far-overhaul-rfo-part-16-types-contracts). A proposed rule for Parts 16, 17 and 35 was published September 18, 2026 (search listing only: https://www.govinfo.gov/content/pkg/FR-2026-09-18/pdf/2026-19160.pdf), and no final overhaul rule was found. In the overhaul text: RFI rule at 15.101(c)(2); RFP purpose 15.100; tradeoff 15.103-1; LPTA 15.103-2; source selection documented 15.205; quotation rule 12.201-1(b) (Part 13 now points to it); past performance evaluations 42.1103 (subpart 42.11 is now "Contractor Performance Information"); production surveillance subpart 42.8 (42.801), with delay reporting at 42.302(a)(31); T&M 16.601-1 to 16.601-3. Recommendation: keep citing the official FAR and add the one sentence in 2c. If the links are ever moved to overhaul pages, the pm-vendors source label "FAR Subpart 42.11, Production surveillance and reporting" must change, because 42.11 means something else there.
- **Overhaul 16.202-1** as fetched shows only the first sentence of the FFP description, without "maximum risk and full responsibility". The risk idea survives in 16.102(c). Keep citing the official 16.202-1, which still has the sentence.
- **Single source.** Two usages are both legitimate: CIPS (procurement) and GAO (supply chain risk). The fix in 2a makes the cards state both instead of choosing one.
- **request-for-information `test`, "Put the three in order of maturity: RFI to learn, RFP to compare full solutions, RFQ to price a defined buy."** An RFP and an RFQ are alternatives chosen by how fixed the specification is, not later and earlier stages; the `dcc-proc` cycle says "Issue the RFQ or RFP". Suggested wording if the owner agrees: "RFI to learn the market; then an RFP when the solution is open, or an RFQ when the specification is fixed."
- **request-for-proposal `match` includes "RFI" and "RFIs".** On solutions pages `gloss.js` will open the RFP card for "RFI", because the RFI card is not in the solutions role. The RFP card's solutions block does explain RFIs, so this may be deliberate. Remove the two aliases if it is not.
- **FEMP UPS page as the TCO source (pr-13, research/14 line 88).** The page is about small ENERGY STAR units (its example is a 900 W UPS). It supports the TCO principle, not data center numbers. It also says "The efficiency of UPS systems varies with loading", which pr-13 and dcc-c06 ignore by using one efficiency figure (see section 5).
- **Demurrage and detention billing.** Not in the site text, so no fix. For research/14 line 95: the FMC's 2024 billing rule is 46 CFR part 541 (https://www.law.cornell.edu/cfr/text/46/541.3); search listings say a 2025 D.C. Circuit decision set aside 541.4 and the FMC removed it. Not opened.
- **GMP and unit price contracts** are not FAR contract types. GMP comes from construction contract forms (for example AIA cost plus fee with a guaranteed maximum price). Neither appears in the checked content, and neither was checked.
- **Gaps against the key questions.** These topics do not appear in the checked files and were not researched further: should-cost, Kraljic matrix, blanket purchase orders and BPAs, purchase requisition versus PO beyond the diagram labels, the safety stock formulas with demand and lead time variability (the NC State formula is an image), inventory turnover, days of inventory, fill rate, OTIF formula, perfect order, cash-to-cash cycle, MRP, MOQ, lead time types, landed cost (named once in su-12), 3PL, cross-docking, freight forwarder versus carrier. No certification (ISM CPSM, ASCM CSCP, CPIM, CLTD) is named in the checked files, so none was checked.

## 5. Quality notes

| Item | Note | Suggested tag |
|---|---|---|
| pr-02, pr-03, pr-04, pr-05, pr-09, pr-10, pr-11, pr-12, pr-13, su-01, su-05, su-06, su-09, su-11, su-12, vend-03, vend-07, vend-08 | In 22 of the 51 quiz items in these five files, the right option is more than 25% longer than every other option (script). The 18 listed here are the ones where that length is a real clue; in the other 4 (su-10, dcc-an-01, dcc-an-05, dcc-an-08) the options are short names or formulas. In pr-12 and pr-13 the right option contains the whole answer. Shorten the right option or lengthen the distractors so length does not give it away. | (no tag; item quality) |
| vend-09 | The lesson (put every change in a written change order) matters; the 20-day figure is federal trivia. | Less important |
| vend-07 | Sharing a scorecard and letting the vendor respond matters; the 14-day figure is trivia. | Less important |
| vend-08 | Federal construction clause detail. The idea that approval does not move responsibility is worth knowing. | Less important |
| pr-03 | "A quotation is not an offer" is a FAR legal point that commercial interviews rarely ask. | Less important |
| pr-05, dcc-j02 | Liquidated damages: when they fit and that they are not a penalty is asked in procurement interviews. | More important |
| pr-08, pr-09 | OFCI is central to data center procurement postings. | More important |
| pr-11, dcc-m05, fob card | FOB shipping point versus destination, and UCC FOB versus Incoterms FOB, are common interview questions. | More important |
| pr-13, dcc-c06, tco card | TCO is asked often. Add one sentence: "Compare efficiency at the load you expect, because UPS efficiency falls at light load" (FEMP page). | More important |
| su-03, su-04, dcc-c05 | Reorder point and EOQ are standard screen math. | More important |
| su-05 | The count of rules (11, seven and four) is memorized trivia. Where risk passes under FOB, FCA, CIF and DDP is what gets asked. | Less important |
| su-07, supply-incoterms diagram | Who carries risk and cost under the common rules. | More important |
| su-08, freight-class card, dcc-c07 | NMFC class factors and density: useful for logistics analyst roles, rarely for capacity roles. | Less important |
| su-11, demurrage card | Port charges: logistics roles only. | Less important |
| su-12, hts card | HS digit counts are trivia; that the code sets the duty and the importer is responsible is the useful part. | Less important |
| su-13, bill-of-lading card | The legal list of BOL contents is trivia; "note damage on the BOL before signing" is the useful part. | Less important |
| su-01, long-lead card | Dated, unsourced market ranges; the habit of quoting them with their date is the point. | Less important |
| su-02, dcc-c08, back-schedule card | Back-scheduling from the need date is core to long-lead equipment work. | More important |
| ex-01, ex-02, dcc-an-01, dcc-an-02, dcc-an-04, ex-07 | XLOOKUP, VLOOKUP's default, SUMIFS and PivotTables are what analyst screens test. | More important |
| dcc-an-05 | FORECAST.ETS is rarely asked by name. With 18 monthly points there is less than two years of history, so automatic seasonality detection has little to work with; a capacity interviewer cares more that the forecast is shown as a range. | Less important |
| an-10 | IF versus IFERROR is a good habit but rarely asked. | Less important |
| dcc-m01, dcc-w03, weighted-scorecard card | Weighted scorecards with weights fixed before bids are a standard procurement case. The deliberate error in the exhibit is good practice. | More important |
| dcc-m04, three-way-match card, proc-match diagram | Invoice holds and the three-way match are common in procurement analyst interviews. | More important |
| procure-to-pay card | After the fix in 2a, consider adding the difference between a purchase requisition (internal request) and a purchase order (external commitment), which interviews ask and the card only implies. | More important |
| Missing topics (section 4 gaps) | If new items are written: safety stock with demand variability, inventory turns and days of supply, and landed cost would be the most useful for supply planner and procurement analyst roles. | More important |
| Missing topics | Blanket POs and framework agreements, Kraljic matrix, should-cost, CPIF and award fee detail. | Less important |
| Missing topics | Cash-to-cash cycle, perfect order index, certification details (CPSM, CSCP, CPIM, CLTD), IFB and sealed bid procedure outside federal roles. | Can skip |
