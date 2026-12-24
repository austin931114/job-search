#!/usr/bin/env node
// Tests "Paste the job posting" without a browser: the reader (site/posting.js), which finds the job, the specialties, the tools and the
// topics in the text of a posting by its words. The last part runs it on the real postings of career-data/jds/ that
// tests/posting-labels.json names, and compares the job and the tools with the labels there. An AI helper wrote those labels: it read each
// posting before the reader existed, and it did not see the patterns.
// node tests/posting-test.js        --show  prints what the reader found in each of them, and where it differs from the labels
// It changes no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path');
const { SITE, page, tally } = require('./lib/page.js'), { check, same, end } = tally();
const W = page(), read = W.Posting.read, TITLES = require('./lib/titles.js');

// ---------------------------------------------------------------- the job
const jobOf = (text) => read(text).job;
same('the title of a posting gives the job', jobOf('Northwind\nData Engineer\nReston, VA\nAbout the job\nYou build tables that others can trust.'), 'job:data-eng');
same('the titles that employers use give the right job', Object.keys(TITLES).flatMap((job) => TITLES[job].filter((t) => jobOf('Northwind\n' + t + '\nReston, VA') !== 'job:' + job)), []);
same('what follows a comma or a dash in the title is only the team', ['Data Engineer, Security Analytics', 'Technical Program Manager, Cloud Infrastructure', 'Data Scientist - Analytics', 'Senior Software Engineer (Data Platform)'].map(jobOf), ['job:data-eng', 'job:pm', 'job:data-sci', 'job:swe']);
same('a title that has its job only after the comma still counts', jobOf('Member of Technical Staff, Data Engineer'), 'job:data-eng');
same('a title that is one of the names of a job is that job, whatever its level', ['Technical Support Engineer I', 'Senior Technical Support Engineer', 'Technical Support Engineer II, Nights', 'Sr. Solutions Architect'].map(jobOf), ['job:support', 'job:support', 'job:support', 'job:solutions']);
const titleIn = (text) => read(text).title;
same('the title is given as it stands, without a label in front of it', ['Job title: Data Engineer II', '**Position:** Data Engineer II', '# Data Engineer II'].map(titleIn), ['Data Engineer II', 'Data Engineer II', 'Data Engineer II']);
same('a line about another person is not the title', ['Reports to: Director, Customer Support\nSolutions Engineer', 'Hiring manager: a Data Engineer\nSolutions Engineer', 'You help our data engineers.\nSolutions Engineer', 'Back to all Software Engineer jobs\nSolutions Engineer'].map(titleIn), ['Solutions Engineer', 'Solutions Engineer', 'Solutions Engineer', 'Solutions Engineer']);
same('without a title, the sentence that says who they look for gives the job', ['We are looking for a Senior Data Engineer to join us.\nYou work with software engineers, analysts, and a product manager.', 'About us\nAs a Solutions Engineer, you show our product. You report to the Data Engineer lead.', 'Northwind is hiring an experienced and curious procurement buyer.'].map(jobOf), ['job:data-eng', 'job:solutions', 'job:procure']);
same('and without such a sentence, the job that the text names most', jobOf('The data analyst writes reports. A good data analyst asks why. The project manager helps.'), 'job:data-analyst');
same('a text without a job gives none', [read('We sell shoes in 12 countries.').job, read('').job, read('We sell shoes.').title], ['', '', '']);
same('a line of a list is not a title, whatever it names', ['Experience with infrastructure capacity forecasting and hardware planning', 'Consultant to our content teams', 'Lead complex negotiations with procurement and technical teams', 'Experience building agent systems or developer tools'].map(titleIn), ['', '', '', '']);
same('a title may be short, or without the word for a role', ['Northwind\nStaff SRE, Incident Management', 'Northwind\nHead of Revenue Operations', 'Northwind\nFDE'].map(jobOf), ['job:devops', 'job:bizops', 'job:fde']);
same('and the name of a department is not taken for one when a title follows', titleIn('Northwind\nProcurement\nData Engineer\nReston, VA'), 'Data Engineer');
// Support Engineer II is a title at Amazon, and at many companies that have no cloud to support.
same('when a title fits two jobs, the words that one of them needs decide', ['You help customers who run on AWS. You know the AWS network, Linux, and Docker.', 'You help publishers with our website. Knowing AWS is a plus.'].map((l) => jobOf('Support Engineer II\n' + l)), ['job:aws-support', 'job:support']);
same('the other jobs that the title fits are there for a tap', read('Support Engineer II\nYou help publishers with our website.').others, ['job:aws-support']);
// The page shows the words that led to the job.
same('the title is what led to the job, and without a title it is what the sentences call it', ['Northwind\nData Engineer II\nReston, VA', 'We are looking for a Senior Data Engineer to join us.', 'The data analyst writes reports. A good data analyst asks why. A Data Analyst is curious.', 'We sell shoes.'].map((t) => read(t).words), [['Data Engineer II'], ['Data Engineer'], ['data analyst'], []]);
same('a job that was chosen by hand needs none', read('Data Engineer\nReston, VA', 'job:support').words, []);
same('a short word before the title does not hide it', jobOf('ePMO - Business Analyst'), 'job:bizops');

