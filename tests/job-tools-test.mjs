// Tests the tools that sort job postings: the rules (tools/job-rules.mjs), the reader (tools/read-posting.mjs), the pre-screen
// (tools/prescreen.mjs) and the board sweep (tools/board-sweep.mjs).
// Run from the repository root: node tests/job-tools-test.mjs
// The postings here are made up. It asks no site for anything, touches no file and does not need career-ops.
import { LIMITS, checkJob, checkPlace, payHere, specialField, toolsIn, travelPercent, yearsNeeded } from '../tools/job-rules.mjs';
import { fromAshby, fromBamboo, fromGreenhouse, fromLever, fromOracle, fromPage, fromPaylocity, fromWorkable, openReader, paylocityJobs, postingKey, textOf } from '../tools/read-posting.mjs';
import { bestFirst, decisionOf, decisionsOf, foldRepeats, markPipeline, noPayNotes, openRecords, placeKey, readPipeline, readTracker, reason, readLine, recordsOf, report, sameJob } from '../tools/prescreen.mjs';
import { dueBoards, greenhouseTargets, looksRight, mayAsk, mergePools, poolsText, readPools, sweep, SYSTEMS, waitUntil } from '../tools/board-sweep.mjs';
import { gatesText } from '../tools/form-gates.mjs';
import { addJobIds } from '../tools/job-ids.mjs';
import { fetchBenchmarks, guessNote, payGuess } from '../tools/pay-benchmarks.mjs';

let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + detail + ')'));
}
const same = (name, got, want) => check(name, JSON.stringify(got) === JSON.stringify(want), `got ${JSON.stringify(got)}, want ${JSON.stringify(want)}`);

// ---------------------------------------------------------------- titles
const REMOTE = 'Remote, United States';
const verdict = (title, more = {}, extra = {}) => checkJob({ title, company: 'Example', location: REMOTE, ...more }, extra);
for (const title of ['Technical Support Engineer', 'Implementation Specialist', 'Associate Data Analyst', 'Solutions Engineer I', 'Customer Success Manager', 'IT Support Specialist', 'GTM Engineer', 'Onboarding Specialist', 'Revenue Operations Analyst', 'Customer Success Manager, Mid-Market - Legal'])
  check(`passes: ${title}`, verdict(title).verdict !== 'skip', verdict(title).line);
for (const [title, why] of [['Senior Principal Analyst', 'level'], ['Senior Manager, Support', 'level'], ['Staff Engineer', 'level'], ['Team Lead, Support', 'level'], ['Software Engineer IV', 'level'], ['Manager, Customer Support', 'level'], ['Registered Nurse Analyst', 'field'], ['Events Marketing Coordinator', 'field'], ['Account Executive', 'field'], ['Customer Support Specialist - Spanish', 'language'], ['Teaching Assistant, Part-Time', 'part-time']])
  check(`stops: ${title}`, verdict(title).stops.some((s) => s.startsWith(why)), verdict(title).line);
// "Senior" alone (owner, 2026-12-29): the years that the posting asks for decide, not the title.
check('Senior: the title alone is no stop', !verdict('Senior Data Analyst').stops.length, verdict('Senior Data Analyst').line);
for (const [min, ok] of [[0, true], [2, true], [3, true], [5, false], [null, false]])
  check(`Senior: ${ok ? 'passes' : 'stops'} when the posting asks for ${min ?? 'no stated'} years`, verdict('Senior Data Analyst', { text: 'Strong SQL and clear writing.' }, { years: { min, display: min == null ? '' : `${min}+` } }).stops.some((s) => s.startsWith('level')) === !ok, verdict('Senior Data Analyst', { text: 'Strong SQL.' }, { years: { min } }).line);
check('"Mid/Senior" is no stop, but gets a note', !verdict('Data Analyst (Mid/Senior)').stops.length && /mixed level/.test(verdict('Data Analyst (Mid/Senior)').line), verdict('Data Analyst (Mid/Senior)').line);
check('an employer that is not named is a stop', verdict('Data Analyst', { company: 'Jobgether' }).stops.includes('employer not named'));
check('a target title scores above a manager of projects', verdict('Support Engineer').score > verdict('Project Manager').score);

// ---------------------------------------------------------------- places
for (const [location, text, ok] of [
  ['Sandston, Virginia, USA', '', false], ['Wise, VA', '', false], ['Smalltown, VA 24060', '', false], ['Dale City, VA', '', true], ['VA 20151 (CH03), VA', '', true], ['Reston, VA 20190', '', true],
  ['Ashburn, VA', '', true], ['Reston, Virginia', '', true], ['Irvine, CA · Fairfax, VA', '', true], ['Remote - US', '', true], ['Remote', '', true], ['Chicago, IL or Remote, USA', '', true],
  ['Richmond, VA', '', false], ['Springfield, OH', '', false], ['Austin, TX', '', false], ['Vienna, Austria', '', false], ['Remote - Canada', '', false], ['London, United Kingdom · Remote', '', false], ['Tel Aviv, Israel · Remote', '', false],
  ['Remote', 'We can hire in all states except Alaska, Virginia and Hawaii.', false], ['Remote - US', 'You must live in California or Oregon.', false], ['United States', 'Candidates must be located in PST, MST or CST.', false],
  ['Remote - US', 'Candidates must be located in the EST or CST time zone.', true], ['Remote', 'Our US team offers 401(k) and dental.', true], ['Remote', 'We work across Europe, CET hours.', null], ['Remote', 'Join us.', null],
  ['Austin, United States', '', false], ['Reston, United States', '', true], ['Austin, United States · Remote', 'Join us.', true], ['East Coast, United States', '', null], ['Springfield, United States', 'You work in our Missouri office.', null], ['Springfield, United States', 'You work in our Virginia office.', true],
  ['Milan · Remote', '', false], ['Tashkent, Uzbekistan · Georgia · Remote', '', false], ['Zugdidi · Remote', 'Join us.', null], ['Remote', 'A remote position for candidates based out of Argentina.', false],
  ['Leesburg, United States', 'You work in our Leesburg, FL office.', false], ['Leesburg, VA', 'You work in our Leesburg office.', true], ['Ashland, VA', '', false],
  ['New York City · Remote', 'This role is hybrid out of NYC.', null], ['Remote - US', 'You work from our office 3 days per week.', null], ['Remote - US', 'People near Austin come to the office 2 days a week.', true], ['United States', '', null], ['', '', null],
]) same(`place: ${location || '(none)'}${text ? ` + "${text.slice(0, 40)}..."` : ''}`, checkPlace({ title: 'Data Analyst', location, text }).ok, ok);
same('a remote label with office days elsewhere is unclear', checkPlace({ title: 'Data Analyst', location: 'New York · Remote', text: 'This is a hybrid role in our New York office three days a week.' }).ok, null);

// ---------------------------------------------------------------- pay
const pay = (text) => { const p = payHere(text); return p && [Math.round(p.lo), Math.round(p.hi)]; };
same('pay: a yearly range', pay('The base pay is $85,000 - $110,000 per year.'), [85000, 110000]);
same('pay: thousands with K', pay('$90K-$120K'), [90000, 120000]);
same('pay: an hourly range becomes a yearly one', pay('$40 - $50 per hour'), [83200, 104000]);
same('pay: money that is not pay is left out', pay('We raised $50,000,000 to $60,000,000 in funding. A $25,000 - $30,000 stipend.'), null);
same('pay: the range that names Virginia wins', pay('California: $150,000 - $190,000.\n'.padEnd(400, ' ') + 'Virginia: $100,000 - $120,000.'), [100000, 120000]);
check('pay mostly over the ceiling is a stop', verdict('Data Analyst', { pay: '$160,000 - $200,000' }).stops.some((s) => s.startsWith('pay')));
check('a wide range that starts low is no stop', !verdict('Data Analyst', { pay: '$100,000 - $210,000' }).stops.length, verdict('Data Analyst', { pay: '$100,000 - $210,000' }).line);
check(`pay that ends under $${LIMITS.payFloor} is at most maybe`, verdict('Support Engineer', { pay: '$55,000 - $70,000' }).verdict !== 'read');
check('no pay is no stop', !verdict('Support Engineer').stops.length);

