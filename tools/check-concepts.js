// Checks the choices of the cheat sheet (site/data/concepts/) and prints them as text. Run from the repository root:
//   node tools/check-concepts.js linux            what is wrong in the area linux: its name in site/data/subjects.js
//   node tools/check-concepts.js linux --show     ... then the whole area as it reads, each sentence with the pointer that names it
//   node tools/check-concepts.js linux --show boot disk     only these topics or concepts
//   node tools/check-concepts.js linux --file /some/draft.js     a draft that is not in the folder yet, in place of the area's own files
// It reads and prints, and writes nothing. tests/concepts-test.js runs the same checks over all areas.
//
// A problem has to be put right. A note is something to look at again: it may be fine.
'use strict';
const fs = require('fs'), path = require('path'), vm = require('vm');
const SITE = path.join(__dirname, '..', 'site');
const SCRIPTS = {}, code = (f) => (SCRIPTS[f] = SCRIPTS[f] || new vm.Script(fs.readFileSync(path.isAbsolute(f) ? f : path.join(SITE, f), 'utf8'), { filename: f }));

// page(address, box, edit, data): the global object of a page opened at that address, with every data file loaded. box: what the browser has saved.
// edit: { file: function (text) } changes a script first, to try what would happen if somebody changed that file. data: a function that picks
// the files of data/concepts/ (all of them without it).
function page(address, box, edit, data) {
  const u = new URL('http://localhost:8080/site/' + address), node = () => ({ style: {}, dataset: {}, children: [], setAttribute() {}, addEventListener() {}, appendChild() {} });
  box = box || {};
  const w = { console, URLSearchParams, setTimeout, clearTimeout, navigator: {}, history: { replaceState() {} }, addEventListener() {}, fetch: () => new Promise(() => {}),
    location: { protocol: u.protocol, search: u.search, pathname: u.pathname, hash: u.hash, href: u.href, origin: u.origin },
    localStorage: { getItem: (k) => (k in box ? box[k] : null), setItem: (k, v) => { box[k] = v; } },
    document: { head: node(), body: node(), documentElement: node(), createElement: node, createDocumentFragment: node, querySelector: () => null, querySelectorAll: () => [], getElementById: () => null, addEventListener() {} } };
  w.window = w;
  vm.createContext(w);
  w.run = (f) => (edit && edit[f] ? new vm.Script(edit[f](fs.readFileSync(path.join(SITE, f), 'utf8')), { filename: f }) : code(f)).runInContext(w);
  ['data/files.js', 'common.js'].forEach(w.run);
  const done = new Set();
  Object.keys(w.DATA_FILES).forEach((k) => (k === 'concepts' && data ? data(w.DATA_FILES[k]) : w.DATA_FILES[k]).forEach((f) => { if (!done.has(f) && !/card\//.test(f)) { done.add(f); w.run(f); } }));
  ['data/asked.js', 'data/charts/index.js', 'map.js', 'plan.js', 'learn/review.js', 'sections.js', 'interview.js', 'ask.js', 'concepts.js', 'read.js'].forEach(w.run);
  new Set(Object.values(w.CHART_FILES)).forEach(w.run);
  w.GLOSSARY_ALL = w.GLOSSARY;
  return w;
}

const split = (s) => String(s || '').split(/\s+/).filter(Boolean), own = (o, k) => !!o && Object.prototype.hasOwnProperty.call(o, k);
const count = (s) => (String(s).replace(/<[^>]*>/g, ' ').match(/[A-Za-z0-9À-ɏ][^\s]*/g) || []).length;
const plain = (h) => String(h || '').replace(/<sup\b[\s\S]*?<\/sup>/g, '').replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/\s+/g, ' ');
const FIELD = { what: 'short', how: 'more', ex: 'ex', vs: 'vs' }, FOUR = Object.keys(FIELD);
// A pointer of a card in full: "1-2" in the part how of the card tcp is "tcp.more:1-2".
const pointer = (id, part, q, p = q.replace(/^\+/, '')) => (/^\d/.test(p) ? id + '.' + FIELD[part] + ':' + p : /^[a-z]+(:|$)/.test(p) ? id + '.' + p : p);
const ASKS = /^(how|what|why|when|which|who|can|do|does|is|are|tell|describe|walk|a customer|a user|your)\b/i;
// Small words, which a cell may have on its own, and the end of a word, so that "ports" stands for "port".
const SMALL = new Set('a an and are as at but by can example for from has in into is it its no not of on or so that the their this to under until what when which who will with'.split(' '));
const stem = (x) => x.toLowerCase().replace(/(ies|y)$/, 'i').replace(/(ing|ed|es|s|e)$/, '');
// The forms of a verb that its end does not show.
const VERB = Object.fromEntries('send sent, take taken took, do done didn doesn don, make made, choose chosen chose, build built, keep kept, buy bought, sell sold, hold held, pay paid pays, repay repaid repays, lose lost, run ran, write written wrote, break broken broke, know known knew, show shown, give given gave, spend spent, tell told, find found, begin begun began, lay laid lays, say said says, have has had hasn hadn, see seen saw, get got, go gone went, grow grown grew, draw drawn drew, mean meant, bring brought, rise risen, tie tied ties tying'.split(', ').flatMap((l) => l.split(' ').map((x, i, all) => [x, all[0]])));
// Another form of a word counts as the word in a short line: "mapping" for "maps", "sent" for "sends", "it's" for "it".
function root(x) { const y = x.toLowerCase().replace(/['’](s|re|ll|ve|d|t)?$/, ''); return stem(own(VERB, y) ? VERB[y] : y).replace(/([^aeiou])\1$/, '$1'); }
const LITTLE = new Set('when if only one two both each every all any how than then while where they them you your i we our be been being was were do does did more most less least same other others another such per between after before during through over up out off again also about across within inside outside against without instead because whose own yet still just even ever never always have example time'.split(' '));
const bare = (s) => String(s).replace(/[`*"“”()]/g, ' ').split(/[\s,:;]+/).map((x) => x.replace(/[.?!]+$/, '')).filter((x) => x && !SMALL.has(x.toLowerCase()));
// Short forms that need no long form: names, plain words of today, signs in the output of a command, and words written in capitals.
const PLAIN = new Set(('AWS URL URLS RFC SYN ACK FIN RST DROP SQL AAAA TXT MX NS SOA PTR US USA UK EU OK ID IDS PC PCS TV AI IT HR PDF CSV JSON XML YAML HTML CSS API APIS CEO CFO CTO AM PM IBM SAP NASA NOT NULL AND OR SELECT FROM WHERE JOIN GROUP BY ORDER INSERT UPDATE DELETE GET POST PUT PATCH HEAD OPTIONS UTC CREATE TABLE ON INTO ' +
  'DNSSEC QUIC DORA KB MB GB TB PB KIB MIB GIB TIB TIME WAIT CLOSE II III IV COUNT SUM AVG MIN MAX LEFT RIGHT INNER OUTER FULL HAVING LIMIT WITH PARTITION OVER MERGE ASCII ' +
  'CPU VPN FAQ LLC ZIP QR PIN SMS LED B2B EUR ET ACME SHA README EXISTS UNION ALL CASE FILTER IN EXPLAIN DISTINCT').split(' '));
// Names of one area: companies, products, the number of a standard, a code that the sentence itself explains.
const NAMES = {
  ai: 'BLEU ROUGE',
  biz: 'HITRUST CSF IQ GENIUS USDC SR ICD CM MD KFF SNOMED CT LOINC IL RVO SP NICE ARCHIVE FIPS',
  buying: 'PRO NVIDIA BGI MGI EAR99 SEMI',
  customer: 'STAR CCM',
  dc: 'T568A T568B CFCI ATA SCSI GS HPE PASSED NVIDIA DGX NDR GB200 NVL72 SP OM3 OM4 SR LR TIA UL',
  design: 'TLS AUTO APPLY CHANGES',
  industry: 'PJM GS SNOMED CT LOINC FIRST SR GENIUS USDC HBM3E KFF ICD CM FY2025 FY2027 AA SP NICE OASIS COMPASS CIO SP3 ETH VELO AERO CME NGN25 ESZ6 FUT OPT SC BT BR CO CFDI GS1 EAN CA EA FIDO RIDA AFAI IDFA SF',
  market: 'NIQ NAND SK CXMT YMTC CME ICE FIS KORE GSMA SGP SF UMC CEIA OPENGATE ON24 OSARO CEVA JXL REALTOR RPR VCA NVA KCD NIPR JWICS',
  net: 'NXDOMAIN SERVFAIL',
  web: 'PS',
  data: 'VLOOKUP SUMIF FALSE XLOOKUP SUMIFS IMPORTRANGE CALCULATE RANKX',
  code: 'SOLID',
  pm: 'HTTP CR CD3 PLAT WEB RUP',
  screens: 'SHL VS CTRS',
  talk: 'CLEAR BILL',
  trouble: 'SK0'
};

// unexplained(html, areas): the short forms on a page that it never explains. What explains one is its long form: behind it or in front of it ("AMI
// (Amazon Machine Image)", "Amazon Machine Image (AMI)"), beside it in the name of a concept or in the first cell of a line, or in the words of the
// same sentence (inWords). areas: whose NAMES count. longs(w): the long forms of a short form in these areas.
function unexplained(html, areas, longs) {
  const page = html.replace(/<code>[\s\S]*?<\/code>|<span class="lv[\s\S]*?<\/span>/g, ' '), text = plain(page).replace(/Power BI/g, ' '), fine = new Set(areas.flatMap((a) => split(NAMES[a])));
  // A line may also start with the long form: "TTL. Time to live: a limit".
  const names = [...page.matchAll(/<p class="ch">[\s\S]*?<\/p>(?=([\s\S]{0,200}))|<th[\s\S]*?<\/th>|<dt>[\s\S]*?<\/dt>|<h[34][\s\S]*?<\/h[34]>/g)].map((m) => plain(m[0]) + ' ' + plain(m[1] || '').replace(/^\s*What it is:/, '').split(':')[0]);
  // The letters of the short form, in their order, from the start of a word on: "Simple Queue Service" for SQS. An X may stand for "Ex".
  const spelled = (w, name) => {
    const s = name.replace(new RegExp('\\b' + w + '\\b', 'g'), ' ').toLowerCase(), l = w.toLowerCase().replace(/[\d&]/g, '');
    let i = 0;
    for (const c of s.slice(Math.max(0, s.search(new RegExp('\\b' + (l[0] === 'x' ? 'e?' : '') + l[0]))))) if (c === l[i]) i++;
    return i >= l.length;
  };
  return [...new Set((text.match(/\b[A-Z][A-Z0-9&]*[A-Z0-9]s?\b/g) || []).map((w) => w.replace(/s$/, '')))].filter((w) => !/^[A-Z]\d+$/.test(w) && !PLAIN.has(w) && !fine.has(w) &&
    !new RegExp('\\b' + w + "(?:['’]?s)? \\([A-Za-z]|\\(" + w + 's?\\)').test(text) && !names.some((n) => new RegExp('\\b' + w + 's?\\b').test(n) && spelled(w, n)) && !(longs ? longs(w) : []).some((l) => inWords(text, w, l)));
}
// "CMS, the federal Medicare and Medicaid agency, pays ...": one sentence with both, the short form and the long one.
const inWords = (text, w, long) => text.split(/[.?!] /).some((s) => new RegExp('\\b' + w + 's?\\b').test(s) && s.toLowerCase().includes(long.toLowerCase()));

// The words of a short line that the text of its concept does not have. A small word, another form of a word, or the month of a date is none of them.
function strange(C, id, line) {
  const x = C.card(id, 'full'), all = [x.name, x.full].concat(x.parts.flatMap((p) => (p.pieces || []).map((y) => y.text || (y.cells || []).join(' ')))).flatMap(bare), src = new Set(all.map((w) => root(w)));
  const has = (w, y = w.toLowerCase().replace(/['’]s$/, '')) => LITTLE.has(y) || SMALL.has(y) || src.has(root(w)) || !/[a-z0-9]/i.test(w) || (/^[\d.,]+%?\+?$/.test(w) && all.includes(w.replace(/[%+]+$/, ''))) || (/^\d{4}-\d\d$/.test(w) && all.some((z) => z.startsWith(w + '-')));
  return bare(line).filter((w) => !has(w) && !w.split('/').every((z) => has(z)));
}
// Those that a reader has compared with the text stand in tests/concepts-starts.json, as "line tcp". A number never does.
const RECORD = path.join(__dirname, '..', 'tests', 'concepts-starts.json'), SEEN = fs.existsSync(RECORD) ? JSON.parse(fs.readFileSync(RECORD, 'utf8')) : {};

// What is the same for every area of a page W: the names of all concepts, and the questions of the site.
const SHARED = new WeakMap();
function shared(W) {
  if (SHARED.has(W)) return SHARED.get(W);
  const D = W.CONCEPTS, names = [...new Set(Object.values(D.topics).flatMap(split))].map((id) => [id, W.Concepts.card(id, '15').name]), questions = new Set();
  W.SUBJECTS.forEach((g) => g.list.forEach((t) => { const x = W.Ask.topic(t.id); x.core.concat(x.extra).forEach((r) => questions.add(String((W.Ask.q(r, null) || {}).ask || '').toLowerCase())); }));
  SHARED.set(W, { names, questions, known: new Set(names.map((x) => x[0])) });
  return SHARED.get(W);
}

// draft: it is only a part of the area, so a missing topic is no problem.
// problems(W, area): { bad: [[what is wrong, [where]]], notes: the same }, for one area, or for all of them without the second argument.
function problems(W, area, draft) {
  const D = W.CONCEPTS, C = W.Concepts, bad = [], notes = [], say = (name, l) => { if (l.length) bad.push([name, [...new Set(l)]]); }, note = (name, l) => { if (l.length) notes.push([name, [...new Set(l)]]); };
  const { names, questions, known } = shared(W), by = {}, groups = W.SUBJECTS.filter((g) => !area || g.id === area), topics = groups.flatMap((g) => g.list.map((t) => t.id)).filter((t) => own(D.topics, t));
  const ids = [...new Set(topics.flatMap((t) => split(D.topics[t])))], here = new Set(ids), cards = Object.keys(D.cards).filter((id) => !area || here.has(id));
  const at = (id, v) => C.card(id, v).parts, pieces = (id, v) => at(id, v).flatMap((p) => p.pieces || []).filter((x) => x.text), partIds = (id, v) => at(id, v).map((p) => p.id);
  const inOwn = C.talks, talk = new Set(topics.filter(inOwn).flatMap((t) => split(D.topics[t])));
  const texts = [...new Set(ids.flatMap((id) => split((D.cards[id] || {}).texts)))], isText = (r) => !C.word(r) && !!W.Ask.q(r, null), rows = C.lines().filter((x) => !area || here.has(x.id));

  // topics and concepts
  say('a topic of this file belongs to no area of the site', Object.keys(D.topics).filter((t) => !W.StudyMap.subject(t) || W.StudyMap.subject(t).id !== t));
  (draft ? note : say)('a topic has no concepts yet', groups.flatMap((g) => g.list.map((t) => t.id)).filter((t) => !own(D.topics, t)));
  say('a topic has fewer than 3 or more than 12 concepts', topics.filter((t) => { const n = split(D.topics[t]).length; return n < 3 || n > 12; }).map((t) => t + ' ' + split(D.topics[t]).length));
  say('a topic names a concept twice', topics.filter((t) => new Set(split(D.topics[t])).size !== split(D.topics[t]).length));
  say('a concept is no word of the word list and has no card with name and what', ids.filter((id) => !C.word(id) && !(own(D.cards, id) && D.cards[id].what && D.cards[id].name)));
  say('a card stands in no topic', Object.keys(D.cards).filter((id) => !known.has(id)));
  names.forEach(([id, n]) => { (by[n.toLowerCase()] = by[n.toLowerCase()] || []).push(id); });
  say('two concepts have the same name', Object.keys(by).filter((n) => by[n].length > 1 && by[n].some((id) => here.has(id))).map((n) => n + ': ' + by[n].join(' ')));
  const asks = (n) => /\?\W*$/.test(n) || questions.has(n.toLowerCase()) || ASKS.test(n);
  say('a word of the list capital is in no topic, or starts with a capital letter without it', area ? [] : split(D.capital).filter((id) => !known.has(id) || !/^[a-z]/.test((D.cards[id] || {}).name || (C.word(id) || {}).term || '')));
  say('a concept is called like a question', names.filter(([id, n]) => here.has(id) && asks(n)).map((x) => x.join(': ')));

  // cards
  say('a pointer names nothing, or a row of a table, which is no sentence', cards.flatMap((id) => FOUR.flatMap((k) => split(D.cards[id][k]).filter((p) => p !== '-' && !C.read(pointer(id, k, p)).some((x) => x.text)).map((p) => id + ' ' + k + ': ' + p))));
  say('a field of a card is unknown', cards.flatMap((id) => Object.keys(D.cards[id]).filter((k) => !['name', 'full', 'what', 'how', 'ex', 'vs', 'not', 'texts', 'also', 'only'].includes(k)).map((k) => id + ' ' + k)));
  say('a card is only for a job or a round that does not exist', cards.flatMap((id) => split(D.cards[id].only).filter((x) => !W.PATHS.jobs.some((j) => j.id === x) && !own(D.areas, x)).map((x) => id + ' ' + x)));
  say('a text or a smaller word does not exist', cards.flatMap((id) => split(D.cards[id].texts).filter((r) => !isText(r)).concat(split(D.cards[id].also).filter((w) => !C.word(w))).map((x) => id + ': ' + x)));
  say('a checked text of a topic belongs to no concept (name it in texts of the concept that it is about)', topics.flatMap((t) => { const x = W.Ask.topic(t); return x.core.concat(x.extra).filter((r) => !texts.includes(r) && !split(D.skip).includes(r)).map((r) => t + ': ' + r); }));
  say('a smaller word has nothing to say', cards.flatMap((id) => split(D.cards[id].also).filter((w) => C.word(w) && !at(w, '15').length).map((w) => id + ': ' + w)));
  say('a text to skip does not exist, or a concept has it too', split(D.skip).filter((r) => !isText(r) || texts.includes(r)));
  say('a concept does not say what it is', ids.filter((id) => !at(id, '60').some((p) => p.id === 'what')));
  say('60 min lacks how it works, an example or a comparison, and the card does not mark the gap with "-"', ids.flatMap((id) => FOUR.filter((k) => !partIds(id, '60').includes(k) && (D.cards[id] || {})[k] !== '-').map((k) => id + ' ' + k)));
  say('only an example or a comparison may be missing', ids.flatMap((id) => ['what', 'how'].filter((k) => (D.cards[id] || {})[k] === '-').map((k) => id + ' ' + k)));
  note('no example', ids.filter((id) => !partIds(id, '60').includes('ex')));
  note('no comparison', ids.filter((id) => !partIds(id, '60').includes('vs')));
  const amount = (id, v) => count(pieces(id, v).map((x) => x.text).join(' '));

  // the short lines of 15 min
  const lines = ids.filter((id) => own(D.lines, id)).map((id) => [id, D.lines[id]]), quote = ([id, l]) => id + ' "' + l + '"';
  say('a concept has no short line for 15 min', ids.filter((id) => !own(D.lines, id)));
  say('a short line has more than 12 words', lines.filter(([, l]) => count(l) > 12).map(quote));
  say('a short line starts with The, A or It is, starts small, or ends with a mark', lines.filter(([, l]) => /^(the|a|an|it is|it's) /i.test(l) || /^[a-z](?![A-Z])/.test(l) || (/[.?!]$/.test(l) && !/\betc\.$/.test(l))).map(quote));
  say('a short line gives advice for an interview', lines.filter(([id, l]) => !talk.has(id) && C.advises(id, l, true)).map(quote));
  say('a short line has a word or a number that the text of its concept does not have (compare the line with the text. Words that are right can stay: node tests/concepts-test.js --accept)', lines.flatMap(([id, l]) => {
    const miss = strange(C, id, l).filter((w) => /\d/.test(w) || !split(SEEN['line ' + id]).includes(w));
    return miss.length ? [quote([id, l]) + ': ' + miss.join(', ')] : [];
  }));
  say('more than 110 words in 60 min', ids.map((id) => [id, amount(id, '60')]).filter((x) => x[1] > 110).map((x) => x.join(' ')));
  // "It is not allowed at the apex" says something false when it does not stand behind the sentence that "it" refers to. First in a part, "it" is the
  // concept itself, but not in a sentence of the field vs, which speaks of the other thing.
  const prior = (f) => { const m = /^(.*:)(\d+)(?:\/(\d+))?/.exec(f); return m && (m[3] > 1 ? m[1] + m[2] + '/' + (m[3] - 1) : m[2] > 1 && !(m[3] > 1) ? m[1] + (m[2] - 1) : ''); };
  say('a sentence starts with "It" or "This" and does not stand behind the one that it refers to', ids.flatMap((id) => ['60', 'full'].flatMap((v) => at(id, v).flatMap((p) => (p.pieces || []).filter((x, i) => /^(it|its|they|their|this|that|these|those|both)\b/i.test(x.text) && (i ? p.pieces[i - 1].from !== prior(x.from) : /\.vs:[2-9]/.test(x.from))).map((x) => id + ' ' + p.id + ': ' + x.from + ' "' + x.text.slice(0, 50) + '"')))));
  note('a part starts with "It" or "This": it has to mean the concept itself', ids.flatMap((id) => at(id, '60').flatMap((p) => p.pieces.slice(0, 1).filter((x) => /^(it|its|they|their|this|that|these|those|both)\b/i.test(x.text) && !/^[^#]*\.\w+:1$/.test(x.from)).map((x) => id + ' ' + p.id + ': ' + x.from + ' "' + x.text.slice(0, 50) + '"'))));
  say('an example says "Example" again', ids.flatMap((id) => at(id, 'full').filter((p) => p.id === 'ex').flatMap((p) => p.pieces).filter((x) => /^(for (example|instance)|examples?)\b/i.test(x.text)).map((x) => x.from)));
  say('Full lacks a line of 60 min', ids.filter((id) => { const b = pieces(id, 'full').map((x) => x.text); return pieces(id, '60').some((x) => !b.includes(x.text)); }));
  say('a concept says a sentence twice', ids.filter((id) => { const l = pieces(id, 'full').map((x) => x.text); return new Set(l).size !== l.length; }));
  const seen = {}, twice = []; ids.forEach((id) => pieces(id, '60').forEach((x) => { if (seen[x.from] && seen[x.from] !== id) twice.push(x.from + ' in ' + seen[x.from] + ' and ' + id); seen[x.from] = id; }));
  note('two concepts say the same sentence', twice);
  say('a sentence gives advice for an interview', ids.filter((id) => !talk.has(id)).flatMap((id) => pieces(id, 'full').filter((x) => C.advises(x.from.replace(/\..*$/, ''), x.text, true)).map((x) => x.from + ' "' + x.text.slice(0, 70) + '"')));
  say('a sentence speaks as "I" or "we"', ids.filter((id) => !talk.has(id)).flatMap((id) => pieces(id, '60').filter((x) => /\b(I|I'm|I'd|I'll|I've|my|we|our)\b(?!\/O)/.test(x.text.replace(/`[^`]*`|"[^"]*"|'[^']*'(?!\w)|\b(tier|type|phase|part|class|level|title|stage|division|category|annex|soc \d type) I\b/gi, ' '))).map((x) => x.from + ' "' + x.text.slice(0, 70) + '"')));
  say('a sentence to leave out does not exist', split(D.drop).filter((p) => !C.there(p)));

  // the checked texts of Full
  say('a text has a question or nothing as its title (give it another one in titles)', texts.map((r) => [r, C.title(r)]).filter(([, t]) => !t || /\?\W*$/.test(t) || questions.has(t.toLowerCase()) || /^["“]/.test(t)).map((x) => x.join(': ')));
  const drawn = texts.map((r) => [r, W.Ask.read(r, C.rest(r, {}))]), refOwn = (r) => inOwn(W.Ask.topicOf(r));
  note('a text has almost nothing to read in Full', drawn.filter(([, x]) => !x || plain(x.html).length < 80).map((x) => x[0]));
  // The whole drawing of a text is read here, paragraph by paragraph and cell by cell, so this also finds a place that the engine does not look at.
  say('a text gives advice for an interview (leave the sentence out with drop)', drawn.filter(([r, x]) => x && !refOwn(r)).flatMap(([r, x]) => x.html.split(/<\/(?:p|li|td|th|h\d|dt|dd|pre|span|summary|figcaption)>/).map(plain).filter((h) => C.advises(r, h)).slice(0, 2).map((h) => r + ': ' + h.trim().slice(0, 150))));

  // The texts were written for the question pages: with talks ("They ask: ... You say: ..."), likely questions, key points in the words of the
  // person who answers, and paragraphs that start with a question. On this page nothing asks the reader.
  const lines60 = (x) => x.html.replace(/<pre\b[\s\S]*?<\/pre>/g, '\n').split(/<\/(?:p|li|td|th|h\d|dt|dd|summary|figcaption)>|\n/).map((h) => plain(h).trim()).filter(Boolean), other = drawn.filter(([r, x]) => x && !refOwn(r));
  say('a text of Full has a talk with an interviewer, or a likely question', other.flatMap(([r, x]) => lines60(x).filter((h) => /\b(they ask|you say)\b[^.?!]{0,30}:|^then( \([^)]*\))?:|^(likely question|follow-up (chain|\d))/i.test(h)).slice(0, 2).map((h) => r + ': ' + h.slice(0, 90))));
  say('a key point of a section speaks as "I"', other.filter(([r]) => !r.includes('#')).flatMap(([r]) => (C.rest(r, {}).points || []).filter((h) => C.spoken(h)).map((h) => r + ': ' + h.slice(0, 90))));
  // A question in bold at the start of a paragraph, as the page draws it. In a list of questions for a customer or for a log, each line is one: that stays.
  const leads = (h) => (h.match(/<(li|p)\b[^>]*>(?:(?!<\/?(?:li|p)\b)[\s\S])*<\/\1>/g) || []).map((y) => /^<[^>]*>\s*(?:<(b|strong)>([\s\S]*?\?["”]?)<\/\1>|(&quot;(?:(?!&quot;)[\s\S])*\?&quot;)(?=\s*[A-Z]))\s*(?=\S)(?!<\/)/.exec(y)).filter(Boolean).map((m) => plain(m[2] || m[3]).trim());
  say('a paragraph of a text in Full starts with a question (give it a plain name in heads)', other.flatMap(([r, x]) => leads(x.html).map((q) => r + ': ' + q)));
  say('a name in heads is a question, or too long', Object.keys(D.heads).filter((q) => D.heads[q] !== '-' && (/\?/.test(D.heads[q]) || count(D.heads[q]) > 12 || /^((what|how|when|which|where|who|why) )?(is|are|do|does|did|can|could|will|would|should)\b|^(tell|describe|walk)\b/i.test(D.heads[q]))).map((q) => q + ': ' + D.heads[q]));

  // tables
  say('a line of a table names a concept that is in no topic', C.lines().filter((x) => !known.has(x.id)).map((x) => x.table + ' ' + x.id));
  say('a line of a table has no source, or the wrong version', rows.filter((x) => !x.source.length || x.source.some((p) => !C.read(p).length) || !['15', '60', 'full'].includes(x.from)).map((x) => x.id + ': ' + x.source.join(' ')));
  const heads = (p) => { const m = /^([^#.]+)(?:#([^.]+))?\.table/.exec(p), t = m && (m[2] ? W.INTERVIEW[m[1]].topics.find((y) => y.id === m[2]) : null); return t ? t.table.head : []; };
  say('a cell written by hand has a number, a command or a word that its source does not have', rows.filter((x) => x.table !== 'pairs').flatMap((x) => {
    const about = x.source.map((p) => C.word(p.split('.')[0])).filter(Boolean).flatMap((g) => [g.term, g.full || '']).concat(C.card(x.id, '15').name, x.source.flatMap(heads));
    const src = new Set(x.source.flatMap((p) => C.read(p)).map((y) => (y.cells ? y.cells.join(' ') : y.text)).concat(about).flatMap(bare).map(stem));
    return [x.left, x.right].filter(Boolean).flatMap(bare).filter((w) => !src.has(stem(w))).map((w) => x.id + ', ' + (x.left || x.source[0]) + ': "' + w + '"');
  }));
  // A reader sees a line alone, without its concept: "79" and "Daily" say nothing there. An address is its own name (0.0.0.0/0, /24).
  const lefts = rows.map((x) => { const y = C.cells(x).map((c) => String(c || '').replace(/[`*]/g, '').trim()); return { id: x.id, table: x.table, left: y[0], right: y[1] }; });
  say('the left cell of a line is only a number or a sign', lefts.filter((x) => !/[a-z]/i.test(x.left) && !/^(\d+\.)+\d+|^\/\d+$/.test(x.left)).map((x) => x.id + ': ' + x.left));
  say('the left cell of a line is a question', lefts.filter((x) => /\?$/.test(x.left)).map((x) => x.id + ': ' + x.left));
  say('the right cell of a line starts with the left one', lefts.filter((x) => x.table === 'facts' && x.right.toLowerCase().startsWith(x.left.toLowerCase()) && !/^\w/.test(x.right.slice(x.left.length))).map((x) => x.id + ': ' + x.left + ' | ' + x.right.slice(0, 60)));
  say('a line of a table is empty', rows.filter((x) => { const y = C.cells(x); return !y[0] || !y[1]; }).map((x) => x.id + ': ' + x.source.join(' ')));
  note('a line of a table has more than 40 words', rows.map((x) => [x, count(C.cells(x).join(' '))]).filter((x) => x[1] > 40).map(([x, n]) => x.table + ' ' + x.id + ' ' + n));

  // short forms, with every concept of the area on one sheet
  groups.forEach((g) => {
    const l = [...new Set(g.list.flatMap((t) => split(D.topics[t.id])))], done = C.speller(g.id, l), long = C.longs(g.id), out = {};
    const told = l.map((id) => C.card(id, '15').name.replace(/`/g, ''));
    const all = l.flatMap((id) => at(id, '60').map((p) => done(p.pieces.map((x) => x.text).join(' ')))).concat(rows.filter((x) => l.includes(x.id)).flatMap((x) => C.cells(x).map(done))).join(' ').replace(/`[^`]*`|Power BI/g, ' ');
    (all.match(/\b[A-Z][A-Z0-9]+s?\b/g) || []).map((w) => w.replace(/s$/, '')).forEach((w) => { if (!/^[A-Z]\d+$/.test(w) && !PLAIN.has(w) && !split(NAMES[g.id]).includes(w) && !told.some((n) => n.split(/\W+/).includes(w)) && !(own(long, w) && inWords(all, w, long[w])) && !new RegExp('\\b' + w + "(?:['’]?s)? \\(|\\(" + w + 's?\\)').test(all)) out[w] = true; });
    say('a short form is never explained (name its word in short, or its long form and where that stands in forms)', Object.keys(out));
  });
  say('a word in short does not exist or has no long form', Object.keys(D.short).filter((a) => !area || a === area).flatMap((a) => split(D.short[a])).filter((id) => !C.word(id) || !C.word(id).full));
  say('a long form in forms does not stand where it says', Object.keys(D.forms).filter((a) => !area || a === area || a === 'all').flatMap((a) => Object.keys(D.forms[a]).filter((k) => { const [long, from] = D.forms[a][k], g = C.word(from.split('.')[0]) || {}, src = new Set(C.read(from).map((y) => (y.cells ? y.cells.join(' ') : y.text)).concat(g.term || '', g.full || '').flatMap(bare).map(stem)); return !/^https:\/\//.test(from) && bare(long).some((w) => !src.has(stem(w))); })));
  return { bad, notes, ids, rows, texts };
}

// show(W, area, only): the area as it reads in 60 min, with the short line of 15 min above it.
function show(W, area, only) {
  const D = W.CONCEPTS, C = W.Concepts, out = [], want = (id) => !only.length || only.includes(id);
  W.SUBJECTS.filter((g) => g.id === area).forEach((g) => g.list.filter((t) => own(D.topics, t.id)).forEach((t) => {
    const l = split(D.topics[t.id]).filter((id) => want(id) || want(t.id));
    if (!l.length) return;
    out.push('\n## ' + t.id + ': ' + t.name);
    l.forEach((id) => {
      const x = C.card(id, '60');
      out.push('\n' + x.name + (x.full ? ' (' + x.full + ')' : '') + '  [' + id + ']');
      out.push('  15 min: ' + (D.lines[id] || 'NO LINE'));
      x.parts.forEach((p) => out.push('  ' + p.name + ':' + p.pieces.map((y) => '\n    ' + y.text + '  {' + y.from + '}').join('')));
      const c = D.cards[id] || {}; if (c.texts || c.also) out.push('  Full adds: ' + [c.texts, c.also && 'smaller words ' + c.also].filter(Boolean).join('; '));
    });
  }));
  const rows = C.lines().filter((x) => (only.length ? only.includes(x.id) : W.SUBJECTS.filter((g) => g.id === area).some((g) => g.list.some((t) => split(D.topics[t.id]).includes(x.id)))));
  ['facts', 'commands', 'pairs'].forEach((t) => { const l = rows.filter((x) => x.table === t); if (l.length) out.push('\n## Table: ' + t + '\n' + l.map((x) => { const y = C.cells(x); return '  ' + x.from.padEnd(5) + x.group.padEnd(10) + y[0] + ' | ' + y[1] + '  {' + x.id + ': ' + x.source.join(' ') + '}'; }).join('\n')); });
  return out.join('\n');
}

// The parts that a file of data/concepts/ hands to add, as [{ area, topics, cards, ... }].
function partsOf(file) {
  const out = [], w = { CONCEPTS: { add: (area, x) => out.push(Object.assign({ area }, x)) } };
  w.window = w; vm.createContext(w); code(file).runInContext(w);
  return out;
}
// twice(files): what two files both say about a topic, a card or a title, as "card tls: net.js web.js".
function twice(files) {
  const at = {}, out = [];
  files.forEach((f) => partsOf(f).forEach((x) => ['topics', 'lines', 'cards', 'titles'].forEach((k) => Object.keys(x[k] || {}).forEach((id) => { const n = k.slice(0, -1) + ' ' + id; (at[n] = at[n] || []).push(path.basename(f)); }))));
  Object.keys(at).forEach((n) => { if (at[n].length > 1) out.push(n + ': ' + at[n].join(' ')); });
  return out;
}

module.exports = { partsOf, twice, unexplained, page, problems, show, strange, pointer, split, count, plain, FOUR, RECORD };
if (require.main === module) {
  const args = process.argv.slice(2), i = args.indexOf('--file'), file = i < 0 ? '' : path.resolve(args.splice(i, 2)[1]), s = args.indexOf('--show'), only = s < 0 ? [] : args.splice(s).slice(1), area = args[0];
  if (!area) { console.log('Name an area, such as linux. The lines at the top of this file show how.'); process.exit(1); }
  // A draft takes the place of the area's own files. The others are loaded too, because the areas name concepts of each other.
  const of = (f) => path.basename(f, '.js').replace(/-\d+$/, ''), W = page('read.html', {}, null, (l) => l.filter((f) => !file || !/\/concepts\//.test(f) || of(f) !== area).concat(file ? [file] : []));
  const r = problems(W, area, file), two = twice(W.DATA_FILES.concepts.filter((f) => /\/concepts\//.test(f) && !(file && of(f) === area)).concat(file ? [file] : []));
  if (two.length) r.bad.push(['two files say something about the same thing (leave it out of yours: a topic can name a concept of another area without a card)', two]);
  if (s >= 0) console.log(show(W, area, only) + '\n');
  r.notes.forEach(([name, l]) => console.log('note: ' + name + ' (' + l.length + ')\n    ' + l.join('\n    ')));
  r.bad.forEach(([name, l]) => console.log('PROBLEM: ' + name + ' (' + l.length + ')\n    ' + l.join('\n    ')));
  console.log(r.ids.length + ' concepts, ' + r.rows.length + ' lines in tables, ' + r.texts.length + ' texts in Full. ' + (r.bad.length ? r.bad.reduce((n, x) => n + x[1].length, 0) + ' problems.' : 'No problems.'));
  process.exit(r.bad.length ? 1 : 0);
}
