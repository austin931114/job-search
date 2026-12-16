# LLM performance on pre-employment assessments, and how often candidates use AI (evidence as of December 2026)

Source labels used throughout: **[PR]** peer-reviewed journal article; **[PP]** preprint (arXiv/SSRN, not peer-reviewed or status unknown); **[V]** vendor research or vendor-run survey (commercial interest in the result); **[P]** practitioner or informal experiment; **[S]** secondary press coverage of someone else's data. Model versions and data-collection dates are given wherever the source reports them; "not retrieved" means the paywalled full text could not be read.

## 1. Personality / work-style questionnaires under applicant ("fake good") instructions: do LLMs produce an "ideal candidate" profile, and do forced-choice formats resist better than rating scales?

### Takeaway
Since GPT-4 (June 2023), LLMs told to answer as an ideal applicant produce near-ceiling profiles on the job-relevant traits of single-statement rating scales (GPT-4 scored at the 99th to 100th percentile of human student fakers). Forced-choice (FC) formats cut this advantage for weaker models, but they do not remove it. The most recent peer-reviewed stress test (IJSA, July 2026) found that two of three frontier models outscored incentivized human professionals in every format, both FC designs included. Vendor reports (SHL 2023, Thomas 2025, Korn Ferry 2026) are more reassuring, but they used older or unnamed models and publish no numbers.

