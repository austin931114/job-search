# OpenX, Support Engineer II (tracker #48): interview research notes

Researched 2026-12-23 for the card `openx-support-engineer-ii.md`. The role: Support Engineer II, Lever posting 7d625db5-f42d-44ed-94c3-f345b7affed4, team Technology Operations, "US - Remote", base $89,000 to $105,000 plus bonus and equity, created 2026-12-16, applied 2026-12-18 ([report 048](../../career-data/reports/048-openx-2026-12-18.md), legitimacy High Confidence). The application stated a base target of $100,000 and answered the required ad tech question honestly (no ad tech work yet) ([application draft 048](../../career-data/application-drafts/048-openx-2026-12-18.md); [job search report 2026-12-18](../job-search-2026-12-18/REPORT.md)). Keep the salary answer consistent in the recruiter screen.

Limits of this run, read first: the web search budget shared by every researcher in this run (200 searches) was used up before OpenX research began, so no web search at all was possible for OpenX. That means no Glassdoor, Indeed, Reddit, LeetCode Discuss or 1point3acres search, and no news search. Every page below was opened directly by its URL: OpenX's careers, leadership and newsroom pages, two OpenX press releases, the OpenX homepage, the public Lever postings API, the navigation of docs.openx.com, Blind's OpenX page, two PPC Land articles, three IAB Tech Lab pages, the OpenRTB 2.6 specification on GitHub, and two Prebid.org pages. The docs.openx.com articles themselves redirect to an OpenX sign-in, so only their titles and links were read. A follow-up run with search is needed for candidate reports.

## 1. Interview steps in order, number of rounds, time to offer

### Takeaway
Process in one line: no candidate report of an OpenX support interview could be reached, and OpenX publishes no steps; the best guess is a recruiter screen (support years, ad tech, salary), a hiring manager talk in Technology Operations, one or two technical rounds (SQL and a reporting discrepancy, HTTP and browser debugging, maybe reading JavaScript or a Prebid setup), possibly a written partner email or mock partner call, then a final with a senior leader: about 4 to 5 conversations, time to offer unknown. Intel is sparse: treat every step as an inference to confirm with the recruiter.

