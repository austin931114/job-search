// Tests My stories, Words and Work Styles practice, as far as that works without a browser: what older pages saved is read,
// nothing of it is lost or renamed, no story leaves the browser, and every word that other pages link to is there.
// Run from the repository root: node tests/stories-test.js
// It touches no file, starts no server and sends nothing.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site');
let pass = 0, fail = 0;
function check(name, ok, detail) {
  if (ok) pass++; else fail++;
  console.log((ok ? 'ok    ' : 'FAIL  ') + name + (ok || detail == null ? '' : ' (' + (typeof detail === 'string' ? detail : JSON.stringify(detail)).slice(0, 400) + ')'));
}
const read = (f) => fs.readFileSync(path.join(SITE, f), 'utf8');
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b), same2 = (name, got, want) => check(name, same(got, want), 'got ' + JSON.stringify(got) + ', want ' + JSON.stringify(want));
const copy = (x) => JSON.parse(JSON.stringify(x));

// ---------------------------------------------------------------- the stand-in for a browser
// open(page, query, box): runs the scripts of a page at this address, with the saved progress in box. The page draws into nodes
// that only keep their HTML. html() gives what is on the screen.
// known(v): a promise that has its answer already, because this test never waits.
const known = (v) => ({ then: (fn) => { let x; try { x = fn(v); } catch (e) { return { then: () => known(undefined), catch: (fail) => known(fail(e)) }; } return known(x); }, catch: () => known(v) });
function open(page, query, box) {
  const text = read(page), nodes = {}, w = {};
  const node = (id) => ({
    id, innerHTML: '', textContent: '', value: '', className: '', hidden: false, tagName: 'DIV', style: {}, dataset: {}, children: [], parentNode: { hidden: false },
    classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, querySelector: () => null, querySelectorAll: () => [], closest: () => null, matches: () => false,
    setAttribute() {}, getAttribute: () => null, hasAttribute: () => false, removeAttribute() {}, addEventListener() {}, removeEventListener() {}, appendChild() {}, insertBefore() {}, removeChild() {}, remove() {}, focus() {}, blur() {}, scrollIntoView() {},
    getBoundingClientRect: () => ({ top: 0, height: 0 }), insertAdjacentHTML(at, h) { this.innerHTML += h; }
  });
  // Whatever a page looks for in its own HTML is there, as an empty node.
  const get = (id) => (nodes[id] = nodes[id] || Object.assign(node(id), { querySelector: (s) => (/^h1|textarea|summary|span|button|\.stop|\.pane|\.extra/.test(s) ? node('') : null) }));
  const u = new URL('http://localhost:8411/site/' + page + (query || ''));
  const go = (h) => { if (h) { const x = new URL(h, w.location.href); Object.assign(w.location, { search: x.search, pathname: x.pathname, hash: x.hash, href: x.href }); } };
  Object.assign(w, {
    console, URLSearchParams, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, scrollTo() {}, scrollY: 0, innerHeight: 800, innerWidth: 1180, confirm: () => true, sent: [], navigator: {}, addEventListener() {},
    history: { replaceState: (s, t, h) => go(h), pushState: (s, t, h) => go(h) }, matchMedia: () => ({ matches: false, addEventListener() {} }),
    location: { protocol: u.protocol, host: u.host, hostname: u.hostname, search: u.search, pathname: u.pathname, hash: u.hash, href: u.href },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = String(v); }, removeItem: (k) => { delete box[k]; } },
    sessionStorage: { getItem: () => null, setItem() {}, removeItem() {} },
    // No server that sends many files at once (common.js fetchFiles), so the page loads them one by one.
    fetch: (url, o) => { if (/^files\?/.test(url)) return known({ ok: false }); w.sent.push([url, o && o.body]); return { then: () => ({ then() {}, catch() {} }) }; }
  });
  w.document = Object.assign(node('document'), { getElementById: get, createElement: node, head: node('head'), body: node('body'), documentElement: node('html'), title: '', readyState: 'complete', createTreeWalker: () => ({ nextNode: () => null }) });
  w.window = w;
  vm.createContext(w);
  w.run = (f) => vm.runInContext(read(f), w, { filename: f });
  w.load = () => JSON.parse(box['prepSite.v1'] || '{}');
  // sync.js has a test of its own (sync-test.js).
  // The scripts of the page in their order. The files that common.js loads run after them, one by one, as in a browser.
  const calls = [];
  w.document.head.appendChild = (n) => { if (n.src) calls.push(() => { if (!fs.existsSync(path.join(SITE, n.src))) { n.onerror(); return; } if (n.src !== 'sync.js') w.run(n.src); n.onload(); }); };
  [...text.matchAll(/<script(?: id="[^"]*")?(?: src="([^"]*)")?>([\s\S]*?)<\/script>/g)].forEach((s) => {
    if (s[1]) w.run(s[1]); else vm.runInContext(s[2], w, { filename: page });
    if (s[1] === 'common.js') { w.Prep.answers = (fn) => fn(w.Prep.load().log || []); w.Prep.nav = () => {}; w.Prep.areas = (el, c) => { el.innerHTML = c.list.map((g) => g.name + g.html()).join(''); }; }
  });
  while (calls.length) calls.shift()();
  w.nodes = nodes; w.get = get;
  w.html = () => Object.keys(nodes).map((k) => (nodes[k].hidden ? '' : nodes[k].innerHTML)).join('\n');
  return w;
}
const plain = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ');

