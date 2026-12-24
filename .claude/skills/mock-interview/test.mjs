#!/usr/bin/env node
// Checks for mock.mjs. Run from anywhere: node .claude/skills/mock-interview/test.mjs
// Every run uses a temporary answer log and session, so private/ and a running site are never touched.
import assert from 'node:assert';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawn, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url)), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'mock-interview-test-'));
let passed = 0, failed = 0, nr = 0;
function ok(name, fn) { try { fn(); passed++; console.log('ok    ' + name); } catch (e) { failed++; console.log('FAIL  ' + name + '\n      ' + String(e.message).slice(0, 600)); } }
// One learner: a log and a session of its own. run('start --topic dns') gives { out, code }.
function learner(log) {
  const n = ++nr, file = log || path.join(TMP, 'log' + n + '.jsonl'), session = path.join(TMP, 'session' + n + '.json');
  const env = Object.assign({}, process.env, { ANSWERS_FILE: file, MOCK_SESSION: session }); delete env.MOCK_SERVER;
  return {
    run(line, more) { const r = spawnSync(process.execPath, [path.join(HERE, 'mock.mjs')].concat(line.split(' '), more || []), { env, encoding: 'utf8' }); assert.ok(!r.stderr, r.stderr); return { out: r.stdout, code: r.status }; },
    later: (line) => new Promise((done) => { const p = spawn(process.execPath, [path.join(HERE, 'mock.mjs')].concat(line.split(' ')), { env }); let out = ''; p.stdout.on('data', (d) => { out += d; }); p.stderr.on('data', (d) => { out += d; }); p.on('close', (code) => done({ out, code })); }),
    log: () => (fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l)) : []),
    s: () => JSON.parse(fs.readFileSync(session, 'utf8')),
    now() { const s = this.s(); return s.queue[s.idx]; }
  };
}
const CLOSED = /KEY POINTS|30-SECOND ANSWER|FOR YOU ONLY|CAUSE AND FIX|Cause and fix/;

