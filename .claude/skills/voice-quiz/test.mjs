#!/usr/bin/env node
// Checks for site/learn/review.js and quiz.mjs. Run from anywhere: node .claude/skills/voice-quiz/test.mjs
// It starts serve.js on a free port with a temporary answer log, so private/ is never touched.
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import net from 'node:net';
import vm from 'node:vm';
import { spawn, spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..', '..', '..');
const Learn = createRequire(import.meta.url)(path.join(ROOT, 'site', 'learn', 'review.js'));
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'voice-quiz-test-'));
let passed = 0;
function ok(name, fn) { fn(); passed++; console.log('ok  ' + name); }

// ---------------------------------------------------------------- review.js
const MIN = 60e3, H = 60 * MIN, D = 24 * H, now = new Date('2026-12-23T15:00:00').getTime();
let n = 0;
const e = (id, at, right, extra) => Object.assign({ kind: 'quiz', id, at: new Date(at).toISOString(), ok: right, uid: 'u' + n++ }, extra || {});

ok('status and due follow the rules of Study next', () => {
  const st = (es, t) => Learn.state(es, { now: t || now });
  assert.strictEqual(st([e('a', now - H, false)]).status, 'missed');
  assert.strictEqual(st([e('a', now - H, true, { guess: true })]).status, 'missed', 'a guessed right answer is missed');
  assert.strictEqual(st([e('a', now - 2 * D, false), e('a', now - D, true)]).status, 'learning');
  assert.strictEqual(st([e('a', now - D, true)]).due, true, 'due 1 day after the first right day');
  assert.strictEqual(st([e('a', now - H, true)]).due, false);
  assert.strictEqual(st([e('a', now - 3 * D, true), e('a', now - D, true)]).status, 'mastered');
  assert.strictEqual(st([e('a', now - H, false), e('a', now - H + MIN, true, { repeat: true })]).status, 'missed', 'a repeat in the same session does not count');
});
ok('the older counts of the quiz page fill in only where the log has no answer', () => {
  const log = [e('a', '2026-12-22T10:00', true), e('c', '2026-12-22T10:00', true, { repeat: true })];
  const st = Learn.states(log, { ids: ['a', 'b', 'c', 'd'], now, qstats: { a: { last: 0 }, b: { last: 0, t: 1 }, c: { last: 1 }, e: { last: 0 } } });
  assert.strictEqual(st.a.status, 'learning'); assert.ok(!st.a.old, 'the log wins over the counts');
  assert.strictEqual(st.b.status, 'missed'); assert.ok(st.b.old);
  assert.strictEqual(st.c.status, 'learning'); assert.ok(st.c.old, 'a repeat alone is no answer');
  assert.ok(!st.e, 'only the ids asked for');
  const L = Learn.lists(st, ['a', 'b', 'c', 'd']);
  assert.deepStrictEqual([L.missed, L.unseen, L.due.indexOf('b')], [['b'], ['d'], -1]);
});
ok('short schedule: 10 minutes, 1 hour, 4 hours, then done after 3 right', () => {
  const at = now + 20 * H, t0 = now - 30 * MIN, sh = (es, t) => Learn.state(es, { now: t, interviewAt: at }).short;
  assert.strictEqual(sh([e('a', t0, false)], t0 + 5 * MIN).due, false);
  assert.strictEqual(sh([e('a', t0, false)], t0 + 11 * MIN).due, true);
  assert.strictEqual(sh([e('a', t0, false), e('a', t0 + 8 * MIN, true, { repeat: true })], t0 + 70 * MIN).due, true);
  assert.strictEqual(sh([e('a', t0, false), e('a', t0 + 8 * MIN, true), e('a', t0 + 70 * MIN, true), e('a', t0 + 6 * H, true)], t0 + 7 * H).done, true);
  assert.strictEqual(sh([e('b', t0, true)], t0 + 3 * H).nextDue, t0 + 4 * H);
  const fin = sh([e('c', t0, false), e('c', t0 + 8 * MIN, true), e('c', t0 + 70 * MIN, true), e('c', t0 + 6 * H, true)], at - 2 * H);
  assert.strictEqual(fin.due && fin.final, true, 'the final review brings back what was missed');
  assert.strictEqual(sh([e('c', t0, false)], at + H).due, false, 'nothing is due after the interview');
});
ok('redo puts wrong answers given as sure first', () => {
  const at = now + 20 * H, log = [e('m1', now - H, false, { conf: 'sure' }), e('m2', now - H, false), e('k', now - 2 * D, true)];
  const st = Learn.states(log, { now, interviewAt: at });
  assert.deepStrictEqual(Learn.redo(st, ['m2', 'm1', 'k', 'new'], { now, interviewAt: at }), ['m1', 'm2', 'k']);
  assert.deepStrictEqual(Learn.lists(st, ['m2', 'm1', 'k', 'new']).unseen, ['new']);
});
ok('interleave alternates keys and keeps the order inside each', () => {
  assert.deepStrictEqual(Learn.interleave(['a1', 'a2', 'a3', 'b1', 'b2', 'c1'], (x) => x[0]), ['a1', 'b1', 'c1', 'a2', 'b2', 'a3']);
});

