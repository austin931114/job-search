# Fixes in the solutions guide, first part (2026-12-23)

Scope: the Shallow and Missing rows of the four scoring files whose place is in `site/data/interview/se-topics-1.js` (topics loopse, loopfde, recruiter, manager, why, stories, leader, discovery, demo, present, objections, pilot, value, sales, teach, upset, rfp), plus new sources in `se-sources.js` (keys `qb1_`), new solutions prompts at the end of the prompts in `site/data/behavioral.js`, and new quiz items at the end of `site/data/q/seloop.js` and `site/data/q/demo.js`. Nothing in `q/discovery.js` changed.

How it was checked. Every employer fact was read again in the question files of this folder (the row named in the table) before it went in. Pages opened again on 2026-12-23: four Aced reports (Palantir 7af2ed and 19071e, Databricks 8691fa, Sierra 99c71f, Stripe 6a178a), the Databricks platform page, Ashby's job board, the Apache HDFS design page, and two definition pages (Google Cloud, IBM) for the quiz item on AI and machine learning. Taro answered with "too many requests", so Taro facts rest on the question files. Every answer under What they ask next has at most 60 words. After the last edit, `node check-data.js` lists no problem in these files (it lists 50 in other editors' files; see section 5). `site/data/picks.js` is out of date: run `node tools/subject-picks.js`.

The second review (research_notes/Solutions and GTM prep second review) was read first. None of its wording was undone. The `pilot` why field (RE-26, RE-27) was not touched.

## 1. Changes

