# Job sources still missing (2026-12-23)

The question was whether the job search misses any legitimate job sources. Two things answer it:

- **A deep-research run.** It covered 5 research areas and read 22 sources. Three verifiers checked 25 of the 109 claims found: 16 held and 9 were rejected. It looked only for sources not covered already: the scanner (`career-data/portals.yml`), the directory sweep, the hand checks in `career-data/modes/_custom.md`, and the earlier notes `research_notes/job-search-2026-12-15/NEW-SOURCES.md` and `research_notes/job-search-2026-12-18/NEW-SOURCES.md`.
- **A test scan on 2026-12-23.** It ran career-ops' own scanner with `--dry-run` on a temporary copy of the settings, so it wrote nothing to this repository. It used the same title and location filters as the daily scan.

"Verified" below means the claim held 3-0 with the verifiers, or was measured in the test. "2-1" means two of three verifiers agreed.

**Update, later on 2026-12-23.** The owner approved three changes, now made:
- The 5 JazzHR jobs in section 3 are in `career-data/data/pipeline.md` for triage.
- `tools/jazzhr-sitemap.mjs` reads the JazzHR sitemap after each daily scan (section 3), and the Hacker News reader is on in `career-data/portals.yml` (section 4).
- VHC Health, NRECA, PBS and EMCOR are on the hand-check list in `career-data/modes/_custom.md` (section 5).

Writing the reader found an error in this note, corrected below. The first word search read each whole job page, so it also counted JazzHR's standard citizenship question, which is on every application form. Counted again with the reader's check, 103 of the 125 postings read ask for a clearance, public trust or US citizenship, not 111, and 8 more pass (section 3).

The reader's first full run, the same day, read 1,338 employer boards and checked 3,976 new jobs. It added 15 to `pipeline.md` and dropped the rest: 3,668 on place (8 of them because they named only another state), 143 as closed, 101 on clearance or citizenship wording, 27 on posting age and 22 on title. It could not read 26 pages, which use a second page layout. The reader now reads that layout too, and a second run dropped all 26 on place. Every job it checked has a row in `career-data/data/scan-history.tsv` (portal `jazzhr-sitemap`), so the next run checks only new links.

## 1. Short answer

- **A few sources are missing, but each adds only a few jobs the owner can apply to.**
  - JazzHR: about 5 open jobs that may fit today, out of 104,841 job links on 7,268 employer boards.
  - Hacker News "Who is hiring": 1 or 2 a month.
  - Remote OK: 1 in its newest 100 jobs.
- **The bigger gap is inside the scanner.** 11 of its 24 Workday employers have never returned a posting, and iCIMS job sites do not resolve from this computer. Those 11 are Equinix, CyrusOne, Vantage Data Centers, NVIDIA, Cisco, Freddie Mac, Fannie Mae, TransUnion, Johnson Controls, MWAA and Rosendin (section 5).
- **The new local employers the research found are on the same two systems,** so the scanner cannot read them either: NRECA and PBS are on Workday, and VHC Health and EMCOR (owner of Dynalectric and Poole & Kent) are on iCIMS.

## 2. Test results by source

