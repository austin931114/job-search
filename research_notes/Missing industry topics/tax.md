# Indirect tax, VAT and e-invoicing (gaps-industries, slug `tax`, code `tx`)

Working notes, 2026-12-23. The draft goes to the coordinator, who merges it into the site.

- Sections: `gi-tx-sales` (US sales tax: nexus, rates and who files), `gi-tx-vat` (VAT, duties and the merchant of record in cross-border selling), `gi-tx-einvoice` (E-invoicing: formats, networks, clearance and the 2026 deadlines).
- Questions: `gi-tx-01` to `gi-tx-06`.
- Terms (22, all new): `sales-tax-nexus` (local), `marketplace-facilitator`, `exemption-certificate`, `use-tax` (local), `vat`, `reverse-charge`, `vat-one-stop-shop` (local, because "OSS" also means open source), `merchant-of-record`, `importer-of-record`, `de-minimis`, `landed-cost`, `fiscalization`, `e-invoice`, `en-16931`, `ubl`, `cii` (local, because "CII" also means critical information infrastructure), `factur-x`, `peppol`, `invoice-clearance`, `e-reporting`, `vida`, `plateforme-agreee`.
- Subject: `ind-tax` "Indirect tax, VAT and e-invoicing" (group `industry`).

## Why the topic

Two open applications need it:

- Sovos, AI Growth Engineer (tracker row 82). The posting has diagnostic agents that read run logs, ERP files and UBL, CII or Factur-X payloads to find where an invoice stopped, checks of client setups against e-invoicing rules before go-live, tests with fictitious companies only, and a nice-to-have for UBL, CII, Factur-X and Peppol. The card expects a live-round question on how an agent traces a stuck invoice, and suggests showing that France's mandate went live on 2026-09-01.
- Shopify, Partner Solutions Architect (row 24). The posting has cross-border partners (merchant of record, duties and landed cost) and tax partners (calculation, filing and remittance, compliance and fiscalization). The card expects craft interviews to walk an international order from Buy to remitted tax, and the form's required question on cross-border or tax work to come back.

## What the site had (checked 2026-12-23)

- No subject, section, question or term on sales tax, VAT or e-invoicing. A search of `site/data` found "VAT" only in the Shopify card, UBL, CII, Peppol, Factur-X and ViDA only in the Sovos card, "de minimis" and "landed cost" in section `dcc-freight` (subject "Freight cost analysis"), and "merchant of record" in the Shopify card and one term text.
- Reused instead of new cards: term `incoterms` (covers DDP and DAP; the new cards do not match those spellings) and term `hts` (HS codes).
- `dcc-freight` says the US $800 de minimis exemption is suspended since 2025-08-29 and ends on 2027-07-01 by a 2025 law: still correct.
- Linked subjects: "Freight cost analysis" (landed cost, Incoterms), "Payment networks" (the order and payment flow), "Connect two systems" (ERP to provider integration), "Agents that act, and their limits" (the stuck-invoice agent), "B2B SaaS: seats, usage and outcome prices" (names Sovos).

## Tags

Owner's rule, as corrected by the coordinator on 2026-12-23: when the round evidence is thin, More important if the posting names the topic, otherwise Less important. No Can skip tags.

| Item | Role | Tag | Evidence |
|---|---|---|---|
| US sales tax | solutions | More | Shopify posting names tax calculation, filing and remittance; card expects the order walk-through |
| US sales tax | data-ai | Less | Sovos posting is about e-invoices; it does not name US sales tax |
| VAT, duties, merchant of record | solutions | More | Shopify posting and card: cross-border is the core of the job |
| VAT, duties, merchant of record | data-ai | Less | Sovos posting does not name VAT rules |
| Fiscalization block and term | solutions | More | Shopify posting names compliance and fiscalization |
| E-invoicing | data-ai | More | Sovos posting names UBL, CII, Factur-X, Peppol and e-invoicing rules; card expects the stuck-invoice question |
| E-invoicing | solutions | Less | Shopify posting names compliance, not e-invoice formats |
| `de-minimis`, `landed-cost` | dc-capacity | Less | `dcc-freight` uses both and tags its landed cost chain Less important |