| Place | What changed | Rows it fixes | Sources |
|---|---|---|---|
| `se-sources.js` | 41 new sources, keys `qb1_`, in one block after `tally_fde`: qb1_tally, qb1_jd, qb1_partner, qb1_pal_why, qb1_pal_gov, qb1_pal_all, qb1_anth, qb1_pal_next, qb1_dbx_next, qb1_sierra, qb1_mongo, qb1_oai1, qb1_oai2, qb1_sfops, qb1_pf_se, qb1_pal_fde1, qb1_pal_fde2, qb1_pal_ds1, qb1_pal_ds2, qb1_pal_goal, qb1_oai_exec, qb1_psa_risk, qb1_snow_fs, qb1_pal_path, qb1_ac_goog, qb1_stripe_cl, qb1_glean_obj, qb1_airbnb, qb1_pf_sol, qb1_pf_sol2, qb1_adyen, qb1_ashby_esc, qb1_gce_arch, qb1_gce_gd, qb1_elastic, qb1_snow_gen, qb1_simpro, qb1_training, qb1_samsara, qb1_dbx_plat, qb1_hdfs. Each is cited at least once | All rows below | The URLs in the question files; tally_before.md, jd_depth.md and partner_delivery.md on GitHub |
| `why`, see | Now also links "Why this kind of job, after AI engineering?" and "\"Are you a US citizen?\" Clearances and Northern Virginia" in the hiring guide | FD-2, FD-3 | |
| `why`, more | Two bullets: C01 is the largest cluster (32 rows) and C38 adds 12; what Palantir, Anthropic, OpenAI, Databricks, Sierra, Google, MongoDB and Salesforce asked, each marked when it rests on one report or a search summary | FD-1, FD-3, FD-4, FD-45, FD-88, FD-93, PX-5, PX-77, SE-35, GT-30 | qb1_tally, c_palds, c_palwhy, qb1_pal_why, qb1_pal_all, qb1_pal_gov, c_palinf, qb1_anth, qb1_oai1, qb1_oai2, qb1_dbx_next, qb1_sierra, qb1_pal_next, qb1_pf_se, qb1_mongo, qb1_sfops |
| `why`, checks | Three: read the mission page and one critic; for a public company, its risk factors and last earnings call; learn a product fast (getting started guide, price page, one customer story, the last two release notes) | FD-1, FD-4, GT-30, C38 rows | qb1_sfops |
| `why`, next | 14 rows in chains: what you care about, then contested customers, then AI safety; what you know about us, then how we started, then what you do not like, then the next five years; next role, then "Why that?", then three years, then how long you would stay; why not engineering; the most important part of presales; government agencies | FD-1, FD-3, FD-4, FD-45, FD-88, FD-92, FD-93, PX-5, PX-36, PX-77, SE-35, GT-30 | survey |
| `why`, deep (new) | A product map with Databricks as the example: table formats, Unity Catalog, SQL warehouse, Lakeflow, Agent Bricks, Lakebase, Genie | SE-15 | dbx_pdf, qb1_dbx_plat |
| `loopse`, next | A chain after "Will I have to code?": remote work in GitLab's talk, then when writing it down was not enough | SE-5 | gl_peer (already cited in the row before) |
| `loopfde`, more | "The question that comes back most": why forward deployed and not a software engineer job, 8 Palantir reports from October 2024 to March 2026, and the London report that adds fit and skills | FD-2 | qb1_tally, qb1_pal_fde1, qb1_pal_fde2 |
| `loopfde`, next | A 3-row chain at the top: the contrast with a product engineer, what you will miss, which skills | FD-2 | |
| `recruiter`, see | Adds "The recruiter screen: what it checks, and what ends it" and "Tell me about yourself: 60 seconds, one version for each job family" | FD-92 | |
| `recruiter`, more | One bullet: an industry you have not served (Snowflake), the big choices in your career (Palantir), what you learn outside work (Google guide), whether you still code (OpenAI) | PX-38, SE-29, FD-13, PX-69, FD-45 | qb1_snow_fs, qb1_pal_path, qb1_ac_goog, qb1_oai1, qb1_oai2 |
| `recruiter`, next | Cloud experience; a chain after the customer share: do you still code, then what you built or learned lately; a chain on banks: have you worked with any, then why trust you; the big choices in your career | PX-33, FD-45, PX-69, PX-38, SE-29, FD-13 | |
| `manager`, more | Managers also ask about your risks six months in (Pennylane, one search summary) | PD-35 | qb1_psa_risk |
| `manager`, next | After the hardest part: were you ever really stuck; a 3-row chain: what is most likely to go wrong, how would we know early, what would you need from me | FD-10, PD-35 | |
| `stories`, see | Adds "Why people weren't hired" in the support guide | PX-8 | |
| `stories`, table | Three rows: a strong reason not to go ahead (objections); work handed over (delegation); something built or explained that helped a customer say yes | FD-86, IM-17, PX-56 | |
| `stories`, more | One bullet: Glean (objection), Airbnb (delegation), PwC (helped win a deal), each one report; Palantir's weakness question with its follow-ups; Stripe on deciding for a client | FD-86, IM-17, PX-56, PX-8, FD-79 | qb1_glean_obj, qb1_airbnb, qb1_pf_sol2, c_palds, qb1_stripe_cl |
| `stories`, next | A 3-row chain on a weakness in this job (when it last showed, why you do it); deciding for a client who is away | PX-8, FD-79 | |
| `leader`, more | One bullet: which problem you would choose and what you would build (two Palantir screens), the intern's chain on career and what to create, Palantir's own page on what you are passionate about, OpenAI on executives | FD-8, FD-10, FD-94, FD-44 | qb1_pal_ds1, qb1_pal_ds2, qb1_pal_goal, pal_hired, qb1_oai_exec |
| `leader`, next and see (new) | A 3-row chain: any problem, then what impact means, then what you would build; senior executives; what you care about in your own time. See: "Why this job, and why them?" and the hiring guide's topic on switching | FD-8, FD-9, FD-10, FD-44, FD-94 | |
| `sales`, more | When you are the seller: PostHog's technical interview for technical account executives; prospecting and closing explained | SE-55 | posthog |
| `sales`, next and see (new) | A 3-row chain for a technical account executive: finding new customers, getting to a yes, a yes that stalls (champion explained). See: technical account manager and objections topics | SE-55 | |
| `present`, more | Two bullets: a Google Cloud panel that wanted more architectural depth (one Reddit post, relayed); a talk about the cloud for leaders who are not technical (search summary) | PD-25, PD-19 | qb1_gce_arch, qb1_gce_gd |
| `present`, next | A 3-row chain: we expected more architecture, why not the other design, what you would change; the cloud talk for leaders | PD-25, PD-19 | |
| `teach`, tag, why, see | Tag Less to More (section 2). New why: 15 of 417 rows; Elastic, Snowflake and MongoDB name the ideas; 6 of 10 postings read in depth name AI. The old facts stay. See adds "An AI agent that acts: tools, steps, limits" and "How a language model works" | C14 and C36 rows | qb1_tally, qb1_elastic, qb1_snow_gen, qb1_mongo, qb1_jd, tally_se, quota, gl_peer, sauna, tally_fde |
| `teach`, next | Your coding approach for someone who does not code; a 4-row chain: AI and machine learning, generative AI, an AI agent for an office manager, then for an engineer (the mechanism is left to "How a language model works"); a 10 to 15 minute teaching talk; the hardest part of a complex product | PX-23, SE-40, PD-28, SE-34, IM-52, IM-73, IM-63 | qb1_simpro, qb1_training, ashby_spec |
| `discovery`, more | Partner architect loops show no buyer discovery or demo; points to "Partner solutions architect" | Note from the task | tally_se, qb1_partner |
| `discovery`, next | A 3-row chain: how far to dig, "We don't know what it costs", "Why so many questions?" | Chain rule | |
| `demo`, more | ThoughtSpot (a demo for a CTO and for a product manager), Samsara (devices you install), and partner loops as the exception | PX-46, SE-20 | qb1_pf_sol, qb1_samsara, qb1_partner |
| `demo`, next | A 3-row chain: two audiences on one call, an engineer who keeps cutting in, which part they need first; a demo with devices you set up | PX-46, SE-20 | |
| `objections`, next | "Is your product better than theirs?" now follows "Which competitor worries you?"; new rows: a database against Hadoop; "Let me think about it"; an objection that you could not answer | SE-37, FD-86, PX-61 | qb1_hdfs, qb1_mongo |
| `upset`, tag, what, why, next | Tag Can skip to Less (section 2). What: Ashby's 45-minute mock customer escalation call. Why: 7 of 417 rows, with the old verified facts kept and the "no report" sentence scoped to our second count. Next: staying calm in an escalation | IM-3, PD-14, PD-23, FD-79, IM-46, PX-51, PX-61 | qb1_tally, qb1_adyen, qb1_gce_gd, qb1_stripe_cl, qb1_ashby_esc, qb1_pf_sol2 |
| `rfp`, tag, why | Tag Can skip to Less (section 2). Why starts with 3 of 10 postings read in depth (Appspace, SAI360, NICE); the old facts stay | Tag rule | qb1_jd |
| `behavioral.js`, sef-p10 | "Tell me about a time when someone gave you a strong reason not to go ahead." Cluster persuade, More important | FD-86, PX-61 | Glean report on Taro (src) |
| `behavioral.js`, sef-p11 | A time you handed work to someone and let them own it. Cluster lead-team, Less important | IM-17 | Airbnb report on Taro (src) |
| `behavioral.js`, sef-p12 | A time something you built or explained helped a customer or a user say yes, with a tip for people without sales history. Cluster built-used, More important | PX-56 | Prepfully, page 2 (src) |
| `behavioral.js`, sef-p13 | Which part of this job you will need most help with, and how it would show. Cluster weakness, More important | PX-8, PD-35 | Aced 414e04 (src) |
| `behavioral.js`, sef-p14 | Getting people who did not report to you to put in real effort; follow-up on what you care about. Cluster influence, Less important | FD-94 | Palantir getting hired page (src) |
| `q/seloop.js`, sel-15 | Why forward deployed and not a product team: which answer shows the difference | FD-2 | fde_strategist.md on GitHub |
| `q/seloop.js`, sel-16 | How AI, machine learning and deep learning nest, with generative AI in the explanation | SE-40, PD-28 | IBM page on AI, machine learning, deep learning and neural networks |
| `q/seloop.js`, sel-17 | Deciding for a client who is away, inside agreed limits | FD-79 | Aced 6a178a |
| `q/demo.js`, demo-14 | A demo with devices you install yourself | SE-20 | Samsara report on Taro |
| `q/demo.js`, demo-15 | What a head of engineering and a product manager each need to see | PX-46 | Prepfully solutions engineer page |