ok('a good, a weak and an empty answer', () => {
  const L = learner(), a = L.run('start --topic dns --minutes 15 --no-task');
  assert.strictEqual(a.code, 0, a.out);
  assert.ok(!CLOSED.test(a.out), 'the first question shows its answer');
  let ref = L.now().ref;
  assert.strictEqual(L.run('rate ' + ref + ' got').code, 1, 'a rating before the check is refused');
  assert.strictEqual(L.run('next').code, 0);
  // good
  const f = L.run('followup').out;
  assert.match(f, /KEY POINTS/); assert.match(f, /INTERVIEWERS ASK NEXT/);
  assert.strictEqual(L.run('next').code, 1, 'no next question without a rating');
  assert.strictEqual(L.run('rate ' + ref + ' got --points 1').code, 1, 'one key point is not enough for got');
  assert.strictEqual(L.run('rate ' + ref + ' got --points 1,99').code, 1, 'a point that does not exist');
  assert.strictEqual(L.run('rate other got').code, 1, 'another question');
  assert.match(L.run('rate ' + ref + ' got --points 3,1,2,1').out, /Saved: Got it/);
  // weak
  const b = L.run('next').out; assert.ok(!CLOSED.test(b)); ref = L.now().ref;
  L.run('followup');
  assert.match(L.run('rate ' + ref + ' again --points 1', ['--note', 'say the reason\n first']).out, /Not yet/);
  // empty
  L.run('next'); ref = L.now().ref;
  const e = L.run('followup --empty').out;
  assert.match(e, /30-SECOND ANSWER/); assert.ok(!/INTERVIEWERS ASK NEXT/.test(e), 'no follow-up after an empty answer');
  assert.strictEqual(L.run('rate ' + ref + ' got').code, 1, 'an empty answer cannot be got');
  L.run('rate ' + ref + ' again');
  const g = L.log();
  assert.deepStrictEqual(g.map((x) => x.rate), ['got', 'missed', 'missed']);
  assert.deepStrictEqual(g.map((x) => x.pts), [[0, 1, 2], [0], []]);
  assert.ok(g.every((x) => x.kind === 'say' && /#t-|^sec:|#p-/.test(x.id)), JSON.stringify(g));
  assert.deepStrictEqual(g.map((x) => x.note), [undefined, 'say the reason  first', undefined], 'the note goes to the site, in one line');
  assert.ok(/^[a-z0-9]{6,40}$/.test(g[0].run) && g.every((x) => x.run === g[0].run), 'one interview has one name');
  const end = L.run('end').out;
  assert.match(end, /WENT WELL/); assert.match(end, /TO REPEAT/); assert.match(end, /say the reason/); assert.match(end, /mock\.html\?again=1/);
  // The next interview knows them.
  const again = L.run('start --again');
  assert.strictEqual(again.code, 0, again.out);
  assert.deepStrictEqual(L.s().queue.map((x) => x.ref).sort(), g.slice(1).map((x) => x.id.replace('#t-', '#').replace(/^sec:/, '')).sort());
});

ok('a full technical round, up to the summary', () => {
  const L = learner(), a = L.run('start --job aws-support --round tech --minutes 20');
  assert.strictEqual(a.code, 0, a.out);
  const q = L.s().queue, kinds = q.map((x) => x.kind);
  assert.strictEqual(kinds.filter((k) => k === 'find the cause').length, 1); assert.ok(kinds.includes('own story'));
  assert.ok(q.length >= 4 && q.length <= 7, q.length);
  assert.strictEqual(new Set(q.map((x) => x.ref)).size, q.length, 'no question twice');
  q.forEach((x, i) => {
    if (i) { const o = L.run('next').out; assert.ok(!CLOSED.test(o), x.ref + ' shows its answer'); }
    if (x.kind === 'find the cause') { const f = L.run('facts'); assert.strictEqual(f.code, 0); assert.match(f.out, /FOR YOU ONLY/); } else assert.strictEqual(L.run('facts').code, 1);
    assert.match(L.run('followup').out, /KEY POINTS/);
    assert.match(L.run('rate ' + x.ref + ' got').out, /Saved/);
  });
  assert.match(L.run('next').out, /last question/);
  const task = L.log().find((x) => x.kind === 'scen');
  assert.ok(task && task.got === 1 && task.max === 1 && task.type === 'fault', JSON.stringify(task));
  assert.match(L.run('end').out, new RegExp(q.length + ' of ' + q.length + ' Got it, 0 questions'));
  assert.strictEqual(L.run('status').code, 1, 'the interview is over');
});

// Many rounds, so 4 run at the same time, each with its own learner. More would load the computer too much.
const jobs = learner().run('start --job xx').out.match(/Job families: (.*)/)[1].split(', '), bad = [];
const rounds = [].concat(...jobs.map((j) => ['recruiter', 'tech', 'final'].map((r) => [j, r])));
await Promise.all([1, 2, 3, 4].map(async () => {
  const L = learner();
  for (let x; (x = rounds.shift());) {
    const [j, r] = x, a = await L.later('start --job ' + j + ' --round ' + r);
    if (a.code || !L.s().queue.some((y) => y.kind === 'own story')) bad.push(j + ' ' + r + ' ' + a.out.slice(0, 80));
    else if (r === 'tech' && !L.s().queue.some((y) => y.kind === 'find the cause') && !/No "find the cause" task/.test(a.out)) bad.push(j + ' ' + r + ' says nothing about the task');
  }
}));
ok('every job family has a recruiter, a technical and a final round, each with an own story', () => {
  assert.ok(jobs.length > 15, jobs.length); assert.strictEqual(rounds.length, 0); assert.deepStrictEqual(bad, []);
});

ok('a question that started again on the site is not repeated', () => {
  const dir = path.join(TMP, 'reset'); fs.mkdirSync(dir);
  const L = learner(path.join(dir, 'log.jsonl'));
  L.run('start --topic dns --no-task'); const ref = L.now().ref; L.run('followup'); L.run('rate ' + ref + ' again'); L.run('end');
  const put = (at) => fs.writeFileSync(path.join(dir, 'state.json'), JSON.stringify({ id: 'x', rev: 1, parts: { [JSON.stringify(['resetAt', ref])]: { at, r: 1, v: at } } }));
  put(1); assert.strictEqual(L.run('start --again').code, 0); assert.deepStrictEqual(L.s().queue.map((x) => x.ref), [ref]); L.run('end');
  put(Date.now()); assert.match(L.run('start --again').out, /No question is rated Not yet/);
});

ok('an employer card and a set', () => {
  const L = learner(), id = L.run('find elevenlabs').out.match(/Employer cards: (\S+)/)[1];
  assert.strictEqual(L.run('start --card ' + id + ' --round final').code, 0);
  assert.strictEqual(L.run('start --job aws-support --set 2').code, 0); assert.strictEqual(L.s().set, 2);
  assert.strictEqual(L.run('start --job aws-support --set 999').code, 1);
});

ok('an unknown job, round, topic and option get a clear answer', () => {
  const L = learner();
  assert.match(L.run('start --job aws-suport').out, /No job family/);
  assert.match(L.run('start --job nothing').out, /No job family "nothing"\..*aws-support/s);
  assert.match(L.run('start --job aws-support --round lunch').out, /No round "lunch"/);
  assert.match(L.run('start --job aws-support --round test').out, /voice-quiz/);
  assert.match(L.run('start --topic dnss').out, /No topic "dnss"/);
  assert.match(L.run('start --card nobody').out, /No employer card/);
  assert.match(L.run('start').out, /Choose --job/); assert.match(L.run('start --jobb x').out, /No option/);
  assert.match(L.run('start --again').out, /No question is rated Not yet/);
  assert.match(L.run('next').out, /No mock interview is running/);
});

ok('a log that cannot be written is named before the first question, and nothing claims to be saved', () => {
  const dir = path.join(TMP, 'a-folder'); fs.mkdirSync(dir); // a folder where the file should be
  const L = learner(dir), o = L.run('start --topic dns').out;
  assert.ok(o.indexOf('RATINGS ARE NOT SAVED') === 0 && o.indexOf('Question 1') > 0, o);
  const ref = L.now().ref; L.run('followup');
  assert.match(L.run('rate ' + ref + ' again').out, /NOT SAVED/);
  assert.match(L.run('end').out, /WARNING: 1 rating NOT saved/);
});

ok('no server on the named address: the ratings are not saved, and the script says so', () => {
  assert.match(learner().run('start --topic dns --server http://127.0.0.1:1').out, /^RATINGS ARE NOT SAVED: no server answers/);
});

ok('the texts for the owner have no dashes, and SKILL.md names only commands that exist', () => {
  const t = fs.readFileSync(path.join(HERE, 'SKILL.md'), 'utf8');
  assert.ok(!/[\u2013\u2014]/.test(t + fs.readFileSync(path.join(HERE, 'mock.mjs'), 'utf8')));
  ['start', 'next', 'facts', 'followup', 'rate', 'end', 'find'].forEach((c) => assert.ok(t.includes(c), c));
});

fs.rmSync(TMP, { recursive: true, force: true });
console.log(passed + ' passed, ' + failed + ' failed');
process.exit(failed ? 1 : 0);
