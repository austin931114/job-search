# Job sites to check by hand, and sites a program must not read

Checked 2026-12-23 with plain requests and web search. No sign-in, no listings read on sites that forbid it.

**Program column:** NO = terms or robots.txt forbid it. REFUSED = the site blocked a plain request, so treat as NO. API = use only the official route. UNCLEAR = no rule found, which is not permission.
"Terms" and "robots" link to what was read. "Review" means a third-party or search-summary claim, not confirmed on the site.
"Unseen" (what a reader of Greenhouse, Lever, Ashby, Workday and similar feeds would miss) is a judgment, not a measurement.

| Site | Login, cost | Alerts and filters | Program | Terms and robots.txt | API or feed | Unseen by feed reader |
|---|---|---|---|---|---|---|
| LinkedIn | Account for alerts; free | [Daily or weekly, email or app, max 20](https://www.linkedin.com/help/linkedin/answer/a511279). [AND, OR, NOT in capitals](https://www.linkedin.com/help/linkedin/answer/a524335). Classic search is being retired and AI search may drop operators and filters ([review](https://www.refolk.ai/blog/linkedin-classic-job-search-retired-boolean-sourcers-90-days)) | NO | [Terms](https://www.linkedin.com/legal/user-agreement) (Nov 2025) ban bots and scraping; [robots](https://www.linkedin.com/robots.txt) blocks all | No public job search API found | High: Easy Apply posts, staffing firms, small employers |
| Indeed | Account for alerts; free | [Email alerts](https://www.indeed.com/help/job-seekers/articles/204488890-starting-stopping-and-managing-job-alerts), daily or weekly (review). [`title:`, quotes, `-word` (max two), pay, date posted](https://www.indeed.com/help/job-seekers/articles/204488950-improving-your-job-searches-tips-and-help) | NO | [Terms](https://www.indeed.com/legal) (Sep 2026) ban bots and AI agents without written permission; [robots](https://www.indeed.com/robots.txt) | No job seeker API found (its help page mentions a ChatGPT app) | High: employers that post only on Indeed |
| Glassdoor | Account; free | [Daily or weekly, up to 10 alerts](https://help.glassdoor.com/s/article/Job-Alerts-on-Glassdoor) (search summary) | REFUSED | [Terms](https://www.glassdoor.com/about/terms/) refused; [robots](https://www.glassdoor.com/robots.txt) partial blocks | Not checked | Low: overlaps Indeed |
| ZipRecruiter | Account for alerts; free | Daily or instant ([review](https://www.articuler.ai/resources/guides/job-alerts/)) | API | [robots](https://www.ziprecruiter.com/robots.txt) blocks all; terms refused | [llms.txt](https://www.ziprecruiter.com/llms.txt) describes an MCP `search_jobs` tool; its terms not read | Medium: small employers |
| Dice | Search free; account for alerts | [Daily or weekly](https://www.dice.com/support/candidate-help/finding-a-job/job-alerts-and-setting-them-up.html) (Oct 2025) | API | [Terms](https://www.dice.com/about/terms-and-conditions) (Dec 2025) ban robots; [robots](https://www.dice.com/robots.txt) blocks job search paths | [Official MCP server](https://www.dice.com/career-advice/dice-launches-mcp-server-for-ai-powered-job-search) (Jan 2026), mcp.dice.com/mcp | Medium: contract and agency tech roles |
| Monster | Account for alerts; free | Not checked | NO | [Terms](https://www.monster.com/inside/terms-of-use) (Jul 2026) ban robots and data mining; [robots](https://www.monster.com/robots.txt) | None found | Low |
| Handshake | School account. **Alumni: yes**, [limits vary by school](https://support.joinhandshake.com/hc/en-us/articles/115007119887-Using-Handshake-After-Graduation) (some cut off after months or years; search summary) | [Saved search, daily or weekly, email, app or push](https://support.joinhandshake.com/hc/en-us/articles/218693388) (search summary) | NO | [Terms](https://joinhandshake.com/legal/tos/) (Jul 2025) ban scraping; [app robots](https://app.joinhandshake.com/robots.txt) allows few paths | None found | Medium: school-targeted posts, mostly early career |
| MyGreenhouse | Account (emailed code); free | [Alerts per employer that turns them on](https://support.greenhouse.io/hc/en-us/articles/38047613116443-MyGreenhouse-job-alerts). Daily or weekly, up to 8 titles ([help](https://support.greenhouse.io/hc/en-us/articles/35746094035099-MyGreenhouse-job-alerts-and-quick-apply), search summary) | UNCLEAR | [robots](https://my.greenhouse.io/robots.txt) allows all; no terms page found | Greenhouse's per-employer job board feeds | None: same Greenhouse jobs, but finds unknown employers |
| Wellfound | Account; free to seekers (not rechecked) | Saved search, daily email (review); frequency choices unverified | NO | [Terms](https://wellfound.com/terms) (2020) ban scraping; [robots](https://wellfound.com/robots.txt) | None found | Medium: small startups |
| Welcome to the Jungle | Account | Not found | NO | [Terms](https://www.welcometothejungle.com/en/pages/terms) ban robots and scraping; robots.txt looped on redirects | None found | Low |
| Jobright | Account; limited free, paid about $20 to $40 a month ([review](https://craoli.com/blog/jobright-alternatives)) | Instant or daily (reviews disagree) | UNCLEAR | No terms page found; [robots](https://jobright.ai/robots.txt) allows /jobs/ | None found | Low: aggregator |
| Simplify | Free; paid Simplify+ | No free alerts confirmed | NO | [Terms](https://simplify.jobs/terms) (Aug 2026) ban unauthorized automated access; [robots](https://simplify.jobs/robots.txt) | Only access Simplify expressly authorizes | Low |
| hiring.cafe | Free; account to save | Weekday digest for US saved searches ([review](https://scoutify.com/blog/hiringcafe-review/)) | REFUSED | Terms refused; [robots](https://hiringcafe.com/robots.txt) blocks search-state and job view paths | None found | Low: built from employer sites |
| Google Jobs | None to search | Google Search job alerts not confirmed in any current help page | NO | [Terms](https://policies.google.com/terms) (Jul 2026) ban automation against robots rules; [robots](https://www.google.com/robots.txt) blocks /search | Cloud Talent Solution is for a company's own postings | Low: aggregator |
| Built In | None to search | Not found | UNCLEAR | No terms page found; [robots](https://builtin.com/robots.txt) partial blocks | None found | Low |
| Work at a Startup | YC account | Not found | NO | [YC terms](https://www.ycombinator.com/legal) (Nov 2026) ban scraping and robots; [robots](https://www.workatastartup.com/robots.txt) blocks nothing | None found | Medium: early YC startups |
| Teal | Free tracker; paid Teal+ (prices conflict) | A tracker, not a source | REFUSED | Terms refused; [robots](https://www.tealhq.com/robots.txt) allows all | None found | None |
| Himalayas | Free; Plus $9 a month | [Weekly free, daily with Plus](https://himalayas.app/pricing) | API | [Terms](https://himalayas.app/terms) ban scraping but allow its API, feeds and MCP (clause 30A) | [Free JSON API, RSS, MCP](https://himalayas.app/docs/remote-jobs-api), rate limited | Low to medium: remote only |
| Hired | Gone: hired.com redirects to [LHH](https://www.lhh.com/en-us/about-us/our-story) | None | n/a | n/a | n/a | None |
| Idealist | Account for alerts; free | Not checked | NO | [Terms](https://www.idealist.org/en/terms-of-service) (Jun 2026) ban bots and scraping | None found for seekers | Medium: nonprofits |
| HigherEdJobs | Account for alerts; free | Not confirmed | REFUSED | Terms and robots returned a bot check | Not checked | Medium: university staff jobs |
| GovernmentJobs (NEOGOV) | Account; free | [Job interest cards email you when an agency opens a category](https://www.broward.org/Careers/Pages/AccessSubmitJobInterestCardsJobCategory.aspx); often expire after 12 months | NO | [Terms](https://www.governmentjobs.com/home/terms) (Dec 2026) ban robots and page scraping | None found for seekers | High: county, city, state jobs |
| Virginia Workforce Connection | Account to register; free | Alerts not confirmed | NO | [robots](https://www.vawc.virginia.gov/robots.txt) blocks general agents | None found | Medium: Virginia employers posting to the state bank |
| CareerOneStop / [National Labor Exchange](https://usnlx.com/about/) | None; free | Not found | API / UNCLEAR | CareerOneStop terms refused; [NLx robots](https://usnlx.com/robots.txt) blocks feeds | CareerOneStop has a Web API (page refused, access and cost unconfirmed) | Low: mostly employer sites and state banks |
| USAJOBS | Account for alerts; free | [Has alerts: daily, weekly or monthly](https://usajobshelp.opm.gov/hc/en-us/articles/52888108907411-Create-a-job-alert-to-get-new-jobs-emailed-to-you) | API | Site refused plain requests | Official API at developer.usajobs.gov (refused here; key terms unconfirmed) | Not assessed |
| Blind | Not checked | Not checked | REFUSED | robots and terms refused | Not checked | Not assessed |
| Levels.fyi jobs | Free; account optional | Not found | API | [Terms](https://www.levels.fyi/about/terms.html) (Nov 2026) ban automation except its MCP server | MCP server, personal non-bulk use only | Low |
| Remote Rocketship | Paid: [$29 a month or $59 a quarter](https://www.remoterocketship.com/pricing/) (search summary) | Alerts are paid (review) | REFUSED | Terms and pricing refused; [robots](https://www.remoterocketship.com/robots.txt) | None found | Low |
| FlexJobs | Paid: about $24 per 4 weeks ([prices conflict](https://www.flexjobs.com/pricing)) | App alerts (review) | REFUSED | Connection failed | None found | Low to medium |
| Ladders | Free and paid | Not found | REFUSED | robots and terms refused | Not checked | Low |
| Crunchboard | Not checked | Not checked | REFUSED | robots and terms refused | Not checked | Low |
| Data Center Knowledge, AFCOM, [7x24 Exchange](https://careers.7x24exchange.com/) | 7x24 lists its [career center as a member benefit](https://www.7x24exchange.org/membership/) | Not confirmed | REFUSED (AFCOM), UNCLEAR (7x24) | [7x24 robots](https://careers.7x24exchange.com/robots.txt) partial blocks; no Data Center Knowledge board found | None found | Medium: data center employers |
| ASCM, ISM career centers | Search appears public | [ISM has an alerts page](https://careers.ismworld.org/jobs/alerts/); settings not read | REFUSED (ASCM), UNCLEAR (ISM) | [ASCM robots](https://jobs.ascm.org/robots.txt) blocks search and feeds; [ISM robots](https://careers.ismworld.org/robots.txt) | ASCM XML feed path is blocked | Low to medium: supply chain |
| PMI job board | Unknown | Not found | REFUSED | pmi.org terms refused; no board verified | Not checked | Unknown |
| ACMP | Account for alerts | [Alerts by function, location, industry](https://jobs.acmpglobal.org/help/) (search summary) | REFUSED | Pages refused | Not checked | Low: change management |
| Support Driven | Public [weekly roundup](https://supportdriven.com/weekly-job-roundup), latest Dec 21, 2026 | No alert found; check Mondays | UNCLEAR | [robots](https://supportdriven.com/robots.txt) blocks search and JSON views; no terms page found | None found | Medium: support roles |
| Customer Success boards | No single board verified | Unknown | Unknown | Not checked | Not checked | Unknown |
| RevGenius, RevOps Co-op | Community account | Board and Slack; no alert settings found | NO (RevGenius) | [RevGenius terms](https://www.revgenius.com/terms-conditions) (Nov 2025) ban scraping without written permission; RevOps Co-op not checked | None found | Medium: Slack-only leads |
| dbt, [Locally Optimistic](https://locallyoptimistic.com/community/) Slack | Join the Slack; free | Slack channel notifications; job channel names not confirmed | NO without workspace approval (judgment) | Slack contents not read | Needs admin-approved app | Medium: data roles posted by members |

## The 10 minutes a day

Ranked by likely postings a program cannot see (judgment): LinkedIn, Indeed, GovernmentJobs, Dice.

**Set up once.** Use two locations: Fairfax, VA within 25 miles (check each result is in Northern Virginia), and United States with Remote. Set date posted to past 24 hours and alerts to daily. Treat pay filters ($80,000) with care: they may hide posts that list no pay.

**1. LinkedIn, 4 minutes.** Five searches, each in both locations (10 of 20 alerts):

- `"technical support engineer" OR "support engineer" OR "cloud support engineer"`
- `"solutions engineer" OR "solutions consultant" OR "implementation consultant" OR "forward deployed engineer"`
- `"data analyst" OR "analytics engineer" OR "business intelligence" OR "AI engineer"`
- `"program manager" OR "operations analyst" OR "business analyst" OR "revenue operations"`
- `"supply chain analyst" OR "data center operations" OR "data center technician"`

Add `NOT intern` to each. If AI search ignores the operators, save one plain title per alert.

**2. Indeed, 3 minutes.** Same locations, one title per alert:

- `title:"support engineer" -intern`
- `title:"solutions engineer" -intern`
- `title:"data analyst" -intern`
- `title:"program manager" -intern`
- `title:"supply chain analyst"`
- `title:"data center"`

**3. GovernmentJobs, 1 minute.** File job interest cards with the Northern Virginia counties and cities that use it, for information technology, analyst and program categories. Glance at keyword `analyst`, location Virginia.

**4. Dice, 1 minute.** `support engineer`, `solutions engineer`, `data analyst`; remote or 25 miles; posted in the last day. A tool can use the MCP server instead, which frees this minute.

**5. Rotation, 1 minute.** Monday: Support Driven roundup. Tuesday: data Slacks. Wednesday: Handshake. Thursday: RevOps Co-op and RevGenius. Friday: 7x24, ASCM, ISM, ACMP.

## Sites a program must not read

- **Forbidden by terms or robots.txt:** LinkedIn, Indeed, Dice (website), Monster, Handshake, Wellfound, Welcome to the Jungle, Simplify, Google, Work at a Startup, Idealist, GovernmentJobs, Virginia Workforce Connection, RevGenius, Levels.fyi (website), ZipRecruiter (website), Himalayas (website; API is fine).
- **Refused a plain request, so leave alone:** Glassdoor, hiring.cafe, Teal, HigherEdJobs, Blind, Remote Rocketship, FlexJobs, Ladders, Crunchboard, AFCOM, ASCM, PMI, ACMP, CareerOneStop and USAJOBS (except through their APIs).

Official routes: Dice MCP, Himalayas API, Levels.fyi MCP, ZipRecruiter MCP, USAJOBS and CareerOneStop APIs. Read each one's terms before building.