| Source | May a script read it? | Test on 2026-12-23 | Jobs that may fit | Advice |
|---|---|---|---|---|
| JazzHR job sitemap (`app.jazz.co/feeds/google/xml/0` to `/4`) | Yes. Its robots.txt lists the sitemaps and blocks only paths starting with `/cb`. JazzHR's terms have no clause on scraping (verified) | 104,841 job links on 7,268 boards. 21,585 links have the long id that sampled pages showed as closed (HTTP 410). 4,008 titles on 1,340 boards pass the title filter. Those 1,340 boards list 37,150 jobs, and 144 are new and pass title and location. Of the 125 postings read, 103 ask for a clearance, public trust or US citizenship in the posting or in the employer's own form question (corrected from 111; see the update above) | About 5 (section 3) | Worth a small reader |
| Hacker News "Who is hiring", December thread | Yes. Algolia's HN Search API needs no key and allows 10,000 requests an hour (verified) | 227 posts; 10 pass title and location | 1 or 2 | Optional; cheap to switch on |
| Remote OK feed (`remoteok.com/api`) | Yes, on conditions: link back to each job and name Remote OK (verified) | Newest 100 jobs; 1 passes | 0 or 1 | Skip (section 4) |
| NRECA (`nreca.wd1.myworkdayjobs.com/External`) and PBS (`vhr-pbs.wd5.myworkdayjobs.com/PBSCareers`) | No. Both answered the first request with Cloudflare's bot check | Nothing read | Not known | Check by hand |
| VHC Health (`careers-vhchealth.icims.com`) and EMCOR (`careers-emcorgroup.icims.com`) | The host names have no address (section 5) | Nothing read | Not known. Web search results show VHC analyst jobs in Arlington and Alexandria, one with pay posted at $78,582-$143,000 (unverified, some dated 2025) | Check by hand |
| CoStar and Politico | Their own careers pages refuse scripts (HTTP 403) | Not tested | Both list jobs on Built In, which is already searched by hand | Covered by Built In |
| Marymount University | Its jobs appear on Arlington County's Jobs Hub, which refuses scripts | Not tested | Few; mostly faculty and staff support | Skip |
| Arlington Public Schools | Moved to the STARS+ hiring system in August 2025 | Not tested | Few. The hand check of Loudoun's schools on 2026-12-15 found about 300 postings and no fit | Skip |
| J.E. Richards (now part of Phalcon) | No job site found | Not tested | The postings found by web search are project manager jobs outside Northern Virginia and an accounts payable job in Maryland | Skip |
| Amazon (`amazon.jobs`) | Its robots.txt blocks only `/internal` paths | Not tested. The hand pull on 2026-12-22 found 2,410 Virginia jobs and kept 156 (`research_notes/job-search-2026-12-22/REPORT.md`, section 10) | Many, but Amazon allows 10 active applications and the owner has 10, and the cap of 2 per employer in 30 days applies | Add later, when slots free up |

The research found the local employers in the state's largest-employer lists (Virginia Works, July to September 2025 data). That finding held only 2-1, and the lists rank headcount, not openings.

## 3. The JazzHR jobs that may fit

These come from the test and have not been triaged. JazzHR boards show no posting date, so a first read finds every open job, not one day's new ones. How many new jobs appear each day needs a second read of the sitemap on another day. The clearance screen was a word search, so a few results may be wrong either way. Core Managed's posting dates from 2026-10-16, past the scanner's 45-day window, and its page says it is open until 2027-01-14. That end date may be JazzHR's default, not the employer's: in all 137 JazzHR jobs the reader saw with both dates, the end date is exactly 90 days after the posting date.