// ---------------------------------------------------------------- years, travel, the rest
const years = (min) => ({ years: { min, display: `${min}+` } });
check('7 years required is a stop, 6 is not', verdict('Data Analyst', {}, years(7)).stops.length === 1 && !verdict('Data Analyst', {}, years(6)).stops.length);
check('fewer years score higher', verdict('Data Analyst', {}, years(2)).score > verdict('Data Analyst', {}, years(5)).score);
same('"6+ years of data work, ideally on BigQuery" requires 6', yearsNeeded({ min: null, mentions: [{ kind: 'preferred', floor: 6, quote: '6+ years of data work, ideally on BigQuery' }] }), { min: 6, display: '6+' });
const required = (...m) => yearsNeeded({ min: Math.min(...m.map((x) => x[0])), display: 'x', mentions: m.map(([floor, quote]) => ({ floor, quote, kind: 'required', scope: 'overall', degreeAlt: false })) }).min;
same('"8+ years of analysis, 3+ years of healthcare" requires 8', required([8, '8+ years of analysis'], [3, '3+ years of healthcare']), 8);
same('the years of the employer do not count', required([15, 'We have over 15 years of experience serving hospitals'], [2, '2 years of support work']), 2);
same('one amount instead of a range', [pay('The wage for this position is $25.00 per hour.'), pay('Salary: $95,000'), pay('Your pay includes a bonus of $30,000'.padEnd(300, '.'))], [[52000, 52000], [95000, 95000], null]);
check('"Remote Support Engineer" in Austin is not a remote job', checkPlace({ title: 'Remote Support Engineer', location: 'Austin, TX' }).ok === false);
same('pay by the month', pay('Monthly rate: $1,600 - $2,000 (can be higher)'), [19200, 24000]);
same('a refusal with a time is kept, and one without a time is not', [waitUntil('refused this request (HTTP 429); try again after 2026-12-25T04:49:19.036Z'), waitUntil('HTTP 429; try again later')], ['2026-12-25T04:49:19.036Z', null]);
const waits = { workable: '2026-12-25T04:49:19.036Z' };
same('a site that said when is not asked before that', [mayAsk(waits, 'workable', Date.parse('2026-12-24T12:00:00Z')), mayAsk(waits, 'workable', Date.parse('2026-12-25T05:00:00Z')), mayAsk({}, 'workable', 0)], [false, true, true]);
const stepsFor = (text) => verdict('Data Analyst', { text }).steps;
for (const [text, name, want] of [
  ['We are looking for a Senior Data Analyst to join us.', 'seniorText', true], ['We are seeking an Analyst or Senior Analyst.', 'seniorText', true],
  ['We are looking for an analyst to support our Senior Director of Sales.', 'seniorText', false], ['We are looking for an analyst. You report to a Senior Manager.', 'seniorText', false],
  ['Epic Bridges Certification (Required)', 'certNeeded', true], ['Salesforce certifications are mandatory.', 'certNeeded', true], ['Must possess a valid Certified Analyst card.', 'certNeeded', true],
  ['AWS certification preferred, not required.', 'certNeeded', false], ['A certification is a plus. Travel is required.', 'certNeeded', false],
]) check(`text: "${text.slice(0, 44)}" ${want ? 'costs' : 'costs no'} points`, stepsFor(text).includes(name) === want, stepsFor(text).join(', '));
check('"Remote (ANZ)" is Australia and New Zealand', checkPlace({ title: 'AI Engineer - Remote (ANZ)', location: 'Remote', text: 'Join us. W-2' }).ok === false);
check('a title with a US city is not remote US', /Houston/.test(checkPlace({ title: 'Field Support Specialist - Houston Metro Area', location: 'Remote', text: 'Join us.' }).why));
check('stops: a posting that is not in English', verdict('Data Analyst', { text: 'Nous cherchons une personne pour la gestion des données avec les équipes. '.repeat(12) }).stops.some((s) => s.startsWith('language')));
same('"ideally 5+ years" requires none', yearsNeeded({ min: null, mentions: [{ kind: 'preferred', floor: 5, quote: 'ideally 5+ years of data work' }] }), null);
same('travel: the highest number counts', travelPercent('Travel up to 25% of the time. Some weeks need travel of 10-40%.'), 40);
check('travel over the limit is a stop', verdict('Support Engineer', { text: 'You will travel up to 50% of the time.' }).stops.some((s) => s.startsWith('travel')));
check('a closed posting is a stop', verdict('Support Engineer', { text: 'We are no longer accepting applications.' }).stops.includes('closed'));
same('tools named in a text', [...toolsIn('Python, SQL and Power BI; AWS a plus')].sort(), ['aws', 'power bi', 'python', 'sql']);
check('every result has a reason in one line', ['Data Analyst', 'Senior Nurse'].every((t) => /^(?:read|maybe|skip)/.test(verdict(t).line) && !verdict(t).line.includes('\n')));

for (const [what, more, why] of [
  ['pay by commission only', { text: 'This is a 100% commission role.' }, 'commission only'],
  ['an unpaid job', { title: 'Data Analyst (Volunteer)' }, 'unpaid'],
  ['an insurance sales agency', { company: 'Globe Life' }, 'insurance sales'],
]) check(`stops: ${what}`, verdict('Data Analyst', more).stops.includes(why), verdict('Data Analyst', more).line);
const compared = checkJob({ title: 'Salesforce Data Analyst', company: 'Example', location: REMOTE, text: 'You know Python, SQL, Tableau, Snowflake and dbt.' }, { cvTools: new Set(['python']) });
same('what compares the posting with the CV is kept out of the line', [compared.cvNotes, /tools|title names/.test(compared.line + JSON.stringify([compared.notes, compared.facts]))], [['title names salesforce', 'tools 1 of 5'], false]);
check('no empty brackets at the end of a line', !/\(\)/.test(checkJob({ title: 'Data Analyst', company: 'Example', location: 'Remote', text: 'Join us.' }).line), checkJob({ title: 'Data Analyst', company: 'Example', location: 'Remote', text: 'Join us.' }).line);