// ---------------------------------------------------------------- the employer
// The card of an employer says what this one job asks for, so it is taken when the posting is for that job, or for one of the same kind.
const CARDS = [{ id: 'northwind-data', employer: 'Northwind Traders Group (Sails)', title: 'Data Engineer II, Harbors', job: 'data-eng' }, { id: 'northwind-boats', employer: 'Northwind Traders Group (Sails)', title: 'Data Platform Engineer', job: 'data-eng' }, { id: 'kettle-help', employer: 'Kettle', title: 'Support Engineer', job: 'support' }];
const N = page(); N.CARDS.push(...CARDS);
const jobAt = (text) => N.Posting.read(text).job;
same('the name above or below the title, in the title, after "About", or in a sentence about the company gives the card', ['Kettle\nSupport Engineer\nRemote', 'Support Engineer\nKettle | Remote', 'Support Engineer at Kettle', 'Support Engineer\nYou help people.\nAbout Kettle', 'Support Engineer\nKettle (KTL) is a company for tea.', 'Support Engineer\nAt Kettle, we make tea.', 'Support Engineer\nJoin Kettle and make tea.'].map(jobAt), Array(7).fill('card:kettle-help'));
same('the same word with another meaning does not', ['Support Engineer\nThere is a kettle in the kitchen.', 'Support Engineer\nExperience with Kettle and Spark.', 'Support Engineer\nKettle is a plus.'].map(jobAt), Array(3).fill('job:support'));
same('a card for another kind of job is not taken', jobAt('Kettle\nData Engineer'), 'job:data-eng');
same('of several cards, the one with the most words of the title', ['Northwind Traders Group\nData Engineer, Harbors', 'Northwind Traders Group\nSenior Data Platform Engineer'].map(jobAt), ['card:northwind-data', 'card:northwind-boats']);
same('a name in brackets and the short form of a long name count too', ['Sails\nData Engineer, Harbors', 'About Northwind Traders\nData Engineer, Harbors'].map(jobAt), ['card:northwind-data', 'card:northwind-data']);
same('without a title, the only card of the employer gives the job', jobAt('About Kettle\nYou help people with their tea.'), 'card:kettle-help');
same('the name of the employer is one of the words that led to a card', ['Support Engineer\nKettle | Remote', 'About Kettle\nYou help people with their tea.', 'About Northwind Traders\nData Engineer, Harbors'].map((t) => N.Posting.read(t).words), [['Kettle', 'Support Engineer'], ['Kettle'], ['Northwind Traders', 'Data Engineer, Harbors']]);

