# Connected TV ads and capital project paperwork (gaps-industries, slug `ctv-capital`, codes `ctv` and `cap`)

Working notes, 2026-12-23. The draft goes to the coordinator, who merges it into the site.

- Sections: `gi-ctv-vast` (VAST video ads: the response, the events, and what replaced VPAID), `gi-ctv-pods` (TV ad breaks: pods in OpenRTB 2.6, server-side insertion and device signals), `gi-ctv-test` (Testing ads on Roku, Fire TV, Apple TV and Chromecast), `gi-cap-changes` (Change documents at Holder: SCO, PCCO and Procore's tiers), `gi-cap-mep` (Billing MEP equipment before it is installed: stored materials, G702 and G703), `gi-cap-workplace` (Office occupancy, desk ratios and move readiness).
- Questions: `gi-ctv-01` to `gi-ctv-06`, `gi-cap-01` to `gi-cap-06`.
- Terms (26, all new): `connected-tv`, `vast`, `vpaid`, `simid`, `open-measurement`, `vmap`, `ad-pod`, `ssai`, `quartile-events`, `device-ad-id`, `mezzanine-file`, `app-ads-txt`; `prime-contract-change-order`, `subcontractor-change-order`, `change-order-request`, `change-order-tiers`, `schedule-of-values`, `pay-application`, `stored-materials`, `manifest-billing`, `mep`; `space-utilization`, `desk-sharing-ratio`, `move-management`, `certificate-of-occupancy`, `stacking-plan`.
- Subjects: new `ind-ctv` "Connected TV and video ads" (group `industry`). The capital sections, questions and terms go into existing subjects: `changes` ("Change orders and cost reports") gets `gi-cap-changes`, `gi-cap-mep`, `gi-cap-01` to `04` and the nine change and billing terms; `pm-capital` ("The owner's side of capital projects") gets `gi-cap-workplace`, `gi-cap-05`, `gi-cap-06` and the five workplace terms.

Spellings kept narrow on purpose: bare "pod" is a containers word, so the card is "ad pod" (matches "ad pod", "ad pods", "pod bidding"). Bare "manifest" means a streaming playlist or a shipping list, so the card matches only "manifest billing" and "MEP manifest". Bare "COR" would collide with CORS and bare "CCO" is unclear, so neither is a match; "change order request" and "commitment change order" are. "SCO", "PCCO", "MEP", "CTV", "VAST" are all capitals, so the site matches them case-sensitively. No card needed `local`.

## Why the topics

- OpenX, Support Engineer II (tracker row 48, sheet `support`). The posting lists familiarity with OpenRTB, Prebid, video standards (VAST) and CTV integrations as nice to have, says the role supports partners across web, mobile, video and CTV, and asks for comfort reproducing issues with proxy tools such as Charles.
- Testlio, Data Quality Analyst, Measurement Operations (row 166, `data-analyst`). The posting: validate analytics and measurement across web, mobile and connected TV; inspect traffic with Charles Proxy, Postman and browser tools; bring a test device such as a Chromecast, iPhone or Android phone. The card's round sections expect a hiring manager question that moves from an iPhone video event check to a Roku or Chromecast, and a stakeholder question on the order of video events.
- Comcast FreeWheel, Data Engineer 2 (row 5, `data-eng`). Only the company paragraph names premium video and ad platforms; the duties are streaming pipelines (Kinesis or Kafka, Spark or Flink). Less important.
- Freestar (row 45): neither the posting nor the card mentions video or CTV, so no tag. The Freestar primer `mkt-freestar` covers the employer.
- Holder Construction, Project Controls Engineer (row 16, `controls`), on a data center project in Manassas, Virginia. Its first listed duty is potential changes from subcontractors; it also names owner requirements for information, MEP manifest billing, and subcontractor cash flows and owner billing. Three sister postings on the same Greenhouse board add the document names: Project Cost Manager (Richmond) names CORs, SCOs and PCCOs, sequential COR submissions, weekly change item logs rolled into SCOs monthly, and HELIX, Procore and dashboards kept in sync; Project Controls Senior Engineer (Manassas) measures the change backlog by quantity, magnitude and aging; Cost Engineer (Bristow, first published 2026-11-03) repeats the MEP manifest line.
- Hilton, Associate, Global Capital Projects (row 92, `pm`), at the McLean, Virginia headquarters, in Corporate Real Estate & Capital Investments. Duties include occupancy and utilization analysis and project dashboards, and closeout with move readiness and handoff to local Workplace Services teams; it partners with Workplace Services, Corporate Real Estate and project teams.

## What the site had (checked 2026-12-23)

- Ad tech: subjects `adtech` (study guide `psk-adtech`) and `ind-ad` (industry guide topics); cards `ssp`, `dsp`, `header-bidding`, `ecpm`, `reporting-discrepancy`, `privacy-sandbox`, `ad-fill-rate`, and `invalid-traffic` with the Freestar primer (both added 18:15 by another session, in `site/data/t/gaps-markets.js`). No IVT card was made; `invalid-traffic` is used in `see`.
- `psk-adtech` already says VAST 4.4 and 4.4.1 correctly (checked against the IAB pages); no fix needed. Nothing on the site explained VAST tracking events, SIMID, Open Measurement, VMAP, ad pods, server-side insertion, device ad IDs or how to test on TV devices. No card existed for VAST, SSAI, CTV, Roku, quartile, SIMID, VPAID, OMID, VMAP, mezzanine, app-ads.txt, OpenRTB or advertising ID.
- Capital: `changes` reads `pm-changes` and `chg-procore` (Procore permissions and Procore AI only) and has no terms; `pm-changes` already covers event to signature, time as well as cost, and the cost report. `pm-capital` reads the `pm-capital` section, which mentions checking retainage and stored materials. A `pm.js` key terms list defines schedule of values and G702 and G703 inside a section, without glossary cards. Reused in `see`: `change-order`, `change-event` (matches PCO), `retainage`, `back-charge`, `utilization` (the queue sense: share of capacity in use).
- Sheets: `controls` round `tech` already lists `changes` as More. `pm` round `skills` lists `pm-capital` and `changes` as Less ("First, if ...").
- Other drafts in the folder at the last validation (18:37): `commerce`, `crypto`, `public`, `tax`, `voice`. The validator reported no id or spelling clashes.

## Tags

Owner's rule, as corrected by the coordinator on 2026-12-23: when the round evidence is thin, More important if the posting names the topic, otherwise Less important. No Can skip tags.

| Item | Role | Tag | Evidence |
|---|---|---|---|
| VAST, events, SIMID, OM, VMAP | analyst | More | Testlio names connected TV and video tracking; card expects video event order |
| VAST, events, SIMID, OM, VMAP | support | More | OpenX names VAST, CTV integrations and video |
| VAST, events | data-ai | Less | FreeWheel names video ads only in its company paragraph |
| Pods, SSAI, device IDs | support | More | OpenX names OpenRTB and CTV integrations |
| Pods, SSAI, device IDs | analyst, data-ai | Less | Not named in Testlio's or FreeWheel's duties |
| Device ID table block | support | Less | Detail beyond what the posting names |
| app-ads.txt card | support, data-ai | Less | OpenX's posting does not name it (its card lists it as missing) |
| Testing on TV devices | analyst, support | More | Testlio names connected TV, Charles and a Chromecast; OpenX names Charles |
| Change documents, stored materials billing | pm | More | Holder postings name SCO, PCCO, COR and MEP manifest billing |
| Occupancy, desk ratios, move readiness | pm | More | Hilton names occupancy and utilization analysis and move readiness |
| GSA telework planning table block | pm | Less | Federal planning detail; Hilton does not name it |

Sheets proposed: `ind-ctv` in `support`/`tech` More (OpenX), `data-analyst`/`tech` More (Testlio), `data-eng`/`final` Less (only video ad employers); `changes` in `controls`/`tech` More (already More; new why names Holder's documents); `pm-capital` in `pm`/`skills` More (now Less), because Hilton names the workplace duties. The coordinator may keep Less if that sheet must also serve project manager jobs outside capital projects.

## Facts and sources (read 2026-12-23 unless noted)

VAST and related standards
- IAB Tech Lab VAST page (updated 2026-12-17), https://iabtechlab.com/standards/vast/ . VAST 4.4 published July 17, 2026; 4.4.1 on December 17, 2026 is a schema-only update (optional HTMLResource for inline SIMID HTML; responses still declare 4.4). Release notes: https://github.com/InteractiveAdvertisingBureau/vast/blob/master/VAST_4.x_release_notes.md (4.1 "2018"; 4.2 schema compliance August 1, 2019; 4.3 moved macros to GitHub).
- VAST 4.4 text, https://github.com/InteractiveAdvertisingBureau/VAST4.x/blob/main/4.4.md : all Impression URIs of the InLine and preceding Wrappers fire at the same time; about:blank is the placeholder the player should not call; quartiles are continuous play at normal speed; creativeView is "not to be confused with an impression"; players are only required to accept five Wrappers (error 302); errors 206 (break shortened), 401, 405, 407 (mezzanine still downloading), 901 (VPAID), 902 (InteractiveCreativeFile); SSAI stitchers send X-Device-IP and X-Device-User-Agent; IAB and MRC guidelines require client-initiated counting.
- VAST 4.1 summary in the 4.4 text: DAAST (audio) merged, ad request spec based on macros, loaded event, AdServingId, first steps to deprecate VPAID. VAST 4.2: SIMID support with error 902, multiple UniversalAdId, error 206.
- CTV Addendum 2024, https://github.com/InteractiveAdvertisingBureau/vast/blob/master/VAST_CTV_Addendum_2024.md : VAST 4.2 "released to support SIMID and deprecate VPAID".
- Macros, https://github.com/InteractiveAdvertisingBureau/vast/blob/master/VAST_4.x_macros.md . SIMID (page updated 2024-01-03), https://iabtechlab.com/standards/simid/ . Open Measurement (page updated 2026-11-10, a November 2026 release for CTV ad formats), https://iabtechlab.com/standards/open-measurement-sdk/ . VMAP 1.0.1, https://iabtechlab.com/standards/video-multiple-ad-playlist-vmap/ (the PDF link gave 404; the schema on GitHub was used).

OpenRTB pods, SSAI and device IDs
- OpenRTB 2.6, https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md : podid, podseq, slotinpod (replaces the deprecated `sequence`), poddur, maxseq, rqddurs (live TV; exclusive with min and max duration), mincpmpersec (floor per second for the dynamic part), poddedupe (provisional); imp.ssai 0 to 3; content.livestream 1 scheduled, 0 not scheduled such as VOD; bid.slotinpod means the bid is eligible only for that position.
- Implementation guide, https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/implementation.md : structured, dynamic and hybrid pods; the seller builds the final pod, may pick 0 to N of a buyer's bids and may mix buyers.
- AdCOM 1.0, https://github.com/InteractiveAdvertisingBureau/AdCOM/blob/main/AdCOM%20v1.0%20FINAL.md : slot position -1 last, 0 any, 1 first, 2 first or last; dedupe 1 adomain, 2 content category, 3 creative ID, 4 media file URL, 5 none; device type 3 connected TV.
- Google Ad Manager device IDs (undated), https://support.google.com/admanager/answer/6238701 : case-sensitive ID types (rida, afai, tvOS, tifa, lgudid, vida); Chromecast sends the casting device's ID.
- Roku ad requirements, https://developer.roku.com/dev/docs/ad-requirements : Roku's ad framework for all ads, beacons fired on the device even for SSAI, RIDA and the limit flag, a temporary ID for 30 days when tracking is limited.
- app-ads.txt, https://github.com/InteractiveAdvertisingBureau/Supply-Chain-Validation/blob/main/app-ads.txt.md : covers CTV app stores through the store listing's developer URL.

Testing on devices
- Roku developer setup, https://developer.roku.com/docs/developer-program/getting-started/developer-setup.md (remote sequence, rokudev user, one sideloaded app). Roku certification tests, https://developer.roku.com/dev/docs/cert-tests (ad framework debug output in the console). Roku capture page (updated about three months before), https://developer.roku.com/dev/docs/capturing-and-decrypting-ssl-packets : network capture (DD-WRT, Wireshark, Charles listed as optional); decrypting needs your own CA in the app and the server's private key. Roku pages blocked the fetch tool, so they were read with a browser user agent.
- Amazon ADB page (dated 2022-06-28), https://developer.amazon.com/docs/fire-tv/connecting-adb-to-device.html . Vega 2.0 post (2026-10-29), https://developer.amazon.com/apps-and-games/blogs/2026/10/vega-2-0-sdk-launch .
- Android network security config, https://developer.android.com/privacy-and-security/security-config : apps targeting Android 7 and later trust only system CAs by default; debug-overrides apply only to debuggable builds.
- Apple, https://developer.apple.com/documentation/xcode/enabling-developer-mode-on-a-device : "In tvOS, there's no Developer Mode"; pairing in Xcode's Device Hub shows Developer Settings. GlobalHTTPProxy, https://developer.apple.com/documentation/devicemanagement/globalhttpproxy : tvOS 9 and later, requires supervision.
- Google Cast remote debugger (undated), https://developers.google.com/cast/docs/debugging/remote_debugger : register device serial and app, chrome://inspect or port 9222. Cast ad breaks, https://developers.google.com/cast/docs/web_receiver/ad_breaks (read for background; not cited in the draft).
- Charles SSL certificates (version 5.2.4), https://www.charlesproxy.com/documentation/using-charles/ssl-certificates/ : Apple TV profile with proxy and certificate payloads; Android 7 opt-in.
- Testlio analytics testing, https://testlio.com/analytics-testing/ ; Testlio media case study (undated), https://testlio.com/customers/big-6-media-data-quality-testing/ (more than 20 apps on Roku, Apple TV and mobile).

Capital: change documents
- Holder postings (Greenhouse job API, read 2026-12-23): https://job-boards.greenhouse.io/holderconstruction/jobs/4320899009 (updated 2026-12-02), /4183583009 (updated 2026-12-07), /4320905009, /4469392009.
- Procore tiers FAQ, https://support.procore.com/faq/what-are-the-different-change-order-tiers : 1, 2 or 3 tiers per tool; 2 tiers default for prime contracts; 3 tiers "uncommon"; set before the first change order. Commitments tutorial, https://support.procore.com/products/online/user-guide/project-level/commitments/tutorials/configure-the-number-of-commitment-change-order-tiers : 1 tier default; may go from 2 to 3; never down without deleting all change orders.
- Change event FAQ, https://support.procore.com/faq/what-is-a-change-event (back charges, RFQs). Owner approval FAQ, https://support.procore.com/faq/at-what-tier-can-an-owner-approve-a-change-order (only with 2 or 3 tiers). CCO from PCCO tutorial, https://support.procore.com/products/online/user-guide/project-level/prime-contracts/tutorials/create-a-commitment-change-order-from-a-prime-contract-change-order (only for projects without the Change Events tool).

Capital: stored materials billing
- AIA G703 instructions, https://help.aiacontracts.com/hc/en-us/articles/1500009308302-instructions-g703-1992-continuation-sheet : columns C to I; payment does not reduce column F; incorporated stored items move to E; change orders usually listed separately. G702 instructions, https://help.aiacontracts.com/hc/en-us/articles/1500009308242-instructions-g702-1992-application-and-certificate-for-payment : the architect certifies and may certify less, initialing changed figures.
- FAR 52.232-5 (clause of May 2014; page at FAC 2026-01, effective 2026-03-13), https://www.acquisition.gov/far/52.232-5 : material on site may count; off-site material only if the contract specifically allows it and title is shown.
- Procore owner invoice, https://support.procore.com/products/online/user-guide/project-level/prime-contracts/tutorials/create-an-owner-invoice : Materials Presently Stored from subcontractor invoices; separate work and materials retainage.

Workplace
- GAO-26-108089 (2026-07-15), https://files.gao.gov/reports/GAO-26-108089/index.html : USE IT Act (January 2025) capacity at 150 usable square feet per person, utilization as average daily occupancy over capacity, the 60 percent threshold for 2 years, occupancy reported every two weeks, badge and timecard data and their limits.
- GSA "Our approach to occupancy" slides (undated), https://www.gsa.gov/system/files/our-approach-to-occupancy.pdf : utilization rate versus occupancy, mobility factor table, card swipe data. The PDF needed a text converter.
- Fairfax County, https://www.fairfaxcounty.gov/topics/commercial-business-locations-occupying-commercial-space : each commercial tenant needs a Non-Residential Use Permit before occupying space; not transferable; ends when the tenant leaves.
- Hilton posting: https://efet.fa.us2.oraclecloud.com/hcmUI/CandidateExperience/en/sites/CX_1/job/235031 (read in the saved copy in `career-data/jds/`).

## Not confirmed, or seen only second hand

- VAST 4.1 date: the release notes say 2018; the IAB VAST page's timeline lists 4.1 as August 2017 while its text says November 2018. The draft says 2018.
- "MEP manifest billing": one web search found no public definition. The draft explains stored materials billing and gives the questions to ask Holder.
- Procore's advice to use 2 tiers unless billing needs one combined monthly change order: seen on the fetched FAQ for the Client Contracts and Funding tools; for Prime Contracts only in a search summary.
- AIA G702-1992 lines 5a and 5b (retainage on work and on stored material): seen only through a search summary of AIA's PDF preview.
- GAO-23-106200 (agencies measured attendance with badge swipes, network logins, self-reports or guards): through a search summary.
- Fairfax: a search summary says the Non-RUP serves as the certificate of occupancy; the page itself calls it a use and occupancy permit. The question uses a new tenant, where the page is clear.
- Roku and proxies: Roku's page lists Charles as optional without steps, and a 2026 Roku forum recap (not primary) says a device cannot be pointed at a proxy. The draft claims no Charles setup for Roku.
- Apple names Xcode's device window "Device Hub" in its current docs; older Xcode versions call it Devices and Simulators.
- Procore Helix is named only to contrast it with Holder's HELIX; no launch date is given.
- Undated pages: Google Ad Manager device IDs, Cast remote debugger, GSA slides, Fairfax page, Testlio case study.

## Left out, and why

- Freestar: no video or CTV in its posting or card.
- Analytics tagging in general, Charles Proxy setup in depth, media analytics platforms: other writers' topics. The TV sections name them in one line.
- Samsung Tizen and LG webOS developer modes: no open application names them; only their ad ID types appear.
- Full VAST error code and macro lists: memorized trivia; only codes that settle a diagnosis appear.
- CTV Ad Portfolio formats (pause, screensaver, menu) in depth: one table row; no posting names them.
- `schain` and sellers.json in depth: still missing (OpenX card item); not part of these two topics.
- Holder's HELIX features: no public documentation beyond an app listing.
- Fire TV device proxy settings: Amazon's pages read do not describe one.
- IFMA's page on peak and average utilization: blocked (HTTP 403).
- Hilton headquarters headcount figures: secondary coverage only.
- No staff names, interview questions copied from anyone, or personal details are in the draft or these notes.