// Found on 2026-12-24 in 427 postings that a reader judged without seeing the verdict of the rules.
const fieldOf = (quote, kind = 'required') => specialField({ mentions: [{ kind, floor: 3, quote }] });
same('years in a field that is not in the CV', [fieldOf('3+ years of clinical research'), fieldOf('2 years of eyecare experience is required'), fieldOf('5+ years of accounting', 'preferred'), fieldOf('3 years in data analysis'), fieldOf('2 years in healthcare, data analysis or a related field')], ['clinical', 'eyecare', null, null, null]);
check('a title about such a field gets fewer points, unless it is a data job', verdict('Healthcare Operations Analyst').score < verdict('Operations Analyst').score && verdict('Healthcare Data Analyst').score === verdict('Data Analyst').score);
check('SQL or Python in the text adds points', verdict('Operations Analyst', { text: 'You write SQL.' }).score > verdict('Operations Analyst', { text: 'You write reports.' }).score);
for (const [what, title, more, why] of [
  ['work paid by the task', 'Software Engineer, Physics (AI Task Creation)', {}, 'paid by the task'], ['travel booking', 'Remote Travel Planner', {}, 'field: travel booking'],
  ['a list for later openings', 'Data Analyst - Talent Community', {}, 'no open job'], ['a job that is not open', 'Data Analyst', { text: 'We are not actively hiring for this role.' }, 'no open job'],
  ['a volunteer role in the text', 'Support Specialist', { text: 'This is a volunteer role, 5 hours a week.' }, 'unpaid'],
]) check(`stops: ${what}`, verdict(title, more).stops.some((x) => x.startsWith(why)), verdict(title, more).line);
check('no stop: an engineer who trains people in AI, and paid volunteer days', !verdict('AI Training Engineer').stops.length && !verdict('Data Analyst', { text: 'You get paid volunteer days.' }).stops.length);
for (const [location, text, ok, word] of [
  ['Hybrid - Draper UT · Remote', 'Join us.', null, 'listed as'], ['Hybrid Dallas, TX or Remote', 'Join us.', true, ''], ['Charlotte, North Carolina · Remote', 'Charlotte, NC. Hybrid\nJoin us.', null, 'the text says'],
  ['Remote', 'This is a remote-first hybrid position for Oklahoma City-based candidates.', null, 'the text says'], ['Remote (Middle East & Africa) · Remote', '', false, ''], ['Remote', 'We welcome applications from across Canada.', false, 'Canada'],
  ['Remote', 'We place the best offshore talent with US firms.', false, 'outside the US'], ['United States (Remote)', 'Eligible for remote work in one of our entities: CA, CO, ID, IL, FL, GA, and WA.', false, 'without Virginia'],
  ['', 'Location: US GA Remote, US UT Remote, US TX Remote', false, 'remote only in'],
  ['Anywhere in Latin America · Remote', '', false, 'not in the US'], ['EU Remote · Remote', '', false, 'not in the US'], ['Remote - anywhere in the US', '', true, 'remote US'], ['EU Remote · US Remote', '', true, 'remote US'], ['', 'Location: Reston, Virginia', true, ''],
  // The board says only "Remote", and the posting has its own line for the place.
  ['Remote', 'Role overview\nLocation: Remote (based in Cape Town or Nairobi)\nW-2, medical, dental', false, 'not in the US'], ['Remote', 'Location: Full remote (EU preferred)', false, 'not in the US'],
  ['Remote', 'Location: Remote, anywhere in the US', true, 'remote US'], ['Remote', 'Location: Remote (Canada or US)\nW-2', true, 'remote US'], ['Remote', 'Location: Remote\nWe hire in the US. Offices in London.', true, 'remote US'],
  // The board says remote, and the posting says that it is not.
  ['Peoria, Illinois, United States · Remote', 'This is not a remote position; the primary work location is the customer site in Peoria.', false, 'not remote'],
  ['Remote, United States', 'Please note that this role is not remote. Onsite in Tampa.', false, 'not remote'], ['Remote, United States', 'This is not a standard remote support role. Medical, dental.', true, 'remote US'],
  ['Reston, VA · Remote', 'This is not a remote position.', true, ''],
]) { const got = checkPlace({ title: 'Data Analyst', location, text }); check(`place: ${location || 'from the text'} + "${text.slice(0, 34)}"`, got.ok === ok && got.why.includes(word), JSON.stringify(got)); }
same('"100% remote with 10% travel" is 10% travel', travelPercent('This is a 100% remote job, but requires 10% travel.'), 10);
same('one hourly amount after "Hiring Range"', pay('Hiring Range: $19/hr'), [39520, 39520]);

// ---------------------------------------------------------------- reading a posting
same('one key for two links of one job', postingKey('https://boards.greenhouse.io/acme/jobs/123?gh_src=x'), postingKey('https://acme.com/careers?gh_jid=123'));
// Many boards keep the number of the job behind "?" or "#".
for (const [name, one, two] of [
  ['Eightfold', 'https://acme.eightfold.ai/careers?pid=11&domain=acme.com', 'https://acme.eightfold.ai/careers?pid=12&domain=acme.com'],
  ['SuccessFactors', 'https://career5.successfactors.eu/career?career_ns=job_listing&company=X&career_job_req_id=11', 'https://career5.successfactors.eu/career?career_ns=job_listing&company=X&career_job_req_id=12'],
  ['ADP', 'https://workforcenow.adp.com/recruitment.html?cid=a&ccId=1&jobId=11', 'https://workforcenow.adp.com/recruitment.html?cid=a&ccId=1&jobId=12'],
  ['UltiPro', 'https://recruiting.ultipro.com/ACM1000/JobBoard/0a1b2c3d-0000-0000-0000-000000000000/OpportunityDetail?opportunityId=a1', 'https://recruiting.ultipro.com/ACM1000/JobBoard/0a1b2c3d-0000-0000-0000-000000000000/OpportunityDetail?opportunityId=a2'],
  ['saashr', 'https://secure7.saashr.com/ta/6202394.careers?ShowJob=11', 'https://secure7.saashr.com/ta/6202394.careers?ShowJob=12'],
  ['Hacker News', 'https://news.ycombinator.com/item?id=11', 'https://news.ycombinator.com/item?id=12'],
  ['a short number on two sites', 'https://acme.com/careers/job/123', 'https://other.com/careers/job/123'],
  ['Moka', 'https://app.mokahr.com/social-recruitment/acme/140576#/job/a1', 'https://app.mokahr.com/social-recruitment/acme/140576#/job/a2'],
  ['Workday, the same number at two employers', 'https://acme.wd1.myworkdayjobs.com/External/job/Reston/Analyst_JR100', 'https://other.wd5.myworkdayjobs.com/Careers/job/Mesa/Technician_JR100'],
]) check(`two jobs have two keys: ${name}`, postingKey(one) !== postingKey(two), postingKey(one));
for (const [name, one, two] of [
  ['Eightfold', 'https://acme.eightfold.ai/careers?domain=acme.com&pid=45684583&utm_source=x', 'https://acme.eightfold.ai/careers/job/45684583?domain=acme.com'],
  ['Eightfold, on the address of the employer', 'https://acme.eightfold.ai/careers?pid=45684583&domain=acme.com', 'https://careers.acme.com/careers/job/45684583-data-analyst'],
  ['ADP', 'https://workforcenow.adp.com/recruitment.html?cid=a&ccId=1&jobId=11&lang=en_US', 'https://workforcenow.adp.com/recruitment.html?jobId=11&cid=a'],
  ['Workday', 'https://acme.wd1.myworkdayjobs.com/External/job/Reston/Analyst_JR100', 'https://acme.wd1.myworkdayjobs.com/en-US/Careers/job/Reston/Analyst_JR100-1?source=x'],
  ['any page', 'https://www.acme.com/jobs/analyst/?utm_source=x&lang=en#apply', 'http://acme.com/jobs/analyst'],
]) same(`one job has one key: ${name}`, postingKey(one), postingKey(two));
same('text of a page', textOf('&lt;p&gt;One&amp;nbsp;two&lt;/p&gt;&lt;ul&gt;&lt;li&gt;three&lt;/li&gt;&lt;/ul&gt;'), 'One two\n- three');
const gh = fromGreenhouse({ title: 'Analyst', company_name: 'Acme', location: { name: 'Remote' }, content: '<p>Hi</p>', pay_input_ranges: [{ min_cents: 9000000, max_cents: 11000000, title: 'US' }], first_published: '2026-12-20T10:00:00Z', questions: [{ label: 'Why us?' }] });
same('Greenhouse: pay, date and questions', [gh.pay, gh.posted, gh.questions], ['$90,000 - $110,000 US', '2026-12-20', ['Why us?']]);
const ashby = { jobs: [{ id: 'AB', title: 'Analyst', location: 'Boston', isRemote: true, descriptionPlain: 'Hi', publishedAt: '2026-12-21', compensation: { scrapeableCompensationSalarySummary: '$80K - $100K' } }] };
same('Ashby: place with the remote flag, and pay', [fromAshby(ashby, 'ab').location, fromAshby(ashby, 'ab').pay], ['Boston · Remote', '$80K - $100K']);
same('Ashby: a job that is gone', fromAshby(ashby, 'cd'), { closed: true });
same('Lever: pay by the hour', fromLever({ text: 'Analyst', categories: { location: 'Reston' }, salaryRange: { min: 40, max: 50, interval: 'per-hour-wage' }, createdAt: 1766275200000 }).pay, '$40 - $50 an hour');
const bamboo = fromBamboo({ result: { jobOpening: { jobOpeningName: 'Analyst', jobOpeningStatus: 'Open', atsLocation: { city: 'Albany', state: 'New York', country: 'United States' }, locationType: '1', employmentStatusLabel: 'Full-Time', description: '<p>Hi</p>', compensation: '$40-$50/hr', datePosted: '2026-12-20' }, formFields: { a: { label: 'First Name' }, custom: [{ question: 'Why us?' }] } } });
same('BambooHR: place, pay, date and questions', [bamboo.location, bamboo.pay, bamboo.posted, bamboo.text, bamboo.questions], ['Albany, New York, United States · Remote', '$40-$50/hr', '2026-12-20', 'Employment: Full-Time\nHi', ['First Name', 'Why us?']]);
same('BambooHR: pay by the hour is read', [payHere(bamboo.pay).lo, payHere(bamboo.pay).hi], [83200, 104000]);
same('BambooHR: a job that is gone', fromBamboo({ result: null }), { closed: true });
same('BambooHR: one number can mean a job at two employers', postingKey('https://a.bamboohr.com/careers/9') === postingKey('https://b.bamboohr.com/careers/9'), false);
const board = paylocityJobs('<script>window.pageData = {"ModuleTitle":"Acme LLC","Jobs":[{"JobId":5,"JobTitle":"Analyst","JobLocation":{"City":"Reston","State":"VA"},"IsRemote":false,"IndeedRemoteType":2,"PublishedDate":"2026-12-22T14:00:18-06:00"},{"JobId":6,"JobTitle":"Hidden","IsInternal":true},{"JobId":7,"JobTitle":"Planner","LocationName":"Home office","IsRemote":true,"IndeedRemoteType":2}]};</script>');
same('Paylocity: the jobs of a board', board.map((j) => [j.company, j.title, j.place, j.posted]), [['Acme LLC', 'Analyst', 'Reston, VA', '2026-12-22'], ['Acme LLC', 'Planner', 'Home office · Remote', '']]);
const paylo = fromPaylocity('<script>window.pageData = {"jobTitle":"Analyst","moduleName":"Acme LLC"};</script><div class="preview-location">Fully Remote <span> &bull; </span> Reston, VA </div><div class="job-preview-details"><div>Description</div><p>Hi</p><div class="job-listing-header">Salary Description</div> <div>Starting at $95,000</div></div><div class="preview-bottom-apply-btn">');
same('Paylocity: a posting', [paylo.title, paylo.company, paylo.location, paylo.pay, /Hi/.test(paylo.text)], ['Analyst', 'Acme LLC', 'Fully Remote · Reston, VA', 'Starting at $95,000', true]);
same('Paylocity: one key for two links of one job', postingKey('https://recruiting.paylocity.com/recruiting/jobs/Details/5/Acme/Analyst'), postingKey(board[0].url));
const page = fromPage('<script type="application/ld+json">{"@type":"JobPosting","title":"Analyst","description":"&lt;p&gt;Hi&lt;/p&gt;","datePosted":"2026-12-01","jobLocationType":"TELECOMMUTE","applicantLocationRequirements":{"name":"USA"},"baseSalary":{"currency":"USD","value":{"minValue":90000,"maxValue":99000,"unitText":"YEAR"}}}</script>');
same('a page with a JobPosting block', [page.location, page.pay, page.text], ['Remote · USA', '$90,000 - $99,000', 'Hi']);
same('a page without one', fromPage('<p>Jobs</p>'), null);
const abroad = fromPage('<script type="application/ld+json">{"@type":"JobPosting","title":"Analyst","description":"Hi","jobLocationType":"TELECOMMUTE","jobLocation":{"address":{"addressCountry":"AR"}}}</script>');
same('a country code on a page becomes the name of the country, not a state', [abroad.location, checkPlace({ title: 'Analyst', location: abroad.location, text: 'Hi' }).ok], ['Argentina · Remote', false]);
same('a JazzHR page without the block', fromPage("<i class='fa fa-map-marker'></i>Remote </div><div id=\"job-description\"><p>Hi</p></div><div id=\"job-application\"><form>").location, 'Remote');

