// The short plans: one plan to follow in order for one interview that is 1 hour to 2 days away. The start page asks for the
// job (a job you applied to, from data/cards.js, or a job family from data/paths.js), the round and the time left, and
// prepare.html?job=..&kind=..&time=.. (or ?card=..) shows the plan. plan.js builds it from what is here; no text of the
// subjects is copied here, only their ids.
//
// kinds   the four rounds a plan can be for. Each job family maps them to its own rounds in rounds below.
// times   the time left. Each longer plan starts with the blocks of the shorter one, so the first hour is the same in all four.
//         all (no limit) has every More important subject, then the Less important ones, a day of study at a time, and no
//         morning of the interview. A plan covers first: every subject starts as a quick review. Only if every important
//         subject fits does the time that is left go to deep dives for the subjects that are new or missed, most asked first,
//         each only if every subject still fits (plan.js build). With no limit, every new or missed subject gets one. A deep
//         dive takes the subject's full reading time (picks.js more).
// set     the time model, in minutes. A plan assumes that you say each answer out loud first and open the details only
//         when you missed. A block is a few subjects: learn them, take a quiz on them, then say the follow-ups out loud.
// rounds  for each job family, the rounds of data/paths.js that each kind covers, the most weighted first. An empty test
//         means the family has no online test: the plan then uses the general online test subjects (anyTest). left names
//         the rounds that no plan covers on purpose, such as the Mandarin check, which only some employers hold.
// rank    the subjects that interviews ask most, most asked first, for each job family and kind, from research notes 42 to 48
//         (research/49-short-plans-2026-12-23.md gives the evidence for each). _any is for a family without its own list.
// The order of a plan: the card's "Study first" subjects and its More important list (in the card's order), then rank, then
// the other More important subjects of the rounds. Only what fits the time goes in; the rest is listed as left out.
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
  set: {
    block: 40,          // the most a block takes: learn, quiz and say together
    learnMost: 20,      // a subject with more to learn than this is split into parts, each in its own block
    topic: 2,           // one topic: read the question, say your answer, check the short answer
    pattern: 1,         // one question pattern: read its frame (plus 1 for each of its More important questions)
    section: 3,         // one study guide section: read its one-minute version, skim the rest
    quiz: 1,            // one quiz question
    quizMost: 10,       // the most quiz questions in one block
    followUp: 0.5,      // one follow-up question said out loud
    sayMost: 10,        // the most minutes of saying out loud in one block
    story: 5,           // telling one story or answer about yourself out loud
    card: 15,           // the employer card: the 15-minute version, the steps and the questions to ask
    intro: 5,           // a job family without a card: how the round goes and what to ask
    before: 5,          // right before the call: your opening, your questions, your answer to the biggest risk
    breakShort: 10,     // after each block, except in a 1-hour plan
    fill: 10,           // in a 1-hour or 4-hour plan, time left that is at least this gets the first subjects of the next block
    breakLong: 30,      // after every third block in a day plan
    day: 360,           // study minutes in one day, breaks not counted
    review: 30,         // the end of a day: redo what you missed
    reviewShort: 15,    // the same at the end of a 4-hour plan
    second: 30,         // the start of the second day: test yourself again on the first day
    morning: 15         // the morning of the interview: the missed pile and the card, nothing new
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
    'dc-tech': { recruiter: 'recruiter', test: '', tech: 'tech', final: 'final tech' },
    'solutions': { recruiter: 'recruiter', test: 'code', tech: 'tech demo design code takehome', final: 'final manager demo design tech' },
    'fde': { recruiter: 'recruiter', test: 'code', tech: 'code case design takehome enable trial', final: 'final case design code trial' },
    'implementation': { recruiter: 'recruiter', test: 'test', tech: 'tech customer build takehome aws', final: 'final customer aws tech' },
    'gtm': { recruiter: 'founder', test: '', tech: 'live takehome trial', final: 'final founder live trial' },
    'analytics-eng': { recruiter: 'recruiter', test: 'test', tech: 'sql tools project case takehome', final: 'final case project sql tools' },
    'data-analyst': { recruiter: 'recruiter', test: 'test', tech: 'tech case takehome panel', final: 'final case panel tech' },
    'data-eng': { recruiter: 'recruiter', test: 'test', tech: 'sqlpy tech design takehome', final: 'final design tech sqlpy' },
    'data-sci': { recruiter: 'recruiter', test: 'code', tech: 'stats code case takehome', final: 'final case stats code' },
    'ai-eng': { recruiter: 'recruiter', test: 'test', tech: 'tech code project design takehome', final: 'final design project tech code' },
    'swe': { recruiter: 'recruiter', test: 'test', tech: 'code existing design web takehome', final: 'final design code existing web' },
    'bizops': { recruiter: 'recruiter', test: '', tech: 'tech case walkthrough takehome', final: 'final manager panel case walkthrough' },
    'controls': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final manager tech' },
    'pm': { recruiter: 'recruiter', test: '', tech: 'skills tech write', final: 'final skills tech write' },
    'procure': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final tech' },
    'logistics': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final tech' },
    'ie': { recruiter: 'recruiter', test: 'test', tech: 'tech', final: 'final manager tech' },
    'dc-capacity': { recruiter: 'recruiter', test: '', tech: 'tech case', final: 'final tech case' },
    'calls': { recruiter: 'recruiter agency after', test: '', tech: 'manager', final: 'manager offer checks after', left: 'mandarin' }
  },
  rank: {
    'aws-support': { recruiter: 'deploy open project', test: 'linux-short net-short warehouse stream hadoop db-connect ml method', tech: 'deploy terraform cfn pipeline release compute docker ecs-eks k8s lambda lambda-ship messages apigw cognito api-fault iam open tcp vpc hybrid boot process linux-inside project stories patterns deploy-cases', final: 'lp stories project deploy terraform cfn pipeline release compute docker ecs-eks k8s lambda lambda-ship messages apigw cognito api-fault iam open tcp vpc hybrid boot process linux-inside patterns deploy-cases' },
    'it-gov': { recruiter: 'rounds-it oa-gov hire-intro hire-auth hire-pay', test: 'it-desk oa-gov', tech: 'it-desk method stories project reply roleplay angry it-analyst why', final: 'it-desk method stories project reply roleplay angry it-analyst why' },
    'support': { recruiter: 'project why rounds-support', test: 'linux-short net-short sql tests', tech: 'method patterns sql open dns tcp linux-short load disk http net-short api limit process linux-logs scripts linux-net net-tools', final: 'project stories roleplay writing reply angry explain method patterns sql open dns tcp linux-short load disk http net-short api limit process linux-logs scripts linux-net net-tools' },
    'devops': { recruiter: 'project why rounds-devops', test: 'scripts code-sre code-puzzle code-data', tech: 'k8s-bad k8s pipeline docker terraform method scripts code-sre load linux-inside monitoring design-infra code-puzzle dns tcp lb azure vpc release incident disk process', final: 'project stories design-infra why-that k8s-bad k8s pipeline docker terraform method scripts code-sre load linux-inside monitoring code-puzzle dns tcp lb azure vpc release incident disk process' },
    'dc-tech': { recruiter: 'rounds-dc why', tech: 'hw-diag stories linux-short hw dc-power dc-basics ip hw-safety', final: 'stories leader why hw-diag hw-safety questions' },
    'solutions': { recruiter: 'recruiter why hire-intro project tests hire-auth hire-pay hire-leaving', test: 'code-data sql code-puzzle tests', tech: 'takehome code-data design-how vague rag aieval demo sql pipes explain design-cloud code-read code-puzzle code-build discovery agents api objections design-defend design-ask design-connect', final: 'why project stories demo design-how leader questions objections explain discovery vague' },
    'fde': { recruiter: 'recruiter why project hire-intro hire-auth hire-pay hire-leaving', test: 'code-data sql code-puzzle code-read tests', tech: 'takehome code-data code-build vague design-how rag aieval agents design-defend design-ask sql code-puzzle code-read ai-tools code-ai explain ml design-live discovery api design-connect', final: 'why project stories leader questions vague design-how takehome code-data' },
    'implementation': { recruiter: 'recruiter why hire-intro hire-auth hire-pay hire-leaving', test: 'sql excel tests code-data', tech: 'takehome api design-connect signin onboarding discovery code-data sql explain api-fault tam-account advise aws-core design-cloud code-puzzle excel', final: 'why stories leader onboarding tam-account discovery questions api aws-core advise' },
    'gtm': { recruiter: 'why hire-intro project leader hire-pay hire-auth hire-leaving', tech: 'gtm-build takehome ai-tools api code-data crm-data sql scripts discovery', final: 'why project stories questions leader gtm-build takehome' },
    'analytics-eng': { test: 'sql sql-more excel stats', tech: 'powerbi sql dash model dbt reconcile metrics bizcase quality takehome stats warehouse looker', final: 'bizcase metrics sql powerbi dash model reconcile dbt quality' },
    'data-analyst': { test: 'sql excel stats stats-basics sql-more code-data', tech: 'sql bizcase metrics stats stats-basics excel powerbi dash reconcile pm-people code-data', final: 'bizcase case-worth metrics stats stats-basics sql reconcile pm-people rounds-analyst gov dash' },
    'data-eng': { test: 'sql sql-more code-data model', tech: 'sql model model-worked sql-more pipes warehouse stream quality dbt code-data takehome takehome-data', final: 'pipes model model-worked sql warehouse stream quality code-data' },
    'data-sci': { test: 'sql sql-more code-data', tech: 'stats stats-basics sql sql-more code-data bizcase metrics takehome ml-basics ml', final: 'bizcase case-worth stats stats-basics metrics sql code-data' },
    'ai-eng': { test: 'code-data code-build code-puzzle sql ai-tools code-ai', tech: 'agents rag aicost aieval ai-live ai-tools code-data code-build code-ai api ml ai-biz takehome', final: 'agents rag aicost aieval ai-live ai-tools code-data ml' },
    'swe': { test: 'code-puzzle code-data code-ai ai-tools sql', tech: 'ai-tools code-ai code-data code-build code-puzzle code-read tests api sql takehome', final: 'ai-tools code-ai code-data code-read code-puzzle tests' },
    'bizops': { recruiter: 'recruiter why hire-intro hire-auth hire-pay hire-leaving', test: 'excel sql tests', tech: 'excel sql crm-data salesops ops-case bizcase takehome reconcile metrics explain dash', final: 'why stories project questions bizcase case-worth ops-case takehome crm-data salesops' },
    'controls': { test: 'p6 excel plan pm-budget changes delay', tech: 'pm-forecast p6 plan pm-budget changes delay procore excel pm-risk dc-power pm-commissioning pm-capital capex dc-build', final: 'stories pm-forecast p6 pm-people why project pm-budget changes delay plan hire-manager questions' },
    'pm': { tech: 'pm-sysdesign design-how pm-forecast changes delay pm-people pm-capital pm-implement pm-commissioning plan pm-agile pm-risk pm-techbasics onboarding program-sense dc-basics', final: 'stories pm-people why project pm-sysdesign pm-risk plan pm-forecast changes delay program-sense questions' },
    'procure': { test: 'excel reconcile tests sql', tech: 'vendors negotiate bids sc-case dc-supply mrp freight excel reconcile demand qmsr', final: 'stories why vendors negotiate project pm-people sc-case questions' },
    'logistics': { test: 'excel sql reconcile tests', tech: 'sc-case freight dc-supply demand mrp dc-forecast excel reconcile sql vendors', final: 'stories why sc-case freight project dc-supply demand questions' },
    'ie': { test: 'tests ie excel sql', tech: 'ie fab sql excel dc-supply sc-case mrp demand pm-budget', final: 'stories why ie project hire-manager fab questions' },
    'dc-capacity': { test: 'excel dash', tech: 'dc-power dc-capacity dc-basics dc-build pm-commissioning dc-supply dc-forecast excel sc-case vendors ind-dc', final: 'stories why dc-power dc-capacity project dc-build pm-commissioning questions' },
    'calls': { recruiter: 'recruiter hire-intro hire-leaving hire-pay hire-auth hire-fit why hire-agency hire-rtr questions', tech: 'hire-manager project why hire-fit stories questions', final: 'hire-offer hire-checks hire-manager hire-pay hire-follow stories project why questions' },
    '_any': { recruiter: 'recruiter hire-intro hire-leaving hire-pay hire-auth hire-fit why questions hire-manager hire-agency', final: 'stories why project pm-people hire-leaving questions ai-tools hire-offer hire-checks hire-follow' }
  }
};