### Cited Findings
- OpenX's careers page lists no hiring steps. It says OpenX "will not extend job offers without conducting an interview with you" and "will never ask you for money as part of the recruitment or onboarding process", and warns that it "is aware of scams involving our recruiting and hiring process" (as of 2026-12-23). [OpenX careers](https://www.openx.com/company/careers/)
- The Lever application form had a required free-text question, "Please describe your experience in programmatic media or adtech", and a required base salary target question; the public form showed no demographic survey and no legal disclosure question, and it ended with an hCaptcha (as of 2026-12-18). [Application draft 048](../../career-data/application-drafts/048-openx-2026-12-18.md)
- The posting says nothing about the interview format; it names the team (Technology Operations), the duties, the requirements and the pay (as of 2026-12-18). [Report 048, archived JD](../../career-data/reports/048-openx-2026-12-18.md)
- Blind's OpenX page lists no interview threads; its newest discussion post is dated 2025-12-30, and it shows 9 reviews (as of 2026-12-23). Blind's "openx interview" post search returns OpenAI posts, not OpenX ones. [Blind, OpenX](https://www.teamblind.com/company/OpenX/); [Blind post search](https://www.teamblind.com/company/OpenX/posts/openx-interview)
- An earlier repository study found 0 OpenX support interview reports, only engineering ones, and a later study could not search OpenX candidate reports at all because the search budget ran out then too (notes dated 2026-12-22 and 2026-12-23). [Support infra web and API note](../Support%20infra%20prep%20verification/web-api.md); [Online assessments note, F to O](../Online%20assessments%20and%20screening%20tests/employers-f-to-o.md)
- The support interview archetype, from this repository's count of 15 support interview accounts at 7 companies (mostly India, 2020 to 2024): a round about the person in 14, networking in 11, the resume or projects in 10, Linux or operating systems in 10, "why support" in 9, a multiple-choice test first in 9, a troubleshooting scenario in 8, databases or SQL in 6, how to treat a customer in 6, the interviewer playing the customer in 4, a small coding task in 4, and questions that went deeper until the candidate could not answer in 3 (note dated 2026-12-22). [Research note 29](../../research/29-support-interview-experiences-2026-12-22.md)

### Inferences
- Likely order: (1) recruiter screen; (2) hiring manager from Support Engineering; (3) one or two technical rounds with support engineers or solutions architects; (4) possibly a written exercise (a partner email) or a mock troubleshooting call, since the JD stresses both; (5) a final with a senior leader in Technology Operations or Commercial Operations. All remote, since the seat is "US - Remote".
- The leader above this team is being hired now (the Global Head of Customer Success Engineering posting was created 2026-10-29; see section 5), so the loop may include a new leader or an interim one.
- Time to offer: no data. Ask the recruiter for the steps and the timeline in the first call.

### Gaps
- No OpenX interview report of any role and any year was reachable in this run.
- Whether there is an online test, a take-home, a SQL exercise or a live browser exercise is unknown.

## 2. What each round tests

### Takeaway
No candidate reports either way, so the test areas come from the JD and from the posting for the team's new leader: owning the case queue, SQL reporting and discrepancy analysis, HTTP, JSON and browser debugging (including reading and editing JavaScript), ad tech basics (RTB, header bidding, deal IDs, ad quality), partner emails and calls, and building tools and dashboards with AI whose output you check. The leader posting adds what the team is being pushed toward: proactive monitoring, root-cause fixes, discrepancy and reporting tools, and incident response for revenue-impacting issues.

### Cited Findings
- Duties in the JD: "Own the case queue ... assignment, triage, reproduction, diagnosis, and resolution"; post-implementation support for "the OpenX Exchange, DSP Connection, and OpenAudience platform across web, mobile, video, and CTV"; "Write partner-facing emails with minimal review and run partner troubleshooting calls with limited support"; "write SQL queries and scripts that answer reporting needs"; "Analyze data to resolve reporting discrepancies"; "Create tools, automations and dashboards"; knowledge base articles; process improvement. "You will be measured on meeting or exceeding defined SLAs and KPIs while keeping customer satisfaction and retention high" (as of 2026-12-18). [Report 048, archived JD](../../career-data/reports/048-openx-2026-12-18.md)
- Requirements in the JD: "3-5 years of technical support, support engineering, or technical operations experience"; "2+ years in a customer-facing role"; "Working knowledge of programmatic advertising" (RTB basics, header bidding, deal IDs, ad quality); JavaScript, Python or similar; SQL "against MySQL or another relational database"; "Able to read, debug, and edit JavaScript, including DOM manipulation"; HTTP response codes, JSON, HTML, CSS, web servers; prompts that "never deliver AI slop to our code base or to customers"; reproducing issues with "Browser developer tools", "Proxy tools such as Charles" and "Log analysis"; SQL, spreadsheets and Looker Studio; Unix command line; Salesforce, Jira and Confluence. Nice to have: SSP, DSP or exchange experience; OpenRTB, Prebid, VAST and CTV; GCP BigQuery, Logs Explorer and Cloud Storage; TCP/IP; REST APIs, XML, PHP, shell scripting; AI tools for troubleshooting (as of 2026-12-18). [Report 048, archived JD](../../career-data/reports/048-openx-2026-12-18.md)
- The posting for the team's leader, Global Head of Customer Success Engineering (Technology Operations, US remote, created 2026-10-29): "Lead the Solutions Architects, Support Engineering, and Deal Operations organizations across global regions"; "The role will report directly to the VP, Commercial Operations"; "Define how success is measured, including net revenue and cloud cost"; "Push automation and AI to monitoring, troubleshooting, and operational speed"; "make sure recurring issues get fixed at the root"; "Build proactive monitoring and alerting for integration health, traffic, and revenue"; "Identify core gaps in our exchange, such as data ingestion, signal handling, discrepancy and reporting tools"; "Own incident response for revenue-impacting issues: coordinate teams, communicate with partners" (as of 2026-12-23). [Lever postings API, OpenX](https://api.lever.co/v0/postings/openx?mode=json); [Lever posting page](https://jobs.lever.co/openx/a7aac3e0-a41f-4388-a4cb-680bf8a5eab3)
- OpenX's partner docs, from the public navigation: for publishers, Prebid.js adapters for web and video, OpenRTB server-to-server integrations, OpenX VAST tags, inventory, ad quality, traffic quality, ads.txt, app-ads.txt, the SupplyChain object, private marketplace packages and deals with a "Troubleshooting Deals" page, about 15 targeting pages, the Reporting UI and the Reporting API; for DSP partners, Traffic Shaper, an OpenRTB API object reference, the Platform API, programmatic direct deals and "Adopting Ads.txt"; OpenXBuild APIs (Real-Time Bidstream, Identity Resolution, Auction Insights); OpenXSelect with a GraphQL API; and an MCP Server section with a "Troubleshoot a Deal" skill. Article pages redirect to an OpenX sign-in (as of 2026-12-23). [OpenX docs](https://docs.openx.com/)
- The support archetype counts are in section 1 (networking 11 of 15, Linux 10, a troubleshooting scenario 8, databases or SQL 6, the interviewer as the customer 4) (as of 2026-12-22). [Research note 29](../../research/29-support-interview-experiences-2026-12-22.md)

### Inferences
Round by round. Every likely question below is [inferred from JD] unless marked.
- **Recruiter screen** (`recruiter-screen`): how many years of support you have (the JD asks 3 to 5; you have none in a support title); your customer-facing years; what you know about programmatic advertising (the form asked); the base target (you already said $100,000); working hours across time zones; why OpenX and why support.
- **Hiring manager** (`hiring-manager`): how you run a queue against SLAs; a hard case taken from first report to root cause; a tool you built that cut resolution time; how you use AI and check its output; a partner you had to tell "no".
- **Technical round or rounds** (`peer-tech`):
  - "A publisher's report shows 15% fewer impressions than their ad server. Walk me through it." Then SQL on an impressions table: group by day, ad unit and demand partner; time zones; filtered traffic.
  - "A deal is not delivering. What do you check?" Deal ID set up in the buyer's DSP, the deal floor against the bids, targeting, allowed buyer seats, ad quality blocks.
  - "A page returns 204s and timeouts from the exchange." HTTP status codes in the browser network tab; bid timeouts; a Prebid config.
  - Read a short JavaScript snippet or ad tag and find the bug (the JD asks for DOM editing).
- **Written exercise or mock call** (`panel-mixed`): a partner email in a fixed shape (what we saw, what we checked, what we changed, what comes next); a call with a frustrated publisher during a revenue-impacting issue.
- **Final** (`panel-mixed` or `hiring-manager`): the five values and three traits in section 4; ownership and learning speed in a new domain.
- **The candidate's angle** (from report 048): the lost-rows fix (40 rows read to all 301) as reproduce-then-fix; the Great Expectations checks that cut validation time 50% as discrepancy work; the GPT support classifier (90% less processing time) and the support chatbot as support tooling; the deterministic engine behind the LLM agent as "AI that is checked".

### Gaps
- No source shows which of these areas OpenX actually tests, or how deep. Keep every JD topic on the study list.

## 3. Product knowledge the rounds expect (a short ad tech primer)

### Takeaway
OpenX is an independent supply side platform (SSP) that calls itself "The Intelligent SSP": publishers' ad impressions are auctioned in real time to buyers through its exchange. As of December 2026 its homepage names OpenXExchange, OpenXSelect (curation and deals), OpenXControl (yield) and OpenXBuild (APIs). Partners plug in through Prebid.js header bidding, OpenRTB server-to-server calls and VAST tags for video and CTV. The words to know: bid request and bid response, tmax (the time limit), first price, PMP and deal ID, win, billing and loss notices, the no-bid answer (HTTP 204), blocked categories and advertisers (bcat, badv), the supply chain object (schain), ads.txt and sellers.json, and VAST.

### Cited Findings
- OpenX's homepage tagline is "The Intelligent SSP" and its products are OpenXSelect ("curation, supply-side targeting, and deal creation"), OpenXBuild ("a software suite for building advertising solutions"), OpenXControl ("a yield and monetization platform") and OpenXExchange ("a real-time marketplace for inventory and automated ad buying"); the homepage does not mention OpenAudience or DSP Connection, which the JD names (as of 2026-12-23). [OpenX homepage](https://www.openx.com/)
- The November 2026 release describes OpenX as one of the largest SSPs globally, with "the industry's only fully cloud-based infrastructure" and AI capabilities across all formats, "including CTV", and cites "15 consecutive quarters of year-over-year revenue growth" (company claims, as of 2026-11-02). [OpenX press release, CEO appointment](https://www.openx.com/press-releases/openx-appoints-robert-horler-as-chief-executive-officer-to-lead-the-intelligent-ssps-next-phase-of-growth/)
- Scale and launches per PPC Land: "more than 200,000 premium publisher domains and over 100,000 advertisers"; a "100% cloud-based technology stack"; OpenXSelect launched 2025-07-16; automated partner discounts in September 2025 with more than 80 integrated partners; a Polk Automotive data integration in August 2025; Amazon Ads' Dynamic Traffic Engine integrated in December 2025; OpenXBuild launched 2026-01-06, with early tests claiming a 70% lower cost per conversion (company-reported figures, as of 2026-02-09). [PPC Land, CEO article](https://ppc.land/openx-names-matt-sattel-ceo-after-john-gentrys-death-from-cancer/)
- PPC Land's company explainer (undated; its latest status line is "As of August 2026") adds the rebrand to "The Intelligent SSP" on 2026-04-13, OpenX IQ (described as a machine learning layer across curation and decisioning) on 2026-06-23, attention targeting with TVision on 2026-03-11, and a five-year, $110 million Google Cloud agreement announced in January 2019 (older fact, still the basis of the cloud claim) (as of 2026-08). [PPC Land, explaining OpenX](https://ppc.land/explaining-openx/)
- CTV in late 2026: a head-to-head test run by an agency through OpenXSelect claims a 47% lower cost per acquisition with attention targeting (company claim, as of 2026-11-19) [OpenX press release, attention targeting](https://www.openx.com/press-releases/openx-attention-targeting-cuts-ctv-cost-per-acquisition-47-in-head-to-head-test/); a Samba TV partnership for reach beyond linear TV was announced 2026-11-23 (title only) [OpenX newsroom](https://www.openx.com/news-press/).
- RTB, in IAB Tech Lab's words: "Real-time Bidding (RTB) is a way transacting media that allows an individual ad impression to be put up for bid in real-time", "a programmatic on-the-spot auction". OpenRTB 2.6 (November 2022) "includes features to support CTV buying and selling" and ad pods; OpenRTB 3.0 came out in April 2022; OpenRTB 2.2 brought "Exhaustive Deal ID support for Private Marketplaces" (the page is marked last updated 2024-01-23 and says the version history is now maintained on GitHub) (as of 2026-12-23). [IAB Tech Lab, OpenRTB](https://iabtechlab.com/standards/openrtb/)
- The OpenRTB 2.6 specification (as of 2026-12-23): "bid requests are broadcast to bidders, responses are evaluated under prevailing auction rules"; "The winning bidder is notified of the auction win via a win notice"; "the billing notice indicates that spend should actually be applied"; a loss notice tells the bidder "the reason their bid did not win"; a deal is "A pre-arranged agreement between a Publisher and a Seat to purchase impressions under certain terms"; `tmax` is the "Maximum time in milliseconds the exchange allows for bids to be received"; `at` is the auction type, "1 = First Price, 2 = Second Price Plus"; `bcat` lists "Blocked advertiser categories" and `badv` blocks advertisers "by their domains"; in the Pmp object, `private_auction` 1 means "bids are restricted to the deals specified"; a Deal has an `id`, a `bidfloor` ("Minimum bid for this impression expressed in CPM") and `wseat` ("Allowed list of buyer seats"); the Source object carries `schain`, the supply chain; calls with no content in answer to valid requests return HTTP 204, and an empty bid response is "one option for indicating no-bid". [OpenRTB 2.6, GitHub](https://github.com/InteractiveAdvertisingBureau/openrtb2.x/blob/main/2.6.md)
- Header bidding, in Prebid's words: Prebid.js is "a header bidding library" that collects bids before the ad server runs, and the ad server makes the final decision; "Bid adapter modules are used to communicate with the bidders"; bidders are called "concurrently ... within the set timeout", and late bidders are left out; Prebid Server is "a server-side solution to header bidding" (page copyright 2026). [Prebid.org, introduction](https://docs.prebid.org/overview/intro.html)
- The OpenX Prebid adapter: bidder code `openx`; a legacy adapter (`openxBidAdapter`) and a newer one (`openxOrtbBidAdapter`), only one per build; required parameters `unit` (the OpenX ad unit ID) and `delDomain` (the OpenX delivery domain); banner, video and native; Prebid Server supported but it "requires the client side Prebid.js adapter"; schain supported; IAB GVL ID 69 for GDPR; iframe user syncing strongly recommended (page copyright 2026). [Prebid.org, OpenX adapter](https://docs.prebid.org/dev-docs/bidders/openx.html)
- ads.txt, in IAB Tech Lab's words: "Authorized Digital Sellers", a way for publishers to "publicly declare the companies they authorize to sell their digital inventory"; app-ads.txt extends it to apps and CTV app stores; ads.txt 1.1 (August 2022) "Adds OWNERDOMAIN and MANAGERDOMAIN variables"; the sellers.json specification has moved to GitHub (page last updated 2026-09-14). [IAB Tech Lab, ads.txt](https://iabtechlab.com/ads-txt/)
- VAST, in IAB Tech Lab's words: a "universal XML schema for serving ads to digital video players"; "VAST 4.4.1 is now available"; SIMID is "the replacement for VPAID for interactive use cases" and VPAID is deprecated; VAST 4 separated "media files from verification and interactive code" and added a mezzanine file for server-side ad insertion; a "VAST CTV Addendum 2024" exists (page last updated 2026-12-17). [IAB Tech Lab, VAST](https://iabtechlab.com/standards/vast/)

### Inferences
- How the primer maps to tickets (study guide, not sourced facts):
  - **Discrepancy:** agree on the metric and the time zone first, then compare by day, ad unit and demand partner, then look for filtered or invalid traffic, timeouts and counting points (OpenX counts at one point in the flow, the ad server at another).
  - **Deal not delivering:** the deal ID is not set up or not targeted in the buyer's DSP; the deal `bidfloor` is above what buyers bid; the buyer seat is not in `wseat`; targeting or ad quality blocks (`bcat`, `badv`) remove the impression; `private_auction` limits who can bid.
  - **Low fill or timeouts:** the Prebid timeout or `tmax` is too short; 204 no-bids; a wrong `delDomain` or `unit` in the adapter config.
  - **Buyers skipping inventory:** a missing or wrong ads.txt or app-ads.txt line, or an incomplete supply chain.
  - **CTV video errors:** a VAST tag that returns no media file the player can use, or interactive code a CTV player cannot run.
- OpenX's own docs gate their troubleshooting pages behind a partner sign-in, so a candidate cannot read OpenX's exact checklists before the interview. Say that the primer comes from public standards.

### Gaps
- How OpenX reporting defines an impression, a request and fill: the docs are behind a sign-in.
- The ads.txt line fields (domain, account ID, DIRECT or RESELLER, certification authority ID) and VAST error codes were not read from a specification in this run.
- What "DSP Connection" and "OpenAudience" are called today: the JD names them, the December 2026 homepage does not.

## 4. Stated values and the behavioral round

### Takeaway
OpenX's careers page names five values: We Are One, We Are Customer Centric, OpenX Is Ours, We Are an Open Book, and We Evolve Fast (names checked 2026-12-23). The JD gives their full text plus three traits: Humble, Driven and Smart. No report says how the behavioral round is run, so prepare one short story per value and per trait.

### Cited Findings
- The careers page lists the five values by name, with headings "Curiosity Fuels Us. Collaboration Defines Us" and "Build What's Next, Together", and says OpenX people "think critically, collaborate openly, and care about real outcomes"; it shows a "Best Places to Work 2026" badge (as of 2026-12-23). [OpenX careers](https://www.openx.com/company/careers/)
- The JD's full value text (as of 2026-12-18; [Report 048, archived JD](../../career-data/reports/048-openx-2026-12-18.md)):
  - "WE ARE ONE": "We are one team. There are no exceptions."
  - "WE ARE CUSTOMER CENTRIC": "We manage our customers' expectations clearly and honestly."
  - "OPENX IS OURS": "We are not interested in just "doing our jobs"; we take ownership to drive results".
  - "WE ARE AN OPEN BOOK": "We are eager to teach and share what we know with others".
  - "WE EVOLVE FAST": "We take responsible risks and own and learn from our mistakes."
- The JD's three traits (as of 2026-12-18; same source): "HUMBLE" ("put the team's success above their own, share credit generously"); "DRIVEN" ("As proactive problem-solvers, they take initiative without needing external motivation"); "SMART" ("interpersonally intelligent, good communicators, and exemplify sound judgment").
- Employee ratings on Blind: 3.3 overall from 9 reviews; work-life balance 4.6, culture 3.9, compensation and benefits 3.0, management 2.9, career growth 2.8 (as of 2026-12-23). [Blind, OpenX](https://www.teamblind.com/company/OpenX/)

### Inferences
- Story map for the candidate: We Are One, a cross-team fix (the team-lead and pull-request review work); We Are Customer Centric, telling a stakeholder plainly what was and was not possible; OpenX Is Ours, owning the lost-rows bug nobody assigned; We Are an Open Book, teaching others (open-source reviews) and saying openly that ad tech is new to you; We Evolve Fast, a mistake you learned from and the check you added after it (the data quality checks).
- Humble and Smart are judged in how you talk: credit the team, admit gaps, and explain a technical cause in plain words.

### Gaps
- No source describes a values interview, its interviewer or its scoring.
- The careers page does not date its values; the JD text was read on 2026-12-18.

## 5. Company facts, news 2025 to 2026, and the team

### Takeaway
OpenX is a private, independent SSP with a New York dateline whose CEO seat changed hands three times in 2026: CEO John Gentry died in January 2026, Matt Sattel was named CEO on 2026-02-05 and left by mid-2026 (one secondary source), general counsel Joshua Metzger served as interim CEO, and Robert Horler was appointed CEO on 2026-11-02. A new EVP, People started in December 2026. OpenX sued Google over ad tech in August 2025. It claims 15 straight quarters of year-over-year revenue growth. This role sits in Technology Operations, whose new Global Head of Customer Success Engineering (being hired since 2026-10-29) will lead Solutions Architects, Support Engineering and Deal Operations and report to the VP, Commercial Operations.

### Cited Findings
- John Gentry, CEO since 2020 and at OpenX since 2012, died on 2026-01-15 at 58; the board named Matt Sattel CEO on 2026-02-05; Sattel had been president since November 2025 and chief revenue officer from August 2024; Tim Cadogan is board chairman (as of 2026-02-09). [PPC Land, CEO article](https://ppc.land/openx-names-matt-sattel-ceo-after-john-gentrys-death-from-cancer/)
- PPC Land's explainer says Sattel left by 2026-06-30 and that general counsel Joshua Metzger became interim CEO, and that "As of August 2026" the search for a permanent chief executive continued; it gives 14 or 15 January for Gentry's death (as of 2026-08). [PPC Land, explaining OpenX](https://ppc.land/explaining-openx/)
- OpenX's release dated 2026-11-02 says "Horler assumes the role of Chief Executive from Joshua Metzger, who served as interim CEO" and who stays Chief Legal Officer. Horler founded and sold the agency Diffiniti, was CEO of Dentsu Aegis Network across the US and Northern Europe, was CEO and then a board member at the creator agency Whalar (later acquired by Accenture), and held publisher-side roles at the Financial Times and News Corp. Co-founder and Chairman Tim Cadogan is quoted. [OpenX press release, CEO appointment](https://www.openx.com/press-releases/openx-appoints-robert-horler-as-chief-executive-officer-to-lead-the-intelligent-ssps-next-phase-of-growth/)
- OpenX's leadership page lists Rob Horler as Chief Executive Officer and Joshua Metzger as Chief Legal Officer, with a CTO, a CFO and other leaders, and carries an "In Memoriam" entry for John Gentry; no one on it holds a technology operations, customer success engineering or support title, and Matt Sattel is not on the current list (as of 2026-12-23). [OpenX leadership](https://www.openx.com/company/leadership/)
- The newsroom's latest press releases: a new Executive Vice President, People (2026-12-07), the Samba partnership (2026-11-23), the attention targeting test (2026-11-19) and the CEO appointment (2026-11-02) (as of 2026-12-23). [OpenX newsroom](https://www.openx.com/news-press/)
- Google lawsuit: OpenX filed a follow-on antitrust suit against Google on 2025-08-04 in the Eastern District of Virginia (Case No. 1:25-cv-01282), after Judge Brinkema's 2025-04-17 liability ruling; PubMatic, Magnite, Index Exchange and others filed similar claims; the remedies stage in Virginia was unresolved (as of 2026-08; one secondary source, not checked against the court docket). [PPC Land, explaining OpenX](https://ppc.land/explaining-openx/)
- Privacy history: an FTC settlement on 2021-12-15 over children's data and location data imposed a $7.5 million penalty, $2 million of it payable (older source, 2021, kept because it explains why OpenX has a Chief Privacy Officer and strict privacy signals) (as of 2026-08). [PPC Land, explaining OpenX](https://ppc.land/explaining-openx/)
- Layoffs: two rounds from October 2018 to March 2019 cut 210 employees, nearly half the staff, when OpenX left the ad server business (older events, still the last reported layoffs) [PPC Land, CEO article](https://ppc.land/openx-names-matt-sattel-ceo-after-john-gentrys-death-from-cancer/); the explainer instead gives about 100 layoffs for the ad server shutdown and says sources conflict on the date [PPC Land, explaining OpenX](https://ppc.land/explaining-openx/). Report 048 found no 2025 or 2026 layoff report and cites Revelio Labs for a 38% drop in OpenX postings in 2026 (as of 2026-12-18) [Report 048](../../career-data/reports/048-openx-2026-12-18.md). This run could not search for newer layoff news.
- Sustainability: CarbonNeutral certification and a Science Based Targets initiative net-zero verification (as of 2026-02-09). [PPC Land, CEO article](https://ppc.land/openx-names-matt-sattel-ceo-after-john-gentrys-death-from-cancer/)
- Open roles on Lever include, besides this one, the Global Head of Customer Success Engineering (Technology Operations, US remote, created 2026-10-29), account managers in Pub Development and Buyer Development, a Communications Manager, a temporary accounting role, and Python engineering roles in Krakow (as of 2026-12-23). [Lever postings API, OpenX](https://api.lever.co/v0/postings/openx?mode=json)
- The team, in the JD's words: "You will join a global support team and work closely with QA, Product, Engineering, Sales, Solutions Architects, and Account Management. Stakeholders sit across several offices and time zones" (as of 2026-12-23). [Lever postings API, OpenX](https://api.lever.co/v0/postings/openx?mode=json)
- The team's leadership seat: the Global Head of Customer Success Engineering will "Lead the Solutions Architects, Support Engineering, and Deal Operations organizations across global regions" and "report directly to the VP, Commercial Operations" (as of 2026-12-23). [Lever posting page](https://jobs.lever.co/openx/a7aac3e0-a41f-4388-a4cb-680bf8a5eab3)

### Inferences
- The support team sits on the commercial side (Commercial Operations), not under the CTO, and its leader is measured on net revenue and cloud cost. Expect support work to be framed as protecting partner revenue.
- Four people in the CEO seat in one year (counting the interim) and a new Global Head mean priorities may shift in 2027; a good question to ask, and a reason to show you handle change well (We Evolve Fast).

### Gaps
- Revenue and headcount are not published by OpenX. Report 048 calls it a VC-backed private company with roughly 400 to 600 employees by outside estimates that disagree (medium confidence, as of 2026-12-18). [Report 048](../../career-data/reports/048-openx-2026-12-18.md)
- The exact date Sattel left and the reason are not confirmed by OpenX.
- The current status of the Google case was not checked (no search).

## 6. Five questions to ask

### Takeaway
Ask how the team is measured under its new leader, which discrepancy and reporting tools exist, what the ticket mix looks like after the 2025 and 2026 launches, what hours and incident duty the US seat carries, and how support uses AI without letting unchecked answers reach partners.

### Cited Findings
1. "The posting for the new Global Head of Customer Success Engineering says success will be measured by net revenue and cloud cost. How is Support Engineering measured today, and do you expect that to change?" Rests on: [Lever posting page](https://jobs.lever.co/openx/a7aac3e0-a41f-4388-a4cb-680bf8a5eab3) (as of 2026-12-23).
2. "That posting also names gaps in discrepancy and reporting tools. What do support engineers use today to investigate a discrepancy (BigQuery, Looker Studio, internal tools), and what would you want built first?" Rests on: the same posting and the JD's Looker Studio and BigQuery lines (as of 2026-12-23). [Lever postings API, OpenX](https://api.lever.co/v0/postings/openx?mode=json)
3. "How does the queue split between publisher integrations (Prebid, server-to-server OpenRTB, VAST and CTV) and buyer or curation work (OpenXSelect deals)? Have OpenXBuild and OpenX IQ brought new kinds of tickets?" Rests on: the docs navigation [OpenX docs](https://docs.openx.com/) and the launch dates [PPC Land, explaining OpenX](https://ppc.land/explaining-openx/) (as of 2026-12-23).
4. "The team spans several offices and time zones. What hours does the US remote engineer keep, and is there weekend or incident duty for revenue-impacting issues?" [inferred from JD] Rests on: the JD's time zone line and the leader posting's incident response duty (as of 2026-12-23). [Lever postings API, OpenX](https://api.lever.co/v0/postings/openx?mode=json)
5. "The docs now include an MCP server with a Troubleshoot a Deal skill, and the JD warns against AI slop. How does the team use AI today, and how are AI-written answers checked before they reach a partner?" [inferred from JD] Rests on: [OpenX docs](https://docs.openx.com/) (as of 2026-12-23).
- Spare: "With a new CEO since November 2026, what changes for Technology Operations next year?" Rests on: [OpenX press release, CEO appointment](https://www.openx.com/press-releases/openx-appoints-robert-horler-as-chief-executive-officer-to-lead-the-intelligent-ssps-next-phase-of-growth/).

### Inferences
- Questions 1 and 4 suit the hiring manager or recruiter; 2 and 3 suit a support engineer or solutions architect; 5 and the spare suit a senior leader.

### Gaps
- None of these questions comes from a candidate report.

## 7. Site subject ids for this job, and topics the site lacks

### Takeaway
Study first: discrepancies (`reconcile`), SQL (`sql`), the browser's network and console tabs (`browser`), HTTP (`http`), a failing API call (`api-fault`), written partner updates (`writing`, `reply`), the support rounds (`rounds-support`) and the troubleshooting method (`method`). The site has no ad tech at all and no JavaScript or DOM debugging, proxy tools or Looker Studio.

### Cited Findings
- A read-only search of `site/data/` on 2026-12-23 found no file that mentions Prebid, OpenRTB, header bidding, real-time bidding, sellers.json, ads.txt or a VAST tag, and none that mentions Charles, Fiddler, mitmproxy or Looker Studio. (Local check, 2026-12-23; repository folder `site/data/`.)
- The site's "DOM" matches all mean digital optical monitoring (an optic's light readings), not the JavaScript document object model. (Local check, 2026-12-23; `site/data/t/rack.js`, `site/data/q/rack.js`, `site/data/q/linuxnet.js`, `site/data/guide/dc-tech.js`, `site/data/scen/mc.js`.)
- The `browser` subject promises: "Explain a CORS error, and find a fault with the network and console tabs"; `reconcile`: "Agree on the meaning first, compare row by row, and put a figure on every cause"; `code-read`: "Read an error from the right end, and find the bug in twenty lines" (as of 2026-12-23). [site/data/subjects.js](../../site/data/subjects.js)
- BigQuery appears in 15 site files, mostly on the data and BI side (for example `t/sql.js`, `guide/analyst.js`). (Local check, 2026-12-23.)

### Inferences
- **More important**
  - `reconcile` (When two numbers disagree): the JD's "Investigate discrepancies" duty.
  - `sql` (SQL): "write SQL queries and scripts that answer reporting needs".
  - `browser` (The browser: cookies, CORS and developer tools): "Browser developer tools".
  - `http` (HTTP: methods, headers and status codes): "HTTP, including response codes and what they mean".
  - `api-fault` (An API call fails, or is slow): timeouts and failing bid calls.
  - `writing` (Written answers and ticket exercises) and `reply` (First reply, updates and handover): "partner-facing emails with minimal review".
  - `rounds-support` (Support interviews, round by round) and `method` (How to search for a fault, out loud).
  - `roleplay` (The interviewer plays the customer): "run partner troubleshooting calls".
- **Less important**
  - `code-read` (Read and repair code you did not write): reading JavaScript you did not write.
  - `api` (APIs: pages, limits, retries and webhooks): the Reporting API and OpenXBuild APIs.
  - `scripts` (Log files and small scripts) and `linux-short` (Linux in short): "Log analysis" and "Unix command-line basics".
  - `ai-tools` (AI tools, in the interview and at work): the JD's AI line.
  - `dash` (Improve a dashboard) and `quality` (Data quality): "tools, automations and dashboards".
  - `net-short`, `tcp`, `dns`, `tls`: "TCP/IP and basic networking" is a nice-to-have, and networking came up in 11 of 15 support accounts (research note 29).
  - `incident` (Lead an incident) and `angry` (Angry customers, and saying no): revenue-impacting issues.
  - `warehouse` (Warehouses: speed and cost): BigQuery cost, since the leader is measured on cloud cost.
  - `explain`, `stories`, `why`, `recruiter`, `questions`, `offer`, `limit`, `project`.
  - `code-puzzle` (Algorithm puzzles and small functions): no reports either way for OpenX; the JD asks only that you "write, read, and modify scripts", so a light review is enough unless the recruiter names a coding test.
- **Can skip** (basis given for each): the database operations subjects (`db-locks`, `db-copies`, `db-change`, `db-server`): no reports either way, and the JD uses SQL for reporting, not database administration. `k8s`, `terraform`, the AWS group, and the dc, pm, buying and biz groups: the JD does not name them, and no reports either way.
- **Not on the site yet:**
  1. Ad tech basics for support: the RTB auction (bid request, bid response, tmax, first price, win, billing and loss notices, no-bid 204), header bidding with Prebid.js and Prebid Server, PMPs and deal IDs and why a deal does not deliver, ad quality controls (bcat, badv, creative blocks) and invalid traffic, ads.txt, app-ads.txt, sellers.json and schain, VAST and CTV (ad pods, server-side ad insertion).
  2. JavaScript and DOM debugging in the browser: reading an ad tag, the console, breakpoints, editing the DOM.
  3. Proxy tools such as Charles: watching and rewriting HTTP traffic from a browser or a phone.
  4. Looker Studio and GCP Logs Explorer for support reporting.

### Gaps
- I did not read the `browser` and `code-read` topic texts line by line, so whether they touch JavaScript errors in passing is unchecked.

## 8. Risks for this candidate

### Takeaway
No clearance, citizenship or on-site risk. The real risks: the "3-5 years" of support and "2+ years" customer-facing asks with no support title, required ad tech knowledge that the application already said you do not have yet, a possible live JavaScript or browser exercise, unknown hours and incident duty on a global team, and a CEO seat that changed hands three times in 2026.

### Cited Findings
- No citizenship, clearance, polygraph or public trust language in the JD or the form; the form asks only about sponsorship (as of 2026-12-18). [Report 048](../../career-data/reports/048-openx-2026-12-18.md)
- Location: "US - Remote"; hours and on-call are not stated; "Stakeholders sit across several offices and time zones" (as of 2026-12-23). [Lever postings API, OpenX](https://api.lever.co/v0/postings/openx?mode=json)
- Level: Support Engineer II with "3-5 years of technical support, support engineering, or technical operations experience" and "2+ years in a customer-facing role" (as of 2026-12-18). [Report 048, archived JD](../../career-data/reports/048-openx-2026-12-18.md)
- The application answered the required ad tech question with no ad tech work yet (as of 2026-12-18). [Application draft 048](../../career-data/application-drafts/048-openx-2026-12-18.md)
- Leadership changes: Gentry's death in January 2026, Sattel named 2026-02-05, an interim CEO, Horler named 2026-11-02, a new EVP, People on 2026-12-07, and the Global Head seat open since 2026-10-29 (as of 2026-12-23). [OpenX press release, CEO appointment](https://www.openx.com/press-releases/openx-appoints-robert-horler-as-chief-executive-officer-to-lead-the-intelligent-ssps-next-phase-of-growth/); [OpenX newsroom](https://www.openx.com/news-press/); [Lever posting page](https://jobs.lever.co/openx/a7aac3e0-a41f-4388-a4cb-680bf8a5eab3)
- Pay: $89,000 to $105,000 base plus bonus and equity; the application asked for $100,000 (as of 2026-12-18). [Report 048](../../career-data/reports/048-openx-2026-12-18.md); [Job search report 2026-12-18](../job-search-2026-12-18/REPORT.md)

### Inferences
- Risk order: (1) years in support, the likeliest screen-out, so give an honest count and lead with the support tooling and discrepancy work; (2) ad tech, so learn section 3 before the first call and say plainly what you studied; (3) a live JavaScript or DevTools exercise, so practice on a public Prebid.js demo page; (4) hours across time zones and incident duty, so ask early; (5) change at the top, which is a question to ask, not a reason to stop.
- A timed algorithm test: no reports either way. The JD asks for scripting, not algorithms.

### Gaps
- Hours, on-call, the interview steps and whether any test exists are all unknown.

## 9. Reported questions and follow-up depth

### Takeaway
No question that a candidate reports from an OpenX interview, of any role, could be reached in this run, and no follow-up depth is recorded: no reports either way. 1point3acres (searches "OpenX 面经" and "OpenX 面试") and the English candidate sites could not be searched because the shared search budget was used up. The only employer-side question on record is the application form's required ad tech question. Every topic the JD needs stays on the study list.

### Cited Findings
- Application stage: "Please describe your experience in programmatic media or adtech" (required) and "What wage are you targeting for your base salary?" (required) (as of 2026-12-18). [Application draft 048](../../career-data/application-drafts/048-openx-2026-12-18.md)
- Blind has no OpenX interview thread (as of 2026-12-23). [Blind, OpenX](https://www.teamblind.com/company/OpenX/)
- How follow-ups run in support interviews elsewhere (archetype, not OpenX): questions that go "Deeper each time" until the candidate reaches the end (3 of 15 accounts, plus an AWS technical account manager, a candidate with three Amazon interviews and an AWS interviewer); "Something is taken away", where the interviewer says the check you named is not possible (one Microsoft account, 2022); and "A story in the middle of a technical round" (one AWS account) (as of 2026-12-22). [Research note 29](../../research/29-support-interview-experiences-2026-12-22.md)
- Taro's OpenX interview page returned HTTP 429 (too many requests) on 2026-12-23. [Taro, OpenX](https://www.jointaro.com/interviews/companies/openx/)

### Inferences
- Plan for the archetype's depth on the JD's own topics. Example chain [inferred from JD]: "Why would a publisher see fewer impressions in our report?", then "How do you prove it is time zones?", then "Write the SQL", then "The time zones match. What next?", then "You cannot get the ad server's logs. What next?"
- Re-check of skippable topics: no JD topic is marked skippable here; the only Can skip items are subjects the JD does not name, each with its basis in section 7.

### Gaps
- All reported questions and their depth. A follow-up run with search should try Glassdoor (Support Engineer, Solutions Architect, Technical Account Manager and Ad Operations at OpenX), Indeed, Reddit (r/adops), LeetCode Discuss and 1point3acres.

## Coverage

- **Candidate reports counted: 0.** Glassdoor 0 and Indeed 0 (no search possible; direct Glassdoor and Indeed pages returned HTTP 403 to the other researchers in this run); Blind 0 (the company page lists no interview threads, and its interview search shows OpenAI posts); Reddit 0, LeetCode Discuss 0 and 1point3acres 0 (not searched, budget); Taro 0 (HTTP 429). From 2025 or 2026: 0.
- **Archetype data used instead:** research note 29 (15 support accounts at 7 other companies, 2020 to 2024) for round types and follow-up patterns.
- **Employer sources:** 8 (careers, leadership, newsroom, homepage, two press releases, the Lever postings API with this posting and the Global Head posting, the docs navigation). **News:** 2 PPC Land pages (one dated 2026-02-09, one undated with an August 2026 status). **Standards and partner docs:** 6 pages (three IAB Tech Lab pages, the OpenRTB 2.6 specification on GitHub, two Prebid.org pages).
- **Where intel is sparse:** the whole interview loop (steps, tests, exercises, time to offer), the team's size and hours, and OpenX's own troubleshooting guides (behind a partner sign-in).
- **Disagreements and corrections:**
  - Report 048 says Matt Sattel was named CEO on 2026-02-05 and that "one source says a permanent CEO search continued into August 2026; sources conflict". Both are true in sequence: Sattel was named in February, left by mid-2026 per PPC Land, Joshua Metzger served as interim CEO, and Robert Horler was appointed CEO on 2026-11-02 per OpenX's own release. The card should name Horler as CEO.
  - The JD names "OpenX Exchange, DSP Connection, and OpenAudience"; the December 2026 homepage lists OpenXExchange, OpenXSelect, OpenXControl and OpenXBuild and does not mention DSP Connection or OpenAudience. Use the homepage names for the company pitch and the JD names when talking about the queue.
  - Gentry's date of death: 2026-01-15 in PPC Land's CEO article, "14 or 15 January" in its explainer.
  - The study site says nothing about OpenX or ad tech, so there is no direct disagreement. Its "DOM" hits mean optical monitoring, not JavaScript.
- **Missing site topics:** ad tech basics for support (RTB auction and OpenRTB objects, header bidding with Prebid, PMPs and deal IDs, ad quality and invalid traffic, ads.txt, app-ads.txt, sellers.json and schain, VAST and CTV); JavaScript and DOM debugging in the browser; proxy tools such as Charles; Looker Studio and GCP Logs Explorer.
