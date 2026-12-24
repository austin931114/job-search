#!/usr/bin/env node
// Tests the parts of a plan that came after the focus: the pasted posting, own specialties, the order of the topics, and any mix of them all
// (site/plan.js, site/ask.js, site/focus.js). tests/focus-test.js has the job, the specialties, the tools and the owner's own topics.
// Run from the repository root: node tests/parts-test.js
// It changes no file, starts no server and sends nothing.
'use strict';
const { SITE, page, tally } = require('./lib/page.js'), { check, same, end } = tally();
const W = page(), A = W.Ask, SP = W.StudyPlan;
const make = (choices, time) => A.plan({ choices, time: time || '1d' }), sets = (p) => p.sets.map((s) => s.refs.join(' ')), enough = (p) => p.sets.slice(0, p.enough).flatMap((s) => s.refs);
// Where the first question of a topic comes, among those that are enough. -1: it has none there.
const place = (p, id) => enough(p).findIndex((r) => A.topicOf(r) === id), count = (p, id) => enough(p).filter((r) => A.topicOf(r) === id).length;

// ---------------------------------------------------------------- the posting
{
  const job = { job: 'support', kind: 'tech' }, bare = make(job), names = (post) => Object.assign({ post }, job);
  same('a plan keeps the topics of a posting', [SP.choices(names(['dbt', 'sql'])).post, SP.choices({}).post], [['dbt', 'sql'], []]);
  // dbt: no report on this round names it. db-slow: some do, and it comes late. terraform: one does, and it comes too late for a day.
  check('a topic of the posting that no report on the round names gets two questions', count(bare, 'dbt') === 0 && count(make(names(['dbt'])), 'dbt') === 2, count(bare, 'dbt') + ' ' + count(make(names(['dbt'])), 'dbt'));
  check('so does one that few reports name', count(bare, 'terraform') < 2 && count(make(names(['terraform'])), 'terraform') === 2, count(bare, 'terraform') + ' ' + count(make(names(['terraform'])), 'terraform'));
  check('also in a plan of one hour', count(make(names(['dbt']), '1h'), 'dbt') > 0);
  check('one that reports name comes earlier', place(bare, 'db-slow') > 0 && place(make(names(['db-slow'])), 'db-slow') < place(bare, 'db-slow'), place(bare, 'db-slow') + ' ' + place(make(names(['db-slow'])), 'db-slow'));
  const rest = (p) => enough(p).filter((r) => !['dbt', 'linux-net'].includes(A.topicOf(r))).slice(0, 20), order = rest(bare).filter((r) => enough(make(names(['dbt', 'linux-net']), '2d')).includes(r));
  check('and the other questions stay', order.length >= 18, order.length);
  same('a recruiter call does not ask about it', enough(make({ job: 'support', kind: 'recruiter', post: ['dbt'] })), enough(make({ job: 'support', kind: 'recruiter' })));
  // Azure is extra when only AWS is chosen, but not when the posting names it. What the owner says comes last.
  const level = (more) => (SP.levels(SP.choices(Object.assign({ tools: ['aws'] }, job, more))).of.azure || { level: 'normal' }).level;
  same('what the posting names is not extra, and the word of the owner counts more', [level({}), level({ post: ['azure'] }), level({ post: ['azure'], drop: ['azure'] })], ['extra', 'normal', 'off']);
  same('without the posting, the plan is as if it had never been there', sets(make(Object.assign({}, names(['dbt', 'azure']), { post: [] }))), sets(bare));
  const no = make({ post: ['dbt', 'sql'] }), round = make({ kind: 'tech', post: ['dbt'] });
  check('it makes a plan alone, without a job', no.sets.length > 0 && no.sets.every((s) => s.refs.every((r) => ['dbt', 'sql'].includes(A.topicOf(r)))), sets(no).join(' | '));
  check('and for a round without a job', count(round, 'dbt') === 2 && enough(round).length >= 20, count(round, 'dbt') + ' of ' + enough(round).length);
  const row = A.topics({ choices: SP.choices(names(['dbt', 'linux-net'])), time: '1d' }), why = (id) => row.filter((t) => t.id === id)[0].why;
  same('the list of topics says that they come from the posting', [why('dbt'), why('linux-net'), why('sql').what], [{ what: 'card', name: '' }, { what: 'card', name: '' }, 'job']);
  // The cheat sheet asks with only the job and the round, or with an employer card.
  same('the interviews of a plan are there for one that names only some of its parts', [{ job: 'support', kind: 'tech' }, { job: 'support', kind: 'tech', also: [{ job: 'devops', kind: 'final' }] }].map((m) => page().StudyPlan.roundsOf(m).map((r) => r.job + ' ' + r.kind).join(', ')), ['support tech', 'support tech, devops final']);
}

// ---------------------------------------------------------------- "Paste the job posting" on the start page
// The specialties, tools, skills and the employer are made up, so the test stays right when the data changes.
{
  const make = (id, name, find, more) => Object.assign({ id, name, find, jobs: { support: 9 }, up: 'docker', own: '', source: 'test' }, more);
  const start = () => {
    const box = {}, H = page(box);
    H.CARDS.push({ id: 'kettle-help', employer: 'Kettle', title: 'Support Engineer', job: 'support' });
    H.FOCUS = { FEW: 5, basics: {}, specialties: [make('ship', 'Shipping', '\\bharbou?rs?\\b|\\bcargo\\b'), make('web', 'Web', '\\bwebsites?\\b|\\bpages\\b', { jobs: { support: 9, swe: 3 }, up: 'http' })],
      tools: [make('crane', 'Crane', '\\bcranes?\\b', { up: 'k8s' }), make('rope', 'Rope', '\\bropes?\\b', { up: 'git' })].concat(Array.from({ length: 9 }, (x, i) => make('t' + i, 'Tool ' + i, 'xx' + i, { jobs: { support: 20 } }))).concat(make('sail', 'Sail', '\\bsails?\\b', { jobs: { swe: 9 }, up: 'tls' })) };
    H.SKILLS = { skip: /benefits/i, topics: [['Pipelines', /\bpipelines?\b/i, 'pipeline ci'], ['Tables', /\btables?\b/i, 'dbt']], none: 'Anchorsoft, Buoy', noneBy: [] };
    H.draws('index.html');
    return { box, H, X: H.HomePage };
  };
  const TEXT = 'Senior Support Engineer\nYou help customers at the harbor with their cargo. You know cranes and sails.\nExperience with pipelines, tables, and Anchorsoft.\nzebrafish\nGreat benefits, such as a rope.';
  const buttons = (h) => [...h.matchAll(/<button[^>]*data-focus="(\w+)"[^>]*data-id="([^"]*)"[^>]*aria-pressed="(\w+)"[^>]*>(.*?)<\/button>/g)].map((m) => ({ what: m[1], id: m[2], on: m[3] === 'true', words: (/<small>(.*?)<\/small>/.exec(m[4]) || [])[1] || '' }));
  const pressed = (h) => buttons(h).filter((b) => b.on).map((b) => b.what + ' ' + b.id + ': ' + b.words);
  const { box, H, X } = start(), p = Object.assign(X.first(), { job: '', time: '2d' });
  check('the place of the search for the job offers "Paste the job posting"', /<button[^>]*data-paste[^>]*>Paste the job posting<\/button>/.test(X.job(p)) && !/<textarea/.test(X.job(p)));
  check('but not for a second interview', !/data-paste/.test(X.job(p, 'also')));
  p.paste = true;
  check('a tap on it gives a field for the text, and a way back', /<textarea[^>]*id="posting"/.test(X.job(p)) && /id="read"/.test(X.job(p)) && /data-job=""/.test(X.job(p)) && !/id="jobFind"/.test(X.job(p)));
  X.read(p, TEXT);
  const h = X.focus(p);
  check('then the job is chosen, with the title from the posting', p.job === 'job:support' && /Senior Support Engineer/.test(X.job(p)) && !/<textarea/.test(X.job(p)), X.job(p));
  same('the specialty, the tools and the topics are the same buttons, chosen, with the words that led to them', pressed(h), ['spec ship: harbor, cargo', 'tools crane: cranes', 'tools sail: sails', 'post pipeline: pipelines', 'post ci: pipelines', 'post dbt: tables']);
  check('a product that the site has nothing on is named', /Not on this site[^<]*Anchorsoft/.test(h) && !/Buoy/.test(h), h.slice(-300));
  X.tap(p, 'tools', 'sail'); X.tap(p, 'post', 'ci');
  const many = Object.assign(X.empty({ job: 'job:support' }), { tools: ['crane', 'rope', 't1', 't2', 't3', 't4'] });
  check('the heading names three choices, and how many more there are', /<span>Tool 1, Tool 2, Tool 3, and 3 more<\/span><\/h2>/.test(X.focus(many)), X.focus(many).slice(0, 200));
  same('a choice that is taken back stays in sight', buttons(X.focus(p)).filter((b) => ['sail', 'ci'].includes(b.id)).map((b) => b.id + ' ' + b.on), ['sail false', 'ci false']);
  check('the line says what the posting brings', /dbt/.test(X.result(p)) && /pipelines/.test(X.result(p)), X.result(p));
  const o = X.planOf(p), m = H.StudyPlan.mixOf(o.mix);
  same('the plan holds the choices', [m.job, m.kind, m.spec, m.tools, m.post], ['support', 'tech', ['ship'], ['crane'], ['pipeline', 'dbt']]);
  check('and nothing of the text is saved', !/zebrafish|harbor|Anchorsoft/i.test(JSON.stringify(box)) && Object.keys(box).length > 0);
  X.tap(p, 'post', 'ci');
  same('chosen again, a topic is back at its place', p.post, ['pipeline', 'ci', 'dbt']);

  // Another job for the same text.
  X.tap(p, 'tools', 'sail'); X.pick(p, 'job:swe');
  same('for another job, the text is read again', [p.job, pressed(X.focus(p)).slice(0, 3)], ['job:swe', ['tools sail: sails', 'tools crane: cranes', 'post pipeline: pipelines']]);
  const q = Object.assign(X.first(), { job: '' });
  X.read(q, 'You know cranes.\nzebrafish');
  check('without a job in the text, the page asks for it, and the rest stays', q.job === '' && /id="jobFind"/.test(X.job(q)) && /Pick the job/.test(X.job(q)) && q.tools.join() === 'crane', X.job(q));
  X.read(q, q.text, 'job:support');
  same('then it is there', pressed(X.focus(q)), ['tools crane: cranes']);
  X.read(q, 'Kettle\n' + TEXT);
  check('a posting of an employer with a card is the job of that card, which has the topics', q.job === 'card:kettle-help' && q.post.length === 0 && !/data-focus="post"/.test(X.focus(q)) && pressed(X.focus(q)).includes('spec ship: harbor, cargo'), q.job + ' ' + pressed(X.focus(q)));
  check('and the page says so', /knows this job/.test(X.focus(q)) && !/knows this job/.test(X.focus(p)));
  const chosen = (y) => /<div class="chosen"><span>(.*?)<\/span>/.exec(X.job(y))[1].replace(/<\/?(b|small)>/g, ' ').replace(/ +/g, ' ').trim(), seek = Object.assign(X.first(), { job: '' });
  X.read(seek, 'We are looking for a Senior Data Engineer to join us.');
  same('the words that led to the job are there too: the employer and the title, or its name in a sentence', [chosen(q), chosen(seek)], ['Kettle Support Engineer In the posting: Kettle, Senior Support Engineer', 'Data engineer In the posting: Data Engineer']);
  X.read(seek, seek.text, 'job:support');
  same('but not for a job that you picked yourself', /In the posting/.test(X.job(seek)), false);
  X.read(seek, TEXT); X.pick(seek, '');
  check('"Change" beside the job of a posting asks for another one, and does not say that the posting names none', /id="jobFind"/.test(X.job(seek)) && /Pick another job/.test(X.job(seek)) && !/names no job/.test(X.job(seek)), X.job(seek));
  same('the job of the posting is the first one that is a tap away', (/data-job="([^"]*)"/.exec(X.job(seek)) || [])[1], 'job:support');
  const s = Object.assign(X.first(), { job: '' });
  X.read(s, 'Support Engineer\nYou know cranes and rope.');
  same('a word that is the name of the choice is not said twice', pressed(X.focus(s)), ['tools crane: cranes', 'tools rope: ']);
  X.read(s, 'Support Engineer\nExperience with pipelines and tables.');
  same('a plan with only topics from a posting says so in its name', X.planOf(s).mix, 'Software support, from a posting');
  check('words of a posting cannot bring code into the page', (() => { X.read(s, 'Support Engineer <img src=x onerror=1>\nYou know cranes.'); return !/<img/.test(X.job(s) + X.focus(s)); })());
  // What you tapped yourself stays, whatever happens to the job and to the posting.
  const w = X.empty({ job: 'job:swe' }), has = () => [w.spec.join(), w.tools.join(), w.post.join()];
  X.tap(w, 'tools', 'rope'); X.tap(w, 'spec', 'web'); X.pick(w, 'job:support');
  same('another job keeps the focus that you chose', [w.job, has()], ['job:support', ['web', 'rope', '']]);
  X.read(w, TEXT);
  same('a posting adds to it', has(), ['ship,web', 'crane,rope,sail', 'pipeline,ci,dbt']);
  X.tap(w, 'tools', 'crane'); X.tap(w, 'post', 'ci'); X.pick(w, 'job:swe');
  same('for another job its text is read again, and what you took out stays out', [w.job, has()], ['job:swe', ['web', 'rope,sail', 'pipeline,dbt']]);
  X.forget(w);
  same('"Leave out the posting" takes out what it brought, and nothing else', [w.job, has(), w.read, w.text], ['job:swe', ['web', 'rope', ''], null, '']);
  X.read(w, TEXT);
  same('another posting starts with all that it names, also what you took out of the one before', has(), ['ship,web', 'crane,rope,sail', 'pipeline,ci,dbt']);
  X.forget(w); X.tap(w, 'tools', 'rope'); X.tap(w, 'spec', 'web');
  same('and what you take back yourself is gone', has(), ['', '', '']);
  // The view for one more plan, when there is one already.
  const other = (job) => X.body(H.Ask.plan({ job: 'support', kind: 'tech', time: '1d' }), 0, X.empty({ job }), null, true);
  check('"Prepare for another interview" offers the focus and the posting too', buttons(other('job:support')).length > 4 && /Focus \(optional\)/.test(other('job:support')) && /data-paste/.test(other('')) && !/<details/.test(other('')));
}