| Employer | Job | Place | Years asked | Pay | Link |
|---|---|---|---|---|---|
| Assured Data Protection | Technical Account Manager | Herndon, VA | 3 | Not posted | [posting](https://assureddataprotection.applytojob.com/apply/HDjd9YVoZ9/Technical-Account-Manager) |
| Core Managed | Technical Support Specialist | Fairfax, VA | Not stated | Not posted | [posting](https://coremanaged.applytojob.com/apply/Wt2gMSRFvF/Technical-Support-Specialist) |
| Infinitive | Consultant, Data Engineer | McLean, VA | 1 | $75,000-$120,000 | [posting](https://infinitive.applytojob.com/apply/Fdltw4mSb2/Consultant-Data-Engineer) |
| Infinitive | Data Engineer (Temporal and Apache Kafka required) | McLean, VA | 4 | From $90,000 | [posting](https://infinitive.applytojob.com/apply/RYdgwao3E1/Data-Engineer-Temporal-Apache-Kafka-Required) |
| Axiom Cloud | Software Engineer (Fully Remote) | Remote; listed under San Jose, CA | 3 | Not posted | [posting](https://axiomcloud.applytojob.com/apply/4KchornRQq/Software-Engineer-Fully-Remote) |

Read closely before triage:
- **DIU, Technical Program Manager, Arlington, VA** ([posting](https://diu.applytojob.com/apply/Tv6TCaa7o0/Technical-Program-Manager)). The word search found no clearance wording, but the board's name suggests the Defense Innovation Unit, a Defense Department office.
- **Archetype Strategy, Data Center Technician** ([posting](https://archetypestrategy.applytojob.com/apply/OhNTb5QE3y/Data-Center-Technician)), listed in Ashburn, Fairfax, Alexandria and Gainesville, plus a second posting for Arlington ([posting](https://archetypestrategy.applytojob.com/apply/gQFQ9NP92o/Data-Center-Technicians)). Archetype Strategy is a staffing firm, and this may be remote-hands work, which the owner's limits rule out. No pay is posted.

Passed when counted again (see the update at the top). The reader added BTI's and Estes Aerospace's jobs to `pipeline.md`. It dropped BizFlow's four on posting age, since they were posted on 2026-10-02 and 2026-10-20, and SST Direct's two as another state:
- BizFlow, Falls Church, VA: Customer Support Engineer (Low-code Workflow Software) ([posting](https://bizflow.applytojob.com/apply/uY4hPI9P75/Customer-Support-Engineer-Lowcode-Workflow-Software)) and Sales Engineer ([posting](https://bizflow.applytojob.com/apply/DR4N4Qv8zR/Sales-Engineer)). Also two bilingual English and Korean jobs: Human Resource Specialist ([posting](https://bizflow.applytojob.com/apply/RT2582moiO/Bilingual-English-Korean-Human-Resource-Specialist)) and Sales Operation Specialist ([posting](https://bizflow.applytojob.com/apply/PzKU2bwjFN/Bilingual-English-Korean-Sales-Operation-Specialist)). Three of the four say "US citizen or permanent resident", which passes the citizenship rule.
- BTI, Oracle Integration Engineer, Reston, VA ([posting](https://bti.applytojob.com/apply/51MS6oVbFI/Oracle-Integration-Engineer)).
- Estes Aerospace, Flight Controls Engineer, Vienna, VA ([posting](https://estesaerospace.applytojob.com/apply/EBGP0qnXQO/Flight-Controls-Engineer)). Its form asks for US citizen or permanent resident status.
- SST Direct, Project Manager I and II, listed in Gainesville, FL: another state.

Ruled out:
- Hive Group, Program / Project Analyst II: $70,000 and 5 years.
- Infinitive, Technical Project Manager: 7 years.
- Infinitive, New Logo Account Executive: a sales job asking 6 years.
- NetFor, Level 1 Technical Support Specialist: a 90-day contract listed in Indianapolis.
- Three jobs in towns elsewhere that share a Northern Virginia name: Arlington, TX; Arlington Heights, IL; Sterling Heights, MI.

## 4. Hacker News and Remote OK

**Hacker News.** career-ops reads the monthly thread through the `whoishiring` account and takes each top-level comment as one job. Of the 10 posts that passed:
- **May fit:**
  - Braid Technologies, DevOps Engineer, remote US only, $110,000-$135,000 plus equity (braidfi.com).
  - Radar Labs, engineers in SRE, machine learning and other areas, remote US or New York (radar.com).
- **Ruled out:**
  - GovStar asks for US citizens.
  - DocsDocs pays $20 an hour in the US.
  - Habi Labs is part-time at $25 an hour.
  - Mokarran Industries is part-time and starts around mid-2027 if its research proposal is funded.
  - Taskdesk mixes part-time and student roles.
  - Mary & Pip, CLASSIC.COM and Osean Labs post general software jobs, and Osean Labs' is a contract.

**Remote OK.** The one match was CrowdStrike, Software Engineer III, AI SDLC Engineer, remote US only. The feed holds only the newest 100 jobs and runs about a day behind the site. Its terms say: link back to each job's Remote OK page with a normal link and name Remote OK, "If you do not we'll have to suspend API access". The scanner logs every posting it sees, matched or not, in `career-data/data/scan-history.tsv`, which is public in this repository. So each scan would republish all 100 listings. One match does not justify that.

## 5. The bigger gap: employers the scanner lists but cannot read

**Workday.** These counts come from `career-data/data/scan-history.tsv` and `career-data/data/portal-health.tsv`:

| Employer | Postings ever read from Workday | Runs refused, of runs recorded |
|---|---|---|
| Equinix, CyrusOne, Vantage Data Centers, NVIDIA, Cisco, Freddie Mac, TransUnion | 0 | 8 of 8 each |
| Fannie Mae, Johnson Controls, MWAA, Rosendin | 0 | 3 of 3 each |
| nVent, QTS Data Centers, Hewlett Packard Enterprise | 20 to 80 | 7 of 8 each |

On 2026-12-23, NRECA and PBS answered the scanner's first request with HTTP 429 and the header `cf-mitigated: challenge`. That is Cloudflare's bot check, not a limit on request rate, so slowing the scanner down would not help. The house rules rule out getting around it, and an earlier attempt to read these boards another way was refused.

**iCIMS.** The job sites of VHC Health, EMCOR, Nortal and Delta Electronics all point to `dist-sdl-prd.cloud.icims.tools`. On 2026-12-23 that name returned no address from this computer's DNS, and none from Google's (8.8.8.8) or Cloudflare's (1.1.1.1) public DNS asked from here. In the scanner's records, Nortal failed with a network error on 5 of its 7 runs and Delta Electronics on 5 of 6. The cause is not known; it could be on iCIMS's side, or depend on where this computer's traffic reaches the internet.

**What can be done within the rules:**
- The owner checks these boards in a browser.
- The owner signs up for each employer's job alerts. The assistant never creates accounts.
- Built In lists some of these employers' jobs and is already searched by hand. Each listing must then be confirmed on the employer's own page.

## 6. Not added, and why

- **The Muse:** Cloudflare challenges every page except robots.txt (held 2-1). career-ops' own reader notes the same since 2026-11-15.
- **OpenPostings daily feed:** about 3 to 5 plausible matches in 716 postings on 2026-12-22, because each daily run reaches only 1 to 3 percent of its companies (verified).
- **OpenPostings board list (`jobs.db`):** about 45,000 boards on platforms the sweep skips: Breezy, Recruitee, Teamtailor, Rippling, UltiPro and UKG, Jobvite, Taleo, Pinpoint, ADP, Dayforce, Zoho Recruit, Softgarden, HRMDirect and AppliTrack (verified). Last updated 2026-06-07, and spot checks found stale entries. Not tested. The repo has no licence, so keep the file out of this public repository.
- **Adzuna:** its terms allow personal job search, but the free key is "intended for evaluating the API", results carry only snippets, and publishing figures drawn from its listings needs a paid licence (verified). It needs an account the owner creates.
- **Jooble:** a free key allows 100 requests a day for US listings. The key comes from a portal meant for partner websites, and the API terms it refers to are not published (verified). It needs an account the owner creates.
- **Niche boards and staffing firms:** nothing was verified in this run.

## 7. A small fix found during the test

Towns elsewhere that share a Northern Virginia name pass the location filter: Arlington, TX; Arlington Heights, IL; Sterling Heights, MI; Gainesville, FL; Springfield, OH; Vienna, Austria. In the scan history, 3 such jobs reached `pipeline.md` and 80 more were dropped on title. Those 80 can show up in the title review (`tools/title-review.mjs`). The filter takes a block list (`location_filter.block`) that could name these towns, but `always_allow` ("United States", "USA") still wins when a posting also names the country. Triage catches them, so this is low priority. The JazzHR reader drops them itself: it drops a place whose every named state is outside Virginia, unless the place or the title says remote.

## 8. Still open

- How many new JazzHR jobs appear each day. This needs a second read of the sitemap on another day.
- Whether the US-heavy platforms in OpenPostings' list (Breezy, UltiPro, Jobvite, ADP, Dayforce, Taleo) add fits.
- Why the iCIMS host names have no address.
- Niche boards, professional associations and staffing firms with readable feeds.

## 9. Sources

- JazzHR: [sitemap, first file](http://app.jazz.co/feeds/google/xml/0) (files 0 to 4), [robots.txt](https://app.jazz.co/robots.txt), [terms of service](https://jazzhr.com/terms-of-service)
- [HN Search API](https://hn.algolia.com/api)
- Remote OK: [API](https://remoteok.com/api), [legal page](https://remoteok.com/legal), [robots.txt](https://remoteok.com/robots.txt)
- OpenPostings: [repository](https://github.com/Masterjx9/OpenPostings), [daily feed](https://masterjx9.github.io/OpenPostings/lite-data/index.json)
- Adzuna: [API terms](https://developer.adzuna.com/docs/terms_of_service), [search docs](https://developer.adzuna.com/docs/search)
- Jooble: [REST API documentation](https://jooblehelpcenter.freshdesk.com/en/support/solutions/articles/60001448238-rest-api-documentation), [US API portal](https://jooble.org/api/about)
- [The Muse API page](https://www.themuse.com/developers/api/v2)
- Virginia Works community profiles: [Loudoun County](https://virginiaworks.gov/wp-content/uploads/2026/04/Loudoun-County.pdf), [Arlington County](https://virginiaworks.gov/wp-content/uploads/2026/04/Arlington-County.pdf), [Northern Virginia](https://virginiaworks.gov/wp-content/uploads/2026/04/Northern-Virginia-LWDA-XI.pdf)
- Employer careers pages: [PBS](https://www.pbs.org/about/careers/), [NRECA](https://www.electric.coop/our-organization/careers), [EMCOR](https://emcorgroup.com/careers), [Dynalectric](https://dynalectric-dc.com/careers), [Poole & Kent](https://pkcorp.com/careers), [Arlington Public Schools](https://www.apsva.us/careers-aps/available-positions/)
- [amazon.jobs robots.txt](https://www.amazon.jobs/robots.txt)
- This repository: `career-data/data/scan-history.tsv`, `career-data/data/portal-health.tsv`, `research_notes/job-search-2026-12-22/REPORT.md` section 10
