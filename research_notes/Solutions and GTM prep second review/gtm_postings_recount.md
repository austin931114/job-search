# GTM engineer postings: a recorded recount (2026-12-23)

Done on 2026-12-23 for the second review of the revops guide. It replaces the unlisted count behind rows EN-2, EN-3, EN-4, GM-8 and I-28 of `revops_rounds_gtm_check.md`. Every search, board read and posting read below was done on 2026-12-23. No repository file was changed except this notes file.

**Summary.** 30 open GTM engineer postings in the United States, at 26 employers, were drawn by a fixed rule from 11 searches and read in full. They name enrichment in 20 of 30 (66.7%, the site says 90%), APIs or webhooks in 22 (73.3%, site 85%), intent or signals in 22 (73.3%, site 80%), SQL in 18 (60.0%, site 80%), lead scoring or routing in 17 (56.7%, site 70%), experiments in 17 (56.7%, site 50%) and deliverability in 5 (16.7%, site 15%). Signals, experiments and deliverability are close to the site's numbers; enrichment, SQL, scoring or routing and APIs are lower by 12 to 23 points. All three tags still hold. Four site texts need a change (RX1-1 to RX1-4), and five places in research notes hold the same old numbers (RX1-5 to RX1-9).

## 1. Method

### 1.1 The rules, fixed before any posting text was read

- **Title.** The title must match the site's own pattern for the GTM engineer family in `site/data/paths.js` (`gtm engineer|go-to-market engineer|\bgtme\b|gtm (systems|automation|data) engineer`), case ignored, with three additions: the long form go-to-market counts wherever GTM does (as in "Go-To-Market Systems Engineer"), it may be written with spaces, and a "(GTM)" may stand between the words, as in "Go-to-Market (GTM) Engineer". The exact pattern used was `(gtm|go[- ]to[- ]market)( \((gtm|go[- ]to[- ]market)\))?( (systems|automation|data))? engineer|\bgtme\b`, and a title was left out if it matched `\b(head|director|manager|vp|vice president)\b`. The pattern was first written without the "(GTM)" addition; it was corrected when Legion Health's title showed the gap, and every board already read was checked again with the corrected pattern. That found no other posting. Titles with Head, Director, Manager, VP or Vice President are left out. Senior, Staff, Founding and Intern titles stay in, with the level recorded.
- **Location.** The posting must name a place in the United States, or remote work open in the United States (Ashby's address country, Greenhouse's location, YC's location field, Workable's country).
- **Open.** The posting must be listed today on the employer's own board: in the Ashby posting API, the Greenhouse job board API, the Lever postings API, the Workable account API, or the job list on the employer's Y Combinator company page.
- **Order.** Searches were run in the order below. Each search result names or points to an employer. Results were taken in the order returned. For each employer met for the first time, the employer's own board was opened today and every open posting with a matching title was taken, in board order. Copies on other sites (mirrors such as revopscareers.com, jobs.blackbird.vc, Dice, Blind or Wellfound) were traced to the employer's own board. The first 30 postings that pass are the sample. No posting was picked or dropped for what its text says.
- **Left out by source.** Recruiting agencies posting for an unnamed client (Jobgether, Huzzle, Raydar, Success Matcher Recruitment, MLabs Talent Partners, Smart Working Solutions), list pages of job aggregators (levels.fyi, Index Ventures, Virtual Vocations), results that name no employer, and sites that refuse automated reads. Blocks were not worked around. workatastartup.com answered 406; Rippling (Hearth), Resume-Library, Teal, Seedtable, The Ladders and jobgether.com answered 403; FlexJobs did not answer. LinkedIn, Indeed and Glassdoor were not used.

### 1.2 Board reads used

- Ashby: `https://api.ashbyhq.com/posting-api/job-board/{board}?includeCompensation=true` (fields title, location, secondaryLocations, address, publishedAt, jobUrl, descriptionPlain).
- Greenhouse: `https://boards-api.greenhouse.io/v1/boards/{board}/jobs?content=true` (title, location, first_published, absolute_url, content).
- Lever: `https://api.lever.co/v0/postings/{board}?mode=json`.
- Workable: `https://apply.workable.com/api/v1/widget/accounts/{account}?details=true` for the list, and `https://apply.workable.com/api/v2/accounts/{account}/jobs/{shortcode}` for the text (description, requirements, benefits).
- Y Combinator: `https://www.ycombinator.com/companies/{slug}/jobs` for the list, and the job page's embedded page data for the text (fields description, interview_process, skills, minExperience).

### 1.3 Searches and board views, in order

Q1 to Q7 used the web search tool with the query as written; Q8 to Q11 used the same tool with its domain filter, because the `site:` operator returned no page on jobs.ashbyhq.com itself. "None" means the employer's board lists no open posting with a matching title. Sample numbers are in bold.