let asked = 0;
const refusing = openReader({ delayMs: 0, cacheMs: 0, get: async () => { asked++; throw Object.assign(new Error('HTTP 429'), { status: 429 }); } });
for (let i = 1; i <= 5; i++) await refusing.read(`https://job-boards.greenhouse.io/acme/jobs/${i}`);
same('after 2 refusals a site is left alone', asked, 2);
const asks = [];
const paced = openReader({ delayMs: 1, cacheMs: 0, get: async (url) => { asks.push([new URL(url).host, Date.now()]); return {}; } });
await Promise.all(['https://jobs.lever.co/a/11111111-1111-1111-1111-111111111111', 'https://jobs.lever.co/a/22222222-2222-2222-2222-222222222222', 'https://job-boards.greenhouse.io/a/jobs/1', 'https://job-boards.greenhouse.io/a/jobs/2'].map((u) => paced.read(u)));
const [lever, green] = ['api.lever.co', 'boards-api.greenhouse.io'].map((h) => asks.filter(([host]) => host === h).map(([, at]) => at));
check('Lever is asked once a second, as its robots.txt asks', lever.length === 2 && lever[1] - lever[0] >= 950);
check('the pause for Lever holds up no other site', green.length === 2 && green[1] - green[0] < 500);
let tries = 0;
const mute = openReader({ delayMs: 0, cacheMs: 0, fallback: async () => { tries++; throw new Error('some-system JD fetch returned nothing'); } });
for (let i = 0; i < 12; i++) await mute.read(`https://careers.example.com/jobs/${i}`);
check('a site that answers nothing 4 times in a row is left alone', tries === 4, `${tries} requests`);
const wkAsked = [];
const wkReader = openReader({ delayMs: 0, cacheMs: 0, movedTo: async () => 'https://apply.workable.com/acme-inc/j/AB12CD34EF/', get: async (url) => { wkAsked.push(url); return { title: 'Data Analyst', state: 'published', remote: true, workplace: 'remote', location: { country: 'United States', city: '', region: 'Virginia' }, published: '2026-12-20T00:00:00.000Z', description: '<p>Work with SQL.</p>', requirements: '<ul><li>2 years</li></ul>', benefits: '' }; } });
same('Workable: a short link is read through the employer it leads to', [await wkReader.read('https://apply.workable.com/j/AB12CD34EF'), wkAsked], [{ title: 'Data Analyst', location: 'Virginia, United States · Remote', text: 'Work with SQL.\nRequirements\n- 2 years', pay: '', posted: '2026-12-20' }, ['https://apply.workable.com/api/v2/accounts/acme-inc/jobs/AB12CD34EF']]);
same('Workable: hybrid is not remote, and an archived job is closed', [fromWorkable({ title: 'x', remote: true, workplace: 'hybrid', location: { city: 'Austin', region: 'Texas', country: 'United States' } }).location, fromWorkable({ title: 'x', state: 'archived' }).closed], ['Austin, Texas, United States · Hybrid', true]);
const gone = openReader({ delayMs: 0, cacheMs: 0, get: async () => { throw Object.assign(new Error('HTTP 404'), { status: 404 }); } });
same('a posting that is gone is closed', await gone.read('https://job-boards.greenhouse.io/acme/jobs/1'), { closed: true });
let opened = 0;
const careful = openReader({ delayMs: 0, cacheMs: 0, fallback: async () => null, page: async () => { opened++; return ''; }, allowed: async () => false });
await careful.read('https://example.com/jobs/1');
await careful.read('https://www.linkedin.com/jobs/view/1');
same("a page that the site's robots.txt does not allow is not opened, nor is LinkedIn", opened, 0);