Each new prompt, follow-up and quiz item is written on the theme of a reported question, not copied from it. No take-home content, no names of candidates or recruiters, and no links to submissions went in.

## 2. Tag changes

The second review checked the older tags of these three items (its labels say se-topics-2.js, but the topics are in se-topics-1.js).

| Item | Change | Our evidence | Their reason, and which is stronger |
|---|---|---|---|
| `se#t-teach` | Less to More | 15 of 417 rows: 10 in C14 (explain a technical idea simply) and 5 in C36 (a teaching or training session). Elastic, Snowflake and MongoDB asked about AI ideas (SE-40, PD-28, SE-34). 6 of the 10 solutions and presales postings read in depth name AI, most for someone who explains it (jd_depth.md). scoring_se_partner.md, tag evidence 1, suggests More | V-110 found the why and the tag Less "Correct" on the older counts: 0 of 20 solutions loops print a teaching round. Ours is stronger: the older count is about printed rounds, the question bank counts questions asked inside rounds, and both facts stay in the text |
| `se#t-upset` | Can skip to Less | 7 of 417 rows ask about a difficult, stubborn or unhappy customer or an escalation: IM-3 (Adyen), PD-14 and PD-23 (Google), FD-79 (Stripe), IM-46 (Rippling take-home), PX-51 (PwC), PX-61 (Meta). They sit in C04 (13 rows). Ashby's open posting for a manager of implementations in Europe prints a 45-minute mock customer escalation call (qb1_ashby_esc) | V-88 and V-89 found the why and Can skip "Correct", from coverage_se ("Can skip for SE, keep for customer success"). Ours is stronger: Can skip needs evidence that interviews do not test it, and a lack of reports is not that evidence. Here there is positive evidence that they do. Not More for solutions engineers, because none of the 20 solutions loops that print steps has one |
| `se#t-rfp` | Can skip to Less | 3 of the 10 solutions and presales postings read in depth ask you to answer requests for proposal or for information: Appspace, SAI360, NICE (jd_depth.md). No source says that interviews leave it out | V-86 and V-87 found the why and Can skip "Correct": both older notes recommend Can skip (0 of 20 loops, 2% of postings, 5.8 of 10 from managers). Ours is stronger on the tag rule, and their facts stay in the text. Not More, because it is seldom a round |

