// "Reset this set" and "Reset this plan" for the quizzes in chat (.claude/skills/voice-quiz and mock-interview). The site saves when a
// question started again in state.resetAt, and answers before that moment don't count (counted in site/ask.js). The state is on the
// server, or in private/state.json next to the answer log.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

// resets({ server } or { file }): { key: ms }. file: the answer log. Without a state there is nothing to leave out.
export async function resets(from) {
  const out = {};
  function add(p, v) { let l; try { l = JSON.parse(p); } catch (e) { return; } if (l[0] === 'resetAt' && l.length === 2 && Number.isFinite(v)) out[l[1]] = v; }
  try {
    if (from.server) {
      const r = await fetch(from.server + '/api/state', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: '', since: 0, changes: [] }), signal: AbortSignal.timeout(5000) });
      if (r.ok) (await r.json()).changes.forEach((c) => add(c.p, c.v));
    } else if (from.file) {
      const parts = JSON.parse(fs.readFileSync(process.env.STATE_FILE || path.join(path.dirname(from.file), 'state.json'), 'utf8')).parts || {};
      Object.keys(parts).forEach((p) => add(p, parts[p].v));
    }
  } catch (e) { /* no state yet */ }
  return out;
}
// counted(log, R, site): the answers that count. Quiz questions and spoken questions, also one that was merged into another since.
export function counted(log, R, site) {
  if (!Object.keys(R).length) return log;
  const w = { window: {} };
  try { vm.runInNewContext(fs.readFileSync(path.join(site, 'data', 'moved.js'), 'utf8'), w); } catch (e) { /* none */ }
  const parts = (w.window.MOVED || {}).parts || {}, at = {};
  const moved = (ref) => { for (let i = 0; i < 9 && Object.hasOwn(parts, ref); i++) ref = parts[ref]; return ref; };
  Object.keys(R).forEach((k) => { const x = /^(quiz|scen):/.test(k) ? k : moved(k); at[x] = Math.max(at[x] || 0, R[k]); });
  return log.filter((e) => {
    const id = String((e && e.id) || ''), t = e && (e.kind === 'quiz' ? at['quiz:' + id] : e.kind === 'say' ? at[moved(id.replace(/:next$/, '').replace(/^sec:/, '').replace('#t-', '#'))] : 0);
    return !t || new Date(e.at).getTime() > t;
  });
}