// ---------------------------------------------------------------- quiz.mjs against a real serve.js
function freePort() { return new Promise((res) => { const s = net.createServer(); s.listen(0, () => { const p = s.address().port; s.close(() => res(p)); }); }); }
function quiz(args, env) {
  const r = spawnSync(process.execPath, [path.join(HERE, 'quiz.mjs')].concat(args), { cwd: ROOT, env: Object.assign({}, process.env, env), encoding: 'utf8' });
  return r.stdout + r.stderr;
}
function lines(file) { try { return fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)); } catch (err) { return []; } }

const port = await freePort(), served = path.join(TMP, 'served.jsonl');
const server = spawn(process.execPath, [path.join(ROOT, 'serve.js'), String(port)], { cwd: ROOT, env: Object.assign({}, process.env, { ANSWERS_FILE: served }), stdio: 'ignore' });
try {
  for (let i = 0; i < 50; i++) { try { const r = await fetch('http://localhost:' + port + '/api/answers', { method: 'HEAD' }); if (r.ok) break; } catch (err) { /* not yet */ } await new Promise((r) => setTimeout(r, 100)); }
  const env = { QUIZ_SERVER: 'http://localhost:' + port, QUIZ_SESSION: path.join(TMP, 's1.json'), ANSWERS_FILE: '' };
  ok('start shows the stem before the options and no answer key', () => {
    const out = quiz(['start', '--subjects', 'dns', '--count', '2'], env);
    assert.match(out, /ASK FIRST, WITHOUT THE OPTIONS:/);
    assert.ok(out.indexOf('ASK FIRST') < out.indexOf('THEN THE OPTIONS'), out);
    assert.doesNotMatch(out, /^Answer:/m);
  });
  ok('answers go to the server log with mode voice, and a miss comes back once', () => {
    assert.match(quiz(['answer', 'A', '--sure'], env), /^(RIGHT|WRONG)/m);
    assert.match(quiz(['next'], env), /recorded on the server/);
    assert.match(quiz(['answer', 'B', '--guess'], env), /counts as missed|WRONG/);
    quiz(['next'], env);
    for (let i = 0; i < 4; i++) { const out = quiz(['answer', 'A'], env); if (/No question is waiting/.test(out)) break; quiz(['next'], env); }
    assert.match(quiz(['end'], env), /^Done: /m);
    const log = lines(served);
    assert.ok(log.length >= 3, 'two first answers and at least one repeat: ' + log.length);
    log.forEach((x) => { assert.strictEqual(x.kind, 'quiz'); assert.strictEqual(x.mode, 'voice'); assert.strictEqual(x.role, 'all'); assert.ok(x.uid && x.at); });
    assert.ok(log.some((x) => x.repeat === true), 'the guess came back as a repeat');
    assert.ok(log.some((x) => x.guess === true), 'the guess is recorded as one');
    const st = Learn.states(log);
    assert.ok(Object.values(st).some((x) => x.status === 'missed'), 'the guessed question is missed for the site');
  });
  const state = async (changes) => (await fetch('http://localhost:' + port + '/api/state', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: '', changes }) })).json();
  const missedNow = () => { const o = quiz(['start', '--subjects', 'dns', '--missed', '--count', 'all'], Object.assign({}, env, { QUIZ_SESSION: path.join(TMP, 's1c.json') })); return /no missed or due/.test(o) ? 0 : Number(/(\d+) missed before/.exec(o)[1]); };
  const had = missedNow(), ids = [...new Set(lines(served).map((x) => x.id))];
  await state(ids.map((id) => ({ p: JSON.stringify(['resetAt', 'quiz:' + id]), at: Date.now(), v: Date.now() })));
  ok('a question that started again on the site does not count as missed', () => { assert.ok(had > 0, 'missed before: ' + had); assert.strictEqual(missedNow(), 0); });
  ok('a spoken rating goes to the server log as kind say, under the key the site uses', () => {
    const talk = Object.assign({}, env, { QUIZ_SESSION: path.join(TMP, 's1b.json') }), before = lines(served).length;
    assert.match(quiz(['talk', '--guide', 'network', '--count', '1'], talk), /Ratings: sent to /);
    quiz(['model'], talk);
    assert.match(quiz(['rate', 'got'], talk), /recorded on the server/);
    quiz(['end'], talk);
    const add = lines(served).slice(before);
    assert.strictEqual(add.length, 1);
    assert.strictEqual(add[0].kind, 'say'); assert.strictEqual(add[0].rate, 'got'); assert.match(add[0].id, /^network#t-[a-z0-9-]+$/);
  });
} finally { server.kill(); }