The `why` lines use the real counts. The task's example ("13 of 417") is the size of cluster C04, not the number of upset-customer rows, so the upset line says 7.

## 3. Subject and sheet changes for the caller

These files were not edited: subjects.js, paths.js, files.js, picks.js.

- New text inside existing topics (more, next, checks, deep, table rows, see) needs no new subject. Each topic already belongs to one: `why` (se#why), `recruiter` (se#recruiter), `project` (se#manager, se#present), `stories` (se#stories), `leader` (se#leader), `rounds-solutions` (se#loopse), `rounds-fde` (se#loopfde), `discovery`, `demo`, `objections` (se#objections, se#sales), `explain` (se#teach), `angry` (se#upset), `pilot` (se#rfp).
- New prompts sef-p10 to sef-p14: subject `stories`, which links behavioral.html. subjects.js has no field for single prompts.
- Quiz items, after `node tools/subject-picks.js`: sel-15 lands in `rounds-solutions` (all: seloop) and `rounds-fde` (find: forward deployed); sel-17 lands only in `rounds-solutions`; demo-14 and demo-15 land in `demo` (rest: demo).
  - Add `sel-16` to the `q` field of subject `explain` (it is about explaining AI terms; otherwise it sits only in `rounds-solutions`).
  - Optional: add `sel-17` to the `q` field of `rounds-fde`.
- Sheets: `teach` is now More important. Check the tag of subject `explain` on the solutions and forward deployed sheets in paths.js. `angry` and `pilot` read `se#upset` and `se#rfp`, which moved from Can skip to Less important; their sheet tags may need the same check.

## 4. Gaps left, and where they belong

| Rows | Gap | Belongs to |
|---|---|---|
| FD-13 (second half) | A trait you dislike in others, and working with such people | Prompt cc-03 (another session's): add role `solutions` |
| FD-94 | A solutions role on the existing prompt about motivating others | sef-p14 now covers it; adding `solutions` to sup-b11 is optional |
| FD-26, FD-27, FD-28, PX-17 | Learning a made-up query language or a product live, as the rules pile up | `se#t-learning` and `se#t-change` (se-topics-2.js) |
| FD-51, PX-9 | Hard algorithm tests | `se#t-algo`, `se#t-assessment` (se-topics-2.js). scoring_impl_gtm.md also asks to change the `se#t-algo` sentence "No implementation or integration report names one either" (IM-30, IM-32, IM-35) |
| IM-20 | Stripe intake call: how payments work | `sol-api` (guide/solutions.js) and `design#t-webhooks` |
| IM-41 | Epic: many customer cases in one long meeting | The qb2 editor (source qb2_epic2) |
| IM-47 | Rippling: a case presentation on an operating model | `se#t-delivery` (se-topics-2.js) or the revops guide |
| SE-2 | GitLab DevSecOps at several levels | `sol-devsecops` (guide/solutions.js) |
| SE-43 | Arize: live pandas and data science ideas | `se#t-coding` (se-topics-2.js) |
| GT-2, GT-46 | Clay pitch; Clipboard application review | Revops guide and posting-skills |
| PD-38, PD-39, PD-42 | Salesforce platform questions | `se#t-sfdc` (se-topics-2.js, new; it belongs to no subject yet) |
| PD-46 | Shopify Life Story | `se#t-partner` (se-topics-2.js) |
| SE-40, PD-28, SE-34 (mechanism) | How a model makes the next word, and how an agent loop runs inside | "How a language model works" in the design guide. `se#t-teach` now links it in see |

## 5. The same wording elsewhere, and other files

- Old tags in research notes (not edited; they record what was decided then): research/36-solutions-gtm-verification-2026-12-23.md lines 245 and 246 (rfp and upset to Can skip); research_notes/Solutions and GTM prep verification/se_guide_tags_and_topics.md lines 18 and 19; coverage_se_presales.md lines 317, 319 and 320; coverage_fde_implementation.md line 747. A note there that the tags changed on 2026-12-23 would help.
- The old sentence "no implementation or integration report names one" (upset) is now "No implementation or integration report in our second count has a played angry customer either." It appears in the notes above and in the second review's V-88 only, not in other site files.
- `private/solutions-fde-guide/` is not on this computer, so its copy could not be searched.
- `check-data.js` after the last edit: 50 problems, all in other editors' files: unknown sources in `dataeng thload` and `dataeng docs`, unused sources in `aieng` and `design`, `data/guide/changes.js` missing from files.js, and topics without a subject (se#sfdc, design#llmwork, design#mlsystem, revops#sheettest, aieng#d-live, aieng#d-recsys, dataeng#docs).
