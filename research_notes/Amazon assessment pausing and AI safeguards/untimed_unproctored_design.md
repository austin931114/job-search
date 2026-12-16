# Untimed, pausable, unproctored pre-employment assessments: design rationale, trade-offs, and evidence from before generative AI

How to read these notes:
- **Source labels:**
  - **[Research]** peer-reviewed or academic work.
  - **[Standard]** professional standards.
  - **[Gov]** a government body or regulator.
  - **[Vendor]** claims by a test publisher or platform. These are not independent evidence.
  - **[Third-party]** prep firms, distributors and trade press.
- **"Via X"** means I read the finding in a secondary source X, not in the original.
- **Paraphrase:** everything is paraphrased except one short quote.
- **Terms:**
  - **UIT** (unproctored Internet testing): an online test taken with no human proctor.
  - **Verification test** (also called a confirmation test): a later, supervised test that checks whether an unproctored score holds up.
  - **Speededness:** how far a score depends on how fast someone works, as well as on whether the answers are right.
  - **d:** a standardized mean difference. Roughly, 0.2 is small, 0.5 medium and 0.8 large.
  - **SEM:** standard error of measurement.
  - **CAT:** computerized adaptive test.
  - **Selection ratio:** the share of applicants who are hired or passed.

## 1. Why are personality and situational judgment assessments usually untimed, while cognitive ability and knowledge tests are often timed? (speededness, test anxiety, adverse impact, accessibility and ADA, completion and drop-off)

### Takeaway
Ability and knowledge tests are timed for three reasons:
- They have right answers, and speed is often part of what they measure.
- Their norms were collected under fixed time limits.
- In unproctored delivery, a tight clock is the cheapest and most common way to make looking up answers or getting outside help harder.

Personality, work-style and most judgment measures are different. Speed is not part of what they measure, so a clock mainly adds construct-irrelevant variance: anxiety, reading speed, device lag, disability. A clock also does little against their main threat, which is self-presentation (faking).

The evidence that removing the clock *by itself* reduces adverse impact or anxiety in hiring is thin. The adverse-impact gains come mostly from the *type* of measure, such as judgment tests, simulations and low reading load. On drop-off, the best large study found that most applicants who quit do so early, and that assessment length did not predict attrition.

### Cited Findings

#### Speededness and the construct (standards)
- [Standard] The 2014 Standards define speededness as the extent to which scores depend on the rate of work as well as on correct responses. Standard 4.14 says that for any test with a time limit, developers should study how much of the score is a speed component and judge whether that component suits the domain being measured. AERA, APA, & NCME (2014), *Standards for Educational and Psychological Testing*, Washington, DC: AERA. — [Standards 2014 (open-access PDF)](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] The Standards' fairness chapter (Chapter 3 introduction and the comment on Standard 3.1) names inappropriate test speededness as an example of a construct-irrelevant test characteristic. Universal design should avoid it, because it can bias scores for individuals or subgroups. — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] The Standards say extra time is a common accommodation, but it is inappropriate when speed is part of the intended construct. Scores from an extended-time administration may underrepresent what a strictly timed test measures. — [Standards 2014, Ch. 3 introduction](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] The SIOP Principles (2018) say that moving a speeded cognitive test from paper to computer may change the construct measured (citing Mead & Drasgow, 1993). They also say that converting a written situational judgment test (SJT) to video reduces its reading component. Society for Industrial and Organizational Psychology (2018), *Principles for the Validation and Use of Personnel Selection Procedures* (5th ed.); adopted as APA policy in August 2018. — [SIOP Principles 2018 (APA-hosted PDF)](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)
- [Standard] The ITC guidelines say that when an online test *is* timed, the system should respond promptly. The time spent moving between questions and recording answers should not count against the test taker; the software should deduct it or stop the clock. International Test Commission (2006), "International guidelines on computer-based and internet-delivered testing," *International Journal of Testing*, 6(2), 143–171 (adopted July 2005; prepared by D. Bartram and I. Coyne). — [ITC CBT/Internet guidelines PDF](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)