// ---------------------------------------------------------------- the job, the posting and the round of a plan that is there already
// The start page opens with the choices of the plan (index.html?change=1), and "Save" puts them back into it.
{
  const box = {}, H = page(box), S = H.StudyPlan, card = H.CARDS.find((c) => c.job === 'support').id;
  H.draws('index.html');
  const X = H.HomePage, o = { mix: 'Mine', time: '1d', role: 'support' }, was = { name: 'Mine', job: 'support', kind: 'tech', spec: ['networking'], tools: ['aws'], post: ['dbt'], add: ['excel'], drop: ['dns'], pin: ['http'], also: [{ job: 'devops', kind: 'final' }] };
  S.saveMix(was);
  const p = X.ofPlan(o), kept = ['add', 'drop', 'pin', 'also'], put = (y) => { const z = X.saveIn(o, y), m = S.mixOf(z.mix); return Object.assign({ mix: z.mix, time: z.time, role: z.role }, m); }, rest = (m) => kept.map((f) => m[f]);
  same('the page has the choices of the plan', [p.job, p.kind, p.time, p.spec, p.tools, p.post], ['job:support', 'tech', '1d', ['networking'], ['aws'], ['dbt']]);
  const h = X.body(null, 0, p, null, false, o), text = h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  check('it says what it does, with the way back and one main button', /<h1>Change this plan<\/h1>/.test(h) && /class="back" href="plan\.html\?mix=Mine/.test(h) && (h.match(/btn big primary/g) || []).length === 1 && />Save<\/button>/.test(h) && !/Make my plan/.test(h), text.slice(0, 300));
  check('it has the round, the time left and the focus, and nothing for other plans', /data-field="kind"/.test(h) && /data-field="time"/.test(h) && /Focus \(optional\)/.test(h) && !/id="(going|find)"/.test(h));
  const same2 = put(X.ofPlan(o));
  same('saved without a change, the plan stays as it was', [same2.job, same2.spec, same2.tools, same2.post, rest(same2)], ['support', ['networking'], ['aws'], ['dbt'], rest(S.choices(was))]);
  // The topics that a posting brought once, without its text: one can go and come back, or all of them go.
  const post = () => X.focus(p).match(/data-focus="post"[^>]*aria-pressed="\w+"/g) || [];
  X.tap(p, 'post', 'dbt');
  same('a topic of its posting can go, and its button stays', [p.post, post().length, /data-forget/.test(X.focus(p))], [[], 1, true]);
  X.forget(p);
  same('the whole posting can go', [p.job, p.spec, p.tools, p.post, post().length, /data-forget/.test(X.focus(p))], ['job:support', ['networking'], ['aws'], [], 0, false]);
  Object.assign(p, X.ofPlan(o));
  X.pick(p, 'job:swe'); X.tap(p, 'tools', 'python'); p.kind = 'final'; p.time = '2d';
  const a = put(p);
  same('another job: the focus, the posting and your own changes stay', [a.mix, a.time, a.job, a.kind, a.spec, a.tools, a.post, rest(a)], ['Mine', '2d', 'swe', 'final', ['networking'], ['aws', 'python'].sort((x, y) => H.FOCUS.tools.findIndex((t) => t.id === x) - H.FOCUS.tools.findIndex((t) => t.id === y)), ['dbt'], rest(S.choices(was))]);
  X.pick(p, 'card:' + card);
  const b = put(p);
  same('an employer card in the place of the job', [b.card, b.job, b.tools.includes('python'), rest(b)], [card, 'support', true, rest(S.choices(was))]);
  X.pick(p, 'job:support'); X.read(p, 'Data Engineer\nYou build tables with Kafka.');
  const c = put(p);
  same('a posting can be added: it brings its job and its tools, and takes the place of the old posting', [c.job, c.card, c.tools.includes('kafka') && c.tools.includes('aws'), c.post.includes('dbt'), rest(c)], ['data-eng', '', true, false, rest(S.choices(was))]);
  X.forget(p);
  same('and taken out again', [put(p).job, put(p).tools.includes('kafka'), put(p).tools.includes('aws'), put(p).post], ['data-eng', false, true, []]);
  X.pick(p, 'none:');
  const d = put(p);
  same('without a job, the plan has only the focus and what you added', [d.job, d.kind, d.also.length, d.tools.includes('aws'), d.add], ['', '', 1, true, ['excel']]);
  p.job = '';
  const pick = X.job(p, 'change');
  check('the jobs to choose from have no plan of your own among them, but the way to a posting', !/data-job="mix:/.test(pick) && /data-job="none:"/.test(pick) && /data-paste/.test(pick), pick.slice(0, 400));
  // An own specialty is one of the choices.
  const own = S.saveOwn({ name: 'Cables', from: S.choices({ add: ['physical'] }) });
  S.saveMix({ name: 'With cables', job: 'support', kind: 'tech', spec: [own] });
  const w = X.ofPlan({ mix: 'With cables', time: '1d' }); X.pick(w, 'job:devops');
  same('a specialty of your own stays too', [w.spec, X.focus(w).includes('>Cables<'), (X.saveIn({ mix: 'With cables', time: '1d' }, w), S.mixOf('With cables').spec)], [[own], true, [own]]);
  // A plan with a name by itself follows its choices. A standard plan becomes the standard plan of the other job, or a plan of your own.
  S.saveMix({ name: 'Software support, Networking', auto: true, job: 'support', kind: 'tech', spec: ['networking'] });
  const n = X.ofPlan({ mix: 'Software support, Networking', time: '1d' }); X.pick(n, 'job:devops');
  same('the name follows', X.saveIn({ mix: 'Software support, Networking', time: '1d' }, n).mix, 'DevOps and SRE, Networking');
  const std = { job: 'support', kind: 'tech', time: '1d', role: 'support' }, q = X.ofPlan(std); X.pick(q, 'job:devops');
  const day = Date.now() + 3 * 864e5, time = (z) => (S.clockOf(z) || {}).t;
  S.setInterview(std, day); S.tick(std, 'am:ask', true);
  const other = X.saveIn(std, q);
  same('a standard plan becomes the one of the other job', other, { kind: 'tech', time: '1d', job: 'devops', role: 'devops' });
  same('and takes along what is kept for it, such as the time of the interview', [time(other), !!S.done(other, 'am:ask'), time(std)], [day, true, day]);
  S.setInterview(other, day + 1000); X.saveIn(std, q);
  same('but what the other plan has already stays', time(other), day + 1000);
  X.tap(q, 'tools', 'aws');
  const own2 = X.saveIn(std, q);
  same('with a focus, it is a plan of your own, with the time too', [own2.mix, time(own2)], ['DevOps and SRE, AWS', day]);
}

// ---------------------------------------------------------------- a card that is gone
// When a job is over, its card can go. A plan keeps the job of the card beside it, so it is still a plan for that job.
{
  const box = {}, H = page(box), S = H.StudyPlan, c = H.CARDS.find((x) => x.job === 'devops'), d = H.CARDS.find((x) => x.job === 'pm'), of = (o) => sets(H.Ask.plan(o));
  S.saveMix({ name: 'Mine', card: c.id, kind: 'tech', also: [{ card: d.id, kind: 'final' }] });
  const link = '?' + S.linkOf(S.mixOf('Mine'), '1d');
  H.CARDS.splice(0, H.CARDS.length);
  same('a plan whose cards are gone is a plan for their jobs', of({ mix: 'Mine', time: '1d' }), of({ choices: S.choices({ job: 'devops', kind: 'tech', also: [{ job: 'pm', kind: 'final' }] }), time: '1d' }));
  same('and a link to it too', of({ choices: S.ofLink(new URLSearchParams(link)).m, time: '1d' }), of({ mix: 'Mine', time: '1d' }));
}

// ---------------------------------------------------------------- the topics of a posting in "Edit topics"
{
  const box = {}, E = page(box); E.draws('edit.html');
  const X = E.EditPage, SE = E.StudyPlan, list = (y) => X.areas(y).map((a) => a.html()).join(''), plain = (h) => h.replace(/<\/?u>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
  SE.saveMix({ name: 'Pasted', job: 'support', kind: 'tech', post: ['dbt', 'linux-net'] });
  const e = X.start({ mix: 'Pasted', time: '1d', role: 'support' }), posted = () => [...X.sheet(e).matchAll(/data-focus="post" data-id="([^"]+)" aria-pressed="(\w+)"/g)].map((m) => m[1] + ' ' + m[2]);
  check('Edit topics says that a topic comes from the posting', / From the posting\. 2 questions, the first in set \d+\. /.test(plain(list(e))), (/dbt.{0,120}/.exec(plain(list(e))) || [])[0]);
  same('its topics are buttons there too', posted(), ['dbt true', 'linux-net true']);
  X.focus(e, 'post', 'dbt');
  same('a tap takes one out of the plan, and it stays in sight', [e.m.post, posted()], [['linux-net'], ['dbt false', 'linux-net true']]);
  X.undo(e);
  same('Undo brings it back', e.m.post, ['dbt', 'linux-net']);
  check('Back to the standard plan is offered', /data-standard/.test(X.end(e)));
  X.standard(e);
  same('and leaves the posting out', [e.m.post, /data-standard/.test(X.end(e))], [[], false]);
}

// ---------------------------------------------------------------- a link to a plan, and a copy of it
{
  const box = {}, H = page(box), S = H.StudyPlan, F = H.Focus, there = (link) => S.ofLink(new URLSearchParams(link));
  const spec = H.FOCUS.specialties.find((x) => 'aws-support' in x.jobs).id, tool = H.FOCUS.tools[0].id;
  const m = S.choices({ name: 'Monday, with Kim', job: 'aws-support', kind: 'final', spec: [spec], tools: [tool], post: ['dbt'], add: ['excel'], more: ['dns', 'network#dns'], norm: ['tls'], drop: ['hadoop', 'sec:dcc-mrp'], also: [{ job: 'data-eng', kind: 'tech' }, { card: H.CARDS[0].id, kind: 'test' }] });
  const link = S.linkOf(m, '4h'), back = there(link), plan = (x) => sets(H.Ask.plan({ choices: x, time: '4h' }));
  same('a link holds the interviews, the time left and the choices of topics', [back.time, S.choices(Object.assign({}, back.m, { name: m.name }))], ['4h', m]);
  same('so it makes the same plan', plan(back.m), plan(m));
  check('it does not hold the name', !/Monday|Kim/.test(link), link);
  check('and it is an address without blanks and other signs that a message would cut', /^[\w=&+%.*-]+$/.test(link), link);
  same('an address without a plan in it gives none', [there(''), there('job=support&kind=tech&time=1d'), there('share=2'), there('share=2&job=no-such-job'), there('share=2&card=no-such-card')], [null, null, null, null, null]);
  const odd = there('share=2&job=support&kind=nothing&time=9y&spec=no-such+' + spec + '&tools=__proto__&more=dns+no-such-topic+no-such%23question&drop=constructor&also=job:no-such:tech+card:none:tech+job:support:odd');
  same('what this site does not know is left out', [odd.time, odd.m.kind, odd.m.spec, odd.m.tools, odd.m.more, odd.m.drop, odd.m.also], ['1d', 'tech', [spec], [], ['dns'], [], [{ job: 'support', kind: 'tech' }]]);
  const name = F.make(back.m);
  same('opened twice, a link gives the same plan', [F.make(there(link).m), Object.keys(S.mixes()).length], [name, 1]);

  // A copy, for a second job with the same title.
  S.tick({ mix: name, time: '4h' }, 'l:network#dns', true);
  const one = F.copy({ mix: name, time: '4h', role: 'support' }), two = F.copy({ job: 'support', kind: 'tech', time: '1d', role: 'support' });
  same('a copy has the same choices under a name of its own', [one.mix, one.time, S.linkOf(S.mixOf(one.mix), '4h') === link], [name + ' 2', '4h', true]);
  same('and begins without the ticks of the first plan', [S.done({ mix: name }, 'l:network#dns') !== '', S.done(one, 'l:network#dns')], [true, '']);
  same('a standard plan can be copied too', [two.mix, sets(H.Ask.plan(two))], ['Software support, technical round', sets(H.Ask.plan({ job: 'support', kind: 'tech', time: '1d' }))]);
  const after = F.save(one, H.Ask.change(S.mixOf(one.mix), 'dns', 'off'));
  same('a change to the copy leaves the first plan alone', [S.mixOf(after.mix).drop.includes('dns'), S.mixOf(name).drop.includes('dns')], [true, false]);
}

// ---------------------------------------------------------------- your own specialties
// The choices of a plan under a name, to use in any other plan. The entries are made up, so the test stays right when the data changes.
{
  const make = (id, name, up, more) => Object.assign({ id, name, find: id, jobs: { support: 9, swe: 9 }, up, own: up, source: 'test' }, more);
  const box = {}, H = page(box), S = H.StudyPlan, F = H.Focus, B = H.Ask, one = (m, t) => { const p = B.plan({ choices: S.choices(m), time: t || '1d' }); return [p.enough].concat(sets(p)); };
  H.FOCUS = { FEW: 5, basics: { support: { topics: 'method', source: 'test' } }, specialties: [make('ship', 'Shipping', 'docker pipeline'), make('web', 'Web', 'http browser')],
    tools: [make('aws', 'AWS', 'aws-core iam', { group: 'cloud' }), make('azure', 'Azure', 'azure', { group: 'cloud' }), make('git', 'Git', 'git')] };
  const mine = { spec: ['ship'], tools: ['azure'], more: ['dns', 'aws-core'], add: ['excel'], drop: ['sql', 'network#p-ping'], norm: ['http'] }, plan = Object.assign({ job: 'support', kind: 'tech' }, mine);
  const id = S.saveOwn({ name: 'Shipping with Azure', from: S.choices(plan) }), use = (more) => Object.assign({ job: 'support', kind: 'tech', spec: [id] }, more);
  same('it holds the focus and the changes of topics, and nothing of the interview or the posting', (({ name, spec, tools, add, more, norm, drop, job, kind, post }) => [name, spec, tools, add, more, norm, drop, job, kind, post])(S.owns()[0]), ['Shipping with Azure', ['ship'], ['azure'], ['excel'], ['dns', 'aws-core'], ['http'], ['sql', 'network#p-ping'], undefined, undefined, undefined]);
  same('used in a plan for the same interview, it gives the same plan', one(use()), one(plan));
  check('and works for another job', JSON.stringify(one({ job: 'swe', kind: 'tech', spec: [id] })) !== JSON.stringify(one({ job: 'swe', kind: 'tech' })));
  const level = (m, t) => (S.levels(S.choices(m)).of[t] || { level: 'normal' }).level;
  same('what the plan says itself counts more', [level(use(), 'sql'), level(use({ norm: ['sql'] }), 'sql'), level(use({ drop: ['dns'] }), 'dns')], ['off', 'normal', 'off']);
  same('so does a tool that is chosen beside it, and a posting', [level(use(), 'iam'), level(use({ tools: ['aws'] }), 'iam'), level(use({ tools: ['aws'] }), 'azure'), level(use({ post: ['sql'] }), 'sql')], ['extra', 'more', 'more', 'normal']);
  // A tool that brings one question of a topic brings it also when an own specialty turns the topic off. Your own Off counts more than the tool.
  H.FOCUS.tools.push(make('ping', 'Ping', 'linux#vmstat')); const load = B.topicOf('linux#vmstat'), noLoad = S.saveOwn({ name: 'No load', from: S.choices({ drop: [load] }) }), of = (more) => sets(B.plan({ choices: S.choices(Object.assign({ job: 'support', kind: 'tech', spec: [noLoad] }, more)), time: 'all' })).join(' ').split(' ').filter((r) => B.topicOf(r) === load);
  same('a tool brings its question back into a topic that an own specialty turned off, and nothing else of it', [of({}), of({ tools: ['ping'] }), of({ tools: ['ping'], drop: [load] })], [[], ['linux#vmstat'], []]);
  H.FOCUS.tools.pop();
  S.saveMix({ name: 'Off', job: 'support', kind: 'tech', spec: [noLoad], tools: ['aws'], post: [load] });
  const put = one(S.mixOf('Off'));
  same('what an own specialty turned off, and the posting asks for, is there after a link too', one(S.ofLink(new URLSearchParams(S.linkOf(S.mixOf('Off'), '1d'))).m), put);
  S.dropOwn(noLoad);
  same('and after the own specialty was deleted', [one(S.mixOf('Off')), S.mixOf('Off').drop], [put, []]);
  S.dropMix('Off');
  // On the page it is one more specialty, for every job.
  const names = (m) => [...F.rows(S.choices(m)).matchAll(/data-focus="spec" data-id="([^"]+)"/g)].map((x) => x[1]);
  same('it is a button after the built-in specialties, for every job', [names({ job: 'support' }), names({ job: 'gtm' })], [['ship', 'web', id], [id]]);
  check('a job that has nothing but an own one has the way to all tools too', /data-focus="more"/.test(F.rows(S.choices({ job: 'gtm' }))) && (F.rows(S.choices({ job: 'support' })).match(/data-focus="more"/g) || []).length < 2);
  same('a plan with it has its name', F.name(S.choices(use())), 'Software support, Shipping with Azure');
  check('the line says what it does', /^Adds .*Excel.* Leaves out SQL\./.test(F.line(S.choices(use()), '2d')), F.line(S.choices(use()), '2d'));
  check('and no line says that it has few reports', F.few(S.choices(use())).length === 0);

  // Changing it changes every plan that has it. The built-in ones never change.
  const before = JSON.stringify(H.FOCUS);
  S.saveMix(Object.assign({ name: 'Monday' }, use({ more: ['tls'] })));
  const was = one(S.mixOf('Monday'));
  same('saved again under its name, it is replaced', [S.saveOwn({ name: 'Shipping with Azure', from: S.choices({ spec: ['web'], drop: ['linux-net'] }) }) === id, S.owns().length, S.owns()[0].spec], [true, 1, ['web']]);
  check('and a plan that has it follows', JSON.stringify(one(S.mixOf('Monday'))) !== JSON.stringify(was));
  S.saveOwn({ name: 'Wide', from: S.choices({ spec: [id, 'ship'], tools: ['git'], more: ['tls'] }) });
  same('one that is made from another one holds its choices, not its name', (({ spec, tools, more, drop }) => [spec, tools, more, drop])(S.owns()[1]), [['ship', 'web'], ['git'], ['tls'], ['linux-net']]);
  S.nameOwn(id, 'Mine');
  same('it can get another name', S.owns().map((x) => x.name), ['Mine', 'Wide']);
  // A link opens on a device that does not know it.
  const link = S.ofLink(new URLSearchParams(S.linkOf(S.mixOf('Monday'), '1d')));
  same('a link holds what is in it', [link.m.spec, link.m.drop, link.m.more, one(link.m)], [['web'], ['linux-net'], ['tls'], one(S.mixOf('Monday'))]);
  const had = one(S.mixOf('Monday'));
  S.dropOwn(id);
  same('deleted, it is gone, and a plan that had it keeps its choices', [S.owns().map((x) => x.name), S.mixOf('Monday').spec, one(S.mixOf('Monday'))], [['Wide'], ['web'], had]);
  same('a plan with one that this device does not know works without it', one({ job: 'support', kind: 'tech', spec: ['own-gone'] }), one({ job: 'support', kind: 'tech' }));
  check('the built-in specialties stay as they are', JSON.stringify(H.FOCUS) === before);
  for (let i = 0; i < 40; i++) S.saveOwn({ name: 'Number ' + i, from: S.choices({ tools: ['git'] }) });
  same('many saved at once are all there', S.owns().length, 41);
}

// ---------------------------------------------------------------- single questions
// Ask.questions(o, id): the questions of a topic, each with its level. Ask.change takes the name of a question as it takes a topic.
{
  const plain = SP.choices({ job: 'support', kind: 'tech' }), T = 'http', core = A.topic(T).core, q = core[1], name = A.nameIn(q), rows = (m, id) => A.questions({ choices: m, time: 'all' }, id || T), of = (m, ref) => rows(m, A.topicOf(ref)).find((x) => x.ref === ref);
  const has = (m, ref) => sets(make(m, 'all')).join(' ').split(' ').includes(ref), set = (m, ref) => make(m, 'all').sets.findIndex((s) => s.refs.includes(ref)) + 1, saved = JSON.stringify(plain);
  same('a topic has its questions, each with its level and its set', [rows(plain).map((x) => x.ref), of(plain, q).level, of(plain, q).set === set(plain, q), of(plain, q).name], [core.concat(A.topic(T).extra), 'normal', true, name]);
  const off = A.change(plain, name, 'off');
  same('one of them off: only that one is out', [off.drop, has(off, q), core.filter((r) => r !== q).every((r) => has(off, r)), of(off, q).level, of(off, core[0]).level], [[name], false, true, 'off', 'normal']);
  same('and on again, nothing is left of it', JSON.stringify(A.change(off, name, 'normal')), saved);
  const more = A.change(plain, core[core.length - 1] === q ? name : A.nameIn(core[core.length - 1]), 'more'), up = core[core.length - 1];
  check('one on More comes earlier, and the others stay', set(more, up) < set(plain, up) && more.more.length === 1, [set(more, up), set(plain, up)].join(' '));
  const allOff = A.change(plain, T, 'off'), back = A.change(allOff, name, 'normal');
  same('of a topic that is off, one question can come back alone', [has(back, q), core.filter((r) => r !== q).some((r) => has(back, r)), of(back, q).level, of(back, core[0]).level], [true, false, 'normal', 'off']);
  const allMore = A.change(plain, T, 'more'), calm = A.change(allMore, name, 'normal');
  same('of a topic on More, one question can stay where it was', [of(allMore, q).level, of(calm, q).level, set(calm, q) > set(allMore, q)], ['more', 'normal', true]);
  const T2 = 'excel', q2 = A.topic(T2).core[0], one = A.change(plain, A.nameIn(q2), 'normal');
  same('a question that the plan does not have can be added alone', [rows(plain, T2).map((x) => x.level).join(''), one.add, has(one, q2), rows(one, T2).filter((x) => x.level).length], ['', [A.nameIn(q2)], true, 1]);
  same('and taken out again', JSON.stringify(A.change(one, A.nameIn(q2), 'off')), saved);
}

// What is turned off also stays out of Repeat and of "What I missed" of that plan. In another plan, and in Everything, it still comes.
{
  const w = page({}), AX = w.Ask, S = w.StudyPlan, ref = 'network#dns', o = (mix) => ({ mix, time: '1d', role: 'support' }), later = Date.now() + 15 * 6e4;
  const save = (name, drop) => S.saveMix(Object.assign(S.choices({ job: 'aws-support', kind: 'tech', drop }), { name }));
  save('All of it', []); save('Without one question', [AX.nameIn(ref)]); save('Without the topic', ['dns']);
  AX.rate(ref, 'missed');
  const comes = (plan) => [AX.due(later, plan), AX.missed(plan)].map((l) => l.includes(ref));
  same('a missed question that is turned off is not repeated in that plan', ['All of it', 'Without one question', 'Without the topic'].map((n) => comes(o(n))), [[true, true], [false, false], [false, false]]);
  same('but it still is where no plan is meant', comes(), [true, true]);
  check('and the rest of its topic belongs to the plan', AX.within(o('Without one question')).topic('dns') && AX.topic('dns').core.filter((r) => r !== ref).every(AX.within(o('Without one question')).has));
}

// ---------------------------------------------------------------- one topic in "Edit topics"
{
  const box = {}, E = page(box); E.draws('edit.html');
  const X = E.EditPage, AX = E.Ask, SX = E.StudyPlan, e = X.start({ job: 'support', kind: 'tech', time: 'all', role: 'support' }), g = E.StudyMap.groupOf('http').id, html = () => X.areas(e).find((a) => a.id === g).html();
  const plain = (h) => h.replace(/<\/(p|h\d|b|small|button|li|span)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&#39;|&quot;/g, "'").replace(/\s+/g, ' ').trim(), saved = () => { const m = e.o.mix ? SX.mixOf(e.o.mix) : null; return m && Object.fromEntries(['add', 'more', 'norm', 'drop', 'pin', 'move'].filter((f) => m[f].length).map((f) => [f, m[f]])); };
  const core = AX.topic('http').core, all = core.concat(AX.topic('http').extra), q = AX.nameIn(core[1]), row = (name) => { const h = html(), i = h.indexOf('<li data-q="' + name + '"'); return i < 0 ? '' : h.slice(i, h.indexOf('</li>', i)); }, on = (id) => (new RegExp('data-set="' + id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '" data-level="(\\w+)" aria-pressed="true"').exec(html()) || [])[1] || '';
  check('the name of a topic is a button that opens it', /<button type="button" class="t" data-topic="http">/.test(html()) && !/data-q=/.test(html()));
  X.open(e, 'http');
  check('then the topic stands there alone, with a way back to the others', /data-topic=""/.test(html()) && !/data-topic="\w/.test(html()) && (html().match(/data-set="http"/g) || []).length === 3, plain(html()).slice(0, 200));
  same('with all its questions, in their order', [...html().matchAll(/<li data-q="([^"]+)"/g)].map((x) => x[1]), all.map(AX.nameIn));
  check('each has the same three choices, and says where it is', (row(q).match(/data-level/g) || []).length === 3 && on(q) === 'normal' && /^.+ In set \d+\. More Normal Off$/.test(plain(row(q))), plain(row(q)));
  same('looking changes nothing', [e.o.mix || '', e.was.length], ['', 0]);
  X.set(e, q, 'off');
  same('one tap turns a single question off', [saved(), on(q), on('http'), AX.plan(e.o).sets.some((s) => s.refs.includes(core[1]))], [{ drop: [q] }, 'off', 'normal', false]);
  check('and the bar says it in words, without the whole question', /^Off: one question on HTTP\. /.test(e.say), e.say);
  X.set(e, q, 'more');
  check('More brings a single question forward', on(q) === 'more' && /^More: one question on HTTP\. It is in set 1\.$/.test(e.say), e.say);
  X.undo(e); X.undo(e);
  X.set(e, 'http', 'off');
  X.set(e, q, 'normal');
  check('of a topic that is off, one question can come back alone', on('http') === 'off' && on(q) === 'normal' && AX.plan(e.o).sets.flatMap((s) => s.refs).filter((r) => AX.topicOf(r) === 'http').join() === core[1], JSON.stringify(saved()));
  X.undo(e); X.undo(e);

  // Its place in the plan.
  const place = () => plain((/<span class="pick place"[\s\S]*?<\/span>/.exec(html()) || [''])[0]), set = (id) => X.topicIn(e, id).set, was = set('http');
  same('it can move, or be the first one', place(), 'Earlier Later Pin first');
  X.move(e, 'http', 'later');
  check('one tap moves the topic one set later', set('http') > was && new RegExp('^Later: HTTP\\. \\d+ questions?, the first in set ' + set('http') + '\\.$').test(e.say), was + ' ' + set('http') + ' ' + e.say);
  X.move(e, 'http', 'pin');
  check('pinned, it is in the first set, and the button says so', set('http') === 1 && /data-move="unpin"[^>]* aria-pressed="true"/.test(html()) && saved().pin.join() === 'http', JSON.stringify(saved()));
  X.move(e, 'http', 'earlier');
  same('when it cannot go further, the bar says so and nothing is saved', [e.say, saved().pin], ["HTTP can't come earlier.", ['http']]);
  X.set(e, 'http', 'off');
  check('a topic that is off has no place', place() === '');
  X.undo(e);
  check('a topic with a question in the plan can come later', /data-move="later">/.test(html()));
  {
    // A topic of which one question has no room: without the others, there is nothing left that could come later.
    const o = { job: 'aws-support', kind: 'tech', time: '1d', role: 'support' }, e2 = X.start(o), t = AX.topics(o).find((x) => x.level === 'normal' && x.n && AX.questions(o, x.id).some((y) => !y.set)).id, h2 = () => X.areas(e2).find((a) => a.id === E.StudyMap.groupOf(t).id).html();
    X.open(e2, t); AX.questions(o, t).filter((y) => y.set).forEach((y) => X.set(e2, y.name, 'off'));
    check('without a question in the sets that are enough, it cannot come later', X.topicIn(e2, t).level === 'normal' && !X.topicIn(e2, t).n && /data-move="later" disabled/.test(h2()) && !/data-move="(earlier|pin)" disabled/.test(h2()), t + ' ' + JSON.stringify(X.topicIn(e2, t)));
    while (e2.was.length) X.undo(e2);
    same('taken back, the plan is the standard one again', e2.o, o);
  }
  const h2 = html(); X.open(e, '');
  check('the way back shows all topics of the area again', /data-topic="http"/.test(html()) && !/data-q=/.test(html()) && html() !== h2);

  // A topic that the plan does not have can be opened too, before it is added.
  const f = E.StudyMap.groupOf('excel').id; e.every = true; X.open(e, 'excel');
  const other = X.areas(e).find((a) => a.id === f).html(), one = AX.nameIn(AX.topic('excel').core[0]);
  check('of another topic, the whole or one question can be added', other.includes('data-add="excel"') && other.includes('data-add="' + one + '"') && !/data-level/.test(other), plain(other).slice(0, 200));
  X.set(e, one, 'normal');
  X.undo(e); X.open(e, ''); X.set(e, q, 'off');
  const small = (id) => { const h = X.areas(e).map((a) => a.html()).join(''), i = h.indexOf('<li data-t="' + id + '"'); return plain(/<small>(.*?)<\/small>/.exec(h.slice(i))[1]); };
  check('the list says how many of its questions are off', /^From the job\. \d+ questions?, the first in set \d+\. 1 turned off\.$/.test(small('http')) && !/turned off/.test(small('dns')), small('http'));
  check('each topic says how many questions it has, also one that the plan does not have', / \d+ questions?\.$/.test(small('excel')), small('excel'));
  X.undo(e); X.set(e, one, 'normal');
  check('one question alone', saved().add.join() === one && /^Added: one question on Excel\. It is in set \d+\.$/.test(e.say), e.say);
  check('the words are the ones of the site', !/\b(mix|mixes|subjects?|guides?|sections?|lessons?|exercises?|scenarios?|undefined|null|NaN)\b/i.test(plain(X.areas(e).map((a) => a.html()).join(' '))), '');
}

// ---------------------------------------------------------------- the focus and your own specialties in "Edit topics"
{
  const make = (id, name, up, more) => Object.assign({ id, name, find: id, jobs: { support: 9, swe: 9 }, up, own: up, source: 'test' }, more);
  const box = {}, H = page(box); H.draws('edit.html');
  H.FOCUS = { FEW: 5, basics: {}, specialties: [make('ship', 'Shipping', 'docker pipeline'), make('web', 'Web', 'http browser')], tools: [make('aws', 'AWS', 'aws-core iam', { group: 'cloud' }), make('azure', 'Azure', 'azure', { group: 'cloud' })] };
  const X = H.EditPage, S = H.StudyPlan, std = { job: 'support', kind: 'tech', time: '1d', role: 'support' }, e = X.start(std), before = JSON.stringify(H.FOCUS);
  const plain = (h) => h.replace(/<\/(p|h\d|b|small|button|li|span|label)>/g, ' ').replace(/<[^>]+>/g, '').replace(/&#39;|&quot;/g, "'").replace(/\s+/g, ' ').trim(), part = () => plain((/<section id="focusPart"[\s\S]*?<\/section>/.exec(X.body(e)) || [''])[0]);
  const chosen = () => [...X.sheet(e).matchAll(/data-focus="(?:spec|tools)" data-id="([^"]+)" aria-pressed="true"[^>]*>([^<]+)/g)].map((x) => x[2]), mine = () => { const h = X.sheet(e), i = h.indexOf('<section id="mine"'); return h.slice(i); }, field = (h) => (/<input[^>]* value="([^"]*)"/.exec(h) || [])[1];
  same('on the page, the focus is one line with a button', [part(), /data-focus=/.test(X.body(e))], ['Focus None. Choose', false]);
  check('the button opens the specialties and the tools', /data-choose/.test(X.body(e)) && ['Shipping', 'Web', 'AWS', 'Azure'].every((n) => X.sheet(e).includes('>' + n + '<')));
  check('without a choice there is nothing to save, and it says how to get there', !/data-own=/.test(mine()) && /^My own specialties Choose something, or change a topic\. Then you can save it here as a specialty of your own\.$/.test(plain(mine())), plain(mine()));
  X.focus(e, 'spec', 'ship'); X.focus(e, 'tools', 'azure'); X.set(e, 'dns', 'more');
  same('the line names what is chosen', part(), 'Focus Shipping, Azure Change');
  check('now it can be saved, and a name is there already', field(mine()) === 'Shipping with Azure' && /data-own="save"/.test(mine()) && /<form data-form="save"/.test(mine()), plain(mine()));
  X.own(e, 'save', '', 'Monday kind');
  same('saved, it is a specialty for any plan', [S.owns().map((x) => [x.name, x.spec, x.tools, x.more]), chosen(), e.say], [[['Monday kind', ['ship'], ['azure'], ['dns']]], ['Shipping', 'Azure'], 'Saved: Monday kind. You can pick it in any plan.']);
  const id = S.owns()[0].id, row = () => { const h = mine(), i = h.indexOf('<li data-mine="' + id + '"'); return h.slice(i, h.indexOf('</li>', i)); };
  check('it is a button after the built-in ones, and stands in the list with what it holds', X.sheet(e).includes('data-id="' + id + '"') && /^Monday kind Shipping, Azure, and 1 changed topic\. In no plan yet\. Rename Delete$/.test(plain(row())), plain(row()));
  same('the same choices are not offered for saving twice', /data-own="save"/.test(mine()), false);

  // In another plan.
  const f = X.start({ job: 'swe', kind: 'tech', time: '1d', role: 'swe' });
  X.focus(f, 'spec', id);
  same('another job takes it with one tap', [f.m.spec, f.o.mix, X.topicIn(f, 'dns').level], [[id], 'Software engineer, Monday kind', 'more']);
  check('and says where a topic comes from', /From your focus: Monday kind/.test(plain(X.areas(f).map((a) => a.html()).join(' '))));
  check('the list says how many plans have it', /In 1 plan\./.test(plain(X.sheet(f))), plain(X.sheet(f)).slice(-160));

  // Another name, other choices, and away with it.
  X.own(e, 'name', id);
  check('Rename puts a field in its place', field(row()) === 'Monday kind' && /<form data-form="rename"/.test(row()) && /data-own="stop"/.test(row()), plain(row()));
  X.own(e, 'rename', id, '  Freight  ');
  same('and Save gives it the new name', [S.owns()[0].name, e.say, /<form data-form="rename"/.test(mine())], ['Freight', 'Its name is Freight now.', false]);
  X.set(e, 'sql', 'off');
  X.own(e, 'save', '', 'Freight');
  check('under a name that is there already, it asks first', S.owns()[0].drop.length === 0 && /There is one with this name already\. 1 plan has it, and changes with it\./.test(plain(mine())) && /data-own="replace"/.test(mine()), plain(mine()));
  X.own(e, 'stop');
  check('Keep it leaves everything as it was', S.owns()[0].drop.length === 0 && !/data-own="replace"/.test(mine()));
  X.own(e, 'save', '', 'Freight'); X.own(e, 'replace');
  same('Replace it changes the specialty, and the plans that have it', [S.owns().length, S.owns()[0].drop, e.say, H.Ask.plan(f.o).sets.some((s) => s.refs.some((r) => H.Ask.topicOf(r) === 'sql'))], [1, ['sql'], 'Changed: Freight. 1 plan has it.', false]);
  X.own(e, 'save', '', '   ');
  same('without a name, nothing is saved', [S.owns().length, e.say], [1, 'Give it a name first.']);
  const g = X.start(f.o), sets0 = H.Ask.plan(g.o).sets.map((s) => s.refs.join(' ')).join('|');
  X.set(g, 'git', 'more'); X.own(g, 'ask', id);
  const asks = X.sheet(g).slice(X.sheet(g).indexOf('<section id="mine"'));
  check('Delete asks first, and says what happens to the plans', S.owns().length === 1 && /Delete Freight\? 1 plan has it\. It keeps the choices\. Delete Keep/.test(plain(asks)) && /data-own="drop"/.test(asks), plain(asks));
  X.own(g, 'drop', id);
  same('deleted, it is gone from the page', [S.owns().length, X.sheet(g).includes(id), g.say], [0, false, 'Deleted: Freight.']);
  X.undo(g);
  same('and Undo of an earlier tap does not lose what it held', H.Ask.plan(g.o).sets.map((s) => s.refs.join(' ')).join('|') === sets0, true);
  check('the built-in ones stay as they are, and have no Rename and no Delete', JSON.stringify(H.FOCUS) === before && !/data-own="(name|ask)"/.test(X.sheet(X.start(std))));
  check('a name cannot bring code into the page', (() => { X.own(e, 'save', '', '<img src=x>'); return !/<img/.test(X.sheet(e) + X.body(e) + X.dock(e)); })());

  // A job without specialties and tools can take those of the others.
  const c = X.start({ job: 'calls', kind: 'recruiter', time: '1d', role: 'support' });
  check('a job without entries of its own has the way to all of them', /data-focus="more"/.test(X.sheet(c)) && /Choose/.test(X.body(c)) && (S.dropOwn(S.owns()[0].id), /id="focusFind"/.test(X.sheet(c))));
  check('the words are the ones of the site', !/\b(mix|mixes|subjects?|guides?|sections?|lessons?|exercises?|scenarios?|undefined|null|NaN)\b/i.test(plain(X.sheet(e) + X.sheet(g) + asks)), '');
}

// ---------------------------------------------------------------- a plan without a job, and an empty plan
{
  const make = (id, name, up, jobs) => ({ id, name, find: id, jobs: Object.fromEntries(jobs.split(' ').map((j) => [j, 9])), up, own: '', source: 'test' });
  const box = {}, H = page(box); H.draws('index.html');
  H.FOCUS = { FEW: 5, basics: {}, specialties: [make('ship', 'Shipping', 'docker', 'devops'), make('data', 'Tables', 'sql db-slow', 'support data-eng devops'), make('web', 'Web', 'http', 'support swe')], tools: [make('git', 'Git', 'git', 'swe'), make('aws', 'AWS', 'aws-core iam', 'support')] };
  const X = H.HomePage, S = H.StudyPlan, B = H.Ask, plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim(), names = (p) => [...X.focus(p).matchAll(/data-focus="(?:spec|tools)" data-id="([^"]+)"/g)].map((x) => x[1]), topics = (o) => [...new Set(B.plan(o).sets.flatMap((s) => s.refs).map(B.topicOf))].sort();
  same('an empty plan is one tap away, after "No job yet"', [X.offers().slice(-2), X.nameOf('none:'), X.hasRound('none:'), X.offers('also').some((v) => /^(new|none):/.test(v))], [['new:', 'none:'], { name: 'Empty plan', sub: 'Only what you add' }, false, false]);
  const p = X.empty({ job: 'none:' }), q = X.empty({ job: 'new:', kind: 'final' });
  same('both offer every specialty and tool, first the specialties that most jobs have', [names(p), names(q)], [['data', 'web', 'ship', 'git', 'aws'], ['data', 'web', 'ship', 'git', 'aws']]);
  X.tap(p, 'spec', 'data'); X.tap(p, 'tools', 'git'); X.tap(q, 'tools', 'aws');
  check('one line says what comes in', /^Adds .*SQL.*Git/.test(plain(X.result(p))), plain(X.result(p)));
  const made = X.planOf(p), round = X.planOf(q), bare = X.planOf(X.empty({ job: 'none:' }));
  same('the empty plan has what was chosen and nothing else', [made.mix, topics(made), S.mixOf(made.mix).kind, S.mixOf(made.mix).job], ['Tables, Git', ['db-slow', 'git', 'sql'], '', '']);
  check('a round without a job has its questions, and those of the focus', round.mix === 'AWS, final loop' && ['iam', 'stories'].every((t) => topics(round).includes(t)) && S.mixOf(round.mix).kind === 'final', round.mix + ' ' + topics(round));
  same('without a choice, it is empty, ready to be filled', [bare.mix, B.plan(bare).sets.length], ['My plan', 0]);
  // In "Edit topics", a plan that was empty keeps the list of all areas while it is filled, so none moves away.
  H.draws('edit.html');
  const E = H.EditPage, e = E.start({ mix: 'My plan', time: '1d', role: 'support' }), ids = () => E.areas(e).map((a) => a.id), all = H.SUBJECTS.map((g) => g.id), buttons = () => plain(E.end(e));
  same('an empty plan lists all areas', [ids(), buttons()], [all, '']);
  E.area(e, all[3], true); E.area(e, all[1], true);
  same('also after the first ones are on', ids(), all);
  check('there is no standard plan to go back to, so it can be emptied again', /empty/i.test(buttons()) && !/standard/i.test(buttons()), buttons());
  E.standard(e);
  same('with one tap', [e.p.sets.length, /empty again/.test(e.say), ids()], [0, true, all]);
  E.undo(e);
  same('opened again later, it lists its own areas', E.areas(E.start({ mix: 'My plan', time: '1d', role: 'support' })).map((a) => a.id).sort(), [all[1], all[3]].sort());
  // The page for a second interview has no focus and no empty plan.
  check('a second interview offers neither', !/data-job="(new|none):"/.test(X.picker(X.empty({}), 'also')));
  // The same posting, without a job that the site knows.
  H.SKILLS = { skip: /benefits/i, topics: [['Pipelines', /\bpipelines?\b/i, 'pipeline ci']], none: '', noneBy: [] };
  X.read(q, 'Harbor Captain\nYou know aws and pipelines.', 'new:');
  same('a posting without a known job can go with it', [q.job, q.tools, q.post, X.planOf(q).mix], ['new:', ['aws'], ['pipeline', 'ci'], 'AWS, final loop 2']);
}

// ---------------------------------------------------------------- another name for a plan
// Everything that is saved for a plan has its name. A plan gets another one from its owner, or by itself with another focus.
{
  const box = {}, H = page(box), S = H.StudyPlan, F = H.Focus, state = () => H.Prep.load(), o = { mix: 'Monday & Kim', time: '1d', role: 'support' }, at = 'mix=' + encodeURIComponent(o.mix), far = 'mix=' + encodeURIComponent('Monday & Kim 2');
  S.saveMix({ name: o.mix, job: 'support', kind: 'tech' }); S.saveMix({ name: 'Monday & Kim 2', job: 'swe', kind: 'tech' });
  S.remember(o); S.tick(o, 'l:network#dns', true);
  H.Prep.setHome('plan.html?' + at + '&time=1d', 'My plan: ' + o.mix, {});
  H.Prep.update((s) => {
    s.planRecent = [{ mix: o.mix, time: '1d' }, { mix: 'Monday & Kim 2', time: '1d' }];
    s.runPlan = { r1: 'mix:' + o.mix, r2: 'job:support:tech', r3: 'mix:Monday & Kim 2' };
    s.flows = { a: { t: 1, done: {}, set: { o: { mix: o.mix, time: '1d' }, plan: 'mix:' + o.mix, num: 1, key: 'k' }, steps: [{ name: 'Read', href: 'learn.html?set=1&' + at + '&time=1d&flow=a-0' }, { name: 'Quiz', href: 'quiz.html?count=5&time=1d&' + at }] },
      b: { t: 2, done: {}, steps: [{ name: 'Mock', href: 'mock.html?n=5&' + far + '&time=1d&flow=b-0' }] } };
  });
  const had = JSON.stringify(state());
  const now = F.rename(o, 'Tuesday'), text = JSON.stringify(state());
  check('nothing that is saved has the old name any more', !text.replace(/Monday & Kim 2|Monday%20%26%20Kim%202/g, '').match(/Monday/), (/.{80}Monday(?! & Kim 2|%20%26%20Kim%202).{40}/.exec(text) || [])[0]);
  same('a practice that was begun belongs to the plan with its new name', [state().flows.a.set.plan, state().flows.a.set.o.mix, state().flows.a.steps.map((x) => x.href)], ['mix:Tuesday', 'Tuesday', ['learn.html?set=1&mix=Tuesday&time=1d&flow=a-0', 'quiz.html?count=5&time=1d&mix=Tuesday']]);
  same('the plan with a longer name keeps what is its own', [state().runPlan.r3, state().flows.b.steps[0].href, state().planRecent[1].mix], ['mix:Monday & Kim 2', 'mock.html?n=5&' + far + '&time=1d&flow=b-0', 'Monday & Kim 2']);
  F.rename(now, o.mix);
  const sorted = (x) => JSON.stringify(x, (k, v) => (v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort()) : v));
  same('named back, everything is as it was', sorted(Object.assign(state(), { mixes: 0 })), sorted(Object.assign(JSON.parse(had), { mixes: 0 })));
}

// ---------------------------------------------------------------- the order, changed by hand
// Ask.move(m, id, how): how is earlier, later, pin or unpin. id: a topic, or the name of a question for the set that it is in.
{
  const plain = SP.choices({ job: 'support', kind: 'tech' }), all = (m) => make(m, 'all'), first = (m, id) => A.topics({ choices: m, time: 'all' }).filter((t) => t.id === id)[0].set, flat = (m) => sets(all(m)).join(' ').split(' ');
  const bare = all(plain), late = A.topics({ choices: plain, time: 'all' }).filter((t) => t.set === 5)[0].id, saved = JSON.stringify(plain);
  const up = A.move(plain, late, 'earlier'), up2 = A.move(up, late, 'earlier'), down = A.move(plain, late, 'later');
  check('a topic moves one set earlier with each tap', first(up, late) < 5 && first(up, late) >= 3 && first(up2, late) < first(up, late), [first(up, late), first(up2, late)].join(' '));
  check('or later', first(down, late) > 5 && first(down, late) <= 7, first(down, late));
  check('no question is lost, and none comes twice', [up, up2, down, A.move(plain, late, 'pin')].every((m) => flat(m).length === flat(plain).length && new Set(flat(m)).size === flat(m).length));
  same('two taps leave one note, not two', [up.move.length, up2.move.length], [1, 1]);
  const pin = A.move(plain, 'dbt', 'pin'), pinned = all(pin);
  check('a pinned topic is in the first set, with two questions', pinned.sets[0].refs.filter((r) => A.topicOf(r) === 'dbt').length === 2, sets(pinned)[0]);
  same('and stays first in a plan of one hour', make(pin, '1h').sets[0].refs, pinned.sets[0].refs);
  same('unpinned, nothing of it is left', JSON.stringify(A.move(A.move(plain, late, 'pin'), late, 'unpin')), saved);
  same('the choices before a move stay as they were', JSON.stringify(plain), saved);
  // One tap is one set, also for a topic that waits behind its place in the order, and for one with many questions in a row.
  const step = (job, id, how) => { const m = SP.choices({ job, kind: 'tech' }), x = A.move(m, id, how); return first(x, id) - first(m, id); };
  same('one tap is one set', [step('aws-support', 'linux-in', 'earlier'), step('gtm', 'sql', 'earlier'), step('it-gov', 'stories', 'later'), step('bizops', 'hire-leaving', 'earlier'), step('solutions', 'tcp', 'later'), step('logistics', 'sql', 'later')], [-1, -1, 1, -1, 1, 1]);
  // Back is one set at a time as well, not at once to where it came from.
  const far = A.topics({ choices: plain, time: 'all' }).filter((t) => t.set === 9)[0].id, taps = (m, id, l) => l.reduce((x, how) => A.move(x, id, how), m), three = taps(plain, far, ['earlier', 'earlier', 'earlier']);
  check('after three taps on Earlier, Later is one set later', first(three, far) < first(taps(plain, far, ['earlier', 'earlier']), far) && first(A.move(three, far, 'later'), far) === first(three, far) + 1, [three, A.move(three, far, 'later')].map((m) => first(m, far) + ' ' + m.move));
  same('and three times Later leaves nothing of it', JSON.stringify(taps(three, far, ['later', 'later', 'later'])), saved);

  // The owner's changes count most, whatever is chosen or taken away after them.
  const cloud = SP.choices({ job: 'aws-support', kind: 'tech' }), but = (m, o) => SP.choices(Object.assign({}, m, o)), level = (m, id) => SP.levelOf(SP.levels(m), '', id), orders = (id, how) => [but(A.move(cloud, id, how), { tools: ['aws'] }), A.move(but(cloud, { tools: ['aws'] }), id, how)];
  const pins = orders('azure', 'pin'), moves = orders('azure', 'earlier');
  same('without a change of your own, AWS makes Azure extra', level(but(cloud, { tools: ['aws'] }), 'azure'), 'extra');
  same('a pinned topic stays first, also when a tool is chosen that would make it extra', pins.map((m) => [level(m, 'azure'), first(m, 'azure')].join(' ')), ['normal 1', 'normal 1']);
  same('and the choices are the same, whatever came first', JSON.stringify(pins[0]), JSON.stringify(pins[1]));
  // The set before the extra topics often has fewer than five questions. One tap has to move them there as well.
  {
    const dead = [];
    [['aws-support', 'aws'], ['support', 'aws'], ['support', 'cloudformation'], ['solutions', 'aws'], ['solutions', 'gcp'], ['swe', 'aws']].forEach(([job, tool]) => {
      const m = SP.choices({ job, kind: 'tech', tools: [tool] }), L = SP.levels(m), low = [...new Set(A.list({ choices: m }).filter((x) => x.low).map((x) => A.topicOf(x.ref)))].filter((id) => SP.levelOf(L, '', id) === 'extra');
      low.slice(0, 2).forEach((id) => { if (A.move(m, id, 'earlier').move.length !== 1) dead.push(job + ' with ' + tool + ': ' + id); });
      if (!low.length) dead.push(job + ' with ' + tool + ' has no extra topic');
    });
    check('one tap on Earlier moves an extra topic, also behind a set that is not full', !dead.length, dead);
  }
  check('a topic with a place of its own is not extra either', moves.every((m) => level(m, 'azure') === 'normal'), moves.map((m) => m.move + ' ' + level(m, 'azure')));
  same('unpinned, the tool counts again', JSON.stringify(A.move(pins[1], 'azure', 'unpin')), JSON.stringify(but(cloud, { tools: ['aws'] })));
  same('what is pinned and off is off', level(A.change(pins[0], 'azure', 'off'), 'azure'), 'off');
  {
    const N = page({}), NA = N.Ask, NS = N.StudyPlan, has = (m, id) => NA.plan({ choices: m, time: 'all' }).sets.findIndex((s) => s.refs.some((r) => NA.topicOf(r) === id)) + 1, x = { job: 'data-analyst', kind: 'tech' }, id = 'hybrid';
    N.FOCUS.specialties.push({ id: 'zz-made', name: 'Made up', jobs: { [x.job]: 9 }, up: id, own: '', source: 'test' });
    const bare2 = NS.choices(x), withIt = NS.choices(Object.assign({ spec: ['zz-made'] }, x)), pinned2 = NA.move(withIt, id, 'pin'), taken = NS.choices(Object.assign({}, pinned2, { spec: [] }));
    same('a topic that only a specialty brings goes with it', [has(bare2, id), has(withIt, id) > 0], [0, true]);
    same('but when it is pinned, it stays', [has(pinned2, id), has(taken, id)], [1, 1]);
  }
  {
    const lost = [];
    let n = 0;
    [['aws-support', 'deployment'], ['aws-support', 'networking'], ['devops', 'security'], ['data-eng', 'databases']].forEach(([job, spec]) => {
      const base = SP.choices({ job, kind: 'tech' }), m = but(base, { spec: [spec] });
      A.topics({ choices: base, time: '1d' }).filter((t) => t.level === 'normal' && t.set > 3).slice(0, 12).forEach((t) => {
        const x = taps(m, t.id, ['earlier', 'earlier']), y = but(x, { spec: [] });
        if (!x.move.length) return;
        n++;
        if (first(y, t.id) > first(x, t.id)) lost.push([job, spec, t.id, x.move, first(x, t.id), first(y, t.id)].join(' '));
      });
    });
    check('a topic that was moved keeps its place when the specialty is taken away (' + n + ' looked at)', n > 20 && !lost.length, lost.length + ': ' + lost.slice(0, 5).join(' | '));
    const before = up.move.length && all(up).sets[first(up, late) - 1].refs.map(A.topicOf).filter((t) => t !== late), off = A.change(up, [...new Set(before)], 'off');
    check('and when the topics beside it are turned off', first(off, late) <= first(up, late), first(up, late) + ' then ' + first(off, late));
  }

  // Sets. A set is known by one of its questions, so it is found again when the sets are cut in another way.
  const name = (p, n) => A.nameIn(p.sets[n - 1].refs[0]), order = (m) => sets(all(m)).map((s) => sets(bare).indexOf(s) + 1).slice(0, 7);
  same('a set moves one place', [order(A.move(plain, name(bare, 5), 'earlier')), order(A.move(plain, name(bare, 5), 'later'))], [[1, 2, 3, 5, 4, 6, 7], [1, 2, 3, 4, 6, 5, 7]]);
  same('moved back, nothing of it is left', JSON.stringify(A.move(A.move(plain, name(bare, 5), 'earlier'), name(bare, 5), 'later')), saved);
  same('a pinned set is the first one', order(A.move(plain, name(bare, 5), 'pin')), [5, 1, 2, 3, 4, 6, 7]);
  same('of two pinned ones, the first pin stays first', order(A.move(A.move(plain, name(bare, 5), 'pin'), name(bare, 3), 'pin')), [5, 3, 1, 2, 4, 6, 7]);
  same('the first set cannot go earlier, nor the last one later', [JSON.stringify(A.move(plain, name(bare, 1), 'earlier')), JSON.stringify(A.move(plain, name(bare, bare.sets.length), 'later'))], [saved, saved]);
  // One question of the set gives it its name. When that one is turned off, the set keeps its place.
  const five = name(bare, 5), rest = (m) => all(m).sets.findIndex((s) => bare.sets[4].refs.slice(1).every((r) => s.refs.includes(r))) + 1;
  same('a set stays pinned when one of its questions is turned off', [rest(A.change(A.move(plain, five, 'pin'), five, 'off')), rest(A.change(A.move(plain, five, 'earlier'), five, 'off'))], [1, 4]);
  const gone = SP.choices(Object.assign({}, plain, { move: ['network#no-such<3', 'no-such-topic>30', 'odd', 'dns<tls'], pin: ['no-such-topic', 'network#no-such'] }));
  same('a note about something that is gone does nothing', sets(all(gone)), sets(bare));
  const both = A.move(A.move(plain, late, 'pin'), name(bare, 5), 'earlier'), back = SP.ofLink(new URLSearchParams(SP.linkOf(both, '1d'))).m;
  same('a link holds the order too', [back.pin, back.move, sets(all(back))], [both.pin, both.move, sets(all(both))]);
  same('but not a name in it that the site does not know', (({ pin, move }) => [pin, move])(SP.ofLink(new URLSearchParams(SP.linkOf(gone, '1d'))).m), [[], []]);
  check('the plan is not the standard one then', JSON.stringify(SP.standard(both)) !== JSON.stringify(both) && JSON.stringify(SP.standard(both)) === saved);
}

// ---------------------------------------------------------------- the fields
// A grey text inside a field goes away with the first letter, so every field has a label above it.
{
  const H = page({}), S = H.StudyPlan, p = Object.assign((H.draws('index.html'), H.HomePage.empty({})), { job: '', paste: true }); H.draws('edit.html');
  S.saveOwn({ name: 'Mine', from: S.choices({ spec: ['databases'] }) });
  const e = H.EditPage.start({ job: 'support', kind: 'tech', time: '1d', role: 'support' }); H.EditPage.focus(e, 'tools', 'aws'); H.EditPage.own(e, 'name', S.owns()[0].id); e.all = true;
  const parts = { 'the posting': H.HomePage.job(p), 'the focus on the start page': H.Focus.rows(S.choices({ job: 'support', kind: 'tech' }), true), 'Edit topics': H.EditPage.body(e), 'the focus in Edit topics': H.EditPage.sheet(e) };
  const fields = Object.entries(parts).flatMap(([where, h]) => [...h.matchAll(/<(?:input|textarea)\b[^>]*>/g)].map((m) => ({ where, id: (/ id="([^"]+)"/.exec(m[0]) || [])[1], h })));
  const bare = fields.filter((f) => !f.id || !new RegExp('<label[^>]* for="' + f.id + '"[^>]*>[^<]{4,}').test(f.h)), twice = Object.entries(parts).filter(([, h]) => { const l = [...h.matchAll(/ id="([^"]+)"/g)].map((m) => m[1]); return new Set(l).size !== l.length; });
  check('each of the ' + fields.length + ' fields has a label that stays', fields.length >= 6 && !bare.length, bare.map((f) => f.where + ': ' + f.id));
  same('and no two parts of a page have the same id', twice.map(([where]) => where), []);
}

// ---------------------------------------------------------------- a new specialty, a new tool and a new job are only data
// The specialty is the example of README.md, so the example stays right. The tool and the job are made up.
{
  const readme = require('fs').readFileSync(require('path').join(SITE, '..', 'README.md'), 'utf8'), how = (readme.split('\n### How to add a job, a specialty, or a tool\n')[1] || '').split(/\n##/)[0], code = (/```js\n([\s\S]*?)```/.exec(how) || [])[1] || '{}';
  // With an id of its own, so the test also holds when somebody adds the example itself.
  const x = (new Function('return [' + code + ']')()[0]), up = (x.up || '').split(' '), jobs = Object.keys(x.jobs || {}), H = page({}), buttons = (o) => [...H.HomePage.focus(o).matchAll(/data-focus="(?:spec|tools)" data-id="([^"]+)"/g)].map((m) => m[1]);
  check('README says how to add a job, a specialty, or a tool, with an example', how.length > 500 && x.id && x.name && x.source, how.length);
  check('the example names topics and jobs that exist', up.length > 1 && up.every((t) => H.StudyMap.subject(t)) && jobs.length > 0 && jobs.every((j) => H.StudyMap.job(j)), up + ' / ' + jobs);
  x.id = 'zz-' + x.id; H.FOCUS.specialties.push(x); H.FOCUS.tools.push({ id: 'zz-crane', name: 'Crane', jobs: { 'aws-support': 99 }, up: 'http lb', own: '', find: '\\bcranes?\\b', source: 'test' });
  H.draws('index.html');
  const p = H.HomePage.empty({ job: 'job:' + jobs[0] }), n = (o) => { const l = H.Ask.plan({ choices: Object.assign({ job: jobs[0], kind: 'tech' }, o), time: '1d' }); return l.sets.slice(0, l.enough).flatMap((s) => s.refs).filter((r) => up.includes(H.Ask.topicOf(r))).length; };
  check('with that one entry it is on the start page', buttons(p).includes(x.id) && buttons(p).includes('zz-crane'), buttons(p));
  check('and in the plan', n({ spec: [x.id] }) > n({}) + 3, n({ spec: [x.id] }) + ' and ' + n({}));
  const r = H.Posting.read('Cloud Support Engineer\nYou help customers of our object storage and block storage.\nYou can work with cranes.');
  check('and "Paste the job posting" finds it', r.job === 'job:aws-support' && r.spec.some((y) => y.id === x.id) && r.tools.some((y) => y.id === 'zz-crane'), JSON.stringify([r.job, r.spec, r.tools]));
  // A job: its entry with its rounds and its group in paths.js, the kinds of its rounds in plans.js, and its place in focus.js.
  const K = page({}), round = (id, more) => Object.assign({ id, name: id, short: id, time: '45 minutes', what: 'Questions.' }, more);
  K.PATHS.groups[0].jobs.push('zz-pilot');
  K.PATHS.jobs.push({ id: 'zz-pilot', name: 'Harbor pilot', short: 'Harbor pilot', role: 'support', match: 'harbou?r pilot', also: ['Harbor Pilot'], near: 'devops', work: 'the ships in port', about: '', sure: '', rounds: [{ id: 'recruiter', kind: 'recruiter', more: ['recruiter', 'why'] }, round('tech', { more: ['ip', 'dns', 'tcp'], less: ['http'] }), { id: 'final', kind: 'final' }] });
  K.PLANS.rounds['zz-pilot'] = { recruiter: 'recruiter', test: '', tech: 'tech', final: 'final tech' };
  K.FOCUS.basics['zz-pilot'] = { topics: 'ip dns', source: 'test' }; K.FOCUS.tools[0].jobs['zz-pilot'] = 40;
  K.draws('index.html');
  const bad = [], tool = K.FOCUS.tools[0].id;
  ['recruiter', 'test', 'tech', 'final'].forEach((kind) => ['1h', '4h', '1d', '2d', 'all'].forEach((time) => [{}, { tools: [tool] }].forEach((f) => {
    const l = K.Ask.plan({ choices: Object.assign({ job: 'zz-pilot', kind }, f), time }), refs = l.sets.flatMap((s) => s.refs);
    if (!refs.length || new Set(refs).size !== refs.length || !l.enough) bad.push([kind, time, f.tools].join(' '));
  })));
  check('a new job has a plan for every round and time, also with a tool', !bad.length, bad);
  check('its technical round starts with its own topics', K.Ask.plan({ job: 'zz-pilot', kind: 'tech', time: '1d' }).sets[0].refs.every((q) => ['ip', 'dns', 'tcp'].includes(K.Ask.topicOf(q))));
  check('the questions of the jobs next to it (near) fill the list, after its own', K.Ask.plan({ job: 'zz-pilot', kind: 'tech', time: 'all' }).sets.some((s, i) => i > 3 && s.refs.some((q) => K.Ask.topicOf(q) === 'k8s')));
  const o = K.HomePage.empty({ job: 'job:zz-pilot' });
  check('it can be found on the start page, with the tools that fit it', K.HomePage.nameOf('job:zz-pilot').name === 'Harbor pilot' && new RegExp('data-id="' + tool + '"').test(K.HomePage.focus(o)));
  same('and a posting for it is known', K.Posting.read('Senior Harbor Pilot\nYou bring ships in.').job, 'job:zz-pilot');
}

end();