// ---------------------------------------------------------------- the tracker and pipeline.md
const TRACKER = `| # | Date | Company | Role | Score | Status | PDF | Report | Notes | URL |
|---|------|---------|------|-------|--------|-----|--------|-------|-----|
| 1 | 2026-12-10 | Acme Inc | Data Analyst | 4.0/5 | Applied | - | - | - | https://jobs.ashbyhq.com/acme/00000000-0000-0000-0000-000000000001 |
| 2 | 2026-12-12 | Acme | Support Engineer | 4.0/5 | Applied | - | - | - | https://example.com/2 |
| 3 | 2026-12-12 | Beta | Support Engineer | 3.0/5 | Evaluated | - | - | - | https://example.com/3 |`;
const PIPELINE = `# Pipeline

## Pending

- [ ] https://example.com/a | Gamma | Data Analyst | Remote | posted: 2026-12-20
- [ ] https://example.com/b | Delta | Nurse | Remote
- [ ] https://example.com/c | Omega | Data Analyst | Remote | note: triage PASS 4.0

## Processed

- [x] #-- | https://example.com/z | skipped (triage: closed)
`;
same('tracker rows and which were sent', readTracker(TRACKER).map((r) => [r.n, r.company, r.sent]), [[1, 'Acme Inc', true], [2, 'Acme', true], [3, 'Beta', false]]);
const waiting = readPipeline(PIPELINE);
same('pipeline.md: section, title and date', waiting.map((j) => [j.section, j.title, j.posted]).slice(0, 3), [['pending', 'Data Analyst', '2026-12-20'], ['pending', 'Nurse', ''], ['pending', 'Data Analyst', '']]);
const records = openRecords({ today: '2026-12-23', files: { tracker: '/none', pipeline: '/none', history: '/none' } });
same('no files, no flags', records.flag({ url: 'https://example.com/9', company: 'Acme', title: 'Data Analyst' }), null);
const job = (i, v, line) => ({ ...waiting[i], pipelineLine: waiting[i].line, verdict: v, score: 3.9, line });
const saved = markPipeline(PIPELINE, [job(0, 'read', 'read 3.9: $80K-$90K, remote US'), job(1, 'skip', 'skip: field: Nurse')], '2026-12-23');
check('a job that passes keeps its line and gets a note', saved.text.includes('posted: 2026-12-20 | note: rules read 3.9 (2026-12-23): $80K-$90K, remote US'));
check('a job the rules stop moves to Processed with the reason', !saved.text.includes('- [ ] https://example.com/b') && saved.text.trimEnd().endsWith('- [x] #-- | https://example.com/b | skipped (rules 2026-12-23: Delta Nurse: field: Nurse)'), saved.text.split('\n').slice(-3).join(' // '));
check('the other lines stay as they are', saved.text.includes('- [ ] https://example.com/c | Omega | Data Analyst | Remote | note: triage PASS 4.0'));
// Local scripts read this block of the terminal: its first words, lines that start with two spaces, and the link at the end.
const printed = [], shownJob = (n, more = {}) => ({ company: `Firm ${n}`, title: 'Data Analyst', verdict: 'read', score: 3.9, line: 'read 3.9: x', stops: [], age: 1, url: `https://acme.com/jobs/${n}?id=${n}`, ...more });
report([shownJob(1), shownJob(2, { addon: ['a | b', 'c'] }), shownJob(3, { addon: ['a'], company: 'Long '.repeat(20), title: 'Name '.repeat(30) }), shownJob(4, { addon: ['a'], verdict: 'skip', line: 'skip: x', stops: ['x'] })], { print: (l) => printed.push(...l.split('\n')) });
const from = printed.findIndex((l) => l.startsWith('Ruled out by the add-on')), block = printed.slice(from + 1, printed.findIndex((l, i) => i > from && !l.startsWith('  ')));
same('the add-on block keeps its form', [from > 0, block.map((l) => /\S+$/.exec(l)[0])], [true, ['https://acme.com/jobs/2?id=2', 'https://acme.com/jobs/3?id=3']]);
check('the add-on block is the only place with these links', printed.filter((l) => /jobs\/[23]\?/.test(l)).length === 2);
const quiet = markPipeline(PIPELINE, [{ ...job(1, 'read', 'read 3.9: x'), addon: ['x'] }], '2026-12-23');
same('a job the add-on rules out leaves no trace in the file', quiet.text, PIPELINE);
same('the reason without its verdict', [reason({ line: 'read 3.9: a: b' }), reason({ line: 'skip: pay: $1' })], ['a: b', 'pay: $1']);

// One job, whatever its link: an equal title, and one employer name is the start of the other.
for (const [name, a, b, want] of [
  ['a short and a long name', ['Orbit', 'Industrial Engineer'], ['Orbit Technology', 'Industrial Engineer'], true],
  ['a name with a country', ['Pine USA', 'Associate, Fraud'], ['Pine', 'Associate, Fraud'], true],
  ['a name with a web ending', ['Pine.dev', 'Support Engineer'], ['Pine', 'Support Engineer'], true],
  ['one word or two', ['CareLine', 'Analyst'], ['Care Line Inc', 'Analyst'], true],
  ['two names that start with the same letters', ['Circle', 'Support Engineer'], ['CircleOne', 'Support Engineer'], false],
  ['two titles', ['Orbit', 'Industrial Engineer'], ['Orbit', 'Process Engineer'], false],
  ['no name', ['', 'Analyst'], ['Orbit', 'Analyst'], false],
  ['a job number in brackets', ['Orbit', 'Data Engineer (R1237)'], ['Orbit', 'Data Engineer'], true],
  ['two job numbers', ['Orbit', 'Planner 2 (33744)'], ['Orbit', 'Planner 2 (29929)'], true],
  ['two teams in brackets', ['Orbit', 'Engineer (Electrical)'], ['Orbit', 'Engineer (Mechanical)'], false],
  ['a team in one of them', ['Orbit', 'Analyst (Risk)'], ['Orbit', 'Analyst'], true],
  ['remote in one, a team in the other', ['Orbit', 'Analyst (Remote)'], ['Orbit', 'Analyst (Risk)'], true],
]) same(`one job: ${name}`, sameJob({ company: a[0], title: a[1] }, { company: b[0], title: b[1] }), want);

// What stands in the tracker or waits in pipeline.md is not offered again.
const own = recordsOf(readTracker(`| 1 | 2026-12-15 | Orbit | Support Engineer | 4.0/5 | Applied | - | - | - | https://careers.orbit.com/careers/job/44541908 |
| 2 | 2026-12-18 | Orbit Technology | Industrial Engineer | 4.0/5 | Applied | - | - | - | https://careers.orbit.com/careers/job/45684583 |
| 3 | 2026-12-20 | Hill | Analyst | 4.0/5 | Applied | - | - | - | https://example.com/3 |
| 4 | 2026-12-20 | Hill Inc | Planner | 4.0/5 | Applied | - | - | - | https://example.com/4 |
| 5 | 2026-12-20 | Birch Insurance | Analyst | 4.0/5 | Applied | - | - | - | https://example.com/5 |
| 6 | 2026-11-01 | Birch | Planner | 4.0/5 | Applied | - | - | - | https://example.com/6 |`), readPipeline(`## Pending

- [ ] https://pine.dev/jobs/7 | Pine | Support Engineer | Remote
- [x] https://pine.dev/jobs/8 | Pine | Data Analyst | Remote
`), '2026-12-24');
const flag = (company, title, url = 'https://example.com/9') => own.flag({ url, company, title });
for (const [name, got, want] of [
  ['one position on another address', flag('Some name', 'Some title', 'https://orbit.eightfold.ai/careers?pid=45684583&domain=orbit.com'), 'in the tracker as #2, Orbit Technology (Applied 2026-12-18)'],
  ['a shorter name', flag('Orbit', 'Industrial Engineer'), 'in the tracker as #2, Orbit Technology (Applied 2026-12-18)'],
  ['the same name', flag('Hill', 'Analyst'), 'in the tracker as #3 (Applied 2026-12-20)'],
  ['a job that waits under another link', flag('Pine.dev', 'Support Engineer'), 'waits in pipeline.md under another link: https://pine.dev/jobs/7'],
  ['another number on the same site is another opening', flag('Pine', 'Support Engineer', 'https://www.pine.dev/jobs/70'), null],
  ['a waiting job is not a double of itself', flag('Pine', 'Support Engineer', 'https://pine.dev/jobs/7'), null],
  ['a job that is done does not wait', flag('Pine', 'Data Analyst'), null],
  ['two applications to one employer', flag('Hill LLC', 'Buyer'), 'employer limit: 2 applications in 30 days'],
  ['two applications, one under a similar name', flag('Orbit', 'Buyer'), null],
]) same(`on record: ${name}`, got, want);
// A similar name can be another employer, so it only asks.
for (const [name, company, want] of [
  ['one of them under a similar name', 'Orbit', 'employer limit? 2 applications in 30 days, with #2 Orbit Technology'],
  ['both under a similar name', 'Hill Grand Vacations', 'employer limit? 2 applications in 30 days, with #3 Hill, #4 Hill Inc'],
  ['the second one is too old to count', 'Birch', null],
  ['another name', 'Hilltop', null],
]) same(`employer limit, ${name}`, own.doubt({ company }), want);

