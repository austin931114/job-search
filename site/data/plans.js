// The rules of the plans: one plan to follow in order for one interview. The start page asks for the job (one you applied to, from
// data/cards.js, or a job family from data/paths.js), the round and the time left. plan.js puts the topics in order, and ask.js
// turns them into questions.
//
// kinds   the four rounds a plan can be for. Each job family maps them to its own rounds in rounds below.
// times   the time left. all (no limit) has every topic, a day of study at a time.
// day     what the minutes of work before an interview are for, by round and time left. research/73-plan-review-study-method.md gives
//         the reasons (sections 1.6 and 4). No study measured such a split: it is a judgement, give or take 10%.
//           work      all of it, without breaks: blocks of 45 minutes, six of them in a day, an evening and a morning
//           stories   your own answers out loud: "Tell me about yourself", one project, and the stories of My stories
//           employer  the employer, and why this job. For an online test: the invitation and its rules
//           ask       the questions to ask them
//           check     the short cheat sheet, and a check of what stayed. From 15 minutes on, set 1 begins with the sheet (sheetFirst in
//                     ask.js), so 15 of these minutes are in the minutes of set 1
//           again     for each question of a set, its repeats later on: what was missed, the evening, the morning of the interview
//         The sets of questions get the rest. ask.js puts as many into the plan as fit. When the repeats get longer, work and again go up
//         together, so that no plan gets more or fewer sets by it.
// clock   when these things happen, for the list of a plan with its times (day.js). Research note 73 gives most of the numbers (sections 1.5,
//         3 and 4) and calls them habit and opinion: no study measured the best length of a block or the best hour to stop.
//           from, to         a day of study goes from 9:00 to 21:00. evening: the questions of the day come once more from 20:00 on. late: an
//                            evening that is the only time left goes on until 23:00. short: less than 6 hours before an interview there is no night
//           block, rest      a break of 10 minutes after about 50 minutes of work. pause: 10 minutes without an answer were a break too
//           meal, mealAfter  a break of an hour after about 170 minutes
//           miss, due        which answers will be missed is not known before: one in 3 is counted. A repeat comes when 5 questions wait
//           again, fresh     at most 25 questions in the repeat of the evening, and at most 25 new ones in a day while other days follow, and always in a plan
//                            without a limit
//           old              how many questions of the days before come again in one day, so that new sets still fit
//           story, tell      a part of the minutes for your stories is about 25 long, and one story takes 4
//           tales            your stories are told within the first 10 sets, also in a plan that has many more
//           guess            nobody typed the hour of an interview that is a day or more away: it is taken for 10 in the morning. A guess that is
//                            too early costs little, and one that is too late puts the last steps after the interview
//           write            the minutes to write one story, in a few words for each part, and to tell it. While fewer than three are written, the
//                            first part of these minutes is for writing them (research/72-plan-review-datacenter-program.md, change 3)
//           keep             for so many hours a story that was told and a step that was ticked count. After that they were for another interview
//           quiet            no new set in these minutes before the interview, once half of the sets are done
//           close            the minutes right before the interview, in this order: the questions once more, your stories, the cheat sheet, a
//                            break, and the page "Last 10 minutes". Before a morning interview the evening (again) and this repeat are all
//                            the repeats there are. At 15 questions and 20 minutes, a reader who was played through the plans had 6 of 21
//                            questions right at three separate times, and at 25 questions and 40 minutes 20 of 21
// rounds  for each job family, the rounds of data/paths.js that each kind covers, the most weighted first. An empty test
//         means the family has no online test: the plan then uses the general online test subjects (anyTest). left names
//         the rounds that no plan covers on purpose, such as the Mandarin check, which only some employers hold.
// rank    the subjects that interviews ask most, most asked first, for each job family and kind, from research notes 42 to 48
//         (research/49-short-plans-2026-12-23.md gives the evidence for each). _any is for a family without its own list.
// tasks   which kinds of tasks the interviews for a job test: in its online test, and in its other rounds. A kind stands there as often
//         as its share, and the sets of a plan share them out (chooser in ask.js). At equal shares the first one in the list comes
//         first. The ids are those of TYPES and KINDS there. sql:sql or script:code-puzzle is a kind with a topic: once the
//         plan has asked about that topic, it also comes in later sets. The shares follow the interview reports: those of
//         research/71-plan-review-ai-dev-data.md, part 5, and for analytics-eng, data-sci and most online tests those of the question
//         bank alone. For dc-tech, dc-capacity, procure and pm: research/72-plan-review-datacenter-program.md, part 4.4. A job without a
//         list goes through all kinds in turn.
// techSets  the jobs whose final loop also has sets about the work itself (owner, 2026-12-24): 2 is every second set, 3 every third. Their
//         questions come from the technical round (woven in ask.js), and set 1 is always about you. The last day of these jobs has technical
//         interviews, but the question banks file a technical question under the technical round, so the list of the final loop had few.
//         research/81-technical-sets-final-loop-2026-12-24.md has the evidence for each job, and for the jobs without such sets: there the
//         last interviews are about you and the customer. A job without a line has none.
// first   the questions that a round of a job begins with, in this order. They stay in set 1 when a report on this round names them. A job
//         with techSets needs them: it has fewer sets about you, and the two questions that come first in most interviews would fall out.
// The order of a plan: the card's "Study first" subjects and its More important list (in the card's order), then rank, then
// the other More important subjects of the rounds.
window.PLANS = {
  kinds: [
    { id: 'recruiter', name: 'Recruiter call', short: 'Recruiter call' },
    { id: 'test', name: 'Online test', short: 'Online test' },
    { id: 'tech', name: 'Technical round', short: 'Technical round' },
    { id: 'final', name: 'Final loop', short: 'Final loop' }
  ],
  times: [
    { id: '1h', name: '1 hour', days: 0, study: 60 },
    { id: '4h', name: '4 hours', days: 0, study: 240 },
    { id: '1d', name: '1 day', days: 1 },
    { id: '2d', name: '2 days', days: 2 },
    { id: 'all', name: 'No limit', days: 0, all: true }
  ],
  day: {
    recruiter: { '1h': { work: 50, stories: 4, employer: 5, ask: 3, check: 0, again: 0.5 }, '4h': { work: 180, stories: 20, employer: 25, ask: 10, check: 5, again: 1.5 }, '1d': { work: 250, stories: 35, employer: 30, ask: 15, check: 10, again: 4 }, '2d': { work: 280, stories: 65, employer: 30, ask: 15, check: 10, again: 4 } },
    test: { '1h': { work: 50, stories: 0, employer: 8, ask: 0, check: 5, again: 0.5 }, '4h': { work: 180, stories: 0, employer: 10, ask: 0, check: 15, again: 1.5 }, '1d': { work: 385, stories: 0, employer: 15, ask: 0, check: 30, again: 4 }, '2d': { work: 630, stories: 0, employer: 15, ask: 0, check: 55, again: 4.5 } },
    tech: { '1h': { work: 50, stories: 13, employer: 3, ask: 2, check: 5, again: 0.5 }, '4h': { work: 180, stories: 28, employer: 8, ask: 5, check: 15, again: 1.5 }, '1d': { work: 380, stories: 60, employer: 15, ask: 12, check: 30, again: 4 }, '2d': { work: 628, stories: 80, employer: 22, ask: 12, check: 55, again: 4.5 } },
    final: { '1h': { work: 50, stories: 5, employer: 4, ask: 4, check: 0, again: 0.5 }, '4h': { work: 180, stories: 25, employer: 13, ask: 12, check: 13, again: 1.5 }, '1d': { work: 375, stories: 45, employer: 30, ask: 25, check: 30, again: 4 }, '2d': { work: 625, stories: 75, employer: 40, ask: 30, check: 55, again: 4.5 } }
  },
  clock: {
    from: 9, to: 21, evening: 20, late: 23, short: 6,
    block: 50, rest: 10, pause: 10, meal: 60, mealAfter: 170,
    miss: 3, due: 5, again: 25, fresh: 25, old: { '1h': 0, '4h': 10, '1d': 25, '2d': 25 },
    story: 25, tell: 4, tales: 10, write: 15, guess: 10,
    keep: { '1h': 2, '4h': 6, '1d': 36, '2d': 60, all: 720 },
    quiet: { '1h': 15, '4h': 60, '1d': 180, '2d': 180 },
    close: { '1h': { repeat: 5, last: 10 }, '4h': { repeat: 20, story: 5, ready: 10, last: 10 }, '1d': { repeat: 40, story: 10, sheet: 15, ready: 10, last: 10 }, '2d': { repeat: 40, story: 10, sheet: 15, ready: 10, last: 10 } }
  },
  // Subjects of these groups (data/subjects.js) that a card names but no round of its family has, by kind.
  groupKinds: { talk: 'recruiter final', hire: 'recruiter final', market: 'recruiter final', screens: 'test' },
  otherKinds: 'tech final',
  // Talk and hire subjects are said out loud as a story or a short answer about you.
  storyGroups: 'talk hire',
  // The families without one are not coding jobs, so the coding test platforms are left out here; a card that names them still adds them.
  anyTest: 'oa-start tests oa-speed oa-self oa-video oa-ai',
  rounds: {
    'aws-support': { recruiter: 'recruiter', test: 'test', tech: 'tech linux deploy webmobile customer', final: 'values tech linux deploy webmobile customer' },
    'it-gov': { recruiter: 'apply', test: 'test', tech: 'panel', final: 'panel' },
    'support': { recruiter: 'recruiter', test: 'test', tech: 'tech live customer code', final: 'manager tech live customer code' },
    'devops': { recruiter: 'recruiter', test: 'code', tech: 'live tools code run design', final: 'final design live tools run code' },
    'dc-tech': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final tech' },
    'dc-ops': { recruiter: 'recruiter', test: '', tech: 'tech', final: 'final tech' },
    'solutions': { recruiter: 'recruiter', test: 'code', tech: 'tech demo design code takehome', final: 'final manager demo design tech' },
    'fde': { recruiter: 'recruiter', test: 'code', tech: 'code case design takehome enable trial', final: 'final case design code trial' },
    'implementation': { recruiter: 'recruiter', test: 'test', tech: 'tech customer build takehome aws', final: 'final customer aws tech' },
    'gtm': { recruiter: 'founder', test: '', tech: 'live takehome trial', final: 'final founder live trial' },
    'analytics-eng': { recruiter: 'recruiter', test: 'test', tech: 'sql tools project case takehome', final: 'final case project sql tools' },
    'data-analyst': { recruiter: 'recruiter', test: 'test', tech: 'tech case takehome panel', final: 'final case panel tech' },
    'data-eng': { recruiter: 'recruiter', test: 'test', tech: 'sqlpy tech design takehome', final: 'final design tech sqlpy' },
    'data-sci': { recruiter: 'recruiter', test: 'code', tech: 'stats code case takehome', final: 'final case stats code' },
    'ml-eng': { recruiter: 'recruiter', test: 'test', tech: 'ml code project design takehome', final: 'final design project ml code' },
    'ai-eng': { recruiter: 'recruiter', test: 'test', tech: 'tech code project design takehome', final: 'final design project tech code' },
    'swe': { recruiter: 'recruiter', test: 'test', tech: 'code existing design web takehome', final: 'final design code existing web' },
    'bizops': { recruiter: 'recruiter', test: '', tech: 'tech case walkthrough takehome', final: 'final manager panel case walkthrough' },
    'controls': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final manager tech' },
    'pm': { recruiter: 'recruiter', test: '', tech: 'skills tech write', final: 'final skills tech write' },
    'procure': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final tech' },
    'logistics': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final tech' },
    'ie': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final project manager tech' },
    'dc-capacity': { recruiter: 'recruiter', test: '', tech: 'tech case', final: 'final tech case' },
    'calls': { recruiter: 'recruiter agency after', test: '', tech: 'manager', final: 'manager offer checks after', left: 'mandarin' }
  },
  rank: {
    'aws-support': { recruiter: 'release open project', test: 'boot process disk load open dns tcp warehouse stream hadoop db-connect ml method', tech: 'release terraform cfn pipeline compute docker ecs-eks k8s lambda lambda-ship messages apigw cognito api-fault iam open tcp vpc hybrid boot process linux-inside project stories patterns', final: 'lp stories project release terraform cfn pipeline compute docker ecs-eks k8s lambda lambda-ship messages apigw cognito api-fault iam open tcp vpc hybrid boot process linux-inside patterns' },
    'it-gov': { recruiter: 'oa-gov recruiter hire-auth hire-pay', test: 'it-desk oa-gov', tech: 'it-desk method stories project reply roleplay angry it-analyst why', final: 'it-desk method stories project reply roleplay angry it-analyst why' },
    'support': { recruiter: 'project why rounds-support', test: 'boot process disk load open dns tcp sql tests', tech: 'method patterns sql open dns tcp boot load disk http api limit process linux-logs scripts linux-net net-tools', final: 'project stories roleplay reply angry explain method patterns sql open dns tcp boot load disk http api limit process linux-logs scripts linux-net net-tools' },
    'devops': { recruiter: 'project why rounds-devops', test: 'scripts code-puzzle code-data', tech: 'k8s-bad k8s pipeline docker terraform method scripts load linux-inside monitoring design-infra code-puzzle dns tcp lb azure vpc release incident disk process', final: 'project stories design-infra why-that k8s-bad k8s pipeline docker terraform method scripts load linux-inside monitoring code-puzzle dns tcp lb azure vpc release incident disk process' },
    'dc-tech': { recruiter: 'rounds-dc why', test: 'oa-self hw-safety dc-work hw oa-start', tech: 'hw hw-safety stories ip dc-power', final: 'stories leader why hw hw-safety questions' },
    'dc-ops': { recruiter: 'rounds-dc why', tech: 'dc-plant dc-power hw-safety stories', final: 'stories leader why dc-plant hw-safety questions' },
    'solutions': { recruiter: 'recruiter why project tests hire-auth hire-pay hire-leaving', test: 'code-data sql code-puzzle tests', tech: 'takehome code-data design-how vague rag aieval discovery sql pipes explain design-cloud code-read code-puzzle code-build agents api objections design-defend design-connect', final: 'why project stories discovery design-how leader questions objections explain vague' },
    'fde': { recruiter: 'recruiter why project hire-auth hire-pay hire-leaving', test: 'code-data sql code-puzzle code-read tests', tech: 'takehome code-data code-build vague design-how rag aieval agents design-defend sql code-puzzle code-read ai-tools code-ai explain ml design-live discovery api design-connect', final: 'why project stories leader questions vague design-how takehome code-data' },
    'implementation': { recruiter: 'recruiter why hire-auth hire-pay hire-leaving', test: 'sql excel tests code-data', tech: 'takehome api design-connect signin tam-account discovery code-data sql explain api-fault angry aws-core design-cloud code-puzzle excel', final: 'why stories leader tam-account discovery questions api aws-core angry' },
    'gtm': { recruiter: 'why recruiter project leader hire-pay hire-auth hire-leaving', tech: 'gtm-build takehome ai-tools api code-data crm-data sql scripts discovery', final: 'why project stories questions leader gtm-build takehome' },
    'analytics-eng': { test: 'sql sql-more excel stats', tech: 'powerbi sql dash model dbt reconcile metrics bizcase quality takehome stats warehouse looker', final: 'bizcase metrics sql powerbi dash model reconcile dbt quality' },
    'data-analyst': { test: 'sql excel stats stats-basics sql-more code-data', tech: 'sql bizcase metrics stats stats-basics excel powerbi dash reconcile pm-people code-data', final: 'bizcase metrics stats stats-basics sql reconcile pm-people rounds-analyst gov dash' },
    'data-eng': { test: 'sql sql-more code-data model', tech: 'sql model model-worked sql-more pipes warehouse stream quality dbt code-data takehome takehome-data', final: 'pipes model model-worked sql warehouse stream quality code-data' },
    'data-sci': { test: 'sql sql-more code-data', tech: 'stats stats-basics sql sql-more code-data bizcase metrics takehome ml-basics ml', final: 'bizcase stats stats-basics metrics sql code-data' },
    'ml-eng': { test: 'code-puzzle oa-code tests', tech: 'project ml-basics ml-rank code-puzzle ml-live ml-train ml', final: 'stories project ml-rank ml-live why questions' },
    'ai-eng': { test: 'code-data code-build code-puzzle sql ai-tools code-ai', tech: 'agents rag aicost aieval ai-live ai-tools code-data code-build code-ai api ml ai-biz takehome', final: 'agents rag aicost aieval ai-live ai-tools code-data ml' },
    'swe': { test: 'code-puzzle code-data code-ai ai-tools sql', tech: 'ai-tools code-ai code-data code-build code-puzzle code-read tests api sql takehome', final: 'ai-tools code-ai code-data code-read code-puzzle tests' },
    'bizops': { recruiter: 'recruiter why hire-auth hire-pay hire-leaving', test: 'excel sql tests', tech: 'excel sql crm-data salesops ops-case bizcase takehome reconcile metrics explain dash', final: 'why stories project questions bizcase ops-case takehome crm-data salesops' },
    'controls': { test: 'p6 excel plan pm-budget changes', tech: 'pm-budget p6 plan changes procore excel pm-risk dc-power dc-build pm-capital', final: 'stories pm-budget p6 pm-people why project changes plan questions' },
    'pm': { tech: 'pm-sysdesign design-how pm-budget changes plan pm-people pm-capital pm-implement dc-build pm-agile pm-risk pm-techbasics tam-account program-sense dc-power', final: 'stories pm-people why project pm-sysdesign pm-risk plan pm-budget changes program-sense questions' },
    'procure': { test: 'excel reconcile tests sql', tech: 'vendors sc-case dc-supply excel reconcile demand ship-data', final: 'stories why vendors project pm-people sc-case questions' },
    'logistics': { test: 'excel sql reconcile tests', tech: 'sc-case ship-data dc-supply demand excel reconcile sql vendors', final: 'stories why sc-case ship-data project dc-supply demand questions' },
    'ie': { test: 'tests ie excel sql', tech: 'ie sql excel dc-supply sc-case demand', final: 'stories why ie project questions' },
    'dc-capacity': { test: 'excel dash', tech: 'dc-power dc-capacity dc-build dc-supply excel sc-case vendors ind-dc', final: 'stories why dc-power dc-capacity project dc-build questions' },
    'calls': { recruiter: 'recruiter hire-leaving hire-pay hire-auth why hire-agency hire-rtr questions', tech: 'why project stories questions', final: 'hire-offer hire-checks why hire-pay questions stories project' },
    '_any': { recruiter: 'recruiter hire-leaving hire-pay hire-auth why questions hire-agency', final: 'stories why project pm-people hire-leaving questions ai-tools hire-offer hire-checks' }
  },
  techSets: { 'aws-support': 2, 'it-gov': 2, devops: 2, 'dc-ops': 3, 'dc-tech': 3, fde: 2, 'analytics-eng': 3, 'data-analyst': 2, 'data-eng': 2, 'data-sci': 2, 'ml-eng': 2, 'ai-eng': 2, swe: 2 },
  first: {
    'dc-tech': { recruiter: 'hire#intro dct-shift', tech: 'dct-hire dct-diag', final: 'hire#intro hire#manager hire#customer hire#rootcause support#y-reflect' },
    procure: { tech: 'hire#manager' },
    'aws-support': { final: 'hire#intro hire#manager' },
    'it-gov': { final: 'hire#intro hire#manager' },
    'devops': { final: 'hire#intro hire#manager' },
    'dc-ops': { final: 'hire#intro hire#manager' },
    'fde': { final: 'hire#intro hire#manager' },
    'analytics-eng': { final: 'hire#intro hire#manager' },
    'data-analyst': { final: 'hire#intro hire#manager' },
    'data-eng': { final: 'hire#intro hire#manager' },
    'data-sci': { final: 'hire#intro hire#manager' },
    'ml-eng': { final: 'hire#intro hire#manager' },
    'ai-eng': { final: 'hire#intro hire#manager' },
    'swe': { final: 'hire#intro hire#manager' }
  },
  // named: questions about duties that a posting of the job names, although no report asks for them yet (owner's rule: what a posting names is
  // important). From set 2 on, two of them stand at the end of each set, in this order. They can be questions that a report names too.
  // For dc-tech: research/91-technician-coverage-2026-12-29.md and research/93-technician-final-gap-check-2026-12-29.md.
  named: {
    'dc-tech': {
      recruiter: 'dct-nohands hire#switch dct-travel',
      tech: 'dct-escalate dct-nohands dct-reboot dct-errors network#switch dct-unsure dct-half dct-vlan network#layers dct-change dct-arrive hire#mypart dct-vendor dct-repeat dct-optic dct-mistake dct-parts dct-pxe',
      final: 'hire#mypart dct-nohands dct-unsure dct-escalate dct-change'
    }
  },
  // skip: the questions that no plan of a job shows, although a report on another job, or its topic, would bring them. Each one was compared
  // with a posting of the job and with its reports. They stay on the site, and in the plans of the other jobs.
  // For dc-tech: research/90-technician-fact-check-2026-12-28.md.
  skip: {
    'dc-tech': 'hire#rtr hire#agencycall hire#rate hire#contracts hire#payzone hire#pii hire#honest hire#lowperf support#y-product support#y-aws support#u-hand support#p-plain support#g-fail sol-values se#leader se#present incident#ai-work incident#adv-trade psk-tools psk-aicode psk-power dcc-interview aieng#ps-project aieng#ps-news aieng#ps-prompt bi#ai revops#aiwork analytics#ba-leaders analytics#ba-push it-tickets sup-lp sup-chd-config web#web-attacks network#sgnacl network#usernet network#stories network#mtu network#cidr linux#hot linux#memory oa#pace oa#invite oa#station oa#phonecam'
  },
  // Rounds that no interview report covers, although their kind is known. Their own topics (more in data/paths.js) come first, in that order,
  // and every set has tasks. Take a round out when reports on it name questions.
  byTopic: { 'dc-tech': 'test' },
  tasks: {
    'analytics-eng': { test: 'sql:sql', other: 'sql:sql sql:sql sql:sql design:model design script' },
    'data-analyst': { test: 'sql:sql sql:sql script', other: 'sql:sql sql:sql sql:sql fault:bizcase case script' },
    'data-eng': { test: 'sql:sql sql:sql script:code-data script:code-puzzle', other: 'sql:sql sql:sql sql:sql design design design script:code-data script:code-data script:code-puzzle' },
    'data-sci': { test: 'sql:sql script', other: 'calc calc calc calc case case script script sql:sql' },
    'ml-eng': { test: 'script:code-puzzle script:code-puzzle script', other: 'script:code-puzzle script:code-puzzle script:code-puzzle script design design design' },
    'ai-eng': { test: 'script:code-puzzle script:code-puzzle script:code-build script', other: 'script script script design design design script:code-puzzle script:code-puzzle' },
    'swe': { test: 'script:code-puzzle script:code-puzzle script:code-build', other: 'script:code-puzzle script:code-puzzle script:code-puzzle script:code-build design:design-blocks design:design-blocks script' },
    'dc-tech': { test: 'judge judge mc,debug rank', other: 'fault:hw fault:hw mc,debug:hw rank:hw' },
    'dc-capacity': { test: 'calc', other: 'calc:dc-power calc:dc-capacity mc,debug:dc-capacity case' },
    procure: { test: 'calc', other: 'role:vendors case:spend calc' },
    pm: { test: 'judge', other: 'case mc,debug calc judge' }
  }
};