- **Q1** `"GTM Engineer" site:jobs.ashbyhq.com` (17 results). r1, r2, r4, r7 to r10, r12, r13: copies of postings at Ashby, the company; Ashby's own board lists 58 jobs, none. r3: Granola; only "GTM Engineer (London)", outside the US. r5: a member page on Clay's community site, naming Suite Studios; Suite Studios' board (suite-studios) has 9 jobs, none. r6: Baseten; 115 jobs, none. r11: The Ladders, no employer named, Toronto; skipped. r14: levels.fyi list page; skipped. r15: a TalentPluto posting on Workable, gone (404); its board has 77 jobs, none. r16: Ably on Wellfound; London. r17: Nash on Wellfound; Nash's Ashby board: **1**.
- **Q2** `"Founding GTM Engineer" site:jobs.ashbyhq.com` (20 results). r1: Replo; 2 jobs, none. r2: Clearly AI on YC; posting 404 and 0 jobs listed. r3: Sim on YC; posting 404; Sim's only GTM job is titled "Founding GTM", which does not match. r4: revpath.dealhub.io, 404, no employer named; skipped. r5: Weave on YC: **2**. r6: Weave on Wellfound; same employer. r7, r11, r15, r17, r20: Ashby again. r8: Hearth on Rippling, 403; skipped. r9: ElasticDash on Wellfound; the page says the listing was taken down and no longer takes applications, so it is not open. r10: Resume-Library, 403. r12: The Ladders, Toronto. r13: TalentPluto again. r14 and r19: recruiting firms by their names; skipped without opening. r16: Teal, 403. r18: Seedtable, 403.
- **Q3** `"GTM Engineer" site:job-boards.greenhouse.io` (20 results). Every posting address returned 404 in the Greenhouse API (all closed), so the employers' boards were read. r1: OnBoard; 4 jobs, none. r2: Buildkite; board has a newer "Senior GTM Engineer": **3**. r3: Rollstack; Greenhouse board gone; its Ashby board has 2 jobs, none. r4: Dagster Labs; board gone, and dagster.io/careers now redirects to prefect.io/careers; Prefect's Ashby board has 3 jobs, none. r5 and r12: dbt Labs; board gone; its careers page now lists Fivetran jobs, none with a matching title. r6: Tines; 30 jobs, none. r7: Attentive; 35, none. r8: ShipBob; 45, none. r9: Blackthorn; its board lists 0 jobs. r10: Retool; board gone; retool.com/careers (jobs on Gem) shows no matching title. r11: Triple Whale; 15, none. r13: Mento; Greenhouse board gone, Ashby board: **4**. r14: Mutiny; Ashby, 7 jobs, none. r15: Glean; 113, none. r16: Webflow; now on Ashby, 16 jobs, none. r17: Temporal; Ashby, 98, none. r18: Postscript; 6, none. r19: Gong; 65, none. r20: The Ladders.
- **Q4** `"GTM Engineer" site:jobs.lever.co` (14 results). Jobgether postings and their growthtalent.org copies (r1, r5, r6, r8, r12, r14): agency; skipped. r2: Smart Working Solutions, India. r3: "GTM Operations Engineer" in Toronto; title and place do not match. r4, r7, r9, r10: levels.fyi. r11: Buildkite again. r13: The Ladders. No posting added.
- **Q5** `"GTM Engineer" site:ycombinator.com jobs` (20 results). r1: Relace: **5**. r2 and r8: Oneleet; 9 jobs, none. r3: Sim again. r4: LiveFlow; 3, none. r5: Pump.co; the board's current posting: **6**. r6: Jiga; 8, none. r7: HUD; board order: the intern posting **7**, then the GTM Engineer posting **8**. r9: Camber; 4, none. r10: Pump.co's Singapore posting, outside the US. r11: Clearly AI again. r12: Bluejay: **9**. r13: Humwork; 1 job, none. r14: Emerge Career; 4, none. r15: Brickanta; Stockholm. r16: Weave again. r17: TrueBiz; 10, none. r18: Aviator (the intern posting is gone); 4, none. r19: Relace again. r20: RamAIn: **10**.
- **Q6** `"Go-to-Market Engineer" job United States` (17 results). r1 and r8: Huzzle, which describes itself as a career platform that connects talent with other companies; agency. r2 and r5: Jobgether. r3: JobTarget, 404. r4, r11, r12, r14, r16: TalentPluto again. r6: Teleport; Lever account gone; Teleport's Ashby board (goteleport) has 31 jobs, none. r7: Raydar on Workable; its posting says Raydar recruits for the role on behalf of a client; agency. r9: Buildkite again. r10 and r17: Hightouch; its careers page lists its jobs (25 role titles), none matching, and its Ashby board lists one engineering job; the Dice copy is not counted. r13: GOARC on Workable: **11**. r15: GOARC again.
- **Q7** `"GTM Systems Engineer" job` (20 results). r1 and r16: TwelveLabs; Ashby board (twelve-labs) has 9 jobs, none. r2: Index Ventures list page. r3 and r19: InterSystems; posting closed; 73 jobs, none. r4 and r6: The Ladders. r5 and r9: FlexJobs (no answer; r9 is a Manager title). r7: JobTarget, 404. r8 and r11: Virtual Vocations shows only a list page. r10: Hightouch again. r12: Blind, "AI Engineer - GTM" at Showpad; title does not match. r13 and r17: Huzzle. r14: SafetyCulture; the copy says the listing is closed, and no SafetyCulture board was found on Ashby, Greenhouse or Lever. r15 and r20: jobgether.com, 403. r18: Blind, "Go-To-Market Systems Engineer" at Cast AI, linking to Greenhouse job 4303350009; Cast AI's board (castaigroupinc) has 30 jobs, none, and that job returns 404. No posting added.
- **Q8** `GTM Engineer`, domain filter jobs.ashbyhq.com (10 results). r1: Modal; board order: "GTM Engineer - Data Platform" **12**, "GTM Engineer - AE Velocity" **13**. r2: Drata **14**. r3: Lumos **15**. r4: Wafer **16**. r5: Nash again. r6: Conduct; London. r7: Edra **17**. r8: Fireworks AI; board order **18** and **19**. r9: Echelon **20**. r10: EasyLlama **21**.
- **Q9** `Founding GTM Engineer`, domain filter ycombinator.com (10 results). r1 and r10: TraceRoot.AI (now at /companies/traceroot); its only GTM job is titled "Founding GTM", and the intern posting is gone. r2: AgentPhone **22**. r3: Prox; 0 jobs. r4: Weave again. r5: Rovi Health **23**. r6: Mercura; Munich, and 9 jobs, none. r7: Legion Health **24**. r8: Bloom; 0 jobs. r9: Rebolt, titled "Founding Growth Engineer", which does not match; its board has 3 jobs, none.
- **Q10** `GTM Engineer remote United States`, domain filter jobs.ashbyhq.com, job-boards.greenhouse.io and jobs.lever.co (10 results). r1: Enumerate **25**. r2: Softdocs (Lever); 6 jobs, none. r3: DoorLoop; board order: Miami **26**, Remote US East Coast **27**. r4 to r6 and r8: Jobgether. r7: Grafana Labs; the Staff posting is closed; 97 jobs, none. r9: Lumos again. r10: LeanScale **28**.
- **Q11** `GTM Engineer`, domain filter ycombinator.com (10 results). r1 to r4: Relace, Brickanta, Legion Health and HUD again. r5: Glimpse; 2 jobs, none. r6: Folsom AI, whose YC pages now redirect to Reason: **29**. r7: Trellis AI; the board's current posting: **30**. The sample was full here; r8 to r10 (Harper, Humwork, AgentMail) were not used.