// ---------------------------------------------------------------- what the page of 2026 saved: made with that page, then copied here
const OLD = {
  beh: {
    stories: {
      'pm-s09': { s: 'I sent a price list to 40 customers with last year\'s prices.', t: 'I had to correct it before anyone ordered.', a: 'I told my manager in the first ten minutes, and wrote to all 40 customers.', r: 'No order used the wrong price.', at: '2026-12-23 22:36' },
      'all-b07': { s: 'Another team wanted to change the shared calendar on Friday.', t: 'I had to keep the front desk working.', a: 'I showed the 3 bookings that would break.', r: 'We changed one desk first, with no lost booking.', at: '2026-12-23 22:36' },
      'all-b02': { s: 'I run the booking desk of a small hotel group.', t: 'Before that I ran a help desk.', r: 'I want this job because of the training you give.', at: '2026-12-23 22:36' },
      'dct-b04': { text: 'S: a label was wrong on 1 of 60 cables.\nA: I read each label out loud with a colleague.\nR: we found 2 more.', at: '2026-12-23 22:36' },
      'nf-01': { bank: 'The parcel sorter', notes: 'Say the number 1 in 200 first.', at: '2026-12-23 22:36' },
      p08: { bank: 'Story 2', at: '2026-12-23 22:36' }
    },
    bank: [
      { title: 'The parcel sorter', st: 'A parcel shop sorted 300 parcels a day by hand, and 1 in 20 went to the wrong shelf.', a: 'I grouped the shelves by street.', r: 'Wrong shelves fell from 1 in 20 to 1 in 200.' },
      { title: '', st: 'A teacher could not open the grades file the day before the exam.', a: 'I opened a copy and found one broken row.', r: 'The file opened in 20 minutes.' }
    ],
    done: { 'nf-01': { got: 3, max: 4, at: '2026-12-23 22:36' }, p08: { got: 2, max: 3, at: '2026-12-23 22:36' } },
    emp: { 'dc-capacity': 'microsoft' }, choices: { pick: { at: '2026-12-20 10:00', right: 8, n: 10 } }
  },
  // The pages for one job family, before the site of 2026. common.js keeps what they saved here.
  behOld: { 'dc-capacity': { beh: { emp: 'microsoft', stories: { b04: { S: 'A forecast missed a holiday week.', T: 'Fix the plan by Tuesday.', A: 'I compared it with the last 3 years.', R: 'The next forecast was 2% off.', at: '2026-10-02 09:10' } }, match: { at: '2026-10-01 10:00', ok: 7, n: 10 } } } }
};
const box = (s) => ({ 'prepSite.v1': JSON.stringify(s) });
const textsOf = (s) => { const out = []; (function walk(x) { if (typeof x === 'string') out.push(x); else if (x && typeof x === 'object') Object.keys(x).forEach((k) => { if (k !== 'at') walk(x[k]); }); })(s); return out; };

// ---------------------------------------------------------------- My stories: the saved stories
const b1 = box(OLD), W = open('behavioral.html', '', b1), S = W.Stories.make(W.BEHAVIORAL), now = W.load();
check('old stories stay as they were', Object.keys(OLD.beh.stories).every((k) => same(now.beh.stories[k], OLD.beh.stories[k])), now.beh.stories);
check('old bank stories stay as they were, with an id', now.beh.bank.length === 2 && now.beh.bank.every((x, i) => x.id && ['title', 'st', 'a', 'r'].every((k) => x[k] === OLD.beh.bank[i][k])), now.beh.bank);
check('old results and choices stay', same(now.beh.done, OLD.beh.done) && now.beh.emp['dc-capacity'] === 'microsoft' && same(now.beh.choices.pick, OLD.beh.choices.pick), now.beh);
const converted = now.beh.stories['dcc-b04'] || {};
check('a story from the pages for one job family comes over', converted.s === OLD.behOld['dc-capacity'].beh.stories.b04.S && converted.r === 'The next forecast was 2% off.', converted);
check('and its drill result', same(now.beh.choices.match, { at: '2026-10-01 10:00', right: 7, n: 10 }), now.beh.choices);
check('it comes over once', S.convert(copy(now), 'later') === false);
const list = S.list(now.beh), said = JSON.stringify(list);
check('every old text is in a story, or stays saved as a note', textsOf([OLD.beh.stories, OLD.beh.bank]).filter(Boolean).every((t) => said.indexOf(JSON.stringify(t).slice(1, -1)) >= 0 || ['The parcel sorter', 'Story 2', 'Say the number 1 in 200 first.'].indexOf(t) >= 0));
check('a question shows its own story', S.forQ(now.beh, 'pm-s09').s === OLD.beh.stories['pm-s09'].s);
check('a question shows the bank story noted for it', S.forQ(now.beh, 'nf-01').title === 'The parcel sorter' && /grades file/.test(S.forQ(now.beh, 'p08').s));
check('a draft in one field is a story too', /1 of 60 cables/.test(S.forQ(now.beh, 'dct-b04').text));
check('an answer about yourself does not count as a story', S.count(now.beh) === list.length - 1, [S.count(now.beh), list.length]);