const found = [
  { company: 'Acme, Inc.', title: 'Data Analyst', verdict: 'read', score: 4.1, age: 30, url: 'u1' },
  { company: 'Acme', title: 'Data Analyst (Remote)', verdict: 'read', score: 4.0, age: 2, url: 'u2' },
  { company: 'Beta', title: 'Data Analyst', verdict: 'read', score: 3.6, age: 3, url: 'u3' },
  { company: 'Gamma', title: 'Data Analyst', verdict: 'maybe', score: 3.4, age: 0, url: 'u4' },
  { company: 'Delta', title: 'Data Analyst', verdict: 'read', score: 3.9, age: 1, url: 'u5', addon: ['x'] },
  { company: 'Omega', title: 'Data Analyst', verdict: 'skip', score: 2, age: 1, url: 'u6' },
];
foldRepeats(found);
same('a repeated posting counts once', [found[0].copies, found[1].verdict, found[1].line], [2, 'skip', 'skip: repeated posting of u1']);
const twins = [['Pine', 'Support Engineer'], ['Pine.dev', 'Support Engineer'], ['Orbit', 'Engineer (Electrical)'], ['Orbit', 'Engineer (Mechanical)'], ['', 'Planner'], ['', 'Planner']].map(([company, title], i) => ({ company, title, verdict: 'read', score: 4, url: `t${i}` }));
same('a repeat under a similar name counts once; two teams, or two jobs without a name, are no repeats', foldRepeats(twins).map((j) => j.verdict), ['read', 'skip', 'read', 'read', 'read', 'read']);
same('what to add: `read` first, the last week first in it, and never a job the add-on rules out', [bestFirst(found).map((j) => j.url), bestFirst(found, 1).map((j) => j.url)], [['u3', 'u1', 'u4'], ['u3']]);
same('a line of a list: only a real date counts as one', [readLine('https://x.co/1 | Acme | Data Analyst | Remote | 2026-12-20'), readLine('- [ ] https://x.co/2 | Acme | Data Analyst | Remote | soon').posted, readLine('https://x.co/3')], [{ url: 'https://x.co/1', company: 'Acme', title: 'Data Analyst', place: 'Remote', posted: '2026-12-20' }, '', { url: 'https://x.co/3', company: '', title: '', place: '', posted: '' }]);

const oracle = fromOracle({ items: [{ Title: 'Senior Data Center Technician', PrimaryLocation: 'Ashburn, VA, United States', ExternalDescriptionStr: '<p>Checks cabling.</p>', ExternalPostedStartDate: '2026-12-01T11:40:39+00:00', requisitionFlexFields: [{ Prompt: 'Years', Value: '0 to 2+ years' }, { Prompt: 'Relocation', Value: 'No' }] }] });
same('Oracle: title, place, date and the years field', [oracle.title, oracle.location, oracle.posted, oracle.text], ['Senior Data Center Technician', 'Ashburn, VA, United States', '2026-12-01', 'Required: 0 to 2+ years of experience\nChecks cabling.']);
same('Oracle: no job behind the link means closed', fromOracle({ items: [] }), { closed: true });

// ---------------------------------------------------------------- the board sweep
const known = { busy: [200, '2026-12-22', '2026-12-20'], quiet: [200, '2026-12-20', ''], old: [200, '2026-12-10', '2026-10-01'], gone: [404, '2026-12-20', ''], today: [200, '2026-12-23', '2026-12-22'] };
same('busy boards first, then unread ones, then those a week old', dueBoards(['gone', 'old', 'quiet', 'new', 'busy', 'today'], known, '2026-12-23'), ['busy', 'new', 'old']);
same('a board may have the name of a built-in word', dueBoards(['constructor', 'toString'], {}, '2026-12-23'), ['constructor', 'toString']);
check('looksRight: title and place', looksRight({ title: 'Data Analyst', company: 'x', place: 'Reston, VA' }) && !looksRight({ title: 'Data Analyst', company: 'x', place: 'Austin, TX' }) && !looksRight({ title: 'Data Analyst', company: 'x', place: 'Seattle' }));
const boards = { a: { jobs: [{ id: 1, title: 'Data Analyst', location: { name: 'Remote - US' }, first_published: '2026-12-20' }, { id: 2, title: 'Staff Data Analyst', location: { name: 'Remote - US' } }] } };
const state = {};
const got = await sweep(SYSTEMS.greenhouse, ['a', 'b'], state, { today: '2026-12-23', until: Date.now() + 5000, gapMs: 0, get: async (url) => { const b = /boards\/([^/]+)/.exec(url)[1]; if (!boards[b]) throw Object.assign(new Error('HTTP 404'), { status: 404 }); return boards[b]; } });
same('a sweep keeps the fitting job and remembers both boards', [got.jobs.map((j) => j.url), state], [['https://job-boards.greenhouse.io/a/jobs/1'], { a: [200, '2026-12-23', '2026-12-20'], b: [404, '2026-12-23', ''] }]);
const left = {};
await sweep(SYSTEMS.bamboohr, ['a'], left, { today: '2026-12-23', until: Date.now() + 5000, gapMs: 0, get: async () => { throw Object.assign(new Error('HTTP 302'), { status: 302 }); } });
same('an employer that left the system counts as gone', left, { a: [404, '2026-12-23', ''] });
same('Paylocity: boards with jobs come first', SYSTEMS.paylocity.names([{ guid: 'x', jobs: 0 }, { guid: 'y', jobs: 3 }]), ['y', 'x']);
let calls = 0;
const stop = await sweep(SYSTEMS.greenhouse, Array.from({ length: 100 }, (_, i) => `b${i}`), {}, { today: '2026-12-23', until: Date.now() + 5000, gapMs: 0, get: async () => { calls++; throw Object.assign(new Error('HTTP 429'), { status: 429 }); } });
check('a sweep stops when a system refuses', calls <= 11 && stop.count.read === 0, `${calls} requests`);