// ---------------------------------------------------------------- the specialties and the tools
// The words of an entry of data/focus.js find it (find). These entries are made up, so the test stays right when the data changes: Red, Blue
// and Green are roles of a data engineer, and Farms is a field of work.
const D = page();
const entry = (id, name, find, more) => Object.assign({ id: id, name: name, jobs: { 'data-eng': 9 }, up: 'sql', own: '', find: find, source: 'test' }, more);
D.FOCUS.specialties = [entry('red', 'Red', '\\bcrimson\\b|\\bscarlet\\b|\\bruby red\\b'), entry('blue', 'Blues', '\\bnavy\\b|\\bazure blue\\b|\\bteal\\b|\\bcyan\\b|\\bindigo\\b'), entry('green', 'Green', '\\bolive\\b|\\blime\\b|\\bemerald\\b'), entry('farm', 'Farms', '\\btractors?\\b|\\bbarns?\\b', { field: 'data-eng' }), entry('nurse', 'Nurse', '\\bward\\b|\\bpatients?\\b', { jobs: { support: 5 } })];
D.FOCUS.tools = [entry('hoe', 'Hoe', '\\bhoes?\\b|\\bgarden hoe\\b'), entry('rake', 'Rake', '\\brakes?\\b', { jobs: { support: 9 } })];
const from = (text) => D.Posting.read('Data Engineer' + text), ids = (l) => l.map((x) => x.id);
same('a specialty is chosen by its name in the title, or by one of its words there', [', Red', ' - Blue', ' (Crimson Team)', ', Farms'].map((t) => ids(from(t).spec)), [['red'], ['blue'], ['red'], ['farm']]);
same('in the text it takes two different words', ['\nWe like navy and teal.', '\nWe like navy. Navy is great.', '\nWe have a barn and a tractor.'].map((t) => ids(from(t).spec)), [['blue'], [], ['farm']]);
same('a word that is part of another one is not a second word', ids(from('\nWe have a barn and barns.').spec), []);
same('of the roles in the text, a second one counts when it has at least half as many words as the first', ['\nCrimson and scarlet. Navy, teal and cyan. A barn, a tractor.', '\nCrimson and scarlet. Navy, teal, cyan, indigo and azure blue.'].map((t) => ids(from(t).spec)), [['red', 'blue', 'farm'], ['blue']]);
same('of three, only the first one, or the first two', ['\nCrimson, scarlet. Olive, lime. Navy, teal, cyan.', '\nCrimson, scarlet, ruby red. Olive, lime. Navy, teal, cyan.', '\nCrimson, scarlet. Olive, lime. Navy, teal.'].map((t) => ids(from(t).spec)), [['blue'], ['red', 'blue'], []]);
same('a sentence that names three roles is a list of what they look for, and says nothing', ['\nYou know navy, teal, crimson, scarlet, olive, or lime.', '\nYou know navy, teal, crimson, scarlet, olive, or lime. We like navy. We like cyan.'].map((t) => ids(from(t).spec)), [[], ['blue']]);
same('a role in the title leaves the text only the fields of work', ids(from(', Red\nWe like navy, teal and cyan, a barn and a tractor.').spec), ['red', 'farm']);
same('a specialty of another job is not chosen', ids(from(', Nurse\nPatients in the ward.').spec), []);
same('one word is enough for a tool, also for one of another job', ids(from('\nYou use a hoe.\nA rake is a plus.').tools), ['hoe', 'rake']);
same('each choice has up to three of the words that led to it, as the posting writes them, and none twice', [from(', Red\nCrimson, crimson, scarlet and cherry.').spec[0].words, from('\nA Hoe, a hoe, a garden hoe, hoes.').tools[0].words], [['Red', 'Crimson', 'scarlet'], ['garden hoe', 'hoes']]);
// The reader of the page corrects the job. Then the specialties are those of that job, and the rest stays.
same('for a job that was chosen by hand, the text is read again', [D.Posting.read('Data Engineer\nPatients in the ward. You use a hoe.', 'job:support')].map((r) => [r.job, r.title, ids(r.spec), ids(r.tools)]), [['job:support', 'Data Engineer', ['nurse'], ['hoe']]]);
same('also when the text names no job', [D.Posting.read('We like navy and teal.', 'job:data-eng')].map((r) => [r.job, r.title, ids(r.spec)]), [['job:data-eng', '', ['blue']]]);
same('and for a card', N.Posting.read('Data Engineer\nYou use SQL.', 'card:kettle-help').job, 'card:kettle-help');

// ---------------------------------------------------------------- the topics, and what the site does not have
// data/skills.js: skills with topics of the site, and products without. A made-up list again.
D.SKILLS = Object.assign({}, D.SKILLS, { topics: [['Digging', /\bdig(?:ging)?\b/i, 'dns tls'], ['Seeds', /\bseeds?\b/i, 'tcp'], ['Queries', /\bqueries\b/i, 'sql'], ['Soil', /\bsoil\b/i, 'http'], ['Growing', /\bgrow/i, 'tcp']], none: 'Plough, Wheel.js', noneBy: [['P', /\bP\b(?= or Q)/]] });
same('a skill of the posting brings its topics, the one that is named most comes first', from('\nDigging, seeds, more seeds.').topics, [{ name: 'Seeds', ids: ['tcp'], words: ['seeds'] }, { name: 'Digging', ids: ['dns', 'tls'], words: ['Digging'] }]);
same('but not the ones that a chosen tool or specialty brings already', [from('\nWe write queries.').topics.map((x) => x.name), from('\nWe write queries with a hoe.').topics.map((x) => x.name)], [['Queries'], []]);
same('a product that the site has nothing on is listed as missing, with its capital letters', from('\nYou know Plough, Wheel.js and P or Q. You plough on.').missing, ['Plough', 'Wheel.js', 'P']);
same('the words are whole ones, also when the pattern has only their beginning', from('\nWe grow things and like growing.').topics[0].words, ['growing']);
same('part of a word is not the product', from('\nPloughman, Wheel.jsx, MyPlough').missing, []);