### 1.4 How each posting was read and counted

- **Text read.** Ashby: descriptionPlain. Greenhouse: content, with the HTML removed. Workable: description, requirements and benefits. YC: description and interview process, plus skill tags where present (only Reason has them, and its description names the same items, so the tags change no cell). Company boilerplate, benefits and legal text were read too, the same way for every posting.
- **Patterns.** A script searched every text with the patterns below, case ignored unless marked as exact case. Every match was printed with its context and read.

```text
Enrichment:      enrich* | Clay, Apollo (exact case) | ZoomInfo | Clearbit | waterfall* | Lusha | Cognism | People Data Labs | Crustdata | FullEnrich | BuiltWith | LeadIQ | Seamless.AI
APIs or webhooks: API, APIs, REST, RESTful (exact case) | webhook(s) | build/develop/write/ship/code/engineer... followed within 60 characters by integration(s)
Intent or signals: intent | signal(s) | trigger* | 6sense | Bombora | Common Room | Demandbase | UserGems | Warmly | RB2B
Scoring or routing: scoring | lead/account/fit/intent/ICP/propensity score(s) | routing | route, routes or routed followed within 30 characters by lead(s), account(s) or inbound | assignment | round robin
SQL:             SQL (exact case, whole word)
Experiments:     experiment* | A/B | AB test | split test | multivariate | test(s) or testing within 25 characters before or after campaign(s)
Deliverability:  deliverability | warmup, warm-up | inbox placement | SPF, DKIM, DMARC (exact case) | sending domain(s)
Clay:            Clay (exact case)
Python or JavaScript: Python | JavaScript | TypeScript | Node.js (TypeScript and Node.js counted as JavaScript)
CRM:             Salesforce | HubSpot | SFDC
AI agents or LLMs: LLM(s) | large language model(s) | agent(s) | agentic | GPT, ChatGPT, OpenAI, Anthropic, Claude, Gemini | prompt(s), prompting | MCP
```

- **Review rule, the same for every posting and every item.** A match counts only where the word is used about the job's GTM work, not about the company's product, an investor or a perk. Eight cells were changed on this rule:
  - Reason (29), signals: No. Its only match calls good social posts high-signal; that is not a buyer signal.
  - Weave (2), APIs: No. Its only match is integration guides, which are documents.
  - Fireworks AI (18), APIs: No. It builds and maintains integrations across its sales tools (Salesforce, HubSpot, Gong, Clay and others) but names no code, scripting, API or webhook, and the definition asks for integrations built in code.
  - Edra (17), experiments: Yes. Its duty to develop and test new plays is testing campaigns, which the pattern missed because it needs the word campaign.
  - Weave (2), AI agents or LLMs: No. Its only match is the name of an investor, the Agent Fund.
  - HUD's intern posting (7), AI agents or LLMs: No. Its only match is a perk, unlimited use of AI tools such as ChatGPT and Claude Code.
  - Edra (17), AI agents or LLMs: No. Its only match describes the company's product, AI agents that run a company's operations.
  - AgentPhone (22), AI agents or LLMs: No. Its only match describes the company's product, phone numbers for AI agents.