### Cited Findings
**Peer-reviewed**
- [PR] **Phillips & Robie (2024a), "Can a computer outfake a human?"**, *Personality and Individual Differences* 217:112434 (online 6 Oct 2023).
  - **Method:** ChatGPT-3.5, ChatGPT-4, Jasper and Google Bard were tested in **June 2023**. Each was prompted with a sales job description to give ideal responses. The comparison group was archival data from **N = 869 undergraduates** at four universities (two in Canada, two in the US) who had been told to respond as if applying for the sales job. Both measures used the same adjective pool. The single-stimulus (SS) version had 20 adjectives per scale on a 7-point scale. The FC version had 40 pairs of desirability-matched adjectives. The target traits were extraversion and conscientiousness.
  - **Single-stimulus results:** Most LLMs scored at or above the student fakers' median; the exception was Bard on extraversion, at the 33rd percentile. GPT-4 scored at the **99th percentile (extraversion) and 100th percentile (conscientiousness)**.
  - **Forced-choice results:** Most LLMs fell at or below the student median. GPT-3.5 and Jasper scored 31.6 on extraversion (32.6th percentile, d = -0.62); Bard scored 61.9 on conscientiousness (64.7th percentile). GPT-4 still did well:
    - extraversion 73.7 vs 45.1 for students (SD 22.0), **d = 1.30**, 85.2nd percentile;
    - conscientiousness 90.5 vs 52.6 (SD 19.5), **d = 1.95**, 98.4th percentile.
  - **Summary:** GPT-4 faked better than **99.6%** of students on the Likert-type measure and **91.78%** on the FC measure. The authors conclude that generative AI may make preventing faking on noncognitive selection tests much more difficult.
  - **Limitations:** Only free public models were tested, all in June 2023. — [PDF of article](https://gwern.net/doc/psychology/personality/2023-phillips.pdf); [DOI](https://doi.org/10.1016/j.paid.2023.112434)
- [PR] Laurier's summary of Phillips & Robie (2024a) says the authors point to timed assessments or lock-down browsers as countermeasures. — [Wilfrid Laurier University](https://wlu.ca/academics/research/researchers/researcher-profiles/student-researchers/can-a-computer-outfake-a-human.html)
- [PR] **Phillips & Robie (2024b), "Hacking the perfect score on high-stakes personality assessments with generative AI"**, *Personality and Individual Differences* 231:112840 (Dec 2024; SSRN preprint 4826678).
  - **Method:** 655 business students and several LLMs; phrase-based FC measures compared with single-stimulus items.
  - **Result:** Phrase-based FC resisted LLM manipulation better than SS, but ChatGPT models still scored above the student population.
  - **Caveat:** This summary comes from the abstract as shown in search results; the model versions were not retrieved. — [ScienceDirect abstract](https://www.sciencedirect.com/science/article/abs/pii/S0191886924003003); [DOI](https://doi.org/10.1016/j.paid.2024.112840); [SSRN DOI](https://doi.org/10.2139/ssrn.4826678)
- [PR] **Robie, Phillips, Bourdage, Christiansen, Dunlop, Risavy & Speer (2025), "Can ChatGPT outperform humans in faking a personality assessment while avoiding detection?"**, *International Journal of Selection and Assessment* (online June 2025).
  - **Method:** Two experiments, run without and with coaching. Each compared **100 working adults recruited on Prolific with 100 ChatGPT-generated response sets**. Faking was screened with an impression-management scale and an overclaiming questionnaire.
  - **Results:** ChatGPT showed some ability to manipulate the assessment but did **not consistently outperform humans without coaching**. Coaching barely changed impression-management scores for either group, but it **lowered ChatGPT's overclaiming-bias scores**.
  - **Authors' conclusion:** Current faking-detection methods have limitations.
  - **Caveat:** The ChatGPT version was not retrieved. — [DOI / Wiley](https://doi.org/10.1111/ijsa.70015)
- [PR] **Robie, Feeney, Rasheed, Bourdage, Christiansen, Dunlop & Daljeet (2026), "Faking resistance of forced-choice and single-statement personality measures: Stress-testing with humans and generative AI"**, *IJSA* 34(3) e70075 (online 15 July 2026).
  - **Method:** Three versions of the HEXACO were compared: single-statement, FC scored with IRT, and FC scored with classical test theory (CTT). **219 accounting and finance professionals** completed them under honest and applicant conditions. The applicant role targeted Honesty-Humility and Conscientiousness. **Three frontier generative AI models** were repeatedly prompted with analogous instructions.
  - **AI results:** **Two of the three models consistently outscored the human applicant-condition respondents in all formats, including both FC formats.**
  - **Human results:** The more tightly desirability-matched FC-CTT showed less inflation than FC-IRT on Honesty-Humility, but not on Conscientiousness. **Neither FC format clearly improved convergent or criterion-related validity.**
  - **Authors' conclusion:** FC may not fully prevent faking by humans or AI. — [Wiley](https://onlinelibrary.wiley.com/doi/10.1111/ijsa.70075); [SSRN](https://papers.ssrn.com/sol3/papers.cfm?abstract_id=7123240)
  - **Preregistration:** The OSF project (created 2 Sep 2025) describes the study as a constructive replication of Li et al. (2025). It compares the "FC2" Thurstonian-IRT blueprint, IRT triplets, and new CTT triplets with tighter desirability matching. — [OSF](https://osf.io/p2gej/overview)
  - **Unverified secondary claim:** One commentary says successor frontier models sometimes reached perfect scores with zero variance. This could not be checked against the paper. — [search-surfaced secondary summary of the paper; see Wiley page above](https://onlinelibrary.wiley.com/doi/10.1111/ijsa.70075)
- [PR] **Salecha et al. (2024), "Large language models display human-like social desirability biases in Big Five personality surveys"**, *PNAS Nexus*.
  - This is the spontaneous "ideal profile" effect: the models were **not** told to fake. Once a model can infer it is being evaluated (from about 5 or more items), it shifts toward the desirable end of each trait.
  - Size of the shift: **GPT-4 moved 1.20 human SDs and Llama 3 moved 0.98 SDs**. GPT-4, Claude 3 and Llama 3 recognized a personality survey from as few as five items. The bias appeared larger in newer models. Models from OpenAI, Anthropic, Google and Meta were tested.
  - Randomizing item order did not remove the effect. — [arXiv preprint version](https://arxiv.org/abs/2405.06058v2); [Stanford HAI interview](https://hai.stanford.edu/news/large-language-models-just-want-to-be-liked)
- [PR] **Dunlop, Xia & Anglim (2025)**, "Faking on personality assessments in high-stakes settings: A critical review," *Current Opinion in Psychology* 102057. The review finds meta-analytic support for validity declines from faking, though meaningful predictive utility remains. It says methods that use generative AI warrant investigation both as possible solutions and as tools for faking. — [Curtin repository](https://espace.curtin.edu.au/handle/20.500.11937/97884); [ScienceDirect](https://www.sciencedirect.com/science/article/pii/S2352250X25000703)
- [PR] **Robie, Roulin, Fisher & Lukacik (2026)**, "Artificial minds: Can AI ace psychopathy tests used in selection?", *Computers in Human Behavior: Artificial Humans* (Aug 2026). The paper exists and is open access, but its abstract and results could not be retrieved. — [DOI](https://doi.org/10.1016/j.chbah.2026.100379)

**Preprints**
- [PP] **Okada, Furukawa & Bunji (arXiv 2602.17262; v1 19 Feb 2026, v2 28 Apr 2026).**
  - **Method:** Nine instruction-following LLMs (not named in the abstract) answered under HONEST and FAKE-GOOD instructions. Faking was quantified with an IRT-based standardized effect size.
  - **Results:** **Likert questionnaires showed consistently large socially desirable responding.** A desirability-matched graded forced-choice Big Five (30 cross-domain pairs) **substantially reduced** it while largely preserving recovery of the intended persona profiles. The trade-off between the two varied by model. — [arXiv](https://arxiv.org/abs/2602.17262)

**Vendor reports (commercial interest; none publishes numeric results)**
- [V] **SHL (blog by SHL Science Director, 25 May 2023).** SHL reviewed ChatGPT on representative items from its portfolio and reported low-to-moderate influence for most formats. It says personality was not susceptible to inflated scores. It names forced choice, empirical keying, simulation, image and interactive formats as less susceptible. The ChatGPT version is not stated. — [SHL](https://www.shl.com/resources/by-type/blog/2023/chatgpt-and-talent-assessment-at-shl/)
- [V] **Thomas International (updated 14 Apr 2025).**
  - **Method:** Five unnamed AI platforms produced "ideal" answers to Thomas's 78-item HPTI for 10 job roles. 18 human fakers answered for 3 of the roles.
  - **Result:** Real job incumbents **always scored higher overall** than the average AI score and the human fakers. AI and human fakers got similar ratings. No numeric results were published.
  - **Vendor caveat:** Thomas concedes that AI faking could look different on other personality inventories. — [Thomas](https://www.thomas.co/resources/type/hr-blog/truth-about-ai-and-personality-tests-can-it-really-fake-results)
- [V] **Korn Ferry Institute (page dated 13 May 2026).**
  - **Method:** GPT-3.5 Turbo and GPT-4 were tested on Korn Ferry's competency, trait and driver self-assessments (forced-choice, IRT-scored), cognitive tests and SJTs.
  - **Results:** The models did not use role information effectively. They performed **worse on Korn Ferry's FC-IRT format than in other studies' FC formats**. Skilled prompting helped only slightly. Humans with the right profile tended to outperform the models, and using GenAI was slow. No numbers were published. — [Korn Ferry](https://www.kornferry.com/institute/modern-assessment-in-the-age-of-generative-ai)
- [V] **Hogan.** Hogan's chief science officer asked ChatGPT for advice on answering its assessment and judged the advice poor. This comes from a vendor blog and was not read in full. — [Hogan blog](https://info.hoganassessments.com/blog/getting-assessment-advice-from-chatgpt)

**Professional body**
- SIOP notes that President-Elect Richard Landers showed users can prompt ChatGPT for advice on answering popular personality assessments. — [SIOP, 28 Jan 2025](https://siop.org/post/machine-learning-competition-aims-to-determine-whether-ai-can-outsmart-human-selection-systems)

### Inferences
- **The "ideal candidate" profile is real and strong on rating scales.** GPT-4-class models identify the traits a job description rewards and push them to or near the scale ceiling. The Salecha results suggest models drift toward desirable answers even without instructions, once they recognize a personality survey.
- **FC resistance is conditional, not categorical, and it is eroding.**
  - In 2023, FC stopped three of four models but not GPT-4.
  - In late 2024, phrase-based FC resisted better than SS, though ChatGPT still beat students.
  - By mid-2026, two of three frontier models beat human professionals on two FC designs.
  - Resistance seems to depend on block design (tighter desirability matching, phrases rather than adjectives, triplets), on the trait (Honesty-Humility more than Conscientiousness), and on the model generation.
- **Independent and vendor evidence diverge.**
  - Vendor reports (SHL 2023 with an unstated model; Korn Ferry with GPT-3.5/GPT-4; Thomas with unnamed platforms) are more optimistic than the 2024–2026 peer-reviewed results, and they publish no effect sizes.
  - Vendor results also compare AI against real incumbents' norms, while the academic studies compare it against instructed human fakers.
- **The independent evidence is concentrated.** Much of it comes from one Laurier-centered research group (Robie and colleagues), so independent replication is limited.
- **Detection by validity scales looks fragile.** In Robie et al. (2025), coaching reduced the overclaiming signal for ChatGPT responses.

### Gaps
- Model names and versions for Phillips & Robie (2024b), Robie et al. (2025) and Robie et al. (2026) were not retrieved, because the full texts are paywalled. The same applies to their exact effect sizes.
- The results of the psychopathy-test study (Robie, Roulin et al., 2026) were not retrieved.
- No independent, peer-reviewed test was found of LLMs on proprietary adaptive FC inventories such as SHL OPQ32r or Aon ADEPT-15, or on any company-specific work-style assessment. Amazon-specific assessments were not searched in depth, and none surfaced.
- An arXiv preprint on LLMs faking good and bad on Dark Triad measures (arXiv 2609.17534) surfaced but was not reviewed.

## 2. Situational judgment tests (SJTs), cognitive ability tests, and certification-style technical items (Cisco, CompTIA, AWS, Linux)

### Takeaway
**SJTs:** Current chatbots match or beat human applicants. Claude 3.5 Sonnet scored about 1.6 human SDs above pilot applicants on a teamwork SJT (2024), and six LLMs averaged 81–82% vs 56% for humans on SJT-like emotional intelligence tests (2025).

**Cognitive tests:** Verbal reasoning fell first; GPT-4 scored above the 90th percentile in the 2024 study. Number-series items held until reasoning models arrived: OpenAI o1 reached the 95th percentile, against GPT-4 below the 20th (2025).

**Certification-style items:** 2023-era ChatGPT answered about 82% of factual CCNA multiple-choice questions but only about 50% of conceptual ones. A 2026 benchmark reports frontier models at human-expert level on general networking and IT-security certification knowledge, with weaker results on vendor-specific nuance. No rigorous published study of AWS or Linux certification items was found; the only AWS evidence is an informal blog.

### Cited Findings
**SJTs: peer-reviewed**
- [PR] **Mittelstädt, Maier, Goerke, Zinn & Hermes (2024), "Large language models can outperform humans in social situational judgments"**, *Scientific Reports* 14:27449 (Nov 2024).
  - **Test:** SJT for Teamwork (Gatzka & Volmer, 2017): 12 situations with 4 options each, pick best and worst, score range -24 to +24. The answer key is not public.
  - **Human sample:** **N = 276 pilot applicants** (239 male; age 18–29), M = 14.2, SD = 3.27.
  - **Models:** **Claude 3.5 Sonnet; Microsoft Copilot (GPT-4-based, balanced mode); ChatGPT GPT-4o (August 2024 version); Gemini 1.5 Pro; you.com smart assistant.** Each was run 10 times.
  - **Mean scores:**

    | Model | Mean | SD | Gap vs humans (my computation) |
    |---|---|---|---|
    | Claude 3.5 Sonnet | 19.4 | 0.66 | +1.59 human SDs |
    | Copilot | 17.5 | | +1.0 SD |
    | you.com | 16.8 | | +0.8 SD |
    | ChatGPT (GPT-4o) | 14.5 | | about 0 |
    | Gemini 1.5 Pro | 13.9 | | about 0 |

  - **Statistics:** Kruskal–Wallis χ²(5) = 43.01, p < .001. Claude differed from humans at p < .001.
  - **Internal inconsistency:** Table 1 shows p = .007 (Copilot) and p = .028 (you.com), but the text says these did not differ significantly from humans. DLR's press release says three chatbots (Claude, Copilot, you.com) beat humans.
  - **Agreement with experts:** Model effectiveness ratings correlated r = .78–.87 with expert ratings.
  - **Run-to-run consistency:** kappa = .75–.93.
  - **Authors' caveats:** a restricted-variance applicant sample, a possible Western cultural bias, and uncertainty about real-world complexity. — [PMC full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC11551142/); [DLR press release, 11 Dec 2024](https://www.dlr.de/en/me/latest/news/2024/new-publication-ai-chatbots-outperform-humans-in-assessing-social-situations)
- [PR] **Borchert, Hickman, Pepys & Sadler (2023)**, *JMIR Medical Education* 9:e48978 (Aug 2023). ChatGPT took the UK Foundation Programme Office's 2023 SJT practice paper for doctors, scored with the official templates.
  - **Result:** **76% overall**, but only about **9%** of questions earned full marks. Performance was consistent across the GMC domains.
  - **Caveat:** The ChatGPT version was not verified here. — [JMIR](https://mededu.jmir.org/2023/1/e48978); [PMC](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10442724/)
- [PR] **Schlegel, Sommer & Mortillaro (2025)**, "Large language models are proficient in solving and creating emotional intelligence tests," *Communications Psychology* 3:80 (May 2025).
  - **Models:** **ChatGPT-4, ChatGPT-o1, Gemini 1.5 Flash, Copilot 365, Claude 3.5 Haiku, DeepSeek V3.**
  - **Result:** On five performance-based emotional intelligence tests built from scenario items, the models averaged **81% (paper abstract) / 82% (press release) vs 56% for humans**.
  - **Item generation:** ChatGPT-4-generated items were given to N = 467 humans across five studies. They matched the originals' difficulty but not their clarity, realism, content diversity or internal consistency. — [UNIGE repository](https://archive-ouverte.unige.ch/unige:185363); [ScienceDaily reprint of UNIGE release, 22 May 2025](https://sciencedaily.com/releases/2025/05/250522124755.htm)

**Cognitive ability: peer-reviewed**
- [PR] **Hickman, Dunlop & Wolf (2024)**, "The performance of large language models on quantitative and verbal ability tests: Initial evidence and implications for unproctored high-stakes testing," *IJSA* 32:499–511.
  - **Models and tests:** GPT-3.5 (free) and GPT-4 (paid) took a number-series test and a verbal test (judge whether a statement follows from a passage). Both tests are used in real high-stakes selection.
  - **Results:** **GPT-4 scored above the 90th percentile on verbal and GPT-3.5 about the 60th.** Both did **extremely poorly** on quantitative items, even allowing for open-ended vs multiple-choice format. Prompt style and temperature had mostly minor effects.
  - **Caveat:** The data-collection dates were not retrieved. — [VTechWorks](https://vtechworks.lib.vt.edu/items/c1ca7150-b888-4aaf-8609-18ca1755f713)
- [PR] **Hickman (2025)**, "All your base are belong to us: The urgent reality of unproctored testing in the age of LLMs," *IJSA* (online 4 Mar 2025).
  - **Result:** A rerun on the number-series test put **GPT-4 below the 20th percentile and OpenAI o1 at the 95th percentile** of human test takers.
  - **Further testing:** Virginia Tech says o1 was also tested on commercial pre-employment assessments for entry-level professional jobs. — [DOI](https://doi.org/10.1111/ijsa.70005); [Virginia Tech news, 7 May 2025](https://news.vt.edu/articles/2025/05/science-unproctored-testing-hickman.html)

**Cognitive ability: vendor**
- [V] **SHL (May 2023).** ChatGPT answered some easier Verify ability items incorrectly and gave inconsistent responses. Interactive and image-based cognitive formats were less susceptible than text-based reasoning tests. Text-based ability and skills tests and constructed-response items showed higher scores with ChatGPT. — [SHL](https://www.shl.com/resources/by-type/blog/2023/chatgpt-and-talent-assessment-at-shl/)
- [V] **Korn Ferry (2026 page).** GPT-3.5 Turbo and GPT-4 performed inconsistently across Korn Ferry's cognitive tests. No numbers were published. — [Korn Ferry](https://www.kornferry.com/institute/modern-assessment-in-the-age-of-generative-ai)

**Certification-style technical items**
- [PP] **Tann, Liu, Sim, Seah & Chang (arXiv 2308.10443, Aug 2023).**
  - **Method:** ChatGPT (GPT-3.5), Bard (PaLM 2) and Bing were tested in **July 2023**. Questions came from a public exam bank (ExamTopics) for **CCNA, CCNP SENSS, CCNP SISAS, CCNP THR and CCIE**.
  - **CCNA multiple-choice results for ChatGPT:** **81.82% on factual items (18/22) vs 52.63% on conceptual items (10/19).**
  - **Overall:** ChatGPT answered up to 82% of factual multiple-choice questions and about 50% of conceptual ones. On multi-response questions, factual accuracy fell to conceptual levels.
  - **Contamination caveat:** The items come from a public dump site, so training-data contamination is possible. — [arXiv](https://arxiv.org/abs/2308.10443)
- [PP] **Miao et al. (arXiv 2309.05557, Sep 2023).** NetEval contains **5,732 network-operations questions** across five sub-domains, and **26 LLMs** were evaluated. Only GPT-4 performed competitively with humans. A search-surfaced summary gives GPT-4 **81% accuracy few-shot and 77% zero-shot** against an 80% NetOps pass mark; this was not verified against the full text. — [arXiv](https://arxiv.org/abs/2309.05557)
- [PP] **Xiao et al. (arXiv 2504.00421, Apr 2025).**
  - **Results:** DeepSeek-V3 on CCNA simulation questions scored **87.4% (145/166) on single-select and 81.8% (27/33) on multi-select** (figures from the arXiv HTML as surfaced in search).
  - **Weaknesses:** It was stronger on factual recall than on higher-order reasoning and struggled with multimodal items. — [arXiv abstract](https://arxiv.org/abs/2504.00421); [arXiv HTML](https://arxiv.org/html/2504.00421v1)
- [PP] **Keppler, Elbez & Hagenmeyer, CyberCertBench (arXiv 2604.20389, 22 Apr 2026).**
  - Multiple-choice benchmarks drawn from industry certifications show **frontier models at human-expert level on general networking and IT-security knowledge**.
  - Accuracy declines on **vendor-specific nuances** and formal standards such as IEC 62443. Larger recent models show diminishing returns.
  - A search summary adds that general benchmarks such as CyberMetric80 and MMLU Computer Security are saturating. — [arXiv](https://arxiv.org/abs/2604.20389)
- [PP] **Professional Certification Benchmark (arXiv 2305.05377, May 2023).** Across 1,149 professional certifications, GPT-3 passed about 39% without fine-tuning, and GPT-3.5 did markedly better. These figures come from a search summary. — [arXiv](https://arxiv.org/pdf/2305.05377)
- [S] **Peer-reviewed study of ChatGPT "v3.0", as reported by Devdiscourse.** On question banks modeled on CompTIA Security+ and other standards, it averaged about **83% on cybersecurity fundamentals, 87% on ethical hacking and 80% on mobile security**. It also stated some incorrect facts with confidence. The original citation was not retrieved. — [Devdiscourse](https://www.devdiscourse.com/article/technology/3492578-ai-in-cybersecurity-chatgpt-shows-promise-but-hallucinates-under-pressure)
- [P] **AWS (informal single-author blog, 2023).** ChatGPT, apparently GPT-3.5, took AWS's official sample questions. It scored **900/1000 on the Solutions Architect Associate sample** (pass mark 720) and **533/1000 on the Professional sample** (pass mark 750). The author's GPT-4 update was not retrievable (403). — [Medium: ChatGPT goes Certified: AWS](https://medium.com/@miguelsalva/chatgpt-goes-certified-aws-82747a2e4619); [GPT-4 update](https://medium.com/@miguelsalva/chatgpt-goes-certified-aws-gpt-4-updated-5c41ade4795b)

### Inferences
- **SJTs offer little protection against LLM help.** Item keys reflect expert consensus that LLMs approximate well (r ≈ .8–.87 with experts), and the best 2024 model was about 1.6 SD above a high-performing applicant group. The SD comparison overstates the gap somewhat, because that applicant group had restricted variance.
- **The "cognitive tests are safe" assumption lasted about one model generation.** Quantitative and number-series items were the last holdout, and reasoning models (o1, late 2024) removed it.
- **Recall-heavy MCQs are more exposed than reasoning-heavy ones.** On networking and security certification items, factual recall was answered far better than conceptual or troubleshooting items in 2023 studies. By 2026, general knowledge items look saturated, and only vendor-specific or standards-specific nuance still separates models from experts. Public exam-dump contamination likely inflates scores on certification-style banks.

### Gaps
- **No peer-reviewed or preprint study** of LLMs on **AWS certification** questions or **Linux certification** items (LPIC, RHCSA, LFCS) was found. The only AWS evidence is an informal 2023 blog.
- No study was found that used **official CompTIA** items. The available evidence uses banks "modeled on" Security+ objectives.
- No independent study was found of reasoning-era models (o3, GPT-5-class, Claude 4-class, Gemini 2.5/3-class) on **timed, adaptive, or image-based** commercial cognitive tests. Hickman (2025) covers o1 only.
- Borchert et al.'s ChatGPT version and the human comparison data were not verified.

## 3. Interactive simulations, recorded (asynchronous) video interviews and live interviews, and how accurately AI-generated answers can be detected (false positives included)

### Takeaway
**Interviews:**
- A preregistered experiment found that reading or adapting ChatGPT answers in asynchronous video interviews raised content and performance ratings substantially.
- In a practitioner experiment, ChatGPT-assisted candidates passed 73% of verbatim-LeetCode technical interviews (against a 53% baseline), and no interviewer flagged cheating. Custom questions cut the pass rate to 25%.

**Detection:**
- Humans identify AI-written self-presentations at chance (50–52%).
- Automated AI-text detectors have high false-positive rates against non-native English writers (about 61% of TOEFL essays flagged).
- No independently validated detection accuracy for hiring contexts was found.

**Interactive work samples:** No study testing LLMs on assessment-center or in-basket simulations was found. Agent benchmarks suggest multi-step workplace tasks remain much harder for autonomous AI (24–30% task completion).

### Cited Findings
**Peer-reviewed**
- [PR] **Canagasuriam & Lukacik (2024)**, "ChatGPT, can you take my job interview? Examining artificial intelligence cheating in the asynchronous video interview," *IJSA* (online 24 Jun 2024).
  - **Method:** A preregistered experiment with **N = 245 Prolific participants**. Three conditions: no ChatGPT, ChatGPT-Verbatim (read the AI answer word for word), and ChatGPT-Personalized (supplied résumé/context and edited the AI answer).
  - **Results:** **Both ChatGPT conditions scored considerably higher on overall performance and content.** Delivery ratings did not differ. The ChatGPT conditions received lower honesty ratings, and their participants rated the AVI as **less procedurally just**.
  - **Caveat:** The ChatGPT version was not retrieved. — [DOI](https://doi.org/10.1111/ijsa.12491)
- [PR] **Jakesch, Hancock & Naaman (2023)**, "Human heuristics for AI-generated language are flawed," *PNAS* 120(11) (7 Mar 2023).
  - **Method:** Six experiments with **N = 4,600** covering professional, hospitality and dating self-presentations.
  - **Results:** People identified AI-written vs human-written self-presentations with **50–52% accuracy**, that is, chance. They relied on cues such as first-person pronouns and family references, which AI produces equally often. AI text could be tuned so that raters judged it more human than real human text.
  - **Caveat:** These were pre-ChatGPT-era models. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10089155)
- [PR] **Liang et al. (2023)**, "GPT detectors are biased against non-native English writers," *Patterns*.
  - **Result:** Seven widely used detectors flagged over half of non-native writers' TOEFL essays as AI-generated: an **average false-positive rate of 61.22% (arXiv v3) / 61.3% (PMC version)**. They were near-perfect on US eighth-grade essays.
  - **Mechanism:** Enriching the essays' vocabulary cut false positives to about 12%, which points to low lexical variety (perplexity) as the trigger.
  - **Authors' warning:** Foreign-born students and workers could be falsely accused. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/); [arXiv v3](https://arxiv.org/html/2304.02819v3); [Stanford HAI](https://hai.stanford.edu/news/ai-detectors-biased-against-non-native-english-writers?os=0)
- [PR] **Robie et al. (2025)** (see Section 1). Impression-management and overclaiming scales had **limited** ability to separate ChatGPT-generated profiles, and coaching reduced the overclaiming signal. — [DOI](https://doi.org/10.1111/ijsa.70015)

**Practitioner and vendor experiments**
- [P] **interviewing.io**, "How hard is it to cheat with ChatGPT in technical interviews?" (press coverage dated 22 Feb 2024).
  - **Method:** **37 interviews were run and 32 analyzed.** They were anonymous and audio-only. Senior job seekers were instructed to use ChatGPT; the version is not stated. The interviewers were experienced professionals who were not told the study's purpose.
  - **Pass rates:**
    - **verbatim LeetCode 73%**
    - **modified LeetCode 67%**
    - **custom questions 25%**
    - interviewing.io baseline **53%**
  - **Detection:** **No interviewer flagged cheating.** 81% of interviewees had no concern about being caught. — [interviewing.io](https://interviewing.io/blog/how-hard-is-it-to-cheat-with-chatgpt-in-technical-interviews); [Business Today](https://www.businesstoday.in/technology/story/chatgpt-is-so-good-that-tech-interviewers-cant-tell-whether-candidates-use-it-to-write-coding-418583-2024-02-22)
- [V/S] **PDRI** (as reported by HR Daily Advisor). Interviewers **could** detect candidates relying exclusively on AI in live video interviews, from repeated buzzwords and vague answers. AI did better on technical than behavioral questions. Its answers to follow-up probes were sensible but vague and unconvincing. The sample size and method were not reported. — [HR Daily Advisor](https://hrdailyadvisor.com/?p=91148)
- [V] **SHL (May 2023).**
  - **Susceptibility by format:** SHL judged simulations, many assessment-center exercises and clerical skills tests not susceptible. Constructed-response items were more susceptible.
  - **Detection claim:** SHL claims high accuracy for its AI-generated-response detection, then in development, based on over 1 million responses. No false-positive rate or independent validation was given. — [SHL](https://www.shl.com/resources/by-type/blog/2023/chatgpt-and-talent-assessment-at-shl/)
- [V] **Gartner (op-ed by a Gartner research director, HR Dive, 20 Jan 2026).** 13% of candidates in 3Q25 reported real-time GenAI use during an interview. The real-time uses reported were **44% researching the company or role and 41% generating answers to questions**. — [HR Dive](https://www.hrdive.com/news/human-touch-vs-ai-new-hiring-landscape/809677/)

**Perceived false positives (vendor surveys)**
- [V] **Greenhouse (released 20 Oct 2026).** **39% of US job seekers rewrote an application so it would not be mistaken for AI**, and another 21% considered doing so. Sample: more than 2,800 job seekers, 1,200 of them in the US. — [Greenhouse newsroom](https://www.greenhouse.com/de/newsroom/6-in-10-job-seekers-are-rethinking-how-they-write-to-avoid-sounding-like-ai-even-as-most-use-it-in-their-search)
- [V] **Greenhouse headline.** "Nine in Ten Employers Believe They've Turned Away Real Candidates as AI Floods Job Applications." The details were not retrieved. — [Greenhouse newsroom](https://www.greenhouse.com/newsroom/nine-in-ten-employers-believe-theyve-turned-away-real-candidates-as-ai-floods-job-applications); [TechRadar](https://techradar.com/pro/no-recruiting-team-can-talk-to-thousands-of-people-but-study-finds-90-percent-of-recruiters-admit-they-turned-away-real-candidates-they-thought-were-ai)

**Work-sample analog (AI agents doing realistic job tasks)**
- [PR/PP] **TheAgentCompany** (CMU et al.; arXiv 2412.14161, Dec 2024; NeurIPS 2025). The benchmark has 175 tasks across six professional domains in a simulated software company.
  - **Initial results:** **Claude 3.5 Sonnet completed 24.0% of tasks** (34.4% with partial credit). Gemini 2.0 Flash completed 11.4% and GPT-4o 8.6%.
  - **Later version:** The best model completed **30.3%** (39.3% with partial credit). A secondary source attributes this to Gemini 2.5 Pro; that attribution was not verified. — [arXiv](https://arxiv.org/abs/2412.14161); [CMU news](https://www.cs.cmu.edu/news/2025/agent-company); [NeurIPS 2025 poster](https://neurips.cc/virtual/2025/loc/san-diego/poster/121705)

**Practitioner commentary**
- [P] **MIT Sloan Management Review (Kwok, 9 Jan 2025).** Cites a study in which GenAI-prepared candidates received higher interview ratings. It recommends structured behavioral interviews with probing follow-ups (process, rationale, context, alternatives, counterarguments) rather than banning GenAI in interview preparation. — [MIT SMR](https://sloanreview.mit.edu/article/when-candidates-use-generative-ai-for-the-interview/)

### Inferences
- **Recorded interviews and standard coding questions are highly exposed.** The interview formats most exposed are those with predictable or public questions and no interactive probing: asynchronous video interviews and verbatim LeetCode-style problems.
- **Novel, interactive, probe-heavy formats degrade AI help.** Custom coding questions (25% pass rate), follow-up probes (vague answers per PDRI) and multi-step simulations (24–30% agent completion) all reduce how much AI helps. The evidence here is mostly practitioner or vendor work, and it predates 2026 models.
- **Detection is weak in both directions.** Humans are at chance on AI text. Automated detectors produce systematic false positives that fall disproportionately on non-native English writers. Vendor detection claims lack published error rates. The false-positive risk is a fairness issue, not only an accuracy issue.
- **The agent benchmarks measure a different threat.** They test autonomous AI; a human candidate using AI as an assistant during a simulation could do better than the agent-only numbers suggest. No study measuring that was found.

### Gaps
- No peer-reviewed study was found that tests LLM assistance on **interactive simulations**: in-basket exercises, assessment-center tasks, gamified tests, or hands-on lab or console work samples.
- No independent study was found that reports **false-positive rates of AI-use detection in hiring** (proctoring flags, AI-text detectors on interview transcripts, behavioral or keystroke signals).
- Suen & Hung (2025) reportedly found that AI and human raters struggle to detect deceptive impression management in asynchronous interviews. This is known only secondhand and was not verified.
- The PDRI study's sample and method are unknown. The SIOP 2025 machine-learning competition, which red-teamed AI "candidates" on personality, cognitive and interview tasks, had no published results found.

## 4. Surveys (2024–2026) on how many candidates use AI during assessments or interviews, traced to the original survey

### Takeaway
Self-reported AI use **during** assessments or interviews runs from roughly 10% to 37%, depending on wording, base and year. These figures probably understate true use, since they are self-reports of disapproved behavior.

| Source | Period | Figure |
|---|---|---|
| Gartner | 3Q25 | 13% used AI in real time during an interview |
| Gartner | 4Q24 | 29% of AI-using applicants used it to answer assessment questions (≈11% of all applicants) |
| Capterra | 2024 | 29% used AI to complete skills assessments |
| Resume Templates | 2024 | 37% used ChatGPT on an assessment when not allowed |
| Robie et al., the only peer-reviewed field data | 2024–2025 | <3% (Q3 2024) rising to about 23% (2025) on a real unproctored assessment |

In the Robie et al. data, consequence warnings roughly halved reported use. Most vendor surveys disclose little beyond sample size.

### Cited Findings
**Peer-reviewed field data**
- [PR] **Robie, Wingate, Baytalskaya & Butera (2026)**, "Candidate generative AI use in pre-hire employment assessments: Self-reported incidence and the impact of warnings," *IJSA* 34(2) e70056 (received 16 Sep 2025; online 9 Mar 2026). The setting is a standardized pre-hire assessment with cognitive and non-cognitive parts.
  - **Study 1 (N = 5,675 real applicants, Q3 2024):** **fewer than 3%** reported GenAI use, but **up to 19%** reported GenAI combined with algorithmic resources such as search engines. All three warning types (consequences, educational, reasoning) reduced reported use.
  - **Study 2 (N = 3,356, Q3 2025):** self-reported use **rose** compared with 2024. A consequences warning reduced use without changing applicant reactions.
  - **Job fit:** GenAI use was **not systematically related to potential job-fit scores**. — [CrossRef record / DOI](https://doi.org/10.1111/ijsa.70056)
  - **Lead author's own summary** (AOM HR Division forum, 10 Mar 2026): self-reported GenAI use rose **from 3% to 23.3% in twelve months**, and the warning screen cut it **to 10.6%**. These numbers appear to be Study 2's control vs warning conditions; that was not confirmed against the paper. — [AOM HR Division post](https://hr.aom.org/discussion/the-synthetic-talent-surge-new-field-data-n9031-on-candidate-genai-use)

**Gartner (analyst firm; surveys of job candidates)**
- Gartner's press release of 31 Jul 2025, read via a verbatim mirror because gartner.com returned 403, reports the following. The release gives sample sizes and quarters only, with no sampling frame, geography or question wording.
  - **4Q24 survey, 3,290 candidates:** **39% used AI during the application process.** Among those users, 54% used it for résumé text, 50% for cover letters, 36% for writing samples and **29% for answers to assessment questions**.
  - **2Q25 survey, 3,000 candidates:** **6% admitted interview fraud**, meaning they posed as someone else or had someone pose as them.
  - **1Q25 survey, 2,918 candidates:** 26% trust AI to evaluate them fairly.
  - **Prediction:** "by 2028, one in four candidate profiles worldwide will be fake." — [Gartner press release](https://www.gartner.com/en/newsroom/press-releases/2025-07-31-gartner-survey-shows-just-26-percent-of-job-applicants-trust-ai-will-fairly-evaluate-them); [PRWire mirror](https://prwire.com.au/pr/123287/gartner-survey-shows-only-26-of-job-applicants-trust-ai-will-fairly-evaluate-them)
- **3Q25 survey:** **13% of candidates reported using GenAI in real time during an interview, and 18% in Asia-Pacific.** 9% had completed an AI-conducted interview.
  - **Source:** an HR Dive op-ed by a Gartner research director, 20 Jan 2026.
  - **Sample size:** not stated for the 13% figure. The only 3Q25 sample given, 2,901, belongs to a different question. — [HR Dive](https://www.hrdive.com/news/human-touch-vs-ai-new-hiring-landscape/809677/)

**Capterra (software-review site; job-seeker survey)**
- **2024 Job Seeker AI Survey** (BusinessWire release 29 Aug 2024): about 3,000 job seekers across 12 countries.
  - **58%** use AI tools in their job search.
  - **29% used AI to complete a test assignment or skills assessment.**
  - **28% used AI to generate answers to interview questions.**
  - **83% of AI users** said they had exaggerated or lied in some way.
  - **Caveats:** BusinessWire and Capterra pages returned 403, so these figures come from search excerpts. Fieldwork dates and whether the 29% base is all respondents or AI users only were not verified. — [BusinessWire](https://www.businesswire.com/news/home/20240829618028/en); [Capterra](https://www.capterra.com/resources/how-to-stop-job-application-ai-cheating/)
  - **UK breakdown:** 27% used AI for test assignments or skills assessments. — [ITPro](https://www.itpro.com/business/careers-and-training/uk-jobseekers-could-be-using-ai-to-beef-up-cvs-lie-on-applications-and-complete-skills-tests-heres-why-you-really-shouldnt-do-that)

**Resume Templates and Resume Builder (career-content sites)**
- [S] **Resume Templates** (reported by WTOP, 10 Jun 2024): 1,250 professionals who had searched for a job in the past two years. The panel provider and fieldwork dates were not stated.
  - On online skills assessments: **37% used ChatGPT when not allowed**, 17% searched online for answers when not allowed, and **more than 1 in 10 had someone else complete the assessment**.
  - In interviews: 1 in 10 cheated, including someone feeding them answers in video interviews.
  - Consequences: 1 in 3 who cheated and were hired faced consequences.
  - Inconsistency: the survey title says "7 in 10" cheated, but the article's figures total 35%. — [WTOP](https://wtop.com/business-finance/2024/06/how-job-seekers-are-cheating-in-the-hiring-process)
- [S] **Resume Builder:** the only figures found are about résumés, not assessments or interviews. Of 1,000+ job seekers, **46% used ChatGPT to write résumés and/or cover letters** (2023). A Sept 2023 survey found nearly half of recent office-job seekers lied about their AI skills. — [SHRM](https://www.shrm.org/topics-tools/news/technology/job-seekers-cheating-use-chatgpt-to-craft-resumes-cover-letters)

**Vendor surveys**
- [V] **HireVue, 2025 Candidate Experience Report** (blog 22 Aug 2025): more than 3,100 job seekers worldwide.
  - 52% use AI to update their résumé, 51% for cover letters, **49% to prepare for interviews** and 45% to research a company.
  - 79% want to know when AI is used.
  - **No figure on AI use during assessments or interviews.** Fieldwork dates and panel were not stated. — [HireVue](https://www.hirevue.com/blog/hiring/candidates-think-about-ai-hiring-2025)
- [V] **Criteria Corp, 2026 Candidate Experience Report:** more than 2,500 job seekers worldwide. **34% have used AI to apply.** No assessment-specific AI-use figure was found, and fieldwork dates and panel were not stated. — [Criteria](https://criteriacorp.com/candidate-experience-report-findings-2026)
  - In an August 2025 webinar, Criteria staff said 40% of candidates tailor résumés to pass AI screening. That is a speaker remark, not a report table. — [Criteria webinar page](https://learn.criteriacorp.com/webinar-criteria-compass-aug-2025/)
- [V] **TestGorilla, State of Skills-Based Hiring 2025:** more than 1,000 job seekers. **17% say they cheat on tests, and about 7 in 10 of those use AI to do it.** 37% use AI in applications. Dates were not stated. — [TestGorilla](https://www.testgorilla.com/blog/job-seekers-using-ai/)
- [V] **Greenhouse:**
  - **2026 Candidate AI Interview Report:** 2,950 job seekers in the US, UK, IE, DE and AU. **63%** (US) have experienced an AI-run interview, and **38% withdrew** from a process because it included one. Dates and panel were not stated. — [Greenhouse](https://www.greenhouse.com/blog/2026-candidate-ai-interview-report)
  - **Release of 20 Oct 2026:** 77% of US job seekers used AI in their search, and 62% tried to get past automated screening. — [Greenhouse newsroom](https://www.greenhouse.com/de/newsroom/6-in-10-job-seekers-are-rethinking-how-they-write-to-avoid-sounding-like-ai-even-as-most-use-it-in-their-search)
  - **Unverified secondary figure:** HR Executive (May 2026) reportedly attributes to a Greenhouse survey of nearly 3,000 job seekers that **22% used AI during a live interview to help answer questions, with nearly as many using it to complete skills tests**. The fetched article body did not contain this, and no Greenhouse primary page confirming it was found. — [HR Executive](https://hrexecutive.com/why-ai-interviews-are-losing-1-in-3-candidates/)

### Inferences
- **Derived population rates:**
  - Gartner: 39% × 29% ≈ **11% of all candidates** used AI to answer assessment questions (4Q24).
  - TestGorilla: 17% × ~70% ≈ **12%** of job seekers cheat on tests using AI.
  - These align with Gartner's 13% real-time interview figure, Robie et al.'s 10.6% in the warned condition, and the 19% "GenAI + search" figure from 2024.
- **The higher figures share two features.** Capterra's 29% and Resume Templates' 37% may use broader wording or AI-user bases, and both come from career or marketing sites with undisclosed panels.
- **The direction of change is consistent across independent sources.** Robie et al. show a several-fold rise in self-reported use between Q3 2024 and Q3 2025 on a real unproctored assessment.
- **Self-reports are a floor.** Social desirability bias and the explicitly "not allowed" framing push reported rates down.
- **Context matters for any employer.** Candidate AI use coincides with employer AI use and low candidate trust (Gartner 26%; Greenhouse 38% withdrawals), which affects applicant reactions to any countermeasure.

### Gaps
- No **Resume Builder** survey was found with a figure for AI use during assessments or interviews.
- No **Criteria** or **HireVue** figure on in-assessment AI use was found.
- Capterra's fieldwork dates and the base for its 29% figure were not verifiable (403).
- The primary source and sample for Greenhouse's 22% live-interview figure could not be found.
- A recruiter-side figure ("35% of recruiters see AI used live in interviews") surfaced in search without a traceable primary source, so it is excluded.
- Most vendor surveys do not disclose fieldwork dates, panel providers, weighting or question wording.

## 5. What researchers conclude about effects on the validity and fairness of unproctored assessments (including SIOP and ITC positions)

### Takeaway
Selection researchers now conclude that few, if any, unproctored tests are safe from LLM-assisted responding (Hickman, 2025). They expect criterion validity to suffer, and they recommend:
- proctoring;
- strict timing;
- warnings;
- trace data;
- think-aloud protocols;
- work samples over "signs" (indirect indicators such as trait scores);
- tests redesigned to permit AI use.

Direct evidence on how much validity is lost is still thin. Field data show that warnings help and that self-reported GenAI use was not systematically related to job-fit scores. FC formats did not improve validity.

The fairness concerns run in two directions:
- honest or less AI-literate candidates are disadvantaged when AI users inflate their scores;
- detectors and suspicion produce false positives that fall on some groups, such as non-native English writers.

SIOP's formal AI statements address employer AI tools rather than candidate AI use. No standalone ITC statement on candidate generative AI was found; the July 2025 ITC/ATP technology-based assessment guidelines are the nearest standard.

### Cited Findings
**Peer-reviewed conclusions**
- [PR] **Hickman (2025).** Hickman concludes that hardly any unproctored test will stay safe from LLM-assisted cheating. He expects predictive validity to drop and unqualified applicants to reach costlier later stages.
  - **Countermeasures reviewed:** more proctoring, strict time limits, LLM-detection software, think-aloud protocols, trace-data analysis, emphasizing work samples over signs, and redesigning assessments to permit LLM use.
  - **Research called for:** valid LLM-permitting designs, the use of trace data, and whether think-aloud protocols separate experts from novices. — [Virginia Tech news](https://news.vt.edu/articles/2025/05/science-unproctored-testing-hickman.html); [DOI](https://doi.org/10.1111/ijsa.70005)
- [PR] **Hickman, Dunlop & Wolf (2024)** recommend securing pre-employment tests against LLM use. They call for research on **how common LLM use is** in pre-employment testing and **how it affects validity**. — [VTechWorks](https://vtechworks.lib.vt.edu/items/c1ca7150-b888-4aaf-8609-18ca1755f713)
- [PR] **Robie et al. (2026, FC stress test).** Neither FC format clearly improved convergent or criterion-related validity, and the authors conclude FC may not fully stop faking by either humans or AI. — [Wiley](https://onlinelibrary.wiley.com/doi/10.1111/ijsa.70075)
- [PR] **Robie et al. (2026, field data).** Warnings reduced self-reported GenAI use without hurting applicant reactions, and GenAI use was not systematically related to job-fit scores. The authors conclude that GenAI use is likely growing and that warnings are a useful deterrent.
  - The lead author's forum post adds that warnings may even improve perceived procedural justice. He presents them as a cheaper alternative to AI-detection software, which he calls costly and often flawed. — [DOI](https://doi.org/10.1111/ijsa.70056); [AOM post](https://hr.aom.org/discussion/the-synthetic-talent-surge-new-field-data-n9031-on-candidate-genai-use)
- [PR] **Dunlop, Xia & Anglim (2025).** Faking lowers validity, but meaningful predictive utility remains. GenAI is framed as both a faking tool and a possible remedy. — [Curtin repository](https://espace.curtin.edu.au/handle/20.500.11937/97884)
- [PR] **Phillips & Robie (2024a).** Suggest further research on rapid-response (speeded) measurement and on phrase-based FC blocks with more than two options, as possible defenses. — [PDF](https://gwern.net/doc/psychology/personality/2023-phillips.pdf)
- [PR] **Canagasuriam & Lukacik (2024).** Candidates who used ChatGPT perceived the AVI as less procedurally just, which raises applicant-reaction and fairness issues for AVI-based screening. — [DOI](https://doi.org/10.1111/ijsa.12491)
- [PR] **Liang et al. (2023).** Detector false positives concentrate on non-native English writers, so relying on detectors risks unfair accusations. — [PMC](https://pmc.ncbi.nlm.nih.gov/articles/PMC10382961/)

**Professional bodies**
- **SIOP.**
  - The *Statement on the Use of AI for Hiring* (dated 29 Jan 2022; hosted in a 2024 folder) sets five minimum criteria for AI-based assessments: fair and unbiased; job-related; predictive; consistent; documented for audit. It is about employer AI tools and **does not address candidates using GenAI**. — [SIOP statement PDF](https://www.siop.org/wp-content/uploads/2024/10/SIOP-Statement-on-the-Use-of-Artificial-Intelligence.pdf)
  - The January 2023 recommendations hold AI-based assessments to the same standards as traditional tests. — [SIOP post](https://www.siop.org/post/siop-releases-recommendations-for-ai-based-assessments/); [SIOP guidelines PDF](https://www.siop.org/Portals/84/SIOP-AI%20Guidelines-Final-010323.pdf)
- **SIOP 2025 machine-learning competition** (announced 28 Jan 2025; run mid-Feb to mid-Mar 2025). Teams built AI "candidates" to **red-team** personality, cognitive-ability and interview assessments.
  - **Ivan Hernandez (co-chair):** equitable access to AI that improves responses on valid, job-related assessments could help reduce selection gaps caused by structural inequities.
  - **SIOP's framing:** candidates who don't use AI may be at a disadvantage. — [SIOP](https://siop.org/post/machine-learning-competition-aims-to-determine-whether-ai-can-outsmart-human-selection-systems)
- **ITC/ATP.**
  - The *Guidelines for Technology-Based Assessment* were updated to v1.1 in July 2025, authored by the ITC and the Association of Test Publishers. — [e-assessment.com](https://e-assessment.com/news/sponsor/making-sense-of-the-updated-technology-based-assessment-guidelines)
  - A Cambridge paper notes that the 2025 guidelines explicitly frame risks such as construct underrepresentation, which apply to AI-driven content. The excerpt was partly garbled. — [Cambridge](https://www.cambridge.org/sites/default/files/media/documents/CPELE-Using-GenAI-July26.pdf)
  - 2022 version: [Guidelines v2022-11-08 PDF](https://rd.mandela.ac.za/rcd/media/Store/documents/RecH/Guidelines-for-Technology-Based-Assessment-v20221108.pdf)

**Vendor and analyst positions**
- [V] **Gartner** advises employers to openly communicate their GenAI-use policy to candidates and to use interview questions that AI handles poorly. — [Gartner press release](https://www.gartner.com/en/newsroom/press-releases/2025-07-31-gartner-survey-shows-just-26-percent-of-job-applicants-trust-ai-will-fairly-evaluate-them)
- [V] **SHL** relies on proctoring signals (copy-paste, browser toggling, face detection), plagiarism matching and less-susceptible item formats. It notes that some signals may be limited by regional data-protection rules. — [SHL](https://www.shl.com/resources/by-type/blog/2023/chatgpt-and-talent-assessment-at-shl/)
- [V] **Korn Ferry** recommends forced-choice IRT formats plus regular reassessment as models change. — [Korn Ferry](https://www.kornferry.com/institute/modern-assessment-in-the-age-of-generative-ai)
- [P] **interviewing.io** concludes that verbatim LeetCode questions no longer give a reliable signal, and it recommends custom questions. — [interviewing.io](https://interviewing.io/blog/how-hard-is-it-to-cheat-with-chatgpt-in-technical-interviews)

### Inferences
- **The research position moved fast.**
  - In 2023, personality tests were seen as at risk and cognitive tests as relatively safe.
  - By 2024, verbal tests were at risk.
  - By 2025–2026, number-series tests and FC personality formats are also defeatable.
  - The field now treats an "unproctored and unchanged" test as untenable rather than merely risky.
- **The validity damage is inferred more than measured.** Every lab study shows score inflation, and the faking literature shows validity declines. However, **no study was found that measures the loss of criterion-related validity caused by real applicants' LLM use**. The one field study found no systematic link between self-reported use and job-fit scores, which is not a validity test.
- **Fairness concerns pull in opposite directions.**
  - Unequal AI access and skill can widen gaps, or narrow them, as SIOP's competition organizers suggest.
  - Rank-order distortion penalizes honest candidates on fakeable measures.
  - Detection-based remedies risk false positives that fall on identifiable groups.
- **Candidate reactions look better for warnings than for detectors.** Warnings appear to be the lowest-cost deterrent with neutral or positive applicant reactions. Detection software lacks published error rates and carries documented bias risks.

### Gaps
- No standalone **ITC** statement on candidate generative-AI use was found. The full text of the ITC/ATP v1.1 (2025) guidelines was not reviewed.
- No **SIOP** policy statement specifically on candidate GenAI cheating or unproctored-testing security was found, and the 2025 ML competition's results were not found.
- No study was found that measures **adverse impact** (subgroup differences) arising from AI-assisted responding or from AI-detection flags in hiring.
- No independent evaluation was found of proctoring or AI-detection tools' **false-positive rates by demographic group** in employment testing.
