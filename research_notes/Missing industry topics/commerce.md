# Retail item data and ecommerce (gaps-industries, slug `commerce`, codes `rt` and `ec`)

Working notes, 2026-12-23. The draft goes to the coordinator, who merges it into the site.

- Sections: `gi-rt-items` (Store item data: barcodes, packs, prices and supplier EDI), `gi-rt-sales` (Brand sales data: Shopify orders, sell-through, NetSuite and Klaviyo), `gi-ec-shopify` (Shopify for partners: Admin API, apps, checkout, Functions, webhooks and Markets), `gi-ec-feeds` (Product feeds: Merchant Center rules, marketplace listings and PIM), `gi-ec-agentic` (Agentic commerce: UCP, ACP, AP2 and Shopify's agent tools).
- Questions: `gi-rt-01` to `gi-rt-06`, `gi-ec-01` to `gi-ec-06`.
- Terms (30, all new): `gtin`, `upc` (local), `sku` (local), `plu`, `check-digit`, `gs1-company-prefix`, `case-pack`, `price-batch`, `edi`, `x12-retail-sets`, `sell-through`, `wholesale-channel` (local), `klaviyo-order-events` (local), `admin-graphql-api` (local), `app-extension` (local), `shopify-functions`, `checkout-extensibility`, `shopify-markets`, `merchant-center`, `merchant-api`, `pim`, `erp`, `gdsn` (local), `ucp`, `acp` (local), `ap2`, `shopify-catalog`, `checkout-mcp`, `agentic-storefronts` (local), `network-token` (local).
- Subjects: `ind-retail` "Retail item data, EDI and sell-through" and `ind-commerce` "Ecommerce: Shopify, product feeds and agentic commerce" (group `industry`).

Study modes pass (2026-12-23, evening): each section now has an interview question (`ask`) over a short answer of at most 75 words, one-sentence key points, 4 or 5 follow-ups (the others moved to "Deep dive: more follow-up questions"), traps of at most 40 words, and 3 self-test questions (`check`). Facts cut from the quick review were moved into the deep dive, so none were dropped. X12 sets are always written with their number ("X12 832"), because a bare "X12" opens the health claims card.

Why some cards are local: "UPC" also means a fiber connector polish in the rack and data center texts; "SKU" also names Power BI capacity sizes ("P SKUs"); "wholesale" already opens the colocation card `wholesale-retail`; "Admin API", "ACP", "data pool", "payment token" and the Klaviyo metric names are too general, or mean other things, outside industry texts.

## Why the topic

Four tracked postings need it:

- ECRS, Implementation Database Specialist (tracker row 89). The posting has building each new customer's CATAPULT database from customer and vendor data, evaluating supplier data, implementing ECRS's Universal Product Database (UPD) with suppliers and stores, advanced Excel, and data sets through an API. The card expects questions on cleaning a supplier product file and on UPC, SKU, vendor item code and case pack.
- BaubleBar, Analytics Engineer (row 61). Helpful in the posting: ecommerce, wholesale, inventory, supply chain and financial data; NetSuite, Shopify, Amazon and Klaviyo; SFTP and file-based integrations. Stack: Fivetran, dbt, GitHub, Snowflake, Power BI. The card expects a live SQL and modeling round (grain, duplicates) and a final round on shared metric definitions.
- Shopify, Partner Solutions Architect (row 24). The posting has onboarding cross-border and tax partners, command of Shopify architecture, scalability and security, and APIs, integrations and data flows. The card expects technical deep dives and a design critique.
- Productsup, Delivery Consultant (row 81). The posting has channel setups and maintenance, mapping tasks, XSLT, managed-service tickets, XML, CSV, JSON, APIs and feeds, and ERP, PIM or EDI as a strong plus. The card expects a question on debugging a rejected Google Shopping feed and a mapping task.

## What the site had (checked 2026-12-23)

- No subject, section, question or term on store item data, supply chain EDI, sell-through, Shopify's platform, product feed specs or agentic commerce.
- A search of `site/data`: "GTIN" and "Merchant Center" only in the Productsup card and the ad tech industry guide (`interview/industry-ad.js`, which already says a price mismatch or a bad GTIN gets an item rejected: consistent); PLU codes only in the ECRS card; "sell-through" only in the BaubleBar card; "Universal Commerce Protocol" and "Shopify Functions" only in the Shopify card; "X12 832" nowhere; "PIM" only in the product information sense (Cordance texts and the Productsup card), so `pim` is not local and will also open in the Cordance texts.
- Reused instead of new cards: `graphql`, `webhook`, `webhook-signature` (HMAC), `api-versioning`, `rate-limit`, `mcp`, `utc`, `json-lines`, `oauth-2`, `purchase-order`, `managed-file-transfer` (SFTP), `saved-search` (NetSuite), `system-comparison` (reconciliation), `date-dimension`, `metric-definition`.
- Linked subjects: "Data modeling", "Connect two systems", "When two numbers disagree", "Data quality", "Excel", "Payment networks", "Ad tech: fees, privacy signals and the Google case", "APIs: pages, limits, retries and webhooks", "Agents that act, and their limits", "Architect, partner, account manager, implementation, integration, delivery and enablement interviews".
- Other drafts in this batch, checked at 18:27: no id or spelling clashes with `tax`, `voice`, `ctv-capital` or `crypto`. The tax draft's `merchant-of-record` card will open on "merchant of record" in the agentic texts, so this draft adds no card for it.

## Tags

Owner's rule, as corrected by the coordinator on 2026-12-23: when the round evidence is thin, More important if the posting names the topic, otherwise Less important. No Can skip tags.

| Item | Role | Tag | Evidence |
|---|---|---|---|
| Store item data and supplier EDI | solutions | More | ECRS posting: supplier data, CATAPULT database, UPD; Productsup posting names EDI |
| Store item data and supplier EDI | bi-ae | Less | BaubleBar names its own sales data, not a store's item file or price batches |
| Brand sales data | bi-ae | More | BaubleBar posting names wholesale, NetSuite, Shopify, Klaviyo; SQL and modeling round |
| Shopify platform | solutions | More | Shopify posting: command of Shopify architecture, APIs and integrations |
| Partner program block | solutions | More | The role onboards partners; the card lists the program |
| Product feeds | solutions | More | Productsup posting: channel setups, mapping, feeds; ERP, PIM or EDI |
| Agentic commerce | solutions | Less | Neither posting names it; background for "why us" questions |

## Facts and sources (read 2026-12-23 unless noted)

Identifiers and item data:

- GS1 US, What is a GTIN? (https://www.gs1us.org/upcs-barcodes-prefixes/what-is-a-gtin): GTIN-8, 12, 13 and 14; GTIN-12 is the UPC and the only one in UPC-A barcodes; GTIN-14 names groupings such as a case and is not meant for the register; the SKU is each seller's own code; each distinct option (size, flavor, packaging) needs its own GTIN.
- GS1 check digit (https://www.gs1.org/services/how-calculate-check-digit-manually): weights 3 and 1 from the rightmost data digit, then up to the next multiple of ten. Worked: 01234567890 gives 85, so 5; 07200011450 gives 34, so 6 (question `gi-rt-01`; wrong options are the remainder, reversed weights and the plain digit sum).
- IFPS PLU codes (https://www.ifpsglobal.com/plu-codes): 4 or 5 digits, a 9 in front of a 4 digit code marks organic, no intelligence in the code, voluntary.
- X12 transaction sets (https://x12.org/products/transaction-sets): 832 catalog, 879 price information, 888 item maintenance (prices go in the 879), 889 promotions, 852 product activity, 850, 855, 856, 810.
- Stedi's 004010 reference, element 235 and PO4 (https://www.stedi.com/edi/x12-004010/element/235, https://www.stedi.com/edi/x12-004010/segment/PO4): UP is the 12 digit UPC with check digit, UI the 11 digit form; PO4 holds pack, size and unit. A vendor's copy of the standard, used only for code meanings.
- ECRS Ecosystem (https://ecosystem.ecrs.com/) and its 832 specification 2.0, January 2026 (PDF on the same site): specs for 810, 832, 850, 855, 856 and 889, invoices as the minimum file, UPD free and ECRS-hosted. The 832 sample puts a 12 digit number after `UI`, unlike the standard's 11 digit description: the trap in `gi-rt-items` is "read the partner's spec".
- ECRS releases: Gateway at 100 supplier integrations (2024-12-19) and EDI Fast Track (2026-01-28: six weeks or less, Gateway trades orders, invoices, catalogs, promotions and ship notices, 4,000+ CATAPULT locations).
- Oracle Pricing Cloud Service guide (docs.oracle.com, cd/E99185_01): price change states Worksheet, Submitted, Approved, Executed. Used because CATAPULT's own batch terms are not public.
- Margin check for `gi-rt-02`: $28.80 / 24 = $1.20 and 39.7% at $1.99; $28.80 / 18 = $1.60 and 19.6%.

Brand sales data:

- Shopify inventory and sales reports (help.shopify.com): sell-through = sold / (sold + in stock); "On hand" from 2026-10-01; net sales = gross - discounts - sales reversals; reversals on the day processed; gift cards count when spent.
- Klaviyo Shopify data reference (https://help.klaviyo.com/hc/en-us/articles/115005080447): Placed Order value includes shipping, taxes and tips after discounts; Ordered Product has quantity 1 per unit, up to 100 per line; partial refunds do not fire Refunded Order; Klaviyo does not subtract cancels and refunds. Create Event API: `unique_id` keeps the first event per profile and metric.
- NetSuite help: Sales (Ordered) counts sales orders and return authorizations; Sales (Invoiced) counts posting lines on income accounts; item fulfillments point back to sales orders.
- Shopify Admin API reference: `DateTime` is UTC; ProductVariant SKU is case sensitive; `barcode` is deprecated for a `barcodes` list in 2026-10.
- Glossy, via the BaubleBar card (2026-08-20): the collegiate line was about half wholesale across 300+ doors.
- Arithmetic for `gi-rt-04` and the worked example: 520 / 1,300 = 40%; 780 / 1,500 = 52.0%; 300 + 1,200 - 780 = 720.

Shopify:

- Versioning (shopify.dev/docs/api/usage/versioning): new version on the first day of each quarter at 5 pm UTC, 12 months of support, fall forward to the oldest supported version. On 2026-12-23: 2026-10 latest stable, 2027-01 release candidate, 2025-10 unsupported since 2026-10-16.
- REST legacy since 2024-10-01; GraphQL only for new public apps since 2025-04-01. Limits: leaky bucket by API and plan, paging stops at 25,000 objects. Bulk operations: JSONL, five at once per shop from 2026-01.
- Functions: Rust or JavaScript to WebAssembly; 11 million instructions for carts up to 200 lines, 256 KiB, 128 kB input; custom apps with Functions need Plus, public apps work on any plan.
- Checkout upgrade (help.shopify.com): Information, Shipping and Payment step apps and the branding API need Plus; Thank you and Order status apps work on Basic and up. Scripts retired 2026-06-30. Fall '26 Edition: no new or updated script tags.
- Webhooks (shopify.dev/docs/apps/build/webhooks): subscribe in `shopify.app.toml` or the API; HMAC header, Webhook-Id for duplicates, Triggered-At or `updated_at` for order; no ordering guarantee; reconcile.
- Markets: buyer conditions, nested markets, most specific applies, IDs and handles not stable for targeting.
- Partner pay: Fall '26 Edition (four years of revenue share on all plans, 0.3% on Catalog API sales, early access); BetaKit, 2026-01-22 (over $1 billion paid to partners in 2025; partnerships cuts to focus on agentic commerce). BetaKit is press, used for those two facts only.

Feeds:

- Google product data specification (https://support.google.com/merchants/answer/7052112): required attributes and limits, US and Canada prices without tax, GTIN rules and the restricted ranges 02, 04 and 2, apparel attributes, 500 by 500 images enforced from 2027-01-31.
- Mismatched price (answer 6098334) and automatic item updates (answer 3246284): disapproval, possible suspension after repeats, automations on by default.
- Merchant API overview (developers.google.com/merchant/api/overview): sub-APIs; the Content API for Shopping reached its sunset on 2026-08-18.
- Amazon SP-API feed types (developer-docs.amazon): JSON_LISTINGS_FEED only; XML and flat-file listings feeds deprecated. Walmart Marketplace Learn, Troubleshoot product ID errors (updated 2026-09-02): no incorrect or missing IDs, never make one up, wrong merges. TikTok Shop Seller University, How to add products (dated 2026-11-13): an identifier per variation for most categories, GS1-registered.
- Productsup pages: Channel Feedback, Supplier data onboarding (past mappings and word similarity, 250+ rule boxes), glossary entries for PIM vs DAM and GDSN data pools. From the card: 1,000+ companies, 2,500+ channels, Walmart approved solution provider (2026-09-01).

Agentic commerce:

- Google, 2026-01-11 (blog.google): UCP launched with Shopify, Etsy, Wayfair, Target and Walmart, endorsed by 20+ companies; checkout in AI Mode and Gemini with Google Pay for eligible US retailers; retailers stay the seller of record. Google, 2026-05-20: Universal Cart "works across retailers", Canada and Australia in the coming months, the UK later.
- ucp.dev: Apache 2.0, REST and JSON-RPC, catalog, cart, identity linking, checkout, orders; merchants stay the merchant of record.
- agenticcommerce.dev: ACP from OpenAI and Stripe, open source, Stripe's Shared Payment Token first, each platform runs its own participation. OpenAI, Buy it in ChatGPT (2025-09-29): Instant Checkout on ACP.
- OpenAI commerce docs (developers.openai.com/commerce, full text file): feeds with stable `item_id`, cloud browser checkout, ChatGPT Wallet payments (network token, PAR, no reuse), plugins with `continue_url`. A text search of the full file found no mention of Instant Checkout, ACP, Shared Payment Token or Stripe. ChatGPT Wallet post (2026-11-13): tokens work with existing checkout flows; Web Bot Auth recommended.
- ap2-protocol.org: checkout and payment mandates, open or closed; Google blog, 2026-04-28: version 0.2 with human-not-present payments, AP2 given to the FIDO Alliance.
- Shopify: Winter '26 Edition (2025-12-10) Agentic Storefronts; help center on 2026-12-23 (ChatGPT, Google AI Mode and Gemini, Microsoft Copilot, Meta; on by default for eligible stores; Shopify Catalog eligibility; Agentic plan with agentic checkout off by default; order attribution); shopify.dev agents pages (Shop MCP without an API key, Catalog API, Cart, Checkout and Order MCP, trust tiers set rate limits and tools, completing checkout needs Shopify's permission); Fall '26 Edition (UCP, Google AI Mode and Gemini, WebMCP).
- Productsup: AI channels (2026-03-22) to OpenAI and Perplexity in API, JSON or XML formats; AI Visibility (2026-07-08) for discoverability in ChatGPT, Gemini, Google AI Mode and Perplexity; Productsup MCP first in Productsup Kai.

## Could not confirm for December 2026

- OpenAI Instant Checkout and ACP at OpenAI today: OpenAI's current commerce docs do not mention either. Press reports of a March 2026 move to apps were not confirmed, so the texts give only the 2025 launch and what the current docs show.
- PayPal in Google's UCP checkout: announced as coming on 2026-01-11; not confirmed live, so left out.
- UCP checkout in Canada, Australia and the UK, and Universal Cart: announced on 2026-05-20 as coming; the texts say so with the date.
- CATAPULT's own price batch screens and terms: not public.

## Term links checked

A script copied the matching rules of `site/gloss.js` (whole words, first letter in either case, longer phrase first, local cards only on topic, role and topic scoring) and ran them on every text of the draft for topic `industry` and roles `solutions` and `bi-ae`. Wrong cards found and avoided by rewording: `wholesale-retail` (bare "retail"), `x12-transactions` (bare "X12"), `ab-feed` ("a feed"), `parallel-run` ("side by side"), `pid` (the X12 PID segment, dropped from the example), `required-field` ("required fields"), `s3-versioning` ("versioning"). The validator still warns that "wholesale" opens `wholesale-retail`; on industry pages for role `bi-ae` the new local `wholesale-channel` scores higher, and the fix below removes the clash.

## Existing text that needs a fix

- `site/data/t/capacity.js`, `wholesale-retail`: local, but its topics include `industry` and it matches bare "wholesale" and "retail", so industry texts open the colocation card (for example ".net wholesale price" in `interview/industry-sec.js`).
- `site/data/t/industry-health.js`, `x12-transactions`: matches bare "X12" with a health-care-only meaning; X12 also covers the supply chain sets.
- `site/data/t/products.js`, `credit-memo-request` (SAP): not local, matches "credit memo" and "return order".
- `site/data/t/rack.js`, `ab-feed`: not local, matches "A feed", so any "a feed" opens the rack power card.
- `site/data/t/design.js`, `parallel-run`: not local, matches the everyday "side by side".
- `site/data/card/ecrs-implementation-database-specialist.js` line 80, and question 1 in the ECRS card in `career-data/interview-prep/`: it assumes POS Data Bridge moves the item file; ECRS's release of 2025-11-04 says it moves historical data from a legacy point of sale into the CATAPULT Cognition analytics platform for DemandFill 3.0 forecasting.

## Left out and why

- Cross-border selling, duties, sales tax and VAT; XSLT and XPath; Fivetran: other writers.
- How partners and apps are listed (Partner Directory, App Store review): not researched.
- Variable-measure barcodes and GS1 DataBar, named PLU examples, checkout.liquid end dates, GraphQL point values by plan, the 60-day order history limit, NetSuite return receipts and credits: not checked against primary pages in this session.
- TikTok Shop image and category rules: only third-party pages found.
- Staff names in ECRS and Productsup releases: public repository rule (below CEO and founders).