const b2 = copy(now.beh), before = copy(b2.stories['pm-s09']);
const key = S.fresh(b2, 'pm-s09');
S.write(b2, key, { s: 'A second story.', t: '', a: 'I wrote it down.', r: '' }, '2026-12-24 08:00'); S.use(b2, 'pm-s09', key);
check('a second story for a question keeps the first one', key === 's:pm-s09.2' && same(b2.stories['pm-s09'], before) && S.forQ(b2, 'pm-s09').s === 'A second story.', key);
S.remove(b2, key);
check('after it is deleted, the first one is back', S.forQ(b2, 'pm-s09').s === before.s && !b2.stories['pm-s09.2'] && !(b2.use || {})['pm-s09']);
S.remove(b2, 'b:' + b2.bank[0].id);
check('deleting one bank story leaves the other one', b2.bank.length === 1 && /grades file/.test(S.forQ(b2, 'p08').s) && b2.stories['nf-01'].notes === 'Say the number 1 in 200 first.');

// ---------------------------------------------------------------- My stories: the screens
const seen = (q) => open('behavioral.html', q, box(OLD));
const home = W.html(), ask = seen('?q=pm-s09').html(), bank = seen('?view=bank').html();
check('the first screen lists the questions, and marks the ones with a story', (home.match(/<li/g) || []).length >= 11 && /class="done"/.test(home) && /Practice: tell a story/.test(home));
// A reader without a story: five stories to write first, the most asked one first, and the button opens the first of them.
{
  const html = open('behavioral.html', '', {}).html(), rows = [...html.matchAll(/<li[^>]*><a href="[^"]*[?&;]q=([\w-]+)[^"]*"/g)].map((m) => m[1]), start = (/class="btn primary big" href="[^"]*[?&;]q=([\w-]+)[^>]*>Write my first story/.exec(html) || [])[1];
  const form = start ? open('behavioral.html', '?q=' + start + '&edit=1', {}).html() : '';
  check('a new reader gets one button to start, and it opens the first story of the list', start && start === rows[0] && (html.match(/class="btn[^"]*primary/g) || []).length === 1, [start, rows]);
  check('that one is Story 1 of 5', /Story 1 of 5/.test(plain(form)), plain(form).slice(0, 200));
  check('five stories, then two short answers', same(rows, S.first('all').concat(S.talks).map((k) => S.lead(k.id, 'all'))), rows);
  check('each story says which questions it answers too', (html.match(/Also answers: /g) || []).length === 5, plain(html).slice(0, 600));
  check('an empty form helps to remember a story, and shows an example before the fields', /Think of/.test(form) && form.indexOf('See an example') > 0 && form.indexOf('See an example') < form.indexOf('<textarea'));
  check('and has nothing to delete', /id="drop" hidden/.test(form));
  const one = box({ beh: { stories: { 'all-b06': { s: 'We moved 14 clinics to one system.', a: 'I led it.', r: 'It took 5 months.' } } } }), next = open('behavioral.html', '', one).html(), other = open('behavioral.html', '?q=all-b08', one).html();
  check('after the first story, the second one comes next', new RegExp('primary big" href="[^"]*q=' + rows[1] + '[^>]*>Write the next story').test(next) && /1 of 5 stories written/.test(plain(next)), plain(next).slice(0, 300));
  check('a story is offered for the other questions that it can answer', /Your story "We moved 14 clinics to one system" can answer this too/.test(plain(other)) && /data-use="s:all-b06"/.test(other) && /This story can also answer: an unclear goal, leading people/.test(plain(open('behavioral.html', '?q=all-b06', one).html())) && /Your story fits: We moved/.test(plain(open('behavioral.html', '?view=all', one).html())), plain(other).slice(0, 400));
}
// A whole story opens as text, so that reading it never changes it. "Edit" opens the form. Delete stands at the end of the form, not in a
// closed part, and it asks before it deletes.
['?q=pm-s09', '?story=s:pm-s09'].forEach((q) => {
  const w = seen(q), text = w.html(), asked = [];
  check('a whole story opens as text: ' + q, ['s', 't', 'a', 'r'].every((k) => plain(text).indexOf(before[k]) >= 0) && /id="edit"/.test(text) && !/<textarea|id="drop"/.test(text), plain(text).slice(0, 300));
  w.get('edit').onclick();
  const html = w.html(), form = html.slice(0, html.indexOf('id="drop"'));
  check('"Edit" opens the form, with the name, the 4 parts and the notes', same([...html.matchAll(/data-f="(\w+)"/g)].map((m) => m[1]), ['title', 's', 't', 'a', 'r', 'notes']) && html.indexOf(before.a) > 0);
  check('and Delete is at its end', html.indexOf('id="drop"') > html.indexOf('data-f="notes"') && !/id="drop" hidden/.test(html) && form.split('<details').length === form.split('</details>').length);
  w.confirm = (t) => { asked.push(t); return asked.length > 1; };
  w.get('drop').onclick(); const kept = !!w.load().beh.stories['pm-s09']; w.get('drop').onclick();
  check('and it asks first', kept && asked.length === 2 && /^Delete this story\?/.test(asked[0]) && !w.load().beh.stories['pm-s09'], asked);
});
check('a story is whole with its four parts, and an answer or an old text with one', same([{}, { s: 'We were late.' }, { s: 'We were late.', t: 'I had to call.', a: 'I called.' }, { s: 'We were late.', t: 'I had to call.', a: 'I called.', r: 'They stayed.' }, { text: 'S: a label was wrong. A: I read each label.' }].map((v) => S.ready(v)).concat(S.ready({ s: 'I run a desk.' }, true)), [false, false, false, true, true, true]));
check('a copy for feedback says what to do with it', ['?q=pm-s09', '?story=s:pm-s09', '?q=all-b02'].every((q) => /Copy my (story|answer), and paste it into a chat with Claude\./.test(plain(seen(q).html())) && !/Copy for (Claude )?feedback/.test(seen(q).html())));
// The form never opens by itself (owner, 2026-12-24: "I will never type"). It waits behind a button, and telling needs no story.
{
  const part = open('behavioral.html', '?q=all-b06', box({ beh: { stories: { 'all-b06': { s: 'We moved 14 clinics.', r: 'It took 5 months.' } } } })), none = open('behavioral.html', '?q=all-b06', {}), say = (w) => plain(w.get('mine').innerHTML), main = (w) => [...w.html().matchAll(/<(?:a|button)[^>]*class="btn[^"]*primary[^>]*>/g)].map((m) => m[0]).filter((x) => !/ hidden/.test(x)).map((x) => /id="(\w+)"/.exec(x)[1]).join();
  check('a story with a missing part opens as text, and says what is missing', !/<textarea/.test(part.html()) && /We moved 14 clinics\./.test(say(part)) && /Next: write "My task"/.test(say(part)), say(part));
  check('a question without a story says so', !/<textarea/.test(none.html()) && /No story yet/.test(say(none)) && /Write it/.test(say(none)), say(none));
  check('in both, telling it is the main button', same([part, none].map(main), ['tell', 'tell']), [part, none].map(main));
  none.get('edit').onclick(); check('"Write it" opens the form', (none.html().match(/<textarea/g) || []).length === 4);
}
check('the notes of the old page are still there', plain(seen('?q=nf-01').html()).indexOf('Say the number 1 in 200 first.') >= 0);
check('the story bank shows every story', S.list(now.beh).filter((x) => x.pid !== 'all-b02').every((x) => plain(bank).indexOf(x.name) >= 0) && /booking desk/.test(bank));
check('an employer that was chosen before is open', /<option value="microsoft" selected/.test(seen('?role=dc-capacity&view=employer').html()));
check('text of a story is never read as HTML', !/<img/.test(open('behavioral.html', '?q=pm-s09', box({ beh: { stories: { 'pm-s09': { s: '<img src=x>', a: '</textarea><img src=x>' } } } })).html()));
['', '?q=pm-s09', '?q=pm-s09&edit=1', '?q=pm-s09&tell=1', '?view=bank', '?view=all', '?view=pick', '?employer=amazon', '?drill=pick', '?drill=pair', '?drill=match', '?story=s:pm-s09', '?practice=1', '?q=unknown', '?employer=unknown'].forEach((q) => {
  let err = '', x = null;
  try { x = seen(q); } catch (e) { err = e.message; }
  check('opens: behavioral.html' + q, x && /<h1/.test(x.html()) && !/undefined|\[object|NaN/.test(plain(x.html())) && !x.sent.length, err || (x && (plain(x.html()).match(/.{30}(undefined|\[object|NaN).{30}/) || x.sent)[0]));
});

// ---------------------------------------------------------------- My stories: read, change and tell them. Every story here is made up.
{
  const five = S.first('all').map((k) => S.lead(k.id, 'all')), seven = five.concat(S.talks.map((k) => S.lead(k.id, 'all'))), one = five[0];
  const lift = (n) => ({ title: 'Lift number ' + n, s: 'The lift of a hotel stopped between two floors.', t: 'I had to get 3 guests out.', a: 'I called the service first.\n\nThen I talked to the guests every 5 minutes, and I told them what happens next.', r: 'They were out after 25 minutes.', at: '2026-12-24 08:0' + n });
  const written = () => { const s = {}; seven.forEach((p, i) => { s[p] = i < 5 ? lift(i + 1) : { s: 'I look after the lifts of 3 hotels.', at: '2026-12-24 07:00' }; }); return { stories: s }; };
  const at = (q, beh) => open('behavioral.html', q, box({ beh: beh || written() }));

  // The first screen: when the five are written, it is about telling them.
  const html = at('').html(), told = at('', Object.assign(written(), { told: { [one]: { rate: 'got', secs: 100, n: 1, t: Date.now() } } })).html(), go = (/class="btn primary big" href="[^"]*\?q=([\w-]+)&amp;tell=1[^>]*>Tell it out loud/.exec(html) || [])[1];
  check('with five stories, the first screen says which one to tell next', seven.indexOf(go) >= 0 && (html.match(/class="btn[^"]*primary/g) || []).length === 1 && new RegExp('data-v="q=' + go + '"[^>]*>Read it first').test(html), [go, plain(html).slice(0, 300)]);
  check('and counts the stories that were told', /0 of 7 told out loud/.test(plain(html)) && /1 of 7 told out loud/.test(plain(told)) && /Got it/.test(plain(told)));
  check('it has no ticks and nothing to write first', !/class="tick"|Write these first|class="done"/.test(html) && /Asked most/.test(html) && five.every((p, i) => html.indexOf('Lift number ' + (i + 1)) > 0));

  // Edit, change, Done, Undo. type(w, typed): what the fields of the form hold, because the stand-in for a browser has no fields.
  const type = (w, typed) => { w.get('main').querySelectorAll = (s) => (s === '[data-f]' && /<textarea/.test(w.get('mine').innerHTML) ? ['title', 's', 't', 'a', 'r', 'notes'].map((k) => ({ value: typed[k] || '', getAttribute: () => k })) : []); };
  const w = at('?q=' + one + '&edit=1'), typed = Object.assign(lift(1), { t: 'I had to get 4 guests out.', notes: 'Check: 3 or 4 guests?' }), was = copy(w.load().beh.stories[one]);
  let toast = [];
  w.Marks.toast = (text, undo) => { toast = [text, undo]; };
  check('"&edit=1" opens the form', /<textarea/.test(w.html()) && !/id="edit"/.test(w.get('mine').innerHTML));
  type(w, typed); w.get('done').onclick();
  const after = w.load().beh.stories[one];
  check('"Done" saves the story and the notes, and shows the text again', after.t === typed.t && after.notes === typed.notes && after.a === was.a && !/<textarea/.test(w.get('mine').innerHTML) && w.get('mine').innerHTML.indexOf(typed.t) > 0 && !/edit=1/.test(w.location.href), [after, w.location.href]);
  check('and offers to undo it', toast[0] === 'Saved.' && typeof toast[1] === 'function');
  if (toast[1]) toast[1]();
  const undone = w.load().beh.stories[one];
  check('"Undo" brings back every word', ['title', 's', 't', 'a', 'r', 'notes'].every((k) => undone[k] === was[k]), undone);

  // A second story of a question: correcting it does not put it in the place of the first one.
  const b = written(); b.stories[one + '.2'] = Object.assign(lift(9), { at: '2026-12-24 07:00' });
  const b0 = copy(b); S.write(b0, 's:' + one + '.2', { r: 'All were fine.' }, '2026-12-24 09:00');
  S.change(b, 'all', () => S.write(b, 's:' + one + '.2', { r: 'All were fine.' }, '2026-12-24 09:00'));
  check('a correction in a second story leaves the question its story', S.forQ(b0, one).id === 's:' + one + '.2' && S.forQ(b, one).id === 's:' + one && b.stories[one + '.2'].r === 'All were fine.', [S.forQ(b, one).id, b.use]);
  // Two stories for two questions that ask the same thing, and a third question of that kind has none of its own: it keeps the one it had.
  const kind = S.kinds.filter((k) => k.ids.length > 2 && !S.question(k.ids[0], 'all').talk)[0], open3 = S.lead(kind.id, 'all'), pair = kind.ids.filter((id) => id !== open3).slice(0, 2);
  const w2 = at('?story=s:' + pair[1], { stories: { [pair[0]]: lift(1), [pair[1]]: Object.assign(lift(9), { at: '2026-12-24 07:00' }) } }), had = S.forQ(w2.load().beh, open3).id;
  w2.get('edit').onclick(); type(w2, Object.assign(lift(9), { r: 'All 3 were fine.' })); w2.get('done').onclick();
  const b2 = w2.load().beh;
  check('also when it is corrected on the page', had === 's:' + pair[0] && b2.stories[pair[1]].r === 'All 3 were fine.' && S.forQ(b2, open3).id === had, [had, S.forQ(b2, open3).id]);

  // The story bank: each story once, in the area of its question, and one after the other.
  const g = S.shelves(b, 'all'), ids = [].concat(...g.map((y) => y.list.map((z) => z.x.id))), bankHtml = at('?view=bank', b).html();
  check('the story bank has each story once, in areas', ids.length === S.count(b) && new Set(ids).size === ids.length && g.every((y) => y.name && y.list.every((z) => !z.kind || z.kind.group === y.id)) && g.every((y) => bankHtml.indexOf('>' + y.name + ' <') > 0), ids);
  check('answers about yourself stand apart', S.talks.every((k) => ids.indexOf('s:' + S.lead(k.id, 'all')) < 0) && /My answers about me/.test(bankHtml));
  const second = at('?story=s:' + ids[1].slice(2), b).html(), last = at('?story=s:' + ids[ids.length - 1].slice(2), b).html();
  check('a story says where it stands, and leads to the next one', new RegExp('Story 2 of ' + ids.length).test(plain(second)) && new RegExp('data-v="story=' + encodeURIComponent(ids[2]) + '"[^>]*>Next story').test(second) && !/>Next story/.test(last), plain(second).slice(0, 200));

  // Another story for a question: the one that fits best first, and not a long list at once.
  const many = copy(b); 'abcdef'.split('').forEach((c, i) => { many.stories[five[1] + '.' + (i + 2)] = Object.assign(lift(i), { title: 'Lift ' + c }); });
  const near = S.near(many, one), other = at('?q=' + one, many).html(), row = [...other.matchAll(/<li( hidden)?><button type="button" data-use="/g)];
  check('the story for the same question is offered first, and never the one in use', near[0].id === 's:' + one + '.2' && near.every((x) => x.id !== 's:' + one) && near.length === S.count(many) - 1, near.map((x) => x.id));
  check('six are shown, and "Show all" has the rest', row.length === near.length && row.filter((m) => !m[1]).length === 6 && new RegExp('Show all ' + near.length).test(other), row.length);

  // Help while telling: the first words of each paragraph.
  check('the first words of each paragraph, and a short one in full', same(S.cues(lift(1)).map((c) => [c.k, c.l]), [['s', ['The lift of a hotel stopped between two floors.']], ['t', ['I had to get 3 guests out.']], ['a', ['I called the service first.', 'Then I talked to the guests every 5 ...']], ['r', ['They were out after 25 minutes.']]]), S.cues(lift(1)));
  const tell = at('?q=' + one + '&tell=1'), quiet = tell.html();
  tell.get('stuck').firstChild = { focus() {} };
  tell.get('hint').onclick();
  check('telling a story shows nothing of it, until the reader asks for the first words', !/two floors|service first/.test(quiet) && /Stuck\? Show the first words/.test(quiet) && /every 5 \.\.\./.test(tell.get('stuck').innerHTML) && !/what happens next/.test(tell.html()));

  // Notes: what they will ask, with the answer in brackets, is shown as questions and answers.
  const note = 'They will ask: How many guests? (Three (3).) Who called? And then?\nCheck: the date.\nSay it slowly: once more. They will ask next: Why? Because.', l = S.lines(note);
  check('a note becomes questions with their answers', same(l.map((x) => [x.name, x.asks.map((y) => [y.q, y.a])]), [['They will ask', [['How many guests?', 'Three (3).'], ['Who called?', ''], ['And then?', '']]], ['Check', []], ['Say it slowly', []], ['They will ask next', [['Why?', 'Because.']]]]), l);
  const noted = written(); noted.stories[one].notes = note;
  const words = (x) => x.match(/[A-Za-z0-9]+/g).join(' '), shownNote = words(plain((/<div class="notes">([\s\S]*?)<\/div>/.exec(at('?q=' + one, noted).html()) || [])[1] || ''));
  check('and no word of it is lost', shownNote === words(note), shownNote);
}

// ---------------------------------------------------------------- My stories: which one to tell next
{
  // Every question has a story. The plan gives 4 minutes for each telling. go(): tells what the page offers, n times from t (hours) on.
  const H = 3600000, T0 = Date.UTC(2026, 11, 20, 10), full = () => { const s = {}; S.kinds.forEach((k) => { s[S.lead(k.id, 'all')] = { s: 'We had 3 lifts.', t: 'One stood.', a: 'I called.', r: 'It ran.', at: '2026-12-01' }; }); return { stories: s }; };
  const seven = S.talks.concat(S.first('all')).map((k) => k.id), go = (b, t, n, o, rate) => { const l = []; for (let i = 0, skip; i < n; i++) { const at = T0 + t * H + i * 4 * 60000, p = S.nextTell(b, 'all', at, skip, o); S.mark(b, p, { rate: rate || 'got', secs: 90 }, at); l.push(S.kindOf(p).id); skip = p; } return l; };
  const b = full(), day1 = go(b, 0, 9), later = go(b, 4.8, 3), next = go(b, 24, 6), morning = go(copy(b), 25, 9, { soon: true });
  same2('the seven that are asked most come first', day1.slice(0, 7), seven);
  check('then others, until the time of the seven comes again, hours later', day1.slice(7).every((k) => !seven.includes(k)) && later.every((k, i) => k === seven[i]) && next.slice(0, 4).every((k) => seven.slice(3).includes(k)), [day1, later, next]);
  check('close to the interview nothing new comes', morning.every((k) => day1.concat(later, next).includes(k)) && morning.slice(0, 3).every((k) => seven.includes(k)), morning);
  const c = full(), none = go(c, 0, 7), due = (t) => S.nextTell(c, 'all', T0 + t * H, '', { due: true });
  check('when all seven were told, it is enough for now, and later it is not', none.length === 7 && due(1) === '' && due(5) !== '', [due(1), due(5)]);
  const d = full(); S.mark(d, S.lead('conflict', 'all'), { rate: 'again', secs: 90 }, T0);
  check('one that went wrong comes back after ten minutes, before all others', S.kindOf(S.nextTell(d, 'all', T0 + 5 * 60000)).id !== 'conflict' && S.kindOf(S.nextTell(d, 'all', T0 + 11 * 60000)).id === 'conflict');
  // The first telling asks in the words of the list, and each later one in another real wording, so that the reader learns to find the story.
  const e = full(), pid = S.lead('conflict', 'all'), ask = () => S.asked(e, pid, 'all'), w1 = ask(); S.mark(e, pid, { rate: 'got', secs: 90 }, T0); const w2 = ask();
  check('the second telling asks in other words', w1 === S.question(pid, 'all').ask && w2 !== w1 && S.question(pid, 'all').also.includes(w2), [w1, w2]);
  check('a short answer keeps its question', (() => { S.mark(e, 'all-b02', { rate: 'got', secs: 60 }, T0); return S.asked(e, 'all-b02', 'all') === S.question('all-b02', 'all').ask; })());
  // After a telling the reader ticks the parts of the own story. Without one, the points of a good answer.
  const tell = (beh) => { const w = open('behavioral.html', '?q=' + pid + '&tell=1', box({ beh })); w.get('main').querySelector = () => ({ focus() {} }); w.get('start').onclick.call({}); const at = Date.now(); w.Prep.awake = () => at + 90000; w.get('start').onclick.call({}); return plain(w.get('card').innerHTML); };
  const own = tell(full()), general = tell({});
  check('after telling, the own story is the list to tick', /My story: We had 3 lifts/.test(own) && /Got it means: all of it, without looking\./.test(own) && own.indexOf('One stood.') < own.indexOf('What a good answer has'), own.slice(0, 300));
  check('... and without a story, what a good answer has', /What a good answer has Tick what you said\./.test(general) && !/Got it means/.test(general), general.slice(0, 300));
}

// ---------------------------------------------------------------- My stories: nothing leaves the browser
const src = read('behavioral.html'), fields = [...src.matchAll(/P\.record\(\{([^}]*)\}\)/g)].map((m) => m[1].split(',').map((x) => x.trim().split(':')[0]));
check('the answer log gets numbers and ids, never the text of a story', fields.length === 2 && fields.every((l) => l.every((f) => ['kind', 'id', 'type', 'rate', 'secs', 'checks', 'of', 'words', 'drill', 'chosen', 'ok'].indexOf(f) >= 0)), fields);
check('the page sends no request of its own', !/\bfetch\s*\(|XMLHttpRequest|sendBeacon|new WebSocket|new Image/.test(src));

// ---------------------------------------------------------------- My stories: the questions
const B = W.BEHAVIORAL, at = {}, kinds = S.kinds;
kinds.forEach((k) => k.ids.forEach((id) => { at[id] = (at[id] || 0) + 1; }));
check('every question of the data belongs to exactly one kind', B.prompts.every((p) => at[p.id] === 1) && Object.keys(at).length === B.prompts.length, B.prompts.filter((p) => at[p.id] !== 1).map((p) => p.id));
check('the most asked questions come first in every list', kinds.every((k, i) => !i || kinds[i - 1].n >= k.n) && kinds.slice(0, 7).every((k) => S.freq(k) === 3), kinds.slice(0, 8).map((k) => [k.id, k.n]));
// The page says that five stories answer about 8 in 10 questions: counted with the reports of each kind.
['all', 'support', 'solutions', 'devops', 'pm', 'data-ai', 'analyst'].forEach((role) => {
  const five = S.first(role), covers = new Set([].concat(...five.map((k) => [k].concat(S.also(k))))), story = kinds.filter((k) => !S.question(k.ids[0], 'all').talk), sum = (l) => l.reduce((n, k) => n + k.n, 0), part = sum(story.filter((k) => covers.has(k))) / sum(story);
  check('five stories answer about 8 in 10 questions, for ' + role, five.length === 5 && new Set(five).size === 5 && part > 0.75 && part < 0.86 && five.every((k) => S.also(k).length && S.think[k.id]), [five.map((k) => k.id), part]);
});
const all = [].concat(...kinds.map((k) => k.ids.map((id) => S.question(id, 'all', true))));
check('each question says what they want to hear, a mistake, and what comes next', all.every((q) => q.ask && q.want && q.trap && q.look.length > 1 && q.next.length && q.fields.length === 4), all.filter((q) => !(q.trap && q.look.length > 1 && q.next.length)).map((q) => q.id));
check('each value of an employer has a question', B.employers.every((e) => S.expect(e, 'all').every((x) => S.prompt[x.pid])));
const shown = [];
kinds.forEach((k) => k.ids.forEach((id) => ['all'].concat(S.prompt[id].roles).forEach((r) => [true, false].forEach((own) => { const q = S.question(id, r, own); shown.push(...[q.ask, q.want, q.trap].concat(q.look, q.frames, q.also, ...q.next.map((n) => [n.q, n.a]), q.example ? q.example.parts || [q.example.text] : []).map((t) => [id, t])); }))));
B.employers.forEach((e) => { e.about.forEach((a) => shown.push([e.id, S.clean(a.text)])); (S.would[e.id] || []).forEach((x) => x.forEach((t) => shown.push([e.id, t]))); });
const find = (re) => [...new Set(shown.filter((x) => re.test(x[1])).map((x) => x[0] + ': ' + String(x[1]).match(re)[0]))];
check('no names of the older pages in the texts', !find(/\b(study guides?|study sheets?|this page|the prompt on|more important|less important|can skip)\b/i).length, find(/\b(study guides?|study sheets?|this page|the prompt on|more important|less important|can skip)\b/i));
const personal = kinds.map((k) => k.ids.map((id) => ['all'].concat(S.prompt[id].roles).map((r) => [true, false].map((own) => S.question(id, r, own).ask)))).flat(Infinity).filter((t) => /(^|[.!?] )You (were|are|have|had|lack|do not|did not)\b/.test(t));
check('no question tells readers something about themselves', !personal.length, personal);
check('no long dashes', !find(/[\u2013\u2014]/).length && !/[\u2013\u2014]/.test(src + read('terms.html') + read('workstyles.html')), find(/[\u2013\u2014]/));

// ---------------------------------------------------------------- Words
const T = open('terms.html', '#g-dns', {}), V = T.Words.make(T.GLOSSARY, T.PICKS, (T.MOVED || {}).topics, T.Prep.impOf);
const files = []; (function walk(d) { fs.readdirSync(path.join(SITE, d), { withFileTypes: true }).forEach((f) => { const p = d ? d + '/' + f.name : f.name; if (f.isDirectory()) walk(p); else if (/\.(js|html)$/.test(f.name)) files.push(p); }); })('');
const links = [...new Set([].concat(...files.map((f) => [...read(f).matchAll(/terms\.html[^"'\s\\)]*#g-([a-z0-9][a-z0-9-]*)/g)].map((m) => m[1]))))];
check('every word that a page links to exists', links.every((id) => V.has(id)), links.filter((id) => !V.has(id)));
check('a word opens under the anchor that other pages use', /<article[^>]* id="g-dns"/.test(T.html()) && /IP address/.test(plain(T.html())) && /Example/.test(T.html()));
const ids = T.GLOSSARY.map((g) => g.id), step = Math.ceil(ids.length / 6);
check('so does any other word', ids.filter((x, i) => i % step === 0).every((id) => new RegExp('id="g-' + id + '"').test(open('terms.html', '#g-' + id, {}).html())));
check('ids are unique and safe in an address', new Set(ids).size === ids.length && ids.every((id) => /^[a-z0-9][a-z0-9-]*$/.test(id)));
const letters = V.letters(), rows = [].concat(...letters.map((l) => l.list)), there = new Set([].concat(...rows.map((id) => [id].concat(V.twins(id)))));
check('each word is under a letter, or under a word with the same name', ids.every((id) => there.has(id)) && rows.length === new Set(rows).size && letters.length <= 27, ids.filter((id) => !there.has(id)).slice(0, 5));
check('each word leads to a topic', ids.every((id) => V.topics(id).length && T.StudyMap.subject(V.topics(id)[0])), ids.filter((id) => !V.topics(id).length).slice(0, 5));
const top = (q) => V.find(q).slice(0, 1).map((id) => V.by[id].term)[0];
[['dns', 'DNS'], ['What is DNS?', 'DNS'], ['tcp', 'TCP'], ['partition', 'Partition'], ['indexes', 'Index'], ['network address translation', 'NAT'], ['critical path', 'Critical path']].forEach((x) => check('search for "' + x[0] + '" finds ' + x[1], top(x[0]) === x[1], top(x[0])));
check('no hits for a word that is not there', V.find('qqqq zzzz').length === 0 && V.find('  ').length === 0);
const planned = open('terms.html', '', box({ planPick: { card: '', job: 'aws-support', kind: 'tech', time: '1d' }, log: [{ uid: 'a', kind: 'term', id: 'ttl', rate: 'missed', at: '2026-12-22 10:00' }] })).html();
check('the words of the last plan come first, then the letters', planned.indexOf('Words of my last plan') > 0 && planned.indexOf('Words of my last plan') < planned.indexOf('data-letter="A"'));
check('a word marked Not sure is still marked', /Words I was not sure about/.test(planned) && /data-term="ttl"/.test(planned));
const quizTopic = open('terms.html', '?topic=networking&brief=1', {}).html(), few = open('terms.html', '?ids=dns,ttl,no-such-word&hide=1', {}).html();
check('addresses of the older pages still work', /data-term="dns"/.test(quizTopic) && !/data-letter/.test(quizTopic) && (few.match(/data-term=/g) || []).length === 2 && /class="asked"/.test(few));
check('no links to pages that are gone', !/href="[^"]*(guide|subject|subjects|interview|study|prepare)\.html/.test([planned, quizTopic, T.html(), home, ask, bank, seen('?employer=amazon').html()].join('')));

// ---------------------------------------------------------------- Work Styles practice
const ws = open('workstyles.html', '', box({ ws: { pairs: { at: '2026-12-01 09:00', n: 18, avg: 7.4 } } })).html(), lead = plain((ws.match(/<p class="lead">([\s\S]*?)<\/p>/) || [])[1] || '');
check('Work Styles says in 2 sentences who needs it', (lead.match(/[.!?](\s|$)/g) || []).length === 2 && /online assessment/.test(lead), lead);
check('the last result of the old page is shown', /2026-12-01, 18 pairs, 7\.4 seconds/.test(plain(ws)), plain(ws).slice(0, 300));
check('both parts open', (open('workstyles.html', '?part=pairs', {}).html().match(/class="opt"/g) || []).length === 2 && (open('workstyles.html', '?part=rate', {}).html().match(/class="opt"/g) || []).length === 5);

// ---------------------------------------------------------------- the questions of the guides that a story answers
{
  const site = require('./lib/page.js').page(), A = site.Ask, X = site.Stories, L = X.make(), refs = Object.keys(X.asked), ids = L.kinds.map((k) => k.id), T = A.topic('stories');
  check('each of them is on the site, and names kinds that exist', refs.every((r) => A.topicOf(r) && X.asked[r].split(' ').every((k) => ids.includes(k))), refs.filter((r) => !A.topicOf(r) || !X.asked[r].split(' ').every((k) => ids.includes(k))));
  const open1 = T.core.concat(T.extra).filter((r) => !X.asked[r] && !X.none.includes(r));
  check('every question of the topic "stories" has its kind, or stands in NO_STORY', !open1.length, open1);
  // The kinds stand in their order: the story of the closest one counts, then that of the next one, and then one that fits too.
  const tale = (s) => ({ s, t: 'b', a: 'c', r: 'd', at: '2026-12-24' }), at = (stories, ref) => L.forRef({ stories }, ref), name = (f) => [f.kind.id, f.pid, f.x && f.x.s, f.may && f.may.s];
  same2('the closest kind first', name(at({ 'pm-s02': tale('A late date'), p05: tale('An upset customer') }, 'se#stories')), ['difficult-customer', 'p05', 'An upset customer', null]);
  same2('then the next one', name(at({ 'pm-s02': tale('A late date') }, 'se#stories')), ['bad-news', 'pm-s02', 'A late date', null]);
  same2('without one, the first kind, and the story that can answer it too', name(at({ 'all-b06': tale('A project') }, 'hire#datachoice')), ['decision', 'pm-s05', null, 'A project']);
  check('a question about the work has no story', at({ 'pm-s02': tale('A late date') }, 'network#dns') === null);
  // The link of a practice page opens the story that the page shows, for every question and also when a kind has two stories.
  const many = {}; L.kinds.forEach((k) => k.ids.forEach((id, i) => { many[id] = Object.assign(tale(k.id + ' ' + i), { at: '2026-12-' + (10 + i) }); }));
  const other = refs.filter((r) => { const f = at(many, r); return S.forQ({ stories: many }, f.pid).id !== f.x.id; });
  check('My stories opens the same story that a practice page shows', !other.length, other);
}

console.log('\n' + pass + ' passed, ' + fail + ' failed');
process.exit(fail ? 1 : 0);
