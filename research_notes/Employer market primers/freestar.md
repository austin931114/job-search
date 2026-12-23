# Freestar: market primer notes

Primer: section `mkt-freestar`, "Freestar: managed ad revenue for publishers", roles support and analyst, order 30. Draft: `/private/tmp/claude-501/s/370064233726/scratchpad/primers/freestar.json` (validator: no problems; about 850 words with headings).
Job: Data Support Engineer, tracker #45 (Applied 2026-12-18, batch 1; remote; pay not posted). Card: `career-data/interview-prep/freestar-data-support-engineer.md`.
Researched 2026-12-23.

## Posting check

- https://freestar.io/careers/?gh_jid=8989841002 answers 301 and moves to https://freestar.com/careers/?gh_jid=8989841002. That page loads its job list by script, so the fetch showed only the general careers page, with no closed notice.
- Greenhouse's public API, https://boards-api.greenhouse.io/v1/boards/freestar/jobs/8989841002, still returns the job: "Data Support Engineer", Remote, first published 2026-12-16, updated 2026-12-23T00:00:57-05:00. Read 2026-12-23. **The posting looks open.**

## What I read (all read 2026-12-23 unless marked)

Primary (company, filings, platforms, research body):
1. Stagwell Inc., Form 10-Q for the quarter ended September 30, 2026, note 1 "Recent Development", https://www.sec.gov/Archives/edgar/data/0000876883/000087688326000033/stgw-20260930.htm (filed 2026-10-29 per the card; the page I read showed no filing date).
2. Stagwell release "Stagwell (STGW) Acquires Freestar, Leading Publisher Advertising Services Company", ACCESSWIRE, 2026-10-26, Finviz copy: https://finviz.com/news/407854/stagwell-stgw-acquires-freestar-leading-publisher-advertising-services-company. The ACCESS Newswire original (https://www.accessnewswire.com/newsroom/en/business-and-professional-services/stagwell-stgw-acquires-freestar-leading-publisher-advertising-se-1241589) returned 403. The link and date were confirmed on Stagwell's own list, https://www.stagwellglobal.com/category/acquisition.
3. Stagwell release "Stagwell (STGW) to Acquire Future B2B, the Business-to-Business Media and Marketing Division of Future PLC", 2026-12-03, Webdisclosure copy: https://www.webdisclosure.com/press-release/stagwell-stgw-to-acquire-future-b2b-the-business-to-business-media-and-marketing-division-of-future-plc-F2K7BHNY1aH
4. Freestar, Contact Us, https://freestar.com/contact/
5. Freestar blog, "Beyond the Auction: How Freestar Protects Your Revenue So You Can Focus on Content", 2026-07-23, https://freestar.com/beyond-the-auction-how-freestar-protects-your-revenue-so-you-can-focus-on-content/ (found as https://freestar.com/?p=19778)
6. Freestar home page, https://freestar.com/ (no date on the page)
7. Freestar, Who We Are, https://freestar.com/who-we-are/
8. Freestar careers page, https://freestar.com/careers/?gh_jid=8989841002
9. Greenhouse job API (see Posting check).
10. Google Ad Manager Help, "Estimated vs finalized earnings", https://support.google.com/admanager/answer/12958957?hl=en
11. Google Ad Manager Help, "About Multiple Customer Management (MCM)", https://support.google.com/admanager/answer/11130475?hl=en
12. Google Ad Manager Help, "Select a report currency", https://support.google.com/admanager/answer/17010574
13. Google AdSense Help, "Deductions from earnings FAQs", https://support.google.com/adsense/answer/2808531?hl=en
14. Mediavine Help, "Revenue share", https://help.mediavine.com/revenue-share
15. Mediavine Help, "When am I getting paid?", https://help.mediavine.com/when-am-i-getting-paid-0 (and the shorter https://help.mediavine.com/when-am-i-getting-paid)
16. Mediavine Help, "Mediavine Payment FAQ", https://help.mediavine.com/mediavine-payment-faq
17. Journey by Mediavine, "Getting Started with Journey by Mediavine", 2024-04-15, updated 2026-11-18, https://www.journeymv.com/?p=68646
18. Raptive newsroom, "Raptive reaches $4 billion paid out to publishers...", 2026-02-24, https://raptive.com/newsroom/raptive-reaches-4-billion-paid-out-to-publishers-reinforcing-its-position-as-a-top-10-global-media-company/
19. Raptive, "Revenue share doesn't tell the whole story", undated (2026 footer), https://raptive.com/revenue-share-doesnt-tell-the-whole-story/
20. Ezoic release, "Ezoic Raises Bar to 250K; JS Integration for Full Revenue Platform Surges in Popularity with Web Builders", PR Newswire, 2026-02-19, https://www.prnewswire.com/news-releases/ezoic-raises-bar-to-250k-js-integration-for-full-revenue-platform-surges-in-popularity-with-web-builders-302692672.html
21. Venatus, "Venatus Enters New Chapter with Acquisition and Appointment of New CEO & CFO", October 2026 (no day given), https://www.venatus.com/blog/venatus-enters-new-chapter-with-acquisition-by-media-scale-capital-limited
22. Pew Research Center, "Google users are less likely to click on links when an AI summary appears in the results", 2025-07-22, https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/