Sheets proposed: `ai-eng` round `design`, `solutions` rounds `design` and `manager`, `implementation` round `tech`, all More important.

## Facts and sources (all read 2026-12-23 unless marked)

US sales tax
- South Dakota v. Wayfair, decided 2018-06-21, 5 to 4: South Dakota's test was more than $100,000 or 200 or more transactions a year; Quill (1992) and National Bellas Hess (1967) overruled. https://www.law.cornell.edu/supremecourt/text/17-494
- Virginia: more than $100,000 or 200 or more transactions; marketplace facilitators collect, and sellers selling only through them generally need not register. https://www.tax.virginia.gov/remote-sellers-marketplace-facilitators-economic-nexus
- Virginia rates: 5.3% general; 6% in Central Virginia, Hampton Roads and Northern Virginia (Arlington included); 6.3% in eight listed localities; 7% in James City County, Williamsburg and York County; 1% on groceries. https://www.tax.virginia.gov/retail-sales-and-use-tax
- Illinois: the 200-transaction test removed on 2026-01-01; $100,000 of gross receipts in a 12-month lookback is the only test (Bulletin FY 2026-12, December 2025; Public Act 104-0006). https://tax.illinois.gov/research/publications/bulletins/fy-2026-12.html
- Kentucky: KRS 139.340 and 139.450 amended to remove the 200-transaction test on 2026-08-01; $100,000 in the previous or current calendar year unchanged (Sales Tax Facts, Summer 2026). https://revenue.ky.gov/News/Publications/Sales%20Tax%20Newsletters/Sales%20Tax%20Facts%20-%20Summer%202026.pdf
- Utah: 200-transaction test removed 2025-07-01. https://tax.utah.gov/business/sales-tax/other-sales-tax/out-of-state-remote-sellers/ (a second read today returned 403; the first read was earlier the same day).
- Certified service providers under the Streamlined agreement: free to qualifying sellers in member states that pay them; list includes AccurateTax, Avalara, Avior, Sovos and TaxCloud. https://www.streamlinedsalestax.org/certified-service-providers/certified-service-providers-about
- SSUTA Section 317: a complete exemption certificate obtained within 90 days of the sale relieves the seller unless it knew the claim was materially false. https://www.streamlinedsalestax.org/docs/default-source/agreement/ssuta/ssuta-as-amended-through-05-20-25-with-hyperlinks-and-compiler-notes-at-end.pdf
- Shopify: Shop channel sales taxed, filed and remitted by Shopify under SC Commerce Services Inc. since 2025-01-01, and the merchant may still need to report them (https://help.shopify.com/en/manual/online-sales-channels/shop/sales-tax). "Sales tax managed by Shopify": early access for some stores opened after 2026-10-27, eligible online US sales processed through the Shop marketplace, no POS or B2B, customer exemptions not applied, free until $100,000 of total sales (https://help.shopify.com/en/manual/taxes/us/managed-sales-tax). Automated filing closed to new enrollment; returns for sales through 2026-12-31 (https://help.shopify.com/en/manual/taxes/shopify-tax/automated-filing/timeline). Shopify Tax covers the US, the EU, the UK and Canada (https://help.shopify.com/en/manual/taxes/shopify-tax).

Low-value imports
- US: CBP Dec. 26-12, 91 FR 37789 (2026-06-24): suspension for China since 2025-05-02 and all countries since 2025-08-29; Learning Resources v. Trump (2026-02-20) held IEEPA does not allow tariffs and did not address the de minimis suspension; Executive Order 14388 kept it; the interim final rule suspends it indefinitely for all modes but postal (postal: CBP Dec. 26-13); Public Law 119-21, Section 70531(b), ends the exemption on 2027-07-01. https://www.govinfo.gov/content/pkg/FR-2026-06-24/html/2026-12670.htm
- Shopify: Canada Post shipments from Canada to the US must be DDP since 2025-08-29 and DDU labels are blocked; the page credits a partnership with Canada Post and Zonos, not the US rule. https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/shipping-carriers/canada-post
- EU flat duty: Council Regulation (EU) 2026/382; €3 per tariff classification in consignments up to €150 from 2026-07-01 to 2028-07-01 (five T-shirts €3, a T-shirt and a watch €6). https://taxation-customs.ec.europa.eu/news/guidance-and-legal-text-temporary-flat-fee-low-value-imports-which-will-apply-until-1-july-2028-2026-06-08_en
- EU IOSS: Council general approach of 2026-11-09 to remove the €150 threshold and extend deemed supplier rules for marketplaces from 2028-07-01; not yet adopted. https://taxation-customs.ec.europa.eu/news/commission-welcomes-council-agreement-removing-eur150-threshold-vat-import-one-stop-shop-2026-11-09_en
- UK: duty on goods of £135 or less from October 2028, brought forward on 2026-06-23. https://www.gov.uk/government/news/government-backs-high-street-with-acceleration-of-cheap-import-reforms-and-crackdown-on-dodgy-online-sellers

EU VAT
- Your Europe: business buyers with a valid VAT number (checked in VIES) declare the VAT; services to businesses use the reverse charge; €10,000 threshold and OSS for sales to consumers. https://europa.eu/youreurope/business/taxation/vat/cross-border-vat/index_en.htm
- Invoice mentions: buyer's VAT number (Article 226(4)) and "reverse charge" (Article 226(11a)). https://taxation-customs.ec.europa.eu/taxation/vat/vat-businesses/invoicing_en
- Articles 78 and 86 of the VAT Directive: the taxable amount includes duties (with the €3 duty and, since 2026-11-01, the €2 EU handling fee, the worked example is €21 of VAT and €126 in total; Delegated Regulation (EU) 2026/2152). https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:02006L0112-20250414
- 2021-07-01 package (€22 relief gone, IOSS up to €150, €10,000 threshold): https://vat-one-stop-shop.ec.europa.eu/index_en, read as a search summary.
- Incoterms 2010 removed DDU and added DAP: ICC history page, https://iccwbo.org/business-solutions/incoterms-rules/incoterms-rules-history/, read as a search summary.

Shopify Managed Markets and Global-e
- Managed Markets: Global-e is merchant of record; for merchants in the continental US and certain stores in Canada and the UK; prices can include duties and taxes. https://help.shopify.com/en/manual/international/managed-markets
- Requirements: Shopify Payments; B2B and free orders have the merchant as its own merchant of record; merchant answers for countries of origin; DDP where supported; EU returns handled by the merchant; no edits after a label is printed or the order is fulfilled. https://help.shopify.com/en/manual/international/managed-markets/requirements-and-considerations
- Duties at checkout are estimates; line item or included in price; HS codes and country of origin needed. https://help.shopify.com/en/manual/international/duties-and-import-taxes/charging-duties
- DDP and DAP labels; only DDP-capable carriers (Canada Post to US destinations, DHL Express, DHL Express Canada, DHL eCommerce) can buy labels for duty-collected orders; adjustments billed or credited. https://help.shopify.com/en/manual/fulfillment/fulfilling-orders/shipping-labels/buying-labels/ddp-ddu
- Global-e terms v3 (effective 2026-11-16): Global-e legal seller, merchant of record and exporter of record; shopper importer of record; chargebacks and their costs on the merchant. https://s3.global-e.com/policies/shopify/ww-merchant-terms-v3.html

E-invoicing standards and Peppol
- EN 16931 and its two syntaxes (UBL 2.1, CII D16B): https://ec.europa.eu/digital-building-blocks/sites/spaces/DIGITAL/pages/467108931/Navigating+the+eInvoicing+standard+documentation
- Commission Implementing Decision (EU) 2026/2692 (2026-12-08): EN 16931-1:2026 with CII and UBL (ISO/IEC 19845:2015), in force 2026-12-29, transition 2027-10-01 to 2028-09-30, Decision 2017/1870 repealed from 2028-10-01. https://eur-lex.europa.eu/eli/dec_impl/2026/2692/oj
- Peppol: four corners, access points, SML run by OpenPeppol, SMP, validation by the sending access point, PKI certificates. https://peppol.org/learn-more/peppol-interoperability-framework/ ; BIS Billing 3.0 (May 2026 release) binds EN 16931 to UBL: https://docs.peppol.eu/poacc/billing/3.0/ ; BR-CO-15: https://docs.peppol.eu/poacc/billing/3.0/rules/ubl-tc434/BR-CO-15/ ; AS4 transport from the Peppol AS4 profile (search summary).
- Factur-X: PDF/A-3 with CII XML; profiles MINIMUM, BASIC WL, BASIC, EN16931, EXTENDED; same standard as ZUGFeRD; Factur-X 1.10 and ZUGFeRD 2.6 published 2026-12-08, to apply from 2027-01-04; BASIC WL allowed in France until 2027-09-01. https://fnfe-mpe.org/factur-x/factur-x_en/

Countries
- France: DGFiP "Guide pratique de démarrage" (December 2026, copy in the scratch download folder): since 2026-09-01 every company must receive; large companies and ETI must issue and e-report; PME and micro firms issue from 2027-09-01; invoices go through a plateforme agréée (PA, registered for 3 years, formerly PDP); directory routing by SIREN or SIRET; formats UBL, CII, Factur-X; no penalty for 2026 failures even if found later; from 2027-01-01 firms that acted are treated apart from those that did nothing; fines per invoice (CGI article 1737) and per data transmission (article 1788 D); platform rejection is distinct from buyer refusal. https://www.impots.gouv.fr/sites/default/files/media/1_metier/2_professionnel/EV/2_gestion/290_facturation_electronique/guide_pratique_facturation_electronique.pdf . First set for 2024-07-01, moved by article 91 of the 2024 finance law: https://www.economie.gouv.fr/tout-savoir-sur-la-facturation-electronique-pour-les-entreprises . PA list page modified 2026-12-18.
- Germany (BMF FAQ and letters of 2024-10-15, 2025-10-15 and 2026-10-15, read as search summaries because the site blocked direct reading; the end dates were then checked in the VAT act itself, section 27(38) UStG, https://www.gesetze-im-internet.de/ustg_1980/__27.html, and the profile rule on the FNFE-MPE page above): receiving required since 2025-01-01 (an email inbox is enough); other invoices allowed until 2026-12-31, and until 2027-12-31 for prior-year turnover up to €800,000; XRechnung and ZUGFeRD from 2.0.1 count, except the MINIMUM and BASIC-WL profiles; a plain PDF is an "other invoice"; invoices up to €250 exempt. https://www.bundesfinanzministerium.de/Content/DE/FAQ/e-rechnung.html
- Belgium: B2B structured e-invoices from 2026-01-01 over Peppol; PDF no longer valid; B2C excluded; three months of tolerance in early 2026; e-reporting from 2028-01-01 under the law of 2026-12-10, published 2026-12-21 (http://www.corporate.be/news/tva-le-listing-annuel-des-clients-assujettis-disparaitra-en-2028.html). https://einvoice.belgium.be/en/FAQ/general-questions-about-e-reporting and https://einvoice.belgium.be/en/news/period-tolerance-during-first-three-months-2026
- Poland: receiving through KSeF for all from 2026-02-01; issuing from 2026-02-01 for 2024 sales above PLN 200 million, from 2026-04-01 for others; monthly invoiced sales up to PLN 10,000 outside KSeF until the end of 2026; penalties from 2028-01-01 (act Dz.U. 2026 item 1745, https://api.sejm.gov.pl/eli/acts/DU/2026/1745/text.pdf). https://ksef.podatki.gov.pl/informacje-ogolne-ksef-20/zakres-obowiazkowego-ksef/
- Croatia: Fiskalizacija 2.0 from 2026-01-01 (VAT-registered firms issue, receive and fiscalize eRačun); non-VAT firms issue from 2027-01-01; B2C receipts get a JIR from the Tax Administration, with ZKI and QR code. https://porezna-uprava.gov.hr/hr/izdavatelji-i-primatelji-eracuna-te-obveza-izdavanja-eracuna-azurirano-7-11-2025/8048 and https://porezna-uprava.gov.hr/hr/fiskalizacija-racuna-u-krajnjoj-potrosnji-b2c-poslovanje/8033
- Italy: e-invoices through the SdI since 2019-01-01; rejection notice (notifica di scarto) with codes such as 00200, a file that does not match the format (SdI specifications version 1.9). https://www.agenziaentrate.gov.it/portale/schede/comunicazioni/fatture-e-corrispettivi/faq-fe/risposte-alle-domande-piu-frequenti-categoria/modalita-di-trasmissione-delle-fatture-elettroniche-imprese
- Mexico: CFDI 4.0 the only valid version since 2023-04-01; a PAC adds the Timbre Fiscal Digital and a UUID. https://www.gob.mx/sat/prensa/el-sat-informa-sobre-el-avance-de-la-emision-de-cfdi-en-la-version-4-0-0012-2023?idiom=es
- ViDA: adopted 2025-03-11, in force 2025-04-14 (Directive (EU) 2025/516, Regulation 2025/517, Implementing Regulation 2025/518); domestic mandates without consent from 2025-04-14; platform and single VAT registration rules from 2028-07-01; intra-EU invoices within 10 days, in the European standard, reported, from 2030-07-01; recapitulative statements deleted; older national systems aligned by 2035-01-01. https://taxation-customs.ec.europa.eu/taxation/vat/vat-digital-age-vida_en and https://eur-lex.europa.eu/eli/dir/2025/516/oj/eng

Sovos (employer pages)
- E-invoicing models (post-audit, clearance, e-reporting; four and five corners): https://docs.sovos.com/en/indirect-tax/indirect-tax-products/einvoicing/compliance-network/e-invoicing-models
- PA in France, confirmed 2025-12-17 according to Sovos: https://sovos.com/blog/vat/sovos-registered-approved-platform-pa-france/
- Peppol access point and SMP: https://docs.sovos.com/en/e-invoicing/compliance-network/about-peppol
- Compliance Network generally available, June 2026: https://sovos.com/press-releases/sovos-launches-compliance-network-to-address-unprecedented-wave-of-global-e-invoicing-mandates/

## Doubts (state as of December 2026)

- The EU's removal of the €150 IOSS limit is a plan, not law; the texts say so. Belgium's 2028 e-reporting became law in December 2026.
- Germany: the BMF site blocked direct reading, so its FAQ and letters were seen only as search summaries. The dates are confirmed in the law (section 27(38) UStG): paper and other formats until 2026-12-31, and until 2027-12-31 for sellers with turnover up to €800,000 the year before or for agreed EDI. The rule that the MINIMUM and BASIC-WL profiles do not count is confirmed on the FNFE-MPE page. The €250 exemption for small invoices still rests on the summaries.
- Polish penalties: corrected to 2028-01-01 from the act itself. The original mid-2024 KSeF date is not on the cited page, so the texts say only that KSeF was postponed to 2026.
- The Streamlined chart is partly out of date (it still shows Kentucky's 200 test), so no full state list is given.
- Italy: the texts do not say a rejected invoice counts as "not issued", because that wording was not confirmed today.
- VAT on the duty in the DDP worked example follows Article 78; the Commission's guidance on the €3 duty was not checked for its VAT treatment.
- Incoterms history and the OSS portal were read as search summaries.

## Left out, and why

- Fee percentages for Managed Markets and duties at checkout: several fee lines by plan and date; check the page before an interview.
- Other national e-invoicing systems (Spain, Portugal, Greece, Romania, Hungary and more): neither posting nor card names them; the three models explain them.
- Belgian penalty amounts and the Streamlined member count: not confirmed on an official page.
- Sovos customer and transaction counts: the posting, the home page and the card disagree.
- US tax on software and digital goods, Canadian GST and HST: no posting or card names them.
- MCP servers, Shopify's APIs and Markets settings, agentic commerce: other writers' topics.

## Existing texts to fix (listed in the draft, not changed)

- Shopify card (site and career-data): "Shopify Tax calculate, collect and remit US sales tax for new merchants" is too broad. It is early access for some stores opened after 2026-10-27, through the Shop marketplace under SC Commerce Services Inc., and Shopify Tax's automated filing ends with sales through 2026-12-31.
- Shopify card: "DDP and DDU labels": Shopify's page now calls the buyer-pays label DAP.
- `dcc-freight` de minimis line: correct; it could add the 2026-02-20 ruling and the 2026-06-24 CBP rule.