// ---------------------------------------------------------------- what does not count
same('what a posting says about pay, benefits, equal treatment and its own hiring does not count', from('\nBenefits: a rake, health insurance, and seeds.\nWe treat all applicants equally, without regard to race, digging, or a hoe. You need a hoe.\nOur recruiting process uses soil.').tools.map((x) => x.name).concat(from('\nOur health insurance covers seeds.').topics.map((x) => x.name)), ['Hoe']);
same('nor do the other jobs at the end of a page', ids(from('\nYou need a hoe.'.repeat(9) + '\nSimilar jobs\nRake Engineer, rake').tools), ['hoe']);
same('a link to other jobs at the top cuts nothing off', ids(from('\nSimilar jobs\nYou need a hoe and a rake.').tools), ['hoe', 'rake']);

// ---------------------------------------------------------------- what web pages put into a text
same('characters that nobody sees, inside of words, change nothing', ids(from('\nYou need a ho\u200Be and a ra\u00ADke\u2060.').tools), ['hoe', 'rake']);
{
  const t = Date.now(), r = read('You know Python.\n' + 'a'.repeat(120000) + '\nYou know Kafka.'), took = Date.now() - t;
  check('a picture that was copied as text does not hold up the page', ids(r.tools).join() === 'python,kafka' && took < 2000, ids(r.tools) + ', ' + took + ' ms');
}

// ---------------------------------------------------------------- real postings
// The numbers of the first run, before anything was changed because of these postings: the job right in 30 of 31, every tool in 24.
{
  const labels = JSON.parse(fs.readFileSync(path.join(__dirname, 'posting-labels.json'), 'utf8')), JDS = path.join(SITE, '..', 'career-data', 'jds'), files = Object.keys(labels).filter((f) => fs.existsSync(path.join(JDS, f)));
  // As somebody would paste it: the title, and the text without the lines that the saved file has on top.
  const pasted = (f) => { const s = fs.readFileSync(path.join(JDS, f), 'utf8').replace(/<!--[\s\S]*?-->/, ''), i = s.indexOf('\n---\n'); return labels[f].title + '\n' + (i < 0 ? s : s.slice(i + 5)); };
  const wrong = { job: [], tools: [] }, plain = (l) => l.slice().sort().join(' ');
  files.forEach((f) => {
    const l = labels[f], r = read(pasted(f)), job = r.job.indexOf('card:') ? r.job.slice(4) : W.StudyPlan.card(r.job.slice(5)).job, tools = ids(r.tools), more = tools.filter((t) => !l.tools.includes(t)), less = l.tools.filter((t) => !tools.includes(t));
    if (job !== l.job && !(l.also || []).includes(job)) wrong.job.push(l.title + ': ' + (job || 'none') + ', not ' + l.job);
    if (more.length + less.length) wrong.tools.push(l.title + (more.length ? ', too many: ' + more.join(' ') : '') + (less.length ? ', not found: ' + less.join(' ') : ''));
    if (process.argv.includes('--show')) console.log('\n' + f + '\n  ' + r.job + ', specialties ' + (plain(ids(r.spec)) || 'none') + ' (label: ' + (l.spec.join(' ') || 'none') + '), tools ' + (r.tools.map((t) => t.name + ' (' + t.words.join(', ') + ')').join('; ') || 'none') + '\n  topics: ' + r.topics.map((t) => t.name).join(', ') + '\n  not on the site: ' + (r.missing.join(', ') || 'nothing'));
  });
  check('there are at least 20 saved postings to test', files.length >= 20, files.length);
  check('the job is right in ' + (files.length - wrong.job.length) + ' of ' + files.length + (wrong.job.length ? '. Wrong: ' + wrong.job.join('; ') : ''), wrong.job.length <= 2);
  check('every tool is right in ' + (files.length - wrong.tools.length) + ' of ' + files.length + (wrong.tools.length ? '. Wrong: ' + wrong.tools.join('; ') : ''), wrong.tools.length <= 5);
}

end();