// ---------------------------------------------------------------- form questions, job numbers, earlier decisions, pay
// (research/77-job-search-improvements-2026-12-24.md, section 4)
const ask = (label, required, type, values = []) => ({ label, required, fields: [{ type, values: values.map((v, i) => ({ label: v, value: i })) }] });
const gated = fromGreenhouse({ title: 'Analyst', internal_job_id: 4567, questions: [ask('Why us?', false, 'textarea'), ask('Can you work on site three days a week?', true, 'multi_value_single_select', ['Yes', 'No']), ask('Which of these tools have you used?', true, 'multi_value_multi_select', ['SQL', 'Python']), ask('Resume', true, 'input_file'), ask('Pick one', false, 'multi_value_single_select', ['A', 'B'])] });
same('Greenhouse: the required questions answered from a list, and the job number', [gated.gates, gated.jobId, gated.prospect, gated.questions.length], [[{ label: 'Can you work on site three days a week?', many: false, options: ['Yes', 'No'] }, { label: 'Which of these tools have you used?', many: true, options: ['SQL', 'Python'] }], '4567', false, 5]);
same('Greenhouse: a post without a job number is a prospect post; a copy without the field is not', [fromGreenhouse({ title: 'Join our talent community', internal_job_id: null }).prospect, fromGreenhouse({ title: 'Analyst' }).prospect, fromGreenhouse({ title: 'Analyst' }).jobId], [true, false, null]);
same('form questions: the lines for the terminal', gatesText('https://x.co/1', { company: 'Acme', title: 'Analyst', gates: gated.gates }), 'Acme, Analyst\n  https://x.co/1\n  - Can you work on site three days a week? [one of: Yes / No]\n  - Which of these tools have you used? [one or more of: SQL / Python]');
same('form questions: other systems, no closed question, a closed post', [gatesText('https://x.co/2', { title: 'Analyst', text: 'x' }).split('\n').pop(), gatesText('https://x.co/3', { title: 'Analyst', gates: [] }).split('\n').pop(), gatesText('https://x.co/4', { closed: true })], ['  this system does not send its questions: read them on the form', '  no required question is answered from a list', 'https://x.co/4\n  closed']);
const ids = new Map([['gh:111', 'J1']]);
same('job numbers: a new post is added, a known one is not counted again', [addJobIds(ids, [{ url: 'https://job-boards.greenhouse.io/acme/jobs/111', jobId: 'J1' }, { url: 'https://boards.greenhouse.io/acme/jobs/222', jobId: 'J1' }, { url: 'https://x.co/3' }]), [...ids]], [1, [['gh:111', 'J1'], ['gh:222', 'J1']]]);
const posts = [['Acme', 'Support Engineer'], ['Acme Inc', 'Technical Support Engineer (Remote)'], ['Hill', 'Planner']].map(([company, title], i) => ({ company, title, jobId: 'J9', verdict: 'read', score: 4, url: `p${i + 1}` }));
same('posts of one Greenhouse job count once, whatever their titles; another employer with the same number does not', foldRepeats(posts).map((j) => j.line ?? j.verdict), ['read', 'skip: repeated posting of p1', 'read']);
const byNumber = recordsOf(readTracker('| 1 | 2026-12-15 | Acme | Support Engineer | 4.0/5 | Applied | - | - | - | https://job-boards.greenhouse.io/acme/jobs/111 |'), readPipeline(`## Pending

- [ ] https://job-boards.greenhouse.io/acme/jobs/333 | Acme | Data Analyst | Remote
`), '2026-12-24', { jobIds: new Map([['gh:111', 'J1'], ['gh:333', 'J3'], ['gh:555', 'J3']]), decided: [{ url: 'https://x.co/pine-old', company: 'Pine', title: 'Buyer', place: 'Reston, VA · Remote', date: '2026-12-20' }, { url: 'https://x.co/oak-old', company: 'Oak', title: 'Buyer', place: 'Remote', date: '2026-08-01' }] });
for (const [name, job, want] of [
  ['another post of a job in the tracker', { url: 'https://job-boards.greenhouse.io/acme/jobs/222', company: 'Acme', title: 'Technical Support Engineer II', jobId: 'J1' }, 'in the tracker as #1, another post of the same job (Applied 2026-12-15)'],
  ['the same number at another employer', { url: 'https://job-boards.greenhouse.io/hill/jobs/222', company: 'Hill', title: 'Planner', jobId: 'J1' }, null],
  ['another post of a waiting job, known from the saved numbers', { url: 'https://job-boards.greenhouse.io/acme/jobs/555', company: 'Acme', title: 'Data Analyst II' }, 'waits in pipeline.md as another post of the same job: https://job-boards.greenhouse.io/acme/jobs/333'],
  ['a waiting post is no double of itself', { url: 'https://job-boards.greenhouse.io/acme/jobs/333', company: 'Acme', title: 'Data Analyst' }, null],
  ['a job turned down before, with the state written out, is read again', { url: 'https://x.co/pine-new', company: 'Pine', title: 'Buyer', place: 'Remote · Reston, Virginia, United States' }, null],
  ['a job turned down before, at the same place', { url: 'https://x.co/pine-new', company: 'Pine', title: 'Buyer', place: 'Remote · Reston, VA' }, 'same job as one turned down on 2026-12-20: https://x.co/pine-old'],
  ['a job turned down before, at another place', { url: 'https://x.co/pine-new', company: 'Pine', title: 'Buyer', place: 'Austin, TX' }, null],
  ['a job turned down more than 90 days ago', { url: 'https://x.co/oak-new', company: 'Oak', title: 'Buyer', place: 'Remote' }, null],
]) same(`on record: ${name}`, byNumber.flag(job), want);
same('one name for a list of places, whatever its order', [placeKey('Reston, VA · Remote'), placeKey('Remote; Reston, VA, USA'), placeKey('')], ['remote / reston va', 'remote / reston va', '']);
same('earlier decisions: a skip by a person counts; the rules, a closed post, an old pre-screen and an evaluation do not', [
  '- [x] #-- | https://x.co/1 | skipped (triage 2026-12-22: Acme Analyst: FAIL 2.3, travel 40%; src: sweep 2026-12-22)',
  '- [x] #-- | https://x.co/2 | skipped (triage FAIL 1.9: posted pay above the ceiling; src: scan 2026-12-16)',
  '- [x] https://x.co/3 | Acme | Analyst | Remote | posted: 2026-12-16 | yrs: none stated | triage FAIL 2026-12-17: pay above the ceiling',
  '- [x] #-- | https://x.co/4 | skipped (closed: page returns 404)',
  '- [x] #-- | https://x.co/5 | skipped (rules 2026-12-23: Acme Analyst: level: Senior; src: board-sweep 2026-12-23)',
  '- [x] #-- | https://x.co/6 | skipped (pre-screen mismatch: posted pay above the ceiling)',
  '- [x] #7 | https://x.co/7 | PDF',
].map(decisionOf), [{ date: '2026-12-22' }, { date: '2026-12-16' }, { date: '2026-12-17' }, null, null, null, null]);
const history = 'url\tfirst_seen\tportal\ttitle\tcompany\tstatus\tlocation\nhttps://x.co/1\t2026-12-21\tgreenhouse-api\tAnalyst\tAcme\tadded\tRemote\nhttps://x.co/1\t2026-12-22\tgreenhouse-api\tAnalyst\tAcme\tskipped_dup\tRemote\n';
same('earlier decisions: employer, title and place from the scan log, or else from the line', decisionsOf(readPipeline(`## Processed

- [x] #-- | https://x.co/1 | skipped (triage 2026-12-22: Acme Analyst: FAIL 2.3, travel 40%; src: sweep 2026-12-22)
- [x] https://x.co/3 | Acme | Buyer | Reston, VA | posted: 2026-12-16 | yrs: none stated | triage FAIL 2026-12-17: pay above the ceiling
- [x] #-- | https://x.co/8 | skipped (triage 2026-12-22: not in the scan log; src: by hand)
`), history), [{ url: 'https://x.co/1', date: '2026-12-22', company: 'Acme', title: 'Analyst', place: 'Remote' }, { url: 'https://x.co/3', date: '2026-12-17', company: 'Acme', title: 'Buyer', place: 'Reston, VA' }]);
const wages = new Map([['13-1081', { soc: '13-1081', occupation: 'Logisticians', p25: 81410, median: 104330, p75: 135260, mean: 112700, year: 'May 2025' }]]);
same('pay: an estimate only for a title that fits an occupation with figures', [guessNote(payGuess('Supply Chain Analyst', wages)), payGuess('Customer Success Manager', wages), payGuess('Buyer', wages), payGuess('Event Planner', wages)], ['estimate, not from the posting: area pay for logisticians (BLS May 2025, all levels) 25th percentile $81,410, median $104,330', null, null, null]);
same('pay: notes for a Virginia job without pay, none with pay', [noPayNotes('Supply Chain Analyst', { place: 'Northern Virginia' }, wages), noPayNotes('Supply Chain Analyst', { pay: '$90,000 - $110,000', place: 'Northern Virginia' }, wages), noPayNotes('Customer Success Manager', { place: 'remote' }, wages)], [['look again for pay: Virginia law asks for it in every job posting since 2026-07-01', 'estimate, not from the posting: area pay for logisticians (BLS May 2025, all levels) 25th percentile $81,410, median $104,330'], [], []]);
const seriesAsked = [];
const pulled = await fetchBenchmarks({ post: async (url, body) => { seriesAsked.push(...body.seriesid); return { status: 'REQUEST_SUCCEEDED', Results: { series: body.seriesid.filter((id) => id.includes('131081')).map((id) => ({ seriesID: id, data: [{ year: '2025', value: { 12: '81,410', 13: '104330', 14: '135260', '04': '112700' }[id.slice(-2)] }] })) } }; } });
same('BLS: the series of the Washington metro area, at most 25 in a request, and the figures they give', [seriesAsked.includes('OEUM004790000000013108113'), seriesAsked.length, pulled.find((r) => r.soc === '13-1081'), pulled.find((r) => r.soc === '41-9031').median], [true, pulled.length * 4, { soc: '13-1081', occupation: 'Logisticians', p25: 81410, median: 104330, p75: 135260, mean: 112700, year: 'May 2025', area: 'Washington-Arlington-Alexandria, DC-VA-MD-WV', source: 'BLS OEWS, series OEUM0047900000000' }, null]);
let refused = null;
try { await fetchBenchmarks({ post: async () => ({ status: 'REQUEST_NOT_PROCESSED', message: ['daily threshold'] }) }); } catch (err) { refused = err.message; }
same('BLS: a refusal stops the refresh, so the saved figures stay', refused, 'BLS: REQUEST_NOT_PROCESSED daily threshold');
same('board sweep: Greenhouse job numbers and prospect posts', SYSTEMS.greenhouse.jobs({ jobs: [{ id: 1, title: 'A', internal_job_id: 10 }, { id: 2, title: 'Join us', internal_job_id: null }, { id: 3, title: 'B' }] }, 'acme').map((j) => [j.jobId, j.prospect]), [['10', false], [null, true], [null, false]]);
const pooled = await sweep(SYSTEMS.greenhouse, ['a'], {}, { today: '2026-12-23', until: Date.now() + 5000, gapMs: 0, targets: new Set(['a']), get: async () => ({ jobs: [{ id: 1, title: 'Data Analyst', location: { name: 'Remote - US' }, internal_job_id: 11 }, { id: 2, title: 'Data Analyst Talent Community', location: { name: 'Remote - US' }, internal_job_id: null }] }) });
same('a sweep keeps the prospect posts of a target employer apart, as a talent pool', [pooled.jobs.map((j) => [j.url, j.jobId]), pooled.pools.map((j) => j.url), [...pooled.poolBoards]], [[['https://job-boards.greenhouse.io/a/jobs/1', '11']], ['https://job-boards.greenhouse.io/a/jobs/2'], ['a']]);
const other = await sweep(SYSTEMS.greenhouse, ['b'], {}, { today: '2026-12-23', until: Date.now() + 5000, gapMs: 0, targets: new Set(['a']), get: async () => ({ jobs: [{ id: 5, title: 'Talent Community', location: { name: 'Remote - US' }, internal_job_id: null }] }) });
same('the prospect posts of other employers are left out', [other.jobs.length, other.pools.length], [0, 0]);
same('target employers: the Greenhouse boards of portals.yml and of the tracker', [...greenhouseTargets('careers_url: https://job-boards.greenhouse.io/Acme\n    api: https://boards-api.greenhouse.io/v1/boards/beta/jobs\n', ['https://job-boards.greenhouse.io/gamma/jobs/1', 'https://x.co/1'])], ['acme', 'beta', 'gamma']);
const oldPools = [{ company: 'Acme', title: 'Talent pool', first: '2026-12-01', url: 'https://job-boards.greenhouse.io/acme/jobs/1' }, { company: 'Acme', title: 'Gone pool', first: '2026-12-01', url: 'https://job-boards.greenhouse.io/acme/jobs/4' }, { company: 'Beta', title: 'Pool', first: '2026-12-02', url: 'https://job-boards.greenhouse.io/beta/jobs/2' }];
const merged = mergePools(oldPools, [{ company: 'Acme', title: 'Talent pool', url: 'https://job-boards.greenhouse.io/acme/jobs/1' }, { company: 'Acme', title: 'New | pool', url: 'https://job-boards.greenhouse.io/acme/jobs/3' }], new Set(['acme']), '2026-12-24');
same('talent pools: a board read now gives its posts, the first day stays, other boards keep theirs', merged.map((r) => [r.title, r.first]), [['New / pool', '2026-12-24'], ['Talent pool', '2026-12-01'], ['Pool', '2026-12-02']]);
same('talent pools: the file reads back as it was written', readPools(poolsText(merged)), merged);