Press (labelled in the primer):
23. AdExchanger, "Stagwell Acquires Publisher Monetization Network Freestar", 2026-10-26, https://www.adexchanger.com/agencies/stagwell-acquires-publisher-monetization-network-freestar/
24. AdExchanger, "Why PubMatic Ditched Its Prebid Web Wrapper, But Never Its SDK", 2026-07-27, https://adexchanger.com/mobile/why-pubmatic-ditched-its-prebid-web-wrapper-but-never-its-sdk

Seen only in search results (not opened, or blocked):
- Raptive help center, "What are the payment terms?" (Net 45, payments on the 15th) and "Gross Reporting" (75% share): https://help.raptive.com/hc/en-us/articles/50063397496219-What-are-the-payment-terms and https://help.raptive.com/hc/en-us/articles/19927924353563-Gross-Reporting. Both returned 403.
- A Mediavine help center text that it works with nearly twenty ad partners, many paying on NET 60 or NET 90, and a Journey text that some partners pay Net 60, Net 90 or Net 180 (https://help.mediavine.com/payment-info/why-does-mediavine-pay-net-65 returned 404; https://journeymv.zendesk.com/hc/en-us/articles/24249264192795 returned 403).
- Playwire release on Business Wire, 2026-07-13 or 14, "Playwire Named Recommended Monetization Partner for Publishers Transitioning from PubMatic OpenWrap Web": https://www.businesswire.com/news/home/20260713827726/en/
- Playwire and The Arena Group partnership, April 2026 (Barchart copy).
- webnots.com review of Freestar (80/20 split, Net 60, Tipalti, a monthly minimum fee): https://www.webnots.com/freestar-publisher-ad-network-review/ (undated third-party review; not used).
- Adweek on the deal (50 billion ad requests a month): https://www.adweek.com/media/stagwell-snaps-up-freestar-to-bolster-owned-media-ambitions/
- A Google-hosted case study calling Freestar a Google Certified Publishing Partner (Brickseek, joined April 2018): https://services.google.com/fh/files/misc/freestar-case-study.pdf

## Facts used, with dates

- Freestar (legal name Publisher First, Inc.) was bought by Stagwell on 2026-10-23 for $50.0 million: $30.0 million in 3,442,043 Class A shares and $20.0 million in cash, subject to post-closing adjustments; up to $60.0 million more in contingent payments if earnings targets are met, plus a share of earnings above them; part may be paid in stock; some payments depend on continued employment (10-Q, source 1).
- Release of 2026-10-26: Freestar was founded in 2015, is based in Scottsdale, Arizona, has "driven over $1 billion in revenue for publishers" over the past decade, manages more premium Jounce Media Bellwether publishers than any other publisher services partner, and works with Boston Globe Media, Fortune Media, Legacy and Enthusiast Gaming. Stagwell plans to deliver inventory "through agentic decisioning, powered by the Stagwell AI Media Machine", and to build a more streamlined supply path (source 2).
- Release of 2026-12-03: Freestar "helps over 1000 properties"; the Future B2B purchase (about $74 million in cash, about 4.2 times adjusted EBITDA, 15 brands, expected to close in early 2027) "enables Freestar to market a larger portfolio of properties" (source 3).
- AdExchanger, 2026-10-26: more than 1,000 publishers, nearly a billion ad requests a day; Stagwell keeps all employees and the executive team; the price was not disclosed in the press (source 23).
- Freestar contact page, read 2026-12-23: one payment to the publisher from all demand sources, on time; typically a minimum of 1,000,000 pageviews a month; Fully Managed Monetization and Flex header bidding for in-house ad ops teams (source 4). The home page lists "Unified Payment Reconciliation" among the tasks Freestar handles (source 6).
- Freestar blog, 2026-07-23: Freestar pays publishers on time, so it needs partners to pay on time; Demand and Finance meet every two weeks; partners are asked to pay before a weekend or holiday deadline; partner-reported figures are compared with what is actually paid ("the number a partner reports during the month is not always the number that shows up"); out-of-range adjustments trigger an investigation; it cut exposure to MediaMath before that partner's problems surfaced (source 5).
- Google Ad Manager: estimated earnings are finalized at month end, when invalid clicks or impressions are adjusted and refunded to advertisers; Google gives no per-day or per-site detail of the adjustment (source 10). Report currency conversion uses the final rate from the day before each event, applied day by day; the payment currency is not affected (source 12). In MCM, parent and child agree a revenue share from 0% to 100%, and payment information is typically ready around the 15th of the month (source 11; not used in the primer, for length).
- AdSense: deductions for invalid activity can come after payment, usually for traffic of the past 60 to 90 days, and are not open to appeal (source 13; used only as background for "late deductions").
- Mediavine: for sites launched after 2026-01-01, flat shares by program: Official 75% (under $100,000 of yearly earnings), Select 80% ($100,000 to $249,999), Signature 85% ($250,000 to $499,999), Premiere 90% ($500,000 to $999,999), Premiere Plus 90% ($1,000,000+) (source 14). Net 65: 65 days after the end of the month the money was earned, processed on the first business day of the month (January earnings in April), via Tipalti, $100 minimum for most publishers, local currency possible (sources 15, 16). Journey by Mediavine pays a 70% share, also Net 65 (source 17).
- Raptive, 2026-02-24: $4 billion paid to publishers to date, 6,500+ premium sites, 223 million unique monthly visitors (Comscore, December 2025) (source 18). Raptive argues that a higher share of a lower RPM pays less (source 19, a vendor argument; used only in spirit for the trap and quiz question 3, with my own illustrative numbers).
- Ezoic, 2026-02-19: minimum for new publishers raised to 250,000 monthly users; "tens of thousands of customers" (source 20; left out of the primer text for length).
- Venatus (gaming) bought by MediaScale Capital Limited, an investment fund, October 2026 (source 21; left out of the primer text for length, name kept).
- Pew, 2025-07-22: Google users who saw an AI summary clicked a traditional result in 8% of visits, against 15% without one; 1% clicked a link inside the summary; 18% of searches showed a summary; 900 US adults, browsing in March 2025; sessions ended on 26% of pages with a summary against 16% without (source 22).
- AdExchanger, 2026-07-27: PubMatic shelved OpenWrap Web, its Prebid wrapper, earlier that month; about 250 publishers used it; PubMatic recommends Playwire (source 24).

## Not confirmed

- **Freestar's revenue share and payment terms.** Freestar's own pages give neither. The posting's "revenue share, payout and invoice reconciliation" and the brief support "a share of the revenue"; a third-party review (webnots, undated) says 80/20, Net 60 and a monthly minimum fee, which I did not use. Whether Flex is priced the same way as Fully Managed is not public.
- **Freestar's own revenue** and the size of the managed monetization niche: no public figure found. The best signals are Stagwell's price and the "$1 billion for publishers in ten years" claim.
- **Demand partners' payment terms.** Mediavine's text that partners pay on NET 60 or NET 90, and Journey's Net 60 to Net 180, were seen only in search results. The primer says only "often weeks later", backed by Freestar's own blog on chasing late payments.
- **Raptive's 75% share and Net 45**: help center blocked (403); not used.
- The exact date of the Venatus deal in October 2026.

## Left out, and why

- Header bidding, Prebid key-values, line items, SSPs and DSPs, the fee chain, the Google remedies, cookies and the Chartbeat traffic figure: already on the site in "Ad tech: the auction, the impression and two counts that disagree" and "Ad tech: fees, privacy signals and the Google case". Named by title, not repeated.
- The reconciliation method (align dates, time zones, grain): in "When two numbers disagree"; named.
- MCM details, currency conversion rules, Ezoic, Venatus and Raptive figures: researched (above), cut to keep the primer near 800 words and to the 10-source limit.
- Interview steps, the Culture Index Survey, SQL and Airflow prep: not market items; they are on the card.

## Differences from the card

- None of the card's facts that I checked was wrong: the Stagwell price, the 2026-10-23 purchase date, the 2026-10-26 announcement, staff and leaders kept, more than 1,000 publishers and nearly a billion ad requests a day (AdExchanger), 195+ team members (Who We Are) and 170+ employees (careers page) all match.
- New since the card: Stagwell's 2026-12-03 Future B2B deal, which its release says lets Freestar market a larger portfolio (expected to close in early 2027); Freestar's 2026-07-23 blog on collecting partner payments.
- A small conflict in the press: Adweek (seen in search results) says 50 billion ad requests a month, about 1.6 billion a day, against AdExchanger's "nearly a billion a day". The primer uses neither.