- **Printed interview steps** were read by hand: a step counts only when the posting lists it as part of its hiring process. A founder or CEO who is only the person you report to does not count.
- **Shares** were computed by a python3 script from the final Yes and No cells; nothing was rounded before dividing.

### 1.5 Limits

- A web search does not return the same list twice, so a rerun will find a different set; the board views above are as of 2026-12-23.
- The sample is mostly startups: 12 postings come from YC pages and 15 from Ashby boards, and 17 of 30 list a San Francisco Bay Area location. No large company is in it.
- Four employers have two postings each (Modal, Fireworks AI, HUD, DoorLoop), so per-employer shares are given as well. DoorLoop's two texts are nearly the same.
- Matching words misses ideas written another way. Mento (4) describes using several data providers without an enrichment word, and Edra (17) describes account prioritization without a scoring or routing word; both count as No for those items.
- One posting is an internship (HUD, 7), kept by the title rule.
- The site's 20 employers are still unknown, so this compares two samples; it does not recheck the same postings. The old count was also by employer, this one by posting.

## 2. The sample

### 2.1 Record of each posting

"Q1 r17" means query 1, result 17. YC postings show only an age ("created N ago" on 2026-12-23).

| # | Employer | Where found | Location | Level, and experience asked | Posted |
|---|---|---|---|---|---|
| 1 | Nash | Q1 r17 (Wellfound copy), Ashby board | Remote, US | Not stated | 2026-10-30 |
| 2 | Weave | Q2 r5, YC | San Francisco | Founding; YC field 1+ years | about 11 months ago |
| 3 | Buildkite | Q3 r2 (an older, closed posting), Greenhouse board | United States, West Coast | Senior | 2026-12-14 |
| 4 | Mento | Q3 r13 (closed Greenhouse posting), Ashby board | Los Angeles (hybrid), or Remote (address country United States) | Not stated; 3 to 5 years | 2026-12-16 |
| 5 | Relace | Q5 r1, YC | San Francisco | Not stated; YC field: new grads ok; text: 2+ years | over 1 year ago |
| 6 | Pump.co | Q5 r5 (an older posting), YC board | San Francisco | Not stated; text: 2 to 6 years (YC field: new grads ok) | about 2 months ago |
| 7 | HUD | Q5 r7 (HUD's other posting), YC board | San Francisco or Singapore | Intern | 8 days ago |
| 8 | HUD | Q5 r7, YC | San Francisco, Singapore, or remote in Asia or North America | Not stated; YC field 3+ years; text: 2+ years of software engineering | about 8 months ago |
| 9 | Bluejay | Q5 r12, YC | San Francisco | Not stated; YC field 1+ years | about 6 months ago |
| 10 | RamAIn | Q5 r20, YC | San Francisco | Founding; YC field 1+ years; text: 0 to 4 years | about 7 months ago |
| 11 | GOARC | Q6 r13, Workable | Franklin, Tennessee (hybrid) | Not stated | 2026-07-09 |
| 12 | Modal | Q8 r1 (board view), Ashby | New York or San Francisco | Not stated | 2026-10-13 |
| 13 | Modal | Q8 r1, Ashby | San Francisco or New York | Not stated | 2026-12-18 |
| 14 | Drata | Q8 r2, Ashby | San Francisco (hybrid) | Not stated; 1 to 3 years | 2026-12-10 |
| 15 | Lumos | Q8 r3, Ashby | Remote, United States | Not stated; 3 to 4 years | 2026-11-24 |
| 16 | Wafer | Q8 r4, Ashby | San Francisco | Not stated | 2026-12-09 |
| 17 | Edra | Q8 r7, Ashby | New York | Not stated; 5+ years | 2026-10-01 |
| 18 | Fireworks AI | Q8 r8, Ashby | San Francisco (hybrid) | Not stated | 2026-08-06 |
| 19 | Fireworks AI | Q8 r8 (board view), Ashby | San Mateo (hybrid) | Not stated | 2026-08-07 |
| 20 | Echelon | Q8 r9, Ashby | San Francisco or New York | Not stated; 2+ years of Clay | 2026-11-20 |
| 21 | EasyLlama | Q8 r10, Ashby | Remote, United States | Not stated; 3+ years | 2026-12-17 |
| 22 | AgentPhone | Q9 r2, YC | New York | Founding; YC field: new grads ok | about 1 month ago |
| 23 | Rovi Health | Q9 r5, YC | New York | Founding; YC field: new grads ok | about 6 months ago |
| 24 | Legion Health | Q9 r7, YC | San Francisco | Not stated; YC field 6+ years; text: 5+ years | about 5 months ago |
| 25 | Enumerate | Q10 r1, Greenhouse | Remote, United States | Not stated; 1 to 3 years | 2026-12-10 |
| 26 | DoorLoop | Q10 r3 (board view), Ashby | Miami (hybrid) | Not stated; 3+ years of software engineering | 2026-12-15 |
| 27 | DoorLoop | Q10 r3, Ashby | Remote, US East Coast | Not stated; 3+ years of software engineering | 2026-12-15 |
| 28 | LeanScale | Q10 r10, Ashby | Remote, United States | Not stated | 2026-03-12 |
| 29 | Reason | Q11 r6 (listed as Folsom AI), YC | San Francisco | Not stated; YC field 1+ years | about 1 month ago |
| 30 | Trellis AI | Q11 r7 (an older posting), YC board | San Francisco | Not stated; YC field: new grads ok; text: 2+ years | about 1 month ago |

### 2.2 What each posting names

Y means the posting's text names the item under the definitions in 1.4, after the review rule. "Printed steps" gives the steps when the posting prints them.

| # | Employer | Title | URL | Enrichment | APIs or webhooks | Intent or signals | Scoring or routing | SQL | Experiments | Deliverability | Clay | Python or JavaScript | CRM | AI agents or LLMs | Printed steps |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Nash | GTM Engineer | https://jobs.ashbyhq.com/Nash/9d8d5ebb-f2f4-483c-b1a6-0ffe0e3e9805 | Y | Y | Y | Y | Y | N | Y | N | Y | Y | Y | N |
| 2 | Weave | Founding GTM Engineer | https://www.ycombinator.com/companies/weave-3/jobs/Cvp3fnW-founding-gtm-engineer | N | N | N | N | N | N | N | N | N | N | N | Y: CEO calls, CTO interview, paid work trial (3 to 5 days) |
| 3 | Buildkite | Senior GTM Engineer | https://job-boards.greenhouse.io/buildkite/jobs/5510923008 | Y | Y | Y | Y | Y | N | N | N | Y | Y | Y | N |
| 4 | Mento | GTM Engineer | https://jobs.ashbyhq.com/mento/e62d2e80-53cd-448f-bfda-d7b28d48e41d | N | Y | Y | Y | N | Y | Y | N | N | Y | Y | N |
| 5 | Relace | GTM Engineer | https://www.ycombinator.com/companies/relace/jobs/9cATbuj-gtm-engineer | N | Y | Y | N | Y | Y | N | N | N | N | N | N |
| 6 | Pump.co | GTM Engineer | https://www.ycombinator.com/companies/pump-co/jobs/iU84mqZ-gtm-engineer | Y | Y | Y | Y | Y | Y | N | Y | Y | Y | Y | N |
| 7 | HUD | GTM Engineer Intern (Summer 2027) | https://www.ycombinator.com/companies/hud/jobs/CKb9GL5-gtm-engineer-intern-summer-2027 | Y | N | N | N | N | Y | N | Y | N | Y | N | N |
| 8 | HUD | GTM Engineer | https://www.ycombinator.com/companies/hud/jobs/S4iMOoe-gtm-engineer | Y | Y | N | Y | Y | N | N | N | Y | N | Y | Y: 2 technical interviews, work trial (5 days, pay not stated) |
| 9 | Bluejay | GTM Engineer | https://www.ycombinator.com/companies/bluejay/jobs/bJ6qvpe-gtm-engineer | Y | Y | Y | Y | Y | Y | N | Y | N | N | Y | Y: CEO call, paid take-home, review with live jam, team, references |
| 10 | RamAIn | Founding GTM Engineer | https://www.ycombinator.com/companies/ramain/jobs/hqvmyKN-founding-gtm-engineer | Y | Y | Y | Y | Y | Y | Y | Y | Y | N | Y | N |
| 11 | GOARC | Go-to-Market Engineer | https://apply.workable.com/goarc/j/F16F97D9A1/ | Y | Y | Y | Y | Y | Y | N | Y | N | Y | Y | N |
| 12 | Modal | GTM Engineer - Data Platform | https://jobs.ashbyhq.com/modal/dd6fe63b-8265-474e-b1f0-fcc1c5a28daf | Y | N | Y | Y | Y | N | N | N | Y | N | Y | N |
| 13 | Modal | GTM Engineer - AE Velocity | https://jobs.ashbyhq.com/modal/670abc68-f1a0-415e-ac90-8bd477746d9b | N | Y | Y | N | Y | N | N | N | Y | N | Y | N |
| 14 | Drata | GTM Engineer | https://jobs.ashbyhq.com/drata/21436d34-e51b-41e4-b249-e6491465e34e | Y | Y | Y | Y | N | N | N | Y | N | Y | Y | N |
| 15 | Lumos | GTM Engineer | https://jobs.ashbyhq.com/lumos/c45521e0-5007-46be-af9d-81f94b5a2334 | Y | N | Y | Y | Y | N | N | Y | Y | Y | Y | N |
| 16 | Wafer | GTM Engineer | https://jobs.ashbyhq.com/wafer/2c4cc400-f85c-435a-8904-b981c6f5ed56 | N | Y | Y | N | Y | N | N | N | Y | N | Y | N |
| 17 | Edra | GTM Engineer | https://jobs.ashbyhq.com/edra/a85223f1-dd24-426c-be18-4073d3f9337d | Y | Y | Y | N | N | Y | Y | N | N | N | N | N |
| 18 | Fireworks AI | GTM Engineer | https://jobs.ashbyhq.com/fireworks/01166f87-1b1f-4e2e-8b7d-be6708566434 | Y | N | Y | N | N | Y | N | Y | N | Y | Y | N |
| 19 | Fireworks AI | GTM Engineer, Marketing & SDR | https://jobs.ashbyhq.com/fireworks/04e5e023-d9cc-4785-b410-7364d4f4fe15 | Y | Y | Y | Y | Y | Y | N | Y | N | Y | N | N |
| 20 | Echelon | GTM Engineer | https://jobs.ashbyhq.com/echelon/ea75f54e-8346-4b7f-93e2-3a6200ffb6f5 | Y | Y | Y | N | N | Y | Y | Y | Y | Y | Y | N |
| 21 | EasyLlama | GTM Engineer | https://jobs.ashbyhq.com/easyllama.com/8d0f6ffe-9e20-493f-a8fe-d0453a9d3ba5 | Y | Y | N | Y | Y | Y | N | Y | Y | Y | Y | N |
| 22 | AgentPhone | Founding GTM Engineer | https://www.ycombinator.com/companies/agentphone/jobs/u7rMAaC-founding-gtm-engineer | N | Y | N | N | N | Y | N | N | N | N | N | N |
| 23 | Rovi Health | Founding GTM Engineer | https://www.ycombinator.com/companies/rovi-health/jobs/8xkizlu-founding-gtm-engineer | N | N | N | N | N | N | N | N | N | N | N | N |
| 24 | Legion Health | Go-to-Market (GTM) Engineer (backed by Y Combinator, $5M+ ARR, $23M+ raised) | https://www.ycombinator.com/companies/legion-health/jobs/KPlIlQz-go-to-market-gtm-engineer-backed-by-y-combinator-5m-arr-23m-raised | Y | Y | Y | Y | Y | Y | N | Y | Y | Y | Y | Y: founder interview, systems deep dive, references |
| 25 | Enumerate | GTM Engineer | https://job-boards.greenhouse.io/enumerate/jobs/4546478009 | Y | Y | Y | Y | Y | N | N | Y | Y | Y | Y | N |
| 26 | DoorLoop | GTM Engineer | https://jobs.ashbyhq.com/doorloop/3db6fd80-aa08-42dd-909d-062280d482b4 | N | Y | Y | Y | N | Y | N | N | N | Y | Y | N |
| 27 | DoorLoop | GTM Engineer (Remote, US East Coast) | https://jobs.ashbyhq.com/doorloop/3f8fa66d-ce66-4edb-9afe-c69604f89f64 | N | Y | Y | Y | N | Y | N | N | N | Y | Y | N |
| 28 | LeanScale | GTM Engineer | https://jobs.ashbyhq.com/leanscale/347ca32c-272a-4bfe-b67a-ed517ee2cd6a | Y | N | N | N | N | N | N | N | N | Y | N | N |
| 29 | Reason | GTM Engineer | https://www.ycombinator.com/companies/reason/jobs/Sd6rTgj-gtm-engineer | N | N | N | N | Y | N | N | N | Y | N | Y | Y: founder call, live sprint (45 min), paid work trial (1 to 3 days) |
| 30 | Trellis AI | GTM Engineer | https://www.ycombinator.com/companies/trellis-ai/jobs/8fi0h9j-gtm-engineer | Y | Y | Y | N | Y | Y | N | Y | Y | Y | Y | N |
| | Total Y | | | 20 | 22 | 22 | 17 | 18 | 17 | 5 | 14 | 15 | 18 | 22 | 5 |

## 3. Counts and shares, next to the site's numbers

Recount: 30 postings. Site: 20 employers, as `revops-topics-1.js` (topic enrich) and the count note give them. "Close" means within about 10 points.

| Item | Recount | Share | Site | Site share | Gap in points | Close? |
|---|---|---|---|---|---|---|
| Enrichment | 20 of 30 | 66.7% | 18 of 20 | 90% | 23.3 lower | No |
| APIs or webhooks | 22 of 30 | 73.3% | 17 of 20 | 85% | 11.7 lower | No, just outside |
| Intent or signals | 22 of 30 | 73.3% | 16 of 20 | 80% | 6.7 lower | Yes |
| SQL | 18 of 30 | 60.0% | 16 of 20 | 80% | 20.0 lower | No |
| Lead scoring or routing | 17 of 30 | 56.7% | 14 of 20 | 70% | 13.3 lower | No |
| Experiments | 17 of 30 | 56.7% | 10 of 20 | 50% | 6.7 higher | Yes |
| Deliverability | 5 of 30 | 16.7% | 3 of 20 | 15% | 1.7 higher | Yes |

- **Per employer** (26 employers; an employer counts once if any of its sampled postings names the item): enrichment 18 of 26 (69.2%), APIs or webhooks 21 (80.8%), intent or signals 19 (73.1%), SQL 17 (65.4%), lead scoring or routing 16 (61.5%), experiments 15 (57.7%), deliverability 5 (19.2%), AI agents or LLMs 20 (76.9%). By employer, APIs (4.2 lower) and scoring or routing (8.5 lower) come within 10 points of the site; enrichment (20.8 lower) and SQL (14.6 lower) still do not.
- **Without the review rule** (the script alone): APIs 24 of 30, signals 23, experiments 16, AI agents or LLMs 26; the other items are the same. No conclusion changes.
- **Experiments as a duty or skill** (run or design experiments, A/B tests, experiment readouts, testing plays or messaging): 13 of 30 (43.3%). The other 4 name experimenting only as a trait of the person, such as liking to try new AI tools (Mento, GOARC, and both Fireworks AI postings).
- **Also recorded:** Clay by name 14 of 30 (46.7%); Python or JavaScript 15 (50.0%); a CRM (Salesforce or HubSpot) 18 (60.0%); AI agents or LLMs in the job's work 22 (73.3%), or 25 if mentions of the company's product or a perk count. The count note, which the site does not quote for these, gave Clay 14 of 20 (70%), Python 12 of 20 and AI models or agents in all 20.
- **Printed interview steps:** 5 of 30 (16.7%): Weave, HUD (the full-time posting), Bluejay, Legion Health and Reason. A founder or CEO call in 4 (Weave, Bluejay, Legion Health, Reason); a take-home in 1 (Bluejay, paid); a live build in 2 (Bluejay's live jam on a systems problem, Reason's 45-minute live sprint); a work trial in 3 (Weave 3 to 5 days, paid; HUD 5 days, pay not stated; Reason 1 to 3 days in person, paid). The count note found steps at 3 of its 20 employers (15%). Four of the five are already among the site's 8 printed loops. Legion Health is not: it prints a resume and application screen, a founder interview, a GTM and AI systems deep dive, and reference checks, with an estimated time to hire of 2 weeks.
- **Supporting count for the gtmmeasure tag** (outside the definitions above): 25 of 30 postings use a measurement word (measure, metrics, conversion, attribution, ROI, meetings booked, pipeline created or a reply rate), and 7 of 30 name meetings booked, pipeline created, generated or sourced, or a reply rate (Nash, Bluejay, RamAIn, Drata, Edra, Echelon, Trellis AI).

## 4. Fixes needed

How these were checked: a script copied each Current text from its file and confirmed that it occurs exactly once there (all 9 do) and that no replacement holds an em or en dash. RX1-1 to RX1-4 were applied together to a scratch copy of the repository: `node check-data.js` exits 1 both before and after, with the same list of problems before and after in each run. Those problems were already in the repository: the count was 58, 57 and 59 in three runs between 14:15 and 14:30 on 2026-12-23, because other sessions are editing the site. One of them is in the revops guide (`subjects: revops#sheettest belongs to no subject`), and these fixes do not touch it. The only change in the output is that the revops guide counts one more source (111 to 112 in the last run), and it reports no problem with `gtmrecount` or `gtmcount`. No site model answer or site table is touched; RX1-7 and RX1-8 keep the 3 cells of their research-note table rows. Apply RX1-2 together with RX1-1, because RX1-1 cites the new key.

### RX1-1: site/data/interview/revops-topics-1.js, topic enrich, why

Enrichment (23 points lower), APIs (12 lower) and scoring or routing (13 lower) are not close, so the sentence takes the new counts and cites the recount.

Current:

```text
why: "Of 20 employers with GTM engineer postings, 18 name enrichment, 17 APIs, 16 signals and 14 scoring or routing. [[gtmcount]]
```

Replacement:

```text
why: "In 30 GTM engineer postings read on 2026-12-23, 20 name enrichment, 22 APIs or webhooks, 22 signals and 17 scoring or routing. [[gtmrecount]]
```

### RX1-2: site/data/interview/revops-sources.js, sources, a new key after gtmcount

Adds the source that RX1-1 cites. The first line is the unchanged end of the gtmcount line.

Current:

```text
u: NOTES + "coverage_se_presales.md" },
```

Replacement:

```text
u: NOTES + "coverage_se_presales.md" },
      gtmrecount: { g: CAND, t: "Our recount: 30 GTM engineer postings in the United States, read on 2026-12-23, and what each one names (research note)", u: "https://github.com/austin931114/job-search/blob/main/research_notes/Solutions%20and%20GTM%20prep%20second%20review/gtm_postings_recount.md" },
```

### RX1-3: site/data/interview/revops-sources.js, source gtmcount, title (recommended)

After RX1-1 and RX1-4, no site text uses the note's unlisted count of 20 employers. The key still backs the 8 printed loops and the notes on Clay's postings (topic gtmloop), so the title keeps those.

Current:

```text
t: "Our count: 8 printed GTM engineer loops and 20 employers' postings (research note, 2026-12-23)"
```

Replacement:

```text
t: "Our count: 8 printed GTM engineer loops, and notes on Clay's postings (research note, 2026-12-23)"
```

### RX1-4: site/data/paths.js, family gtm, sure

The sheet's "how sure" line names the old sample. The line ends with "(Research notes 36 and 45)"; RX1-5 and RX1-6 put the recount into note 36. No file starting with 45 was in `research/` at 14:15 on 2026-12-23 (other sessions may be writing it).

Current:

```text
Counted in 8 startup postings that print their steps, and in the postings of 20 employers.
```

Replacement:

```text
Counted in 8 startup postings that print their steps, and in 30 GTM engineer postings read on 2026-12-23.
```

**Related places outside the site files.** The AGENTS.md rule says a corrected fact can stand in several places, so these research notes hold the same old numbers.

### RX1-5: research/36-solutions-gtm-verification-2026-12-23.md, table row for topic enrich

Current:

```text
Of 20 employers with GTM engineer postings, 18 name enrichment, 17 APIs, 16 signals and 14 scoring or routing. Adaption asks
```

Replacement:

```text
In 30 GTM engineer postings read on 2026-12-23, 20 name enrichment, 22 APIs or webhooks, 22 signals and 17 scoring or routing (list in research_notes/Solutions and GTM prep second review/gtm_postings_recount.md). Adaption asks
```

### RX1-6: research/36-solutions-gtm-verification-2026-12-23.md, item 10, SQL on business data

Current:

```text
named in the postings of 16 of 20 GTM employers,
```

Replacement:

```text
named in 18 of 30 GTM engineer postings read on 2026-12-23,
```

### RX1-7: research_notes/Solutions and GTM prep verification/coverage_se_presales.md, Recommended tag table, row "GTM build skills"

Current:

```text
| GTM build skills: enrichment, APIs, SQL, scoring and routing | More important (GTM) | 18, 17, 16 and 14 of 20 GTM employers' postings |
```

Replacement:

```text
| GTM build skills: enrichment, APIs, SQL, scoring and routing | More important (GTM) | 20, 22, 18 and 17 of 30 GTM engineer postings in the recount of 2026-12-23 (the 20 employers above were never listed) |
```

### RX1-8: research_notes/Solutions and GTM prep verification/coverage_se_presales.md, Recommended tag table, row "Clay hands-on"

Current:

```text
| Clay hands-on | More important (GTM, if named) | 14 of 20 postings name Clay;
```

Replacement:

```text
| Clay hands-on | More important (GTM, if named) | 14 of 30 postings name Clay in the recount of 2026-12-23;
```

### RX1-9: research_notes/Solutions and GTM prep verification/coverage_se_presales.md, section 6, the count sentence

Current:

```text
deliverability 3. AI models or agents appear in all 20 (a broad pattern).
```

Replacement:

```text
deliverability 3. AI models or agents appear in all 20 (a broad pattern). The 20 employers were not listed, so this count cannot be rerun. A recount of 30 listed postings on 2026-12-23 found enrichment 20, APIs or webhooks 22, intent or signals 22, SQL 18, lead scoring or routing 17, experiments 17, Clay 14 and deliverability 5 ([recount](../Solutions%20and%20GTM%20prep%20second%20review/gtm_postings_recount.md)).
```

## 5. Do the tags still hold?

- **Topic enrich (More important): holds.** Each of its four parts is named by a majority of the 30 postings: enrichment 20, signals 22, APIs or webhooks 22, scoring or routing 17. The one printed take-home in the sample, Bluejay's, lists a lead enrichment and scoring workflow among its example tasks. Only the numbers in its why change (RX1-1).
- **Topic gtmmeasure (More important): holds.** Experiments are named in 17 of 30 postings (56.7%, against 10 of 20 in the old count), 13 of them as a duty or skill; 25 of 30 use a measurement word, and 7 of 30 name meetings booked, pipeline or a reply rate. The topic's own reasons are qualitative (Adaption's measures, Clay's red flag, GTME Pulse), and nothing here goes against them. Its email half rests on deliverability, which is rare, and key idea 17 already tags that part less.
- **Key idea 17 in revops-review.js, deliverability (Less important): holds.** Deliverability is named in 5 of 30 postings (16.7%, against 3 of 20 before). It is not Can skip: in those 5 it is a duty (Nash owns sending infrastructure and deliverability; Mento names sending domains, authentication and warm-up; Echelon asks for domain setup, warmup and inbox rotation; RamAIn and Edra own or monitor deliverability), and one of the red flags in Clay's hiring guide is about deliverability or data quality (checked in the second review, rows GL-10 and GM-5: https://www.clay.com/blog/how-to-hire-a-gtm-engineer).