// ---------------------------------------------------------------- the weekly count
const { ageGroup, familyOf, likely, postedIn, sentRows, sourceOf, tables } = await import('../tools/results.mjs');
same('the posting date comes from the top of a report, the earliest one', postedIn('# x\n**Closing date:** not stated. First published 2026-12-10, updated 2026-12-20; posted 2026-12-12.\n## A) Role\nposted 2026-01-01', '2026-12-23'), '2026-12-10');
same('a date after the application is not the posting date', postedIn('**Closing date:** published 2026-12-25', '2026-12-23'), '');
same('no date', postedIn('**Closing date:** not stated', '2026-12-23'), '');
same('ages', [ageGroup(null), ageGroup(0), ageGroup(4), ageGroup(30), ageGroup(31)], ['date not known', '0 to 3 days old', '4 to 7 days old', '8 to 30 days old', 'over 30 days old']);
same('sources', ['', 'board-sweep', 'prescreen-dropped', 'ashby-api'].map(sourceOf), ['found by hand or by a search', 'sweep of all job boards', 'dropped by the scan, saved by the rules', 'daily scan']);
same('roles', ['Supply Chain Analyst', 'Technical Support Engineer', 'Applied AI Engineer', 'Data Analyst', 'Chef'].map(familyOf), ['planning, supply and program', 'customer-facing technical', 'AI and software', 'data, analytics and operations', 'other']);
const book = '| 7 | 2026-12-01 | Acme | Data Analyst | 4.1/5 | Applied | x | y | Applied 2026-12-02 (batch 1) | [a](https://jobs.lever.co/acme/1) |';
same('a sent row gets its day, score, date and source', sentRows(book, [{ n: 7, date: '2026-12-01', company: 'Acme', title: 'Data Analyst', status: 'Applied', sent: true, links: ['https://jobs.lever.co/acme/1'] }], new Map([[postingKey('https://jobs.lever.co/acme/1'), { portal: 'board-sweep', posted: '2026-11-30' }]])).map((r) => [r.sent, r.score, r.posted, r.portal]), [['2026-12-02', 4.1, '2026-11-30', 'board-sweep']]);
const many = [...Array.from({ length: 60 }, (_, i) => ({ sent: '2026-12-01', title: 'Data Analyst', score: 4, status: i < 3 ? 'Interview' : 'Applied', posted: '2026-11-30', portal: '' })), { sent: '2026-12-22', title: 'Data Analyst', score: 3, status: 'Interview', posted: '2026-10-01', portal: '' }];
same('the likely range of a rate', [likely(3, 60), likely(0, 50), likely(50, 100)], [[2, 14], [0, 7], [40, 60]]);
same('a rate counts only applications that are 14 days old, in groups of 50 or more', tables(many, '2026-12-23')[0].groups.map((g) => [g.group, g.sent, g.ripe, g.good, g.rate]), [['0 to 3 days old', 60, 60, 3, 5], ['over 30 days old', 1, 0, 1, null]]);

// ---------------------------------------------------------------- the packet for a cheap reader
const { joined, packet, shorten, toRead } = await import('../tools/pre-read.mjs');
same('the packet leaves benefits out and keeps years, pay and place', shorten('Data Analyst\n\n3+ years of SQL\nDental and vision insurance\nEqual opportunity employer\n401(k), and a salary of $90,000\nRemote'), 'Data Analyst\n3+ years of SQL\n401(k), and a salary of $90,000\nRemote');
const long = shorten(`${'About us, a company. '.repeat(120)}\nRequirements\n${'- SQL and Python\n'.repeat(120)}Travel 10%`);
check('a long posting keeps its start, its requirements and the lines that decide', long.length < 3300 && long.startsWith('About us') && /Requirements\n- SQL/.test(long) && long.endsWith('Travel 10%'), long.slice(-60));
const pend = (note, url, posted, more = {}) => ({ section: 'pending', line: '- [ ] x', url, note, posted, ...more });
same('the reader gets `read` first, then the higher score, then the newer job', toRead([pend('rules maybe 3.4: a', 'm', '2026-12-23'), pend('rules read 3.6: a', 'r1', '2026-12-10'), pend('rules read 3.6: a', 'r2', '2026-12-20'), pend('rules read 4.2: a', 'r3', ''), pend('triage APPLY', 't', ''), pend('rules read 4.9: a', 'done', '', { section: 'processed' })]).map((j) => j.url), ['r3', 'r2', 'r1', 'm']);
same('a packet numbers the postings', packet([{ job: { company: 'Acme', title: 'Data Analyst', place: 'Remote', posted: '2026-12-20' }, posting: { text: 'SQL', location: 'US · Remote', pay: '' } }]), '## 1. Data Analyst\nEmployer: Acme\nPlace: US · Remote\nPay field: none\nPosted: 2026-12-20\n\nSQL\n');
same('labels: the best first, and a missing or wrong label is named', (({ missing, list }) => [missing, list.map((j) => j.url)])(joined([{ n: 1, url: 'a' }, { n: 2, url: 'b' }, { n: 3, url: 'c' }, { n: 4, url: 'd' }], [{ n: 1, label: 'skip', score: 2 }, { n: 2, label: 'apply', score: 3.6 }, { n: 4, label: 'great', score: 5 }])), [[3, 4], ['b', 'a']]);

console.log(`\n${pass} passed, ${fail} failed`);
process.exitCode = fail ? 1 : 0;