ok('with no server it writes to ANSWERS_FILE, and a dry run writes nothing', () => {
  const file = path.join(TMP, 'file.jsonl');
  const env = { QUIZ_SERVER: 'http://localhost:9', QUIZ_SESSION: path.join(TMP, 's2.json'), ANSWERS_FILE: file };
  assert.match(quiz(['start', '--subjects', 'dns', '--count', '1'], env), /written to /);
  quiz(['answer', 'C'], env); quiz(['end'], env);
  assert.strictEqual(lines(file).length, 1);
  const line = lines(file)[0], kept = createRequire(import.meta.url)(path.join(ROOT, 'serve.js')).clean(line);
  assert.deepStrictEqual(kept, line, 'a line of its own has only fields that serve.js keeps');
  const dry = Object.assign({}, env, { QUIZ_SESSION: path.join(TMP, 's3.json') });
  assert.match(quiz(['start', '--subjects', 'dns', '--count', '1', '--dry-run'], dry), /not recorded \(dry run\)/);
  quiz(['answer', 'C'], dry); quiz(['end'], dry);
  assert.strictEqual(lines(file).length, 1, 'the dry run added nothing');
});
ok('a log file named in ANSWERS_FILE wins over the default server', () => {
  // Only start and end, with nothing answered: even if this rule broke, no test answer could reach a running site.
  const file = path.join(TMP, 'named.jsonl'), env = { QUIZ_SERVER: '', ANSWERS_FILE: file, QUIZ_SESSION: path.join(TMP, 's5.json') };
  const out = quiz(['start', '--subjects', 'dns', '--count', '1'], env);
  assert.ok(out.indexOf('written to ' + file) >= 0, out);
  quiz(['end'], env);
  assert.strictEqual(lines(file).length, 0);
});
ok('a sure wrong answer is named at the end with the right option, and the links are full addresses', () => {
  const ctx = { window: {} }, files = { window: {} };
  vm.createContext(ctx);
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'site', 'data', 'files.js'), 'utf8'), files);
  const F = files.window.DATA_FILES;
  [].concat(F.base, F.map, F.questions).forEach((f) => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, 'site', f), 'utf8'), ctx); } catch (err) { /* a file in the middle of an edit */ } });
  const byId = {}; (ctx.window.QUESTIONS || []).forEach((q) => { byId[q.id] = q; });
  const file = path.join(TMP, 'sure.jsonl'), sess = path.join(TMP, 's6.json');
  const env = { QUIZ_SERVER: 'http://localhost:9', ANSWERS_FILE: file, QUIZ_SESSION: sess };
  quiz(['start', '--subjects', 'dns', '--count', '1', '--new'], env);
  const s = JSON.parse(fs.readFileSync(sess, 'utf8')), item = s.queue[0], q = byId[item.id];
  const wrong = 'ABCDEFGHIJ'[item.order.findIndex((i) => q.a.indexOf(i) < 0)];
  const fb = quiz(['answer', wrong, '--sure'], env);
  assert.match(fb, /^WRONG, although you were sure/m);
  assert.match(fb, /Progress: 1 of 1 question, then 1 missed to ask again\./);
  const out = quiz(['end'], env);
  assert.match(out, /Wrong although sure/);
  assert.ok(out.indexOf('- ' + q.id + ': the answer is "') >= 0, out);
  assert.ok(out.indexOf('On this computer: http://localhost:9/site/quiz.html?ids=' + q.id + '&start=1') >= 0, out);
  assert.strictEqual(lines(file).length, 1);
});
// The guides and the subjects as the site loads them, to compare the keys.
function guides() {
  const files = { window: {} }, ctx = { window: {} };
  vm.runInNewContext(fs.readFileSync(path.join(ROOT, 'site', 'data', 'files.js'), 'utf8'), files);
  vm.createContext(ctx);
  (files.window.DATA_FILES.interview || []).forEach((f) => { try { vm.runInContext(fs.readFileSync(path.join(ROOT, 'site', f), 'utf8'), ctx); } catch (err) { /* a file in the middle of an edit */ } });
  return ctx.window.INTERVIEW || {};
}
ok('talk asks a guide question, shows the model answer only on request, and brings back a partly', () => {
  const file = path.join(TMP, 'talk.jsonl'), env = { QUIZ_SESSION: path.join(TMP, 's4.json'), ANSWERS_FILE: file, QUIZ_SERVER: '' };
  const first = quiz(['talk', '--subjects', 'dns', '--count', '1'], env);
  assert.match(first, /ASK, AND LET THEM ANSWER OUT LOUD/);
  assert.doesNotMatch(first, /MODEL ANSWER/);
  assert.ok(first.indexOf('Ratings: written to ' + file) >= 0, first);
  assert.match(quiz(['next'], env), /Rate the spoken answer first/);
  assert.match(quiz(['model'], env), /MODEL ANSWER/);
  assert.match(quiz(['rate', 'partly'], env), /comes back at the end/);
  assert.match(quiz(['end'], env), /Say these again later today/);
});
ok('the ratings of a drill: key points by number, the lowest rating of the follow-ups, and a repeat that clears nothing', () => {
  // A topic with key points and two follow-ups.
  const I = guides(), t = (I.network.topics || []).find((x) => (x.points || []).length > 2 && (x.next || []).length > 1 && x.imp === 'more');
  const file = path.join(TMP, 'rates.jsonl'), env = { QUIZ_SESSION: path.join(TMP, 's9.json'), ANSWERS_FILE: file, QUIZ_SERVER: '' };
  const sess = () => JSON.parse(fs.readFileSync(env.QUIZ_SESSION, 'utf8'));
  // Keep only this topic, so that the test does not depend on the order of the guide.
  quiz(['talk', '--guide', 'network', '--count', 'all'], env);
  const s = sess(); s.queue = s.queue.filter((x) => x.say.replace(/:next$/, '') === 'network#t-' + t.id); s.idx = 0;
  fs.writeFileSync(env.QUIZ_SESSION, JSON.stringify(s));
  assert.strictEqual(s.queue.length, 3);
  assert.match(quiz(['model'], env), /KEY POINTS:\n1\. [^]*--points 1,3/);
  assert.match(quiz(['rate', 'partly', '--points', '99'], env), /ERROR: The key points of this answer have the numbers 1 to /);
  assert.match(quiz(['rate', 'partly', '--points', '3,1'], env), /recorded in /);
  quiz(['next'], env); quiz(['rate', 'missed'], env);                       // the first follow-up
  quiz(['next'], env); assert.doesNotMatch(quiz(['rate', 'got'], env), /recorded/, 'a better rating of the second follow-up is not sent');
  quiz(['next'], env); assert.match(quiz(['rate', 'got'], env), /recorded in /); // the main question again
  assert.match(quiz(['end'], env), /talk --missed/);
  const log = lines(file), key = 'network#t-' + t.id;
  assert.deepStrictEqual(log.map((x) => [x.kind, x.id, x.rate, x.repeat || false]), [['say', key, 'partly', false], ['say', key + ':next', 'missed', false], ['say', key, 'got', true]]);
  assert.deepStrictEqual([log[0].pts, log[0].of], [[0, 2], t.points.length]);
  const by = Learn.said(log);
  assert.deepStrictEqual(by[key].map((x) => x.r), ['partly'], 'the repeat is left out');
  assert.deepStrictEqual(Learn.saidAgain(by).sort(), [key, key + ':next'].sort());
  // --missed asks only that topic again.
  assert.match(quiz(['talk', '--guide', 'network', '--missed'], env), /^Spoken answers: 3 questions on [^\n]* 1 topic to say again from before, first\./m);
  quiz(['end'], env);
  assert.match(quiz(['talk', '--guide', 'linux', '--missed'], env), /ERROR: Nothing to say again/);
  // A dry run records nothing.
  quiz(['talk', '--guide', 'network', '--count', '1', '--dry-run'], env); assert.match(quiz(['rate', 'got'], env), /not recorded \(dry run\)/); quiz(['end'], env);
  assert.strictEqual(lines(file).length, 3);
});
ok('an employer card brings its subjects and the role of its job family, and a spoken answer is rated once', () => {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'site', 'data', 'cards.js'), 'utf8'), ctx);
  const card = (ctx.window.CARDS || []).find((c) => fs.existsSync(path.join(ROOT, 'site', 'data', 'card', c.id + '.js')));
  assert.ok(card, 'a card with its text file');
  assert.ok(quiz(['find', card.employer.split(/\s+/)[0]], {}).indexOf(card.id) >= 0, 'find lists the card');
  const env = { QUIZ_SESSION: path.join(TMP, 's7.json'), ANSWERS_FILE: path.join(TMP, 'card.jsonl'), QUIZ_SERVER: '' };
  const out = quiz(['start', '--card', card.id, '--count', '1', '--dry-run'], env);
  if (!/^ERROR: No questions match/m.test(out)) {
    assert.ok(out.indexOf('Quiz: ' + card.employer + ', ' + card.title) >= 0, out);
    const job = (fs.readFileSync(path.join(ROOT, 'site', 'data', 'paths.js'), 'utf8').match(new RegExp("id: '" + card.job + "'[^\\n]*role: '([a-z-]+)'")) || [])[1];
    if (job) assert.match(out, new RegExp('Role: ' + job + '\\.'));
  }
  quiz(['end'], env);
  // Two interviews in one quiz: the count is shared between the card and the job family.
  const mixed = quiz(['start', '--card', card.id, '--job', 'aws-support', '--count', '10', '--dry-run'], env);
  if (!/^ERROR/m.test(mixed)) {
    const from = JSON.parse(fs.readFileSync(env.QUIZ_SESSION, 'utf8')).queue.map((x) => x.from);
    assert.ok(from.indexOf('job') >= 0 && from.indexOf('card') >= 0, 'both interviews: ' + from.join(' '));
    assert.ok(Math.abs(from.filter((x) => x === 'job').length - from.filter((x) => x === 'card').length) <= 2, 'about half each: ' + from.join(' '));
  }
  quiz(['end'], env);
  const talk = Object.assign({}, env, { QUIZ_SESSION: path.join(TMP, 's8.json') });
  const t1 = quiz(['talk', '--card', card.id, '--count', '1'], talk);
  if (/^Spoken answers/m.test(t1)) {
    quiz(['model'], talk);
    assert.match(quiz(['rate', 'got'], talk), /Got it/);
    assert.match(quiz(['rate', 'missed'], talk), /already rated/);
  }
  quiz(['end'], talk);
});
ok('find maps words to subject and job ids', () => {
  const out = quiz(['find', 'forward', 'deployed'], {});
  assert.match(out, /Job families \(--job, --round\): fde /);
});

fs.rmSync(TMP, { recursive: true, force: true });
console.log(passed + ' checks passed');