#### What vendors say is timed and untimed (vendor and third-party claims)
- [Vendor] Aon tells candidates that its individual ability tests are generally time-limited, while personality questionnaires as a rule are not. It says the untimed format is for methodological reasons, not to test stress tolerance. — [Aon, "Prepare for your online assessment"](https://www.aon.com/en/capabilities/talent-and-rewards/prepare-for-your-online-assessment?l=9)
- [Third-party] A UK test-preparation firm's guide says SHL's OPQ32 personality questionnaire has no time limit and typically takes 45–60 minutes. It also advises employers to give candidates a break between the OPQ and the ability tests. This is not an SHL document. — [KSL Training SHL guide](https://ksl-training.co.uk/free-resources/psychometric-testing/shl-test-guide-for-clients)

#### Timing as a security control on ability tests (research)
- [Research] Arthur, W., Jr., Glaze, R. M., Villado, A. J., & Taylor, J. E. (2010). The magnitude and extent of cheating and response distortion effects on unproctored internet-based tests of cognitive ability and personality. *International Journal of Selection and Assessment*, 18(1), 1–16.
  - **Design:** two within-person studies (N = 296; N = 318). People took the tests first in a high-stakes unproctored setting, as applicants or incumbents, and later as research participants.
  - **Cognitive test:** score differences on the *speeded* cognitive test looked more like practice effects than cheating. The authors link this to the test's speeded format.
  - **Personality:** scores were higher under high stakes, to a degree similar to proctored studies.
  - Read from the abstract via search index; direct page access was blocked. — [Wiley abstract page](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1468-2389.2010.00476.x)
- [Research] Ryan, A. M., Inceoglu, I., Bartram, D., Golubovich, J., Grand, J., Reeder, M., Derous, E., Nikolaou, I., & Yao, X. (2015). Trends in testing: Highlights of a global survey. In I. Nikolaou & J. K. Oostrom (Eds.), *Employee recruitment, selection, and assessment*. Psychology Press. The survey covered HR professionals in more than 25 countries, in 15 languages. Bartram was then at CEB's SHL.
  - Strict time limits were the most-used security measure for unproctored computerized tests (59.3% of 405 respondents).
  - The authors note that speeded tests can reduce cheating because time constraints limit the chance to do it (citing Arthur et al., 2010). — [Ryan et al. 2015 (Ghent University repository PDF)](https://backoffice.biblio.ugent.be/download/5947029/5947030)
- [Research] Steger, D., Schroeders, U., & Gnambs, T. (2020). A meta-analysis of test scores in proctored and unproctored ability assessments. *European Journal of Psychological Assessment*, 36(1), 174–184 (online first 2018, so sometimes cited as 2018).
  - **Scope:** 49 studies, 109 effect sizes, total N = 100,434.
  - **Result:** unproctored scores were higher by d = 0.20.
  - **Moderator:** the effect was significantly smaller for measures that are hard to look up on the Internet.
  - Figures are from the abstract as indexed in search; direct page access was blocked. — [Hogrefe DOI page](https://econtent.hogrefe.com/doi/10.1027/1015-5759/a000494)
- [Research] Aguado, D., Vidal, A., Olea, J., Ponsoda, V., Barrada, J. R., & Abad, F. J. (2018). Cheating on unproctored Internet test applications: An analysis of a verification test in a real personnel selection context. *Spanish Journal of Psychology*, 21, e62, 1–10. On an unproctored adaptive test of English grammar *knowledge* (954 candidates), 13.84% were classed as suspected cheaters. — [Aguado et al. 2018 PDF](https://personal.unizar.es/barrada/papers/18_SJP_Aguado.pdf)

#### Test anxiety (research; mostly outside hiring)
- [Research] Onwuegbuzie & Seaman (1995) studied 26 graduate students in a statistics course. Both low- and high-anxiety students scored better on an untimed final exam than a timed one, and the benefit was larger for high-anxiety students. This is an education setting with a small sample. — [University of Johannesburg repository record](https://pure.uj.ac.za/en/publications/the-effect-of-time-constraints-and-statistics-test-anxiety-on-tes/)
- [Research] A 2025 study in *Frontiers in Education* (cohorts of 240 and 198 students) gave students double time on an exam that was already unspeeded. It improved neither performance nor test anxiety. This suggests extra time matters little once a test is not speeded. — [Frontiers in Education, doi 10.3389/feduc.2025.1567709](https://www.frontiersin.org/articles/10.3389/feduc.2025.1567709/full)
- [Research] De Soete, B., Lievens, F., & Druart, C. (2013). Strategies for dealing with the diversity-validity dilemma in personnel selection: Where are we and where should we go? *Journal of Work and Organizational Psychology*, 29(1), 3–12.
  - Earlier hiring studies found lower test-taking motivation and higher test anxiety among Black test takers (Chan et al., 1997; Schmit & Ryan, 1997). Becton et al. (2008) is an exception.
  - Stereotype-threat effects were modest and replicated inconsistently.
  - The review concludes that improving test-taker reactions has only small effects on diversity. — [De Soete et al. 2013](https://journals.copmadrid.org/jwop/art/tr2013a2)

#### Adverse impact (research)
- [Research] The De Soete et al. (2013) review reports these subgroup differences by predictor:
  - **Verbal ability:** d = .40 (Hispanic–White) to .76 (Black–White) (Roth et al., 2001).
  - **SJTs:** d = .24–.38 (Whetzel, McDaniel & Nguyen, 2008).
  - **Work samples:** d = .52 (Roth, Huffcutt & Bobko, 2003), and .70–.73 in other studies.
  - **Assessment centers:** d = .52.
  - **Video vs written SJT:** a video SJT showed significantly smaller ethnic differences than the content-identical written version, partly because of lower reading demands (Chan & Schmitt, 1997, via the review).
  - The review recommends limiting verbal demands to what the job requires.
  - It does **not** discuss extending or removing time limits as a strategy. — [De Soete et al. 2013](https://journals.copmadrid.org/jwop/art/tr2013a2)

#### Accessibility and ADA accommodations (regulator, standards, vendors)
- [Gov] The U.S. EEOC's technical assistance document "Employment Tests and Selection Procedures" (issued Dec. 1, 2007) says the ADA bars three things:
  - using tests that screen out, or tend to screen out, people with disabilities;
  - failing to choose and give tests in the way that best ensures results reflect the skills measured rather than an impairment;
  - failing to make reasonable accommodations, including in how tests are given.

  The page's example is an alternative audio format. It does not mention extra time. — [EEOC, Employment Tests and Selection Procedures](https://www.eeoc.gov/laws/guidance/employment-tests-and-selection-procedures)
- [Standard] The SIOP Principles (2018) say accommodations aim to remove construct-irrelevant barriers.
  - They usually involve changes to the environment, the medium (e.g., Braille, text reader) or the **testing time limit**.
  - Changing test content is rare in employment testing.
  - Eligibility rules and request procedures should be standardized and communicated to candidates. — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)
- [Standard] The ITC guidelines (guidelines 10–12) ask for three things:
  - online tests designed so that hardware and software support test takers with disabilities and allow accommodations (e.g., larger font);
  - publishers telling users which accommodations are possible and acceptable;
  - accommodations that follow disability law. — [ITC CBT/Internet guidelines](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)
- [Vendor] SHL's neurodiversity FAQ lists additional time and breaks between assessments as possible reasonable adjustments. Candidates request them through the recruiting organization. — [SHL neurodivergent candidates FAQ](https://shl.com/shldirect/en/neurodiversity-information-hub-for-candidates/neurodivergent-candidates-faqs)
- [Vendor] Aon offers adjustments such as extra time or technical aids case by case, via the employer or test provider. — [Aon candidate page](https://www.aon.com/en/capabilities/talent-and-rewards/prepare-for-your-online-assessment?l=9)

#### Completion and drop-off (research and vendor data kept apart)
- [Research] Hardy, Gibson, Sloan, & Carr (2017). Are applicants more likely to quit longer assessments? Examining the effect of assessment length on applicant attrition behavior. *Journal of Applied Psychology*, 102(7), 1148–1158.
  - **Data:** 222,772 job seekers in 69 selection systems.
  - **Findings:** most who quit did so early, within about the first 20 minutes. Selection-system length did not predict attrition. Systems that gave *longer* time estimates up front had *lower* attrition.
  - **Authors' conclusion:** shortening assessments to cut attrition may be misguided.
  - The abstract was read via secondary listings. — [Oregon State University listing](https://business.oregonstate.edu/faculty-and-research/research/publications-list/are-applicants-more-likely-quit-longer-assessments); [abstract mirror](https://academicnewsletter.sufe.edu.cn/info/370180)
- [Vendor] Talogy analyzed 887,110 candidate records from 43 client organizations. It reports average completion of 97.3% for 20–30-minute screening assessments and about 95% for 45–60-minute professional assessments. — [Talogy blog (A. Lawrence)](https://talogy.com/en/blog/how-do-candidates-really-feel-about-completing-employee-assessments/)
- [Vendor] Criteria Corp reports about 80% completion for assessments up to 40 minutes, with more drop-off beyond that. Once the first assessment is done, about 95% complete each later one. — [Criteria blog](https://www.criteriacorp.com/blog/how-much-testing-is-ok)
- [Third-party reporting vendor data] SHRM reported a study by the vendor Shaker of 225,000 applicants. Those who opt out usually do so in the first 10 minutes, whatever the length, and a roughly one-hour simulation showed very little drop-off. — [SHRM](https://www.shrm.org/mena/topics-tools/news/technology/prehire-assessments-can-speed-screening-reduce-bias)
- [Vendor] HireVue's 2025 whitepaper says there is no established ideal length. It cites published JAP research finding no significant link between length and drop-off. It warns that completion rates depend on role, job desirability and how completion is counted; for example, no-shows were excluded. — [HireVue whitepaper (Oct 2025)](https://www.hirevue.com/wp-content/uploads/2025/10/2025_10_Applicant-Dropout-Completion-Rates_Whitepaper.pdf)
- [Vendor] Prevue argues that shorter assessments can reduce dropout but may seriously compromise validity and reliability. — [Prevue](https://www.prevuehr.com/resources/insights/applicant-dropouts-really-losing-potential-candidates-long-pre-hiring-assessments/)

### Inferences
- **Timing follows the construct.**
  - Maximum-performance tests (ability, knowledge) have scoring keys and norms gathered under fixed time. Speed may be legitimately part of what they measure (Standards 4.14).
  - Typical-behavior measures (personality, work style) have no right answer to look up and no speed construct. A clock there mainly adds construct-irrelevant variance, which the Standards' universal-design text warns against. Aon describes its untimed personality format the same way.
- **A clock fits ability tests, not personality measures.**
  - A clock is a cheap deterrent on ability tests: Arthur et al. 2010 and Ryan et al. 2015 report time limits as the top UIT security measure. It is not the only control that works, though. Aguado et al. report that unspeeded adaptive ability tests with item banks and announced verification also showed only small unproctored–proctored differences (Kantrowitz & Dainis; Lievens & Burke).
  - It does not address the main risk to personality measures. Arthur et al. found personality inflation under high stakes at levels similar to proctored studies, so faking is a stakes problem more than a proctoring or timing problem.
- **Untimed formats simplify accommodations.**
  - Extra time is the most common test accommodation, so untimed formats largely remove the need to judge extra-time requests and the score-comparability issues they raise (Standards, Ch. 3).
  - Untimed formats also avoid penalizing slow devices or connections, which ITC's timing guidance has to work around.
- **The adverse-impact case is mostly about which measure is used.** Lower-reading-load judgment tests and simulations, and noncognitive measures, show smaller gaps than verbal or cognitive tests. I found no direct evidence that removing a time limit from a noncognitive measure reduces subgroup differences.
- **Drop-off is not mainly driven by length** (Hardy et al., 2017). Untimed, self-paced designs therefore protect completion more through convenience than by shortening the experience. Vendor completion figures (about 95–97%) are vendor-reported and depend on definitions.

### Gaps
- I found no peer-reviewed study comparing timed and untimed versions of the *same* personality or SJT measure in hiring on anxiety, adverse impact, validity or completion.
- Sackett, Schmitt, Ellingson & Kabin (2001, *American Psychologist*) and Ployhart & Holtz (2008, *Personnel Psychology*) are often cited on strategies including time limits. Search snippets did not cover what either says about time limits, and I could not access either paper. A later summary says Ployhart & Holtz group strategies into five clusters: lower-difference predictors such as simulations, score combination, reducing test variance, fostering positive reactions, and coaching and practice.
- I did not verify personality-specific subgroup differences (for example, Foldes, Duehr & Ones, 2008). Chan & Schmitt (1997) is cited only via De Soete et al. (2013).
- The test-anxiety evidence comes from education, not hiring. I found no hiring study of anxiety under timed vs untimed noncognitive assessments.
- I found no SHL, Hogan or Harver document explaining *why* SJTs are usually untimed. SJTs with knowledge-style instructions behave more like ability tests (claimed in the literature, e.g., McDaniel et al., 2007; not verified here).
- Hogan's official timing policy is not confirmed. Prep sites describe the HPI, HDS and MVPI as untimed.
- I did not check the status of the EEOC's 2022 technical assistance on the ADA and algorithmic or AI assessments.
- A November 2026 trade-press headline (CPA Practice Advisor) claims long hiring tests make 67% of applicants give up. It conflicts with Hardy et al. (2017). I did not fetch or evaluate it; it is likely a self-report survey: [link](https://www.cpapracticeadvisor.com/2026/11/20/long-hiring-tests-cause-67-of-applicants-to-give-up/194462/).

## 2. Why let candidates pause and resume, or take breaks between modules? What do vendors say about breaks and saved progress?

### Takeaway
Professional guidance treats breaks and resumability as an administration choice that must be designed and communicated:
- **ITC:** say whether a lengthy Internet test allows breaks, and follow health-and-safety rules on screen time.
- **2014 Standards:** tell test takers whether they can suspend a session and resume later.

Vendors converge on a common pattern:
- breaks *between* modules are allowed, often within a multi-day window;
- progress is saved at page or section boundaries to survive disconnects;
- *no* pausing inside a timed ability test;
- extra breaks are available as a disability adjustment.

I found no pre-generative-AI research on the effect of pause-and-resume features on scores or cheating.

### Cited Findings

#### Standards
- [Standard] The ITC guidelines ask publishers to tell test users about health-and-safety issues, including whether a lengthy Internet test has a facility for breaks. They ask test users to follow national health-and-safety rules, such as limits on continuous monitor time before a break, and to tell Internet test takers about them. — [ITC CBT/Internet guidelines](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)
- [Standard] The 2014 Standards say people taking computer-administered tests should be told several things: how to navigate, whether they can skip or revisit items, whether they can suspend the session and finish later, and how to handle other events during testing. This is in the introductory text to Chapter 4 on administration specifications. — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] The comment on Standard 6.4 says technology-based administrations should avoid distractions such as equipment or Internet-connectivity failures, or large variations in item presentation time. — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] The SIOP Principles (2018) set out two duties for remote, unproctored test takers:
  - Tell them what testing environment is suitable and which environmental factors may affect performance.
  - Tell them when and how they can request a corrective reassessment, such as after a disruption. — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)

#### Research context
- [Research] In the Ryan et al. (2015) global survey, the top reason for giving computerized tests unsupervised was convenience for applicants (65.9% of 531). — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)
- [Research] Hardy et al. (2017) found that attrition clusters early, not with total length. So breaks are not mainly an anti-attrition device for long batteries. — [Oregon State listing](https://business.oregonstate.edu/faculty-and-research/research/publications-list/are-applicants-more-likely-quit-longer-assessments)

#### Vendor and platform statements (claims; most are configurable by the employer)
- [Vendor] Aon says candidates usually do not need to finish all tests in one sitting:
  - Several days are typically available, and time between tests is not tracked or scored.
  - Once a single test has started, it cannot be interrupted and resumed.
  - Aon advises an uninterrupted, quiet setting and recommends a PC or laptop. — [Aon candidate page](https://www.aon.com/en/capabilities/talent-and-rewards/prepare-for-your-online-assessment?l=9)
- [Vendor] SHL's candidate FAQ lists breaks between assessments and additional time as reasonable adjustments arranged through the employer. It does not address pausing within a test. — [SHL neurodivergent candidates FAQ](https://shl.com/shldirect/en/neurodiversity-information-hub-for-candidates/neurodivergent-candidates-faqs)
- [Vendor] Harver's candidate support says logging out partway through a section loses that section's progress, so it must be restarted. Logging back in resumes the application. This is from a search excerpt; direct access was blocked. — [Harver support: "Can I take a break during my application?"](https://support.harver.com/hc/en-us/articles/360000076198-Can-I-take-a-break-during-my-application)
- [Vendor] Harver's guidance on its Workday integration says a session expires if the assessment runs past 2 hours, but results are not lost. This is from a search excerpt. — [Harver knowledge base](https://knowledge.harver.com/hc/en-us/articles/47880582630417-Workday-Integration-FAQs-Common-Issues-Best-Practices)
- [Vendor] Outmatch's candidate support says candidates can return to an incomplete assessment, with progress saved up to the last completed page. This is from a search excerpt; direct access was blocked. — [Outmatch support](https://support.outmatch.com/hc/en-us/articles/115000743314-General-Questions-Surveys)
- [Third-party, Hogan distributor] Performance Programs' candidate FAQ says candidates can stop at any point, answers are saved automatically, and they can log back in to finish. This is not an official Hogan statement. — [Performance Programs Personality FAQs](https://performanceprograms.com/?p=35381)
- [Vendor] Talogy's contact page lists expired links, already-completed assessments and **timed-out sessions** among link problems. It recommends a laptop or desktop. I found no Talogy statement on pausing. — [Talogy contact page](https://talogy.com/en/contact/)
- [Vendor] HireVue and Modern Hire describe the Virtual Job Tryout as a series of simulated tasks and job-relevant exercises. I found no public statement on pausing or saved progress. — [HireVue VJT page](https://hirevue.com/platform/assessment-software/virtual-job-tryout); [Modern Hire "Assess" page](https://modernhire.com/platform/assess)
- [Vendor] Questionmark is an assessment platform. Whether a candidate can resume depends on whether "Save As You Go" is enabled; if not, the candidate must answer all questions again. This shows resumability is a configuration choice. — [Questionmark candidate support](https://candidate-support.questionmark.com/hc/en-us/articles/13001052133915-How-can-I-resume-an-assessment)
- [Gov] The U.S. OPM's USA Hiring platform says that, unless instructions say otherwise, applicants can pause an assessment and finish it before the deadline by fully closing the browser. This is from a search excerpt; direct access was blocked. — [OPM USA Hiring support](https://support-usahire.opm.gov/hc/en-us/articles/45424518580371-Can-I-pause-the-assessment-and-finish-it-later)
- [Vendor] Amazon Connect Talent is an AWS product for employers. It is current and includes AI-led interviews, so it is included only because it directly addresses timing and saved progress.
  - Its assessments have no time limit and show a progress indicator.
  - If a technical problem interrupts the later AI-led interview, completed assessment progress and scores are kept, and the interview restarts.
  - It supports screen readers and keyboard navigation. The AI interview is not optimized for screen readers, so candidates can opt out of it without penalty.
  - This documents AWS's commercial product, not necessarily Amazon's own hiring assessments. — [AWS docs: Amazon Connect Talent candidate experience](https://docs.aws.amazon.com/talent/latest/userguide/candidate-experience.md)

### Inferences
- **The case for allowing breaks:**
  - Multi-module batteries can run an hour or more. Third-party estimates put an OPQ alone at 45–60 minutes. Long sessions raise fatigue and screen-time concerns, which the ITC's health-and-safety guidance addresses.
  - Candidates fit assessments around work and caregiving; applicant convenience was the top reason for UIT in Ryan et al.
  - Mobile and home connections drop, which Standard 6.4's comment flags.
  - Breaks are a standard disability adjustment (SHL).
- **Untimed content changes what a pause can gain.** On *untimed* noncognitive content, a pause gives little scoring advantage, because there is no clock to beat and no key to look up. A pause *inside* a timed ability test would break the time control that serves as its main security measure. That explains Aon's rule that a test cannot be interrupted once started.
- **Saving at page or section boundaries** (Harver, Outmatch, and AWS for completed modules) is a compromise. It protects candidates against disconnection without opening long unmonitored gaps mid-item.
- **Pre-generative-AI threat models assumed outside help came from another person, leaked keys or web lookups.** For personality and SJT content, those threats were considered limited. Pause features therefore looked low-risk at the time. Whether that holds now is outside this scope.

### Gaps
- I found no peer-reviewed study on the effect of pause and resume features on scores, validity, cheating or completion.
- I found no official Hogan, Talogy, or HireVue/Modern Hire candidate statement on pausing or breaks. The Harver, Outmatch and OPM statements come from search excerpts because the pages blocked direct access.
- Vendor policies are often set per client, so public FAQs may not match a given employer's setup.

## 3. What did research before generative AI find about cheating in unproctored internet testing (prevalence, score change, validity), and about faking on personality tests?

### Takeaway
Before generative AI, studies of operational unproctored *ability* testing generally found modest cheating:
- **Near-chance flag rates:** about 6.4% and 1.8% against nominal rates of 5% and 1%, on an unspeeded cognitive ability test with proctored verification (Kantrowitz & Dainis, 2014).
- **Negligible score inflation** in a large program that used item banking and verification (Lievens & Burke, 2011).
- **Practice-like rather than cheating-like differences** on a speeded test (Arthur et al., 2010).
- **An estimated 7.7% cheating** on a cognitive UIT (Arthur et al., 2009).

Across studies, unproctored ability scores ran about 0.20 SD higher, and more so for content that can be looked up (Steger et al., 2020). A knowledge test flagged about 14% of candidates (Aguado et al., 2018).

Personality "cheating" is mostly faking: 30–50% of applicants raised their scores in a within-person study. Applicant vs non-applicant differences were about 0.45 SD on conscientiousness and emotional stability. Rank orders changed enough to affect who would be hired. Meta-analytic work nonetheless suggests criterion validity is largely preserved. That is contested, and faking happens with or without a proctor.

### Cited Findings

#### Framing papers
- [Research] Tippins, N. T., Beaty, J., Drasgow, F., Gibson, W. M., Pearlman, K., Segall, D. O., & Shepherd, W. (2006). Unproctored Internet testing in employment settings. *Personnel Psychology*, 59, 189–225. An expert panel set out to identify UIT issues and ways to resolve them. — [DOI 10.1111/j.1744-6570.2006.00909.x](https://doi.org/10.1111/j.1744-6570.2006.00909.x)
- [Research] Aguado et al. (2018) describe Tippins et al.'s options for combining unproctored and proctored testing:
  - The most used is a short proctored verification test after the UIT, to check the two scores agree.
  - If the pattern is inconsistent, the applicant takes a third proctored exam or a longer verification test. — [Aguado et al. 2018](https://personal.unizar.es/barrada/papers/18_SJP_Aguado.pdf)
- [Research] Tippins, N. T. (2009). Internet alternatives to traditional proctored testing: Where are we now? *Industrial and Organizational Psychology*, 2(1), 2–10.
  - It defines UIT as Internet testing done without a traditional human proctor.
  - It lists known problems: cheating, identifying the examinee, test security, ethics, subgroup and cultural issues, standardization, and context effects.
  - It lists alternatives to proctoring: statistical analysis of response patterns, video cameras, and follow-up proctored testing. — [IDEAS/RePEc abstract page](https://ideas.repec.org/a/cup/inorps/v2y2009i01p2-10_00.html)
- [Research] Ryan et al. (2015) quote Tippins (2009) that "the UIT train has left the station." They argue that debate about whether UIT is viable should give way to research on improving practice. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)

#### Prevalence and score effects on ability and knowledge tests
- [Research] Arthur et al. (2010) is summarized under Q1: speeded cognitive test differences were consistent with practice, not cheating. — [Wiley abstract](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1468-2389.2010.00476.x)
- [Research] The companion paper, Arthur et al. (2009, *Industrial and Organizational Psychology*, 2(1), 39–45), estimated that 7.7% of its sample cheated on an unproctored cognitive test (via Ryan et al., 2015). — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030); [Cambridge record of Arthur et al. 2009](https://www.cambridge.org/core/journals/industrial-and-organizational-psychology/article/unproctored-internetbased-tests-of-cognitive-ability-and-personality-magnitude-of-cheating-and-response-distortion/39A8EFA68C18B54CBAADD686EF6CCA36)
- [Research] Lievens, F., & Burke, E. (2011). Dealing with the threats inherent in unproctored Internet testing of cognitive ability: Results from a large-scale operational test program. *Journal of Occupational and Organizational Psychology*, 84(4), 817–824. Burke was at SHL, per the ITC 2014 acknowledgements.
  - The study is a descriptive analysis of an operational UIT system built with test-design and verification-testing features.
  - Item exposure and test overlap rates were acceptable.
  - Cases where the unproctored score was higher than the proctored verification score were negligible.
  - Read from the abstract via search index. — [SMU institutional repository record](https://ink.library.smu.edu.sg/lkcsb_research/5690)
- [Research] Kantrowitz, T. M., & Dainis, A. M. (2014). How secure are unproctored pre-employment tests? Analysis of inconsistent test scores. *Journal of Business and Psychology*, 29(4), 605–616.
  - It compared unproctored and proctored verification scores using an SEM-based significance test (Guo & Drasgow, 2010) and found relatively few inconsistent scores. — [Springer DOI page](https://link.springer.com/doi/10.1007/s10869-014-9365-6)
  - Aguado et al. report 6.4% and 1.8% inconsistent at nominal alphas of 5% and 1%. — [Aguado et al. 2018](https://personal.unizar.es/barrada/papers/18_SJP_Aguado.pdf)
  - A vendor blog says the data covered more than 4,000 unproctored sessions, each followed by proctored verification on an adaptive ability test. This is secondary and unverified. — [HR Avatar blog (vendor)](https://www.hravatar.com/ta/blogs/38/how-often-do-people-really-cheat-during-online-preemployment-tests.html)
- [Research] Aguado et al. (2018) report that score differences between unproctored and proctored *speeded* cognitive tests were small (Arthur et al., 2009; Nye, Do, Drasgow & Fine, 2008; Wright, Meade & Gutierrez, 2014). Similarly small differences were found for *unspeeded* cognitive tests (Kantrowitz & Dainis, 2014; Lievens & Burke, 2011). — [Aguado et al. 2018](https://personal.unizar.es/barrada/papers/18_SJP_Aguado.pdf)
- [Research] Aguado et al. (2018) themselves studied 954 real candidates on an unproctored adaptive test of English grammar knowledge.
  - **Item bank:** 197 calibrated items. In the operational design modeled in their simulation, the unproctored stage had 30 items and the proctored verification stage 10.
  - **Detection method:** the Guo–Drasgow Z-test, which compares the two ability estimates while allowing for measurement error.
  - **Results:** 13.84% were suspected cheaters. They took 5.78 seconds more per verification item than expected, consistent with being given items too hard for their true level.
  - **Method finding:** the Z-test detects cheaters better than a likelihood-ratio test at low false-alarm rates (Guo & Drasgow, 2010). — [Aguado et al. 2018](https://personal.unizar.es/barrada/papers/18_SJP_Aguado.pdf)
- [Research] Steger, Schroeders & Gnambs (2020) is summarized under Q1: an overall d = 0.20 advantage for unproctored ability scores, smaller for content hard to look up. The authors conclude that unproctored ability assessments are biased by cheating. — [Hogrefe DOI page](https://econtent.hogrefe.com/doi/10.1027/1015-5759/a000494)

#### Cheating also happens under proctors, and how employers see it
- [Research] Drasgow, Nye, Guo & Tay (2009), "Cheating on proctored tests: The other side of the unproctored debate," *Industrial and Organizational Psychology*, 2(1), 46–48. Ryan et al.'s survey data support its point that paper-and-pencil test security is not necessarily strong. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)
- [Research] Ryan et al. (2015) survey findings on employer beliefs and practice:
  - About half of respondents believed 1–20% of applicants cheat or misrepresent themselves, *whatever the format*.
  - Only 9.3% thought applicants could not cheat on unsupervised computerized tests.
  - 71.9% would keep using an unsupervised test even if up to 20% cheated.
  - 93% said they never or very rarely disqualified anyone for cheating on unsupervised computerized tests.
  - Citing Arthur & Glaze (2011), the authors stress that what matters is not the share of cheaters but whether cheaters cross the cut score or displace honest candidates in the ranking. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)

#### Validity
- [Standard] The SIOP Principles (2018) say self-report measures given to applicants may be faked. To the extent that faking-related variance is unrelated to performance, it lowers validity in predictive (applicant) studies compared with concurrent (incumbent) studies. They also say UIT, like unstructured interviews, may be more prone to predictor contamination from cheating or faking, which testing professionals should identify and reduce. — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)
- [Research] Ones, D. S., Viswesvaran, C., & Reiss, A. D. (1996). Role of social desirability in personality testing for personnel selection: The red herring. *Journal of Applied Psychology*, 81(6), 660–679. This meta-analysis found:
  - social-desirability scales did not predict job performance;
  - removing social desirability from Big Five scores left their criterion validity intact;
  - social desirability is partly related to real differences in emotional stability and conscientiousness. — [FIU record](https://discovery.fiu.edu/display/pub106198); [abstract mirror](https://academicnewsletter.sufe.edu.cn/info/372938)

#### Faking on personality measures: prevalence and effect on rankings
- [Research] Griffith, R. L., Chmielowski, T., & Yoshita, Y. (2007). Do applicants fake? An examination of the frequency of applicant faking behavior. *Personnel Review*, 36(3), 341–355.
  - **Design:** within-person. Applicants were retested later under honest instructions.
  - **Prevalence:** 30–50% of applicants elevated their scores, depending on the confidence interval used.
  - **Effect on decisions:** faking caused significant rank-order changes that affected hiring decisions.
  - **Limitation:** there was no performance criterion.
  - **Recommendation:** use personality measures inside a battery that includes less fakable measures. — [Emerald full text](https://emerald.com/insight/content/doi/10.1108/00483480710731310/full/html)
- [Research] Birkeland, S. A., Manson, T. M., Kisamore, J. L., Brannick, M. T., & Smith, M. A. (2006). A meta-analytic investigation of applicant faking on personality measures. *International Journal of Selection and Assessment*, 14(4), 317–335.
  - **Scope:** 33 studies comparing applicants with non-applicants.
  - **Applicants scored higher on:** conscientiousness (d = .45), emotional stability (d = .44), openness (d = .13) and extraversion (d = .11).
  - **Moderators:** differences were larger for direct Big Five measures, and the pattern shifted for some jobs such as sales.
  - Differences were smaller than in lab studies that instruct people to fake good. — [USF Digital Commons](https://digitalcommons.usf.edu/psy_facpub/2324)
- [Research] Arthur et al. (2010) found personality scores higher in the high-stakes unproctored condition, at levels similar to proctored studies. — [Wiley abstract](https://onlinelibrary.wiley.com/doi/abs/10.1111/j.1468-2389.2010.00476.x)
- [Research] Hogan, J., Barrett, P., & Hogan, R. (2007). Personality measurement, faking, and employment selection. *Journal of Applied Psychology*, 92, 1270–1285.
  - Real applicants retook a personality measure after an initial attempt.
  - Few changed by more than the SEM, and the changes that occurred were predictable from social skill, social desirability and integrity.
  - The authors concluded faking is not a major problem in real-world selection. — [abstract mirror](https://academicnewsletter.sufe.edu.cn/info/372125)
- [Vendor] Hogan Assessments' blog promotes the 2007 finding. It says 95% of applicants' retest scores stayed the same; of the 5% that changed, half went up and half went down beyond the SEM. This is a vendor summary. — [Hogan blog](https://www.hoganassessments.com/?p=23802); [Hogan blog 2](https://info.hoganassessments.com/blog/how-to-defend-personality-measurement)

### Inferences
- **Cheating risk depends heavily on content type:**
  - Ability tests, speeded or not, show small differences. Unspeeded adaptive tests with item banks and verification flagged near chance (Kantrowitz & Dainis; Lievens & Burke). Speeded tests showed practice-like differences (Arthur et al.).
  - Searchable knowledge content shows more (Aguado: about 14%; Steger: moderator for searchability).
  - Personality measures show widespread self-enhancement (30–50%), whether proctored or not.
- **The 6.4% vs 5% comparison:** even with zero cheating, about 5% would be flagged by chance at α = .05. So Kantrowitz & Dainis's 6.4% implies only a small excess of genuinely inconsistent scores, of roughly 1–2 percentage points.
- **The validity trade-off:** validity coefficients for noncognitive measures look fairly robust to faking (Ones et al.), but individual hiring decisions can change (Griffith et al.). The damage is concentrated at the top of the distribution and near cut scores (Arthur & Glaze via Ryan et al.). So faking hurts most with top-down selection at low selection ratios, and least when a noncognitive screen only screens out the bottom.
- **The pre-2020 picture is somewhat reassuring for ability UIT with countermeasures,** largely because cheating then required a helper, leaked keys or web lookups. Steger's moderator, how hard the content is to look up, is the variable that generative AI most plausibly changes. That is outside this scope.

### Gaps
- I could not retrieve the exact personality response-distortion percentages in Arthur et al. (2010); the 7.7% cognitive figure is from the 2009 paper via Ryan et al. I also could not retrieve the sample sizes and percentages in Lievens & Burke (2011), or Kantrowitz & Dainis's sample beyond a vendor blog. Publisher pages blocked access.
- Steger et al.'s moderator results on stakes and countermeasures were not retrieved.
- These papers appeared in search results, but I did not review their findings:
  - Beaty, Nye, Borneman, Kantrowitz, Drasgow & Grauer (2011), "Proctored versus unproctored Internet tests: Are unproctored noncognitive tests as predictive of job performance?", *International Journal of Selection and Assessment* — [Illinois listing](https://experts.illinois.edu/en/publications/proctored-versus-unproctored-internet-tests-are-unproctored-nonco/). It is the key validity study for unproctored noncognitive tests and should be checked.
  - Nye et al. (2008), "Two-step testing in employee selection: Is score inflation a problem?" — [Illinois listing](https://experts.illinois.edu/en/publications/two-step-testing-in-employee-selection-is-score-inflation-a-probl/).
- Karim, Kaminsky & Behrend (2014), *Journal of Business and Psychology*, 29(4), 555–572, used a randomized experiment to estimate cheating with and without remote proctoring. I did not retrieve its results — [Springer](https://link.springer.com/doi/10.1007/s10869-014-9343-z). A secondary summary reports negative test-taker reactions to remote proctoring (connection worries and video privacy); unverified.
- Counterpoints I did not verify:
  - Morgeson et al. (2007) argued that faking corrections don't improve validity and that personality validities are low.
  - A 2011 JAP study is described in search results as finding faking is a real problem. It is possibly Landers, Sackett & Tuzinski (2011) on retesting, coaching rumors and warnings in online personality tests — [UMN record](https://experts.umn.edu/en/publications/retesting-after-initial-failure-coaching-rumors-and-warnings-agai/).
- Rosse et al. (1998, JAP) on response distortion and top-down hiring decisions is only available as a scanned PDF that could not be read.
- Hogan, Barrett & Hogan's sample size and exact percentages are not verified against the original article.

## 4. What do the professional standards say about unproctored testing and verification? (ITC 2005/2006 and 2014 security guidelines; SIOP Principles 2018; Standards 2014)

### Takeaway
All three sets of standards accept unproctored delivery but tie it to safeguards that scale with the stakes:
- **ITC (2005/2006):**
  - It defines four supervision modes.
  - It says post-sift selection tests normally should not run in fully open mode.
  - For job selection tests taken unsupervised, it says *those who reach a qualifying score* should confirm it on a supervised test, with candidates told in advance and asked to accept an honesty policy.
  - It recommends large item banks, adaptive or unique forms, and exposure control.
- **ITC (2014):** endorses verification with the test taker's knowledge and consent, and treating scores as provisional.
- **SIOP (2018):** frames UIT as a trade-off between cost and reach on one side and security, standardization and identity on the other. It calls for anti-compromise and anti-cheating mechanisms, alternate forms and item banks, and clear communication to candidates.
- **2014 Standards:** require reasonable efforts against fraudulently obtained scores, evidence that non-standard (Internet) administration did not distort scores, and disclosure that a test was unproctored.

### Cited Findings

#### ITC Guidelines on Computer-Based and Internet Delivered Testing (adopted July 2005; *International Journal of Testing*, 6(2), 143–171, 2006)
- [Standard] The guidelines define four modes of administration:
  - **Open:** no supervision and no identity check.
  - **Controlled:** no supervision, but only known test takers can log in.
  - **Supervised (proctored):** an administrator logs the candidate in and confirms the test was properly done.
  - **Managed:** high control, as in dedicated test centres.
  - High-stakes means a third party uses the result to make an important decision. — [ITC CBT/Internet guidelines](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)
- [Standard] Guideline 38.2: publishers should restrict tests to the scenarios they were designed for. Psychometric tests used after initial sifting, or after hiring, normally should not be offered in open mode. — [ITC](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)
- [Standard] Guidelines 40–41 cover item exposure:
  - For high-stakes Internet tests, balance how often items from banks are exposed, and keep banks large enough for multiple secure parallel forms and adaptive exposure control.
  - Deter memorization through unique per-candidate tests or adaptive testing.
  - Where cheating is more prevalent, restrict fixed forms to supervised or managed modes.
  - Publishers should verify that Internet maximum-performance tests control item exposure. — [ITC](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)
- [Standard] Guideline 44 (publishers):
  - For multi-stage moderate- or high-stakes assessments, advise users how to reduce cheating, such as proxy test-taking.
  - For open or controlled modes, check through a later proctored validation assessment and a score comparison.
  - Advise on honesty policies when stages are unsupervised. — [ITC](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)
- [Standard] Guideline 45 (test users):
  - Supervised and managed testing requires government photo ID.
  - Moderate- or high-stakes testing needs anti-cheating procedures. Technology such as CCTV may help, but it will likely require an administrator, a follow-up supervised assessment, or a face-to-face session, for example for post-sift assessment in job selection.
  - For job recruitment and selection in controlled mode, those obtaining qualifying scores should take a supervised confirmation test. Responses should be checked for consistency. Candidates should be told in advance and agree to follow the instructions, possibly through an explicit honesty policy.
  - Candidates should get a list of expectations and the consequences of fraudulent testing. — [ITC](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)

#### ITC Guidelines on the Security of Tests, Examinations, and Other Assessments (v1.0, 6 July 2014)
- [Standard] These guidelines were prepared under D. Foster (Kryterion and Caveon) with support from E. Burke (SHL) and C. Marks.
  - Test takers should learn at registration that they must authenticate. Some procedures authenticate *after* the session, as with pre-employment screening tests.
  - A later verification form may be needed to confirm results from less secure conditions. This should happen with the test taker's knowledge and consent.
  - Scores may be treated as provisional until a validity review and data forensics are done.
  - Proctoring may be done at a distance by webcam where laws permit.
  - Programs should monitor the web for leaked content. — [ITC test security guidelines PDF](https://www.intestcom.org/files/guideline_test_security.pdf)
- [Standard] The same guidelines weigh two kinds of harm. One person cheating alone is likely, even common, but the damage is limited to one inaccurate decision. A stolen test distributed online can inflate thousands of scores. Programs must decide how to split limited resources between catching individual cheaters and preventing theft. — [ITC test security guidelines](https://www.intestcom.org/files/guideline_test_security.pdf)
- [Research] Aguado et al. (2018) summarize ITC (2006, 2016) as recommending that UIT test takers be given a verification test and be warned of it in advance. Such warnings may deter dishonesty (Sanderson, Viswesvaran & Pace, 2011). — [Aguado et al. 2018](https://personal.unizar.es/barrada/papers/18_SJP_Aguado.pdf)

#### SIOP Principles for the Validation and Use of Personnel Selection Procedures (5th ed., 2018)
- [Standard] The Principles name UIT, along with big data, gamification and simulations, as contemporary assessment approaches. — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)
- [Standard] On choosing the delivery medium:
  - In prescreening, cost, efficiency, breadth of recruiting and accessibility may be the main concern.
  - For high-visibility, high-impact roles such as public safety, security, standardization and candidate authentication matter more.
  - UIT can enlarge the applicant pool.
  - Proctored testing costs more and may require travel, but it supports standardization and verification of both identity and performance.
  - Remote proctoring's pros and cons should be weighed (Weiner & Hurtz, 2017). — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)
- [Standard] Alternate forms reduce practice effects and improve security, and help keep testing going after a breach. This includes item banks for adaptive and/or unproctored tests. Scores must be comparable across forms. — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)
- [Standard] Quality control and security become especially important in unproctored and remotely proctored Internet testing.
  - Mechanisms should reduce content compromise and the chance to cheat, and help confirm who is taking the test.
  - Users should follow emerging best practice, citing ITC (2006) and Sackett (2009a). — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)
- [Standard] On administration:
  - Candidates should be told about any security requirements (identity checks, webcams, verification codes), the consequences of not following them, and the appeal process.
  - Reasonable effort should go into score integrity, such as verifying identity.
  - The test user should be told when a score came from unproctored or accommodated conditions.
  - Pass rates should be monitored: spikes may signal a compromised key.
  - Corrective-reassessment rules should be explained to remote test takers. — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)

#### Standards for Educational and Psychological Testing (AERA, APA, NCME, 2014)
- [Standard] The comment on Standard 1.10 lists the mode of administration (unproctored online vs proctored on-site) among the conditions that can limit how far validity evidence applies. — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] The comment on Standard 3.4 (fairness) says unproctored administrations where standardization cannot be ensured may advantage some test takers, so results should be interpreted with caution. — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] The comments on Standards 6.1 and 6.3 say whoever allows a lack of standardization, such as in Internet settings, must show it did not affect performance or score comparability. Unmonitored Internet environments should meet standard conditions; if not, score reports should say those conditions were not guaranteed. — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] Standard 6.6 requires reasonable efforts to protect score integrity by removing chances to obtain scores fraudulently or deceptively. Its comment covers:
  - identification requirements and monitoring;
  - designing materials to minimize cheating;
  - data forensics, including checks for plagiarism from online sources;
  - watching for item disclosure on the Internet;
  - for high-stakes programs, policies on irregularities that include appeals, score invalidation and retesting. — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] The Chapter 10 introduction and the comment on Standard 10.9 cover psychological assessment generally. For computer or online tests, the professional decides whether a proctor or support staff is needed, and the interpreter of scores should be told if the test was unproctored. — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)
- [Standard] A text search of Chapter 11 of the 2014 Standards, on workplace testing and credentialing, found no mention of "proctor" or "unproctored." The Standards' UIT guidance sits in the general chapters (1, 3, 6, 10). — [Standards 2014](https://www.testingstandards.net/uploads/7/6/6/4/76643089/standards_2014edition.pdf)

#### Practice versus the standards (survey evidence)
- [Research] Ryan et al. (2015) found that fewer than 20% of organizations using unsupervised computerized tests used verification testing (18.3%). Other measures were:
  - strict time limits, 59.3%;
  - cheating warnings, 40.0%;
  - no backtracking, 32.1%;
  - disabling other applications, 19.5%;
  - honesty certificates, 13.6%;
  - webcams, 6.7%;
  - keystroke analysis, 4.7%.

  The authors note that verification makes less sense for personality measures. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)

### Inferences
- **The standards set a risk-proportionate model.** UIT is acceptable for screening and for noncognitive measures. Maximum-performance tests with right answers, used to select people, should have qualifying scores confirmed under supervision.
- **Supporting safeguards recur across the documents:**
  - announce verification in advance as a deterrent;
  - use large banks or adaptive tests;
  - use honesty agreements;
  - treat unproctored scores as provisional.

  "Proctor only for high-stakes cognitive tests" is a fair shorthand for ITC 45.3 combined with Ryan et al.'s observation about personality measures.
- **A live interview stage partly meets the ITC's intent.** ITC 45.2 names a face-to-face session as an acceptable post-sift check, so a live interview stage partly satisfies it for *identity*. It does not re-verify a cognitive *score* unless the later stage re-tests the same skill.
- **Practice lagged the standards before generative AI.** Only about 18% of organizations verified, and most relied on time limits and warnings.

### Gaps
- I did not review the ITC/ATP Guidelines for Technology-Based Assessment (2022), which update the 2005 guidance, including on remote proctoring.
- I did not read the full text of Standards 3.9–3.12 on accommodations, or the full Chapter 11. My claims about Chapter 11 rest on a keyword search only.
- I did not review sources the standards cite: SIOP's citation of Sackett (2009a), and Naglieri et al. (2004), "Psychological testing on the Internet: New problems, old issues," *American Psychologist*, 59(3), 150–162. Ryan et al. cite the latter as advocating verification.
- The 2016 print version of the ITC security guidelines (cited by Aguado et al. as ITC 2016) was not checked against the 2014 online version.

## 5. Why does a two-stage design (an unproctored screen, then verified live interviews) make economic sense for high-volume hiring?

### Takeaway
Employers adopt UIT mainly for convenience and efficiency. Survey reasons were:
- applicant convenience, 65.9%;
- cost-effectiveness, 54.4%;
- hiring-manager convenience, 53.9%;
- a larger applicant pool, 51.8%;
- shorter time-to-hire, 51.8%.

Proctoring everyone costs more and requires travel. The standards recommend confirming *only those who pass*. A two-stage funnel therefore spends the expensive, identity-verified effort only on the shortlisted fraction, catches impersonation and cheating-inflated passes before a hire, and keeps the reach and speed of the online screen.

The remaining costs fall in two places:
- **False negatives:** honest candidates displaced at the cut. These grow with low selection ratios and with faking or cheating rates.
- **Inflated cognitive scores:** these go uncaught unless a later stage re-checks the same skill.

### Cited Findings
- [Research] In Ryan et al. (2015), the main reasons for unsupervised computerized testing (N = 531) were the five listed in the Takeaway. The authors say UIT is adopted for efficiency reasons.
  - Among computerized-test users, 40.2% (N = 691) used unproctored testing for all computerized tests.
  - 23.6% used it depending on hiring stage, and 16.1% depending on the applicant's or job's location.
  - Only 20.1% supervised all computerized testing. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)
- [Research] Ryan et al. (2015), Table 5: among organizations using each type of test, the share giving it unsupervised by computer was:
  - personality, 79.7%;
  - background data, 61.2%;
  - cognitive ability, 59.8%;
  - situational judgment, 46.8%;
  - job knowledge, 45.9%;
  - simulations, 40.5%. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)
- [Research] Ryan et al. (2015) asked organizations that kept computerized testing supervised why (N = 378). 51.6% said the cheating risk was too great, and 36.5% feared content leaking. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)
- [Research] Ryan et al. (2015), Table 6: among organizations using unsupervised computerized tests (N = 460):
  - 53.9% used a fixed test that does not change;
  - 17.6% used adaptive testing;
  - 17.0% built a unique random form per applicant from a large bank;
  - 20.4% periodically refreshed items.

  Large-bank practices recommended by ITC and SIOP were the minority. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)
- [Standard] The SIOP Principles (2018) say cost, efficiency, breadth of recruiting and accessibility may be the main concern in prescreening. UIT can enlarge the pool, while proctoring costs more and requires travel but supports identity and performance verification. — [SIOP Principles 2018](https://www.apa.org/ed/accreditation/personnel-selection-procedures.pdf)
- [Research] Aguado et al. (2018) list the advantages of UIT as lower costs (administrators, equipment, travel), access to geographically diverse and global applicants, and a high-tech employer image (citing Guo & Drasgow, 2010; Lievens & Burke, 2011).
  - They endorse Lievens & Burke's (2011) reframing: the question is how best to use UIT, not whether to.
  - To cut costs in large programs, they recommend UIT at the first stage for efficient screening, with proctored testing at the final stage to validate those scores. — [Aguado et al. 2018](https://personal.unizar.es/barrada/papers/18_SJP_Aguado.pdf)
- [Standard] ITC 45.3 says only candidates with qualifying scores take the supervised confirmation test. ITC 45.2 lists a follow-up supervised assessment or a face-to-face session as post-sift checks in job selection. — [ITC CBT/Internet guidelines](https://www.intestcom.org/files/guideline_computer_based_testing.pdf)
- [Standard] The ITC 2014 security guidelines allow authentication after the session, as in pre-employment screening, and verification forms to confirm results from less secure conditions. — [ITC test security guidelines](https://www.intestcom.org/files/guideline_test_security.pdf)
- [Research] Tippins et al. (2006), via Aguado et al., describe a short proctored verification test after the UIT, with a third proctored test if scores are inconsistent. — [Aguado et al. 2018](https://personal.unizar.es/barrada/papers/18_SJP_Aguado.pdf)
- [Research] Lievens & Burke (2011) show the approach works at scale: a large operational program combining test design, item banking and verification had acceptable item exposure and negligible score inflation. — [SMU repository record](https://ink.library.smu.edu.sg/lkcsb_research/5690)
- [Research] Ryan et al. (2015), citing Arthur & Glaze (2011), say the real cost of cheating depends on how many cheaters pass a cut they would otherwise fail, or outrank honest candidates. — [Ryan et al. 2015](https://backoffice.biblio.ugent.be/download/5947029/5947030)
- [Research] Griffith et al. (2007) found that faking changes rank orders and hiring decisions. They recommend combining personality with less fakable measures. — [Emerald](https://emerald.com/insight/content/doi/10.1108/00483480710731310/full/html)
- [Research] Hardy et al. (2017) found that applicant attrition clusters early and is not driven by length. So a self-paced online first stage keeps the large applicant pool that high-volume hiring needs. — [Oregon State listing](https://business.oregonstate.edu/faculty-and-research/research/publications-list/are-applicants-more-likely-quit-longer-assessments)

### Inferences
- **The cost arithmetic (illustrative; no published figures found):**
  - With N applicants, a near-zero marginal cost per unproctored test, and a pass rate p into stage two, the costly stage (proctored test or live interview) scales with p×N instead of N.
  - At p = 20%, verified effort falls by about 80% compared with proctoring everyone.
  - The ITC advice to confirm only qualifiers is exactly this design.
- **A live, identity-checked stage removes most of the payoff from impersonation.** A proxy can win only a place in the interview pool, not a job. Announcing the later check deters attempts in advance (ITC 45.3; Sanderson et al., via Aguado et al.).
- **Ryan et al.'s survey shows employers tolerate some cheating for the efficiency gains.** A two-stage funnel bounds the downside: false *positives* at the screen are caught later.
  - **The unbounded part:** false *negatives*, honest candidates pushed below the cut by inflated scorers, are not recovered by later stages. This argues for using the screen to screen *out* the bottom, with moderate cuts, rather than to rank-select the top.
  - **The gap in live interviews:** an interview verifies identity and behavior, but not a cognitive or knowledge score. ITC and Tippins call for *score* verification for maximum-performance tests. If a later stage never re-measures that skill, an inflated unproctored ability score is never checked.
- **Personality and work-style screens are rarely verified,** because there is no stable "true score" to confirm (Ryan et al.). Later behavioral interviews instead check the same traits through different evidence. This independent-method check fits Griffith et al.'s advice to pair personality with less fakable measures.

### Gaps
- I found no published cost-per-candidate comparison of proctored and unproctored testing, and no utility analysis of two-stage UIT funnels.
- I did not access Tippins et al. (2006) in full, since it is paywalled. Its exact cost and decision recommendations are known only through secondary sources.
- I did not verify multi-stage selection research on cost, validity and adverse-impact trade-offs (for example, Finch, Edwards & Wallace, 2009, JAP; work by De Corte and colleagues).
- I found no empirical studies on how verification warnings affect cheating rates, beyond the Sanderson et al. (2011) citation in Aguado et al.
