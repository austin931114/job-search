#!/usr/bin/env node
// Keeps this repository in step with GitHub (austin931114/job-search, branch main).
//
// Claude Code runs it from the hooks in .claude/settings.json:
//   node tools/git-sync.mjs pull    when a session starts
//   node tools/git-sync.mjs push    after each reply
// Both modes commit whatever changed (.gitignore decides what stays out),
// replay local commits on top of GitHub's main branch, and push them. "pull"
// always asks GitHub for new commits; "push" goes online only when there is
// something to send. Add --dry-run to list what would be committed and run
// the checks, without committing anything.
//
// Safety:
// - Before committing, it looks for anything shaped like a password, API key,
//   token or private key in the added lines, for secrets files such as .env,
//   and for files over 50 MB. If it finds one, it commits nothing and says where.
// - Commits and rebases use the GitHub noreply identity through `git -c`, so no
//   personal email reaches the public history and git config is left alone.
// - It never force-pushes. If GitHub's commits clash with local ones, it undoes
//   the half-done rebase and leaves the local commits for someone to merge.
// - It always exits with code 0 and reports through JSON on stdout. Claude Code
//   shows "systemMessage" to the user and, at session start, hands
//   "additionalContext" to the assistant.

import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const REMOTE = 'origin';
const BRANCH = 'main';
const UPSTREAM = `${REMOTE}/${BRANCH}`;
const IDENTITY = [
  '-c', 'user.name=austin931114',
  '-c', 'user.email=77635726+austin931114@users.noreply.github.com',
];
const MAX_FILE_BYTES = 50 * 1024 * 1024;
const SECONDS = 1000;

const ARGS = process.argv.slice(2);
const MODE = ARGS.includes('pull') ? 'pull' : 'push';
const DRY_RUN = ARGS.includes('--dry-run');

// Shapes of secrets, tested on every line a commit would add.
const SECRET_PATTERNS = [
  ['an OpenAI or Anthropic API key', /(?<![A-Za-z0-9])sk-[A-Za-z0-9_-]{20,}/],
  ['a GitHub token', /\b(?:gh[pousr]_[A-Za-z0-9]{30,}|github_pat_[A-Za-z0-9_]{30,})/],
  ['an AWS access key', /\b(?:AKIA|ASIA)[0-9A-Z]{16}\b/],
  ['a Google API key', /\bAIza[0-9A-Za-z_-]{35}/],
  ['a Slack token', /\bxox[abprs]-[A-Za-z0-9-]{10,}/],
  ['a private key', /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  [
    'a key or token setting',
    /\b[A-Z0-9_]*(?:API_KEY|SECRET_KEY|ACCESS_TOKEN|AUTH_TOKEN|CLIENT_SECRET)\b["']?\s*[:=]\s*["']?(?=[^\s"']*\d)[A-Za-z0-9_\-\/+=.]{16,}/,
  ],
  [
    'a password',
    /\b(?:password|passwd|passcode|pwd)\b(?:\*\*|__)?\s*[:=]\s*(?:\*\*|__)?\s*["'`]?(?=[^\s"'`]*[\d!@#$%^&*])[^\s"'`*]{6,}/i,
  ],
];
// Names of files that usually hold secrets, whatever is in them.
const SECRET_FILE =
  /(?:^|\/)(?:\.env(?:\.[^/]*)?|id_(?:rsa|dsa|ecdsa|ed25519)|[^/]+\.(?:pem|key|p12|pfx|jks|keystore)|credentials\.json|\.netrc|\.npmrc|\.pypirc)$/i;

const VERBS = { A: 'added', M: 'changed', D: 'deleted', T: 'changed' };

const userNotes = [];
const assistantNotes = [];

/** Records a message for the user and, at session start, for the assistant. */
function tell(forUser, forAssistant = forUser) {
  if (forUser) userNotes.push(forUser);
  if (forAssistant) assistantNotes.push(forAssistant);
}

function git(args, { timeout = 60 * SECONDS, input } = {}) {
  const result = spawnSync('git', ['-c', 'core.quotepath=off', ...args], {
    cwd: ROOT,
    encoding: 'utf8',
    input,
    timeout,
    maxBuffer: 256 * 1024 * 1024,
    windowsHide: true,
    // Fail at once instead of waiting for a password prompt nobody will see.
    env: { ...process.env, GIT_TERMINAL_PROMPT: '0', GCM_INTERACTIVE: 'never' },
  });
  const err = (result.stderr || '').trim() || (result.error ? result.error.message : '');
  return { ok: result.status === 0, out: result.stdout || '', err };
}

/** The most telling line of git's error output, kept short. */
function reason(err) {
  const lines = err.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
  const best =
    lines.find((line) => /rejected|denied|error|fatal|could not|unable/i.test(line)) ||
    lines[0] ||
    'no details';
  return best.length > 200 ? `${best.slice(0, 197)}...` : best;
}

function count(range) {
  const result = git(['rev-list', '--count', range]);
  return result.ok ? Number.parseInt(result.out, 10) || 0 : 0;
}

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;
const sentence = (text) => text.charAt(0).toUpperCase() + text.slice(1);

function listOf(items) {
  const shown = items.slice(0, 3).join('; ');
  return items.length > 3 ? `${shown}; and ${items.length - 3} more` : shown;
}

/** Tells the assistant when this folder cannot run career-ops as it stands. */
function checkSetup() {
  const gitDir = path.resolve(ROOT, git(['rev-parse', '--git-dir']).out.trim());
  const commonDir = path.resolve(ROOT, git(['rev-parse', '--git-common-dir']).out.trim());
  if (gitDir.toLowerCase() !== commonDir.toLowerCase()) {
    assistantNotes.push(
      `This session runs in a git worktree (${ROOT}). career-ops/ is not in git, so it is missing here; ` +
        `the main folder is ${path.dirname(commonDir)}. Do career-ops work there. ` +
        'Changes made here still reach GitHub through this sync.',
    );
    return;
  }
  const careerOps = path.join(ROOT, 'career-ops');
  if (!fs.existsSync(path.join(careerOps, 'package.json'))) {
    assistantNotes.push(
      'career-ops is not installed in this folder. Follow README.md, "Set up on another computer", before running it.',
    );
  } else if (!fs.existsSync(path.join(careerOps, '.career-ops-data'))) {
    assistantNotes.push(
      'career-ops/.career-ops-data is missing, so career-ops would use its own folder instead of career-data/. Create it as README.md shows.',
    );
  } else if (!fs.existsSync(path.join(careerOps, 'node_modules'))) {
    assistantNotes.push(
      'career-ops has no node_modules. Run "npm install" and "npx playwright install chromium" in career-ops/.',
    );
  }
}

/** Names a merge, rebase or similar that git left half done, if any. */
function unfinishedOperation() {
  const markers = [
    ['rebase-merge', 'rebase'],
    ['rebase-apply', 'rebase'],
    ['MERGE_HEAD', 'merge'],
    ['CHERRY_PICK_HEAD', 'cherry-pick'],
    ['REVERT_HEAD', 'revert'],
  ];
  for (const [name, label] of markers) {
    const marker = git(['rev-parse', '--git-path', name]).out.trim();
    if (marker && fs.existsSync(path.resolve(ROOT, marker))) return label;
  }
  return null;
}

function stagedFiles() {
  const parts = git(['diff', '--cached', '--name-status', '--no-renames', '-z']).out.split('\0');
  const files = [];
  for (let i = 0; i + 1 < parts.length; i += 2) {
    if (parts[i]) files.push({ status: parts[i][0], file: parts[i + 1] });
  }
  return files;
}

function secretFiles(files) {
  return files
    .filter((f) => f.status !== 'D' && SECRET_FILE.test(f.file))
    .map((f) => `${f.file} is a kind of file that usually holds secrets`);
}

function bigFiles(files) {
  const found = [];
  for (const f of files) {
    if (f.status === 'D') continue;
    let size;
    try {
      size = fs.statSync(path.join(ROOT, f.file)).size;
    } catch {
      continue;
    }
    if (size > MAX_FILE_BYTES) {
      found.push(`${f.file} is ${Math.round(size / 1048576)} MB (GitHub refuses files over 100 MB)`);
    }
  }
  return found;
}

/** Checks every line the commit would add against SECRET_PATTERNS. */
function secretLines() {
  const diff = git(['diff', '--cached', '-U0', '--no-color', '--no-ext-diff', '--no-textconv', '--no-renames']);
  const found = [];
  let file = null;
  let line = 0;
  let inHeader = false;
  const hunkStart = (text) => Number((/\+(\d+)/.exec(text) || [])[1] || 0);
  for (const text of diff.out.split('\n')) {
    if (text.startsWith('diff --git ')) {
      inHeader = true;
      file = null;
      continue;
    }
    if (inHeader) {
      // git ends a name that holds a space with a tab, so strip it.
      if (text.startsWith('+++ ')) file = text === '+++ /dev/null' ? null : text.slice(6).replace(/\t$/, '');
      else if (text.startsWith('@@')) {
        inHeader = false;
        line = hunkStart(text);
      }
      continue;
    }
    if (text.startsWith('@@')) {
      line = hunkStart(text);
      continue;
    }
    if (!file || !text.startsWith('+')) continue;
    const added = text.slice(1);
    const hit = SECRET_PATTERNS.find(([, pattern]) => pattern.test(added));
    if (hit) found.push(`${file}:${line} holds what looks like ${hit[0]}`);
    line += 1;
  }
  return found;
}

function commitMessage(files) {
  const label = (dir) => (dir === '.' ? 'the top folder' : dir);
  const folders = [...new Set(files.map((f) => path.posix.dirname(f.file)))];
  const extra = folders.length - 2;
  const where =
    folders.slice(0, 2).map(label).join(', ') + (extra > 0 ? ` and ${plural(extra, 'more folder')}` : '');
  const body = files.slice(0, 200).map((f) => `${VERBS[f.status] || 'changed'} ${f.file}`);
  if (files.length > 200) body.push(`and ${files.length - 200} more`);
  return `Auto-sync: ${plural(files.length, 'file')} in ${where}\n\n${body.join('\n')}\n`;
}

function printDryRun(files, problems) {
  console.log(`Would commit ${plural(files.length, 'file')}:`);
  for (const f of files) console.log(`  ${VERBS[f.status] || 'changed'} ${f.file}`);
  if (problems.length) console.log(`Would stop instead, because:\n  ${problems.join('\n  ')}`);
  else console.log('Checks passed: no secrets, no secrets files, no files over 50 MB.');
}

function fetchUpstream(haveLocalWork) {
  const result = git(['fetch', '-q', REMOTE, BRANCH], { timeout: 30 * SECONDS });
  if (result.ok) return true;
  tell(
    `could not reach GitHub (${reason(result.err)}).` +
      (haveLocalWork ? ' Your changes are committed on this computer and go up on the next sync.' : ''),
  );
  return false;
}

function rebaseOnUpstream() {
  const result = git([...IDENTITY, 'rebase', '-q', UPSTREAM], { timeout: 60 * SECONDS });
  if (result.ok) return true;
  const clashes = git(['diff', '--name-only', '--diff-filter=U']).out.split('\n').filter(Boolean);
  const aborted = git(['rebase', '--abort']).ok;
  const what = clashes.length
    ? `${clashes.slice(0, 3).join(', ')}${clashes.length > 3 ? ' and more' : ''}`
    : 'the same lines';
  tell(
    `this computer and GitHub both changed ${what}, and the changes clash. Nothing was pushed; the local commits are kept.` +
      (aborted ? '' : ' The rebase could not be undone: run "git rebase --abort".') +
      ' Ask Claude to merge origin/main and push.',
    `The sync could not put local commits on top of ${UPSTREAM}: both sides changed ${what} (${reason(result.err)}). ` +
      `Before other work, rebase onto ${UPSTREAM} with the -c identity options in AGENTS.md, resolve the conflicts, push, ` +
      'and tell the owner what was merged.',
  );
  return false;
}

function pushToUpstream() {
  const push = () => git(['push', '-q', REMOTE, `HEAD:${BRANCH}`], { timeout: 60 * SECONDS });
  let result = push();
  if (!result.ok && /fetch first|non-fast-forward/i.test(result.err)) {
    // GitHub moved on between the fetch and the push: catch up once, then retry.
    if (!fetchUpstream(true) || !rebaseOnUpstream()) return false;
    result = push();
  }
  if (result.ok) return true;
  tell(
    `could not push to GitHub (${reason(result.err)}). Your changes are committed on this computer and go up on the next sync.`,
  );
  return false;
}

function main() {
  if (!git(['rev-parse', '--is-inside-work-tree']).ok) return;
  if (MODE === 'pull') checkSetup();

  const unfinished = unfinishedOperation();
  if (unfinished) {
    tell(`a git ${unfinished} is unfinished in ${ROOT}, so nothing was synced. Finish or abort it, then sync again.`);
    return;
  }

  // 1. Commit what changed.
  const add = git(['add', '-A']);
  if (!add.ok) {
    tell(`"git add" failed, so nothing was synced: ${reason(add.err)}`);
    return;
  }
  const files = stagedFiles();
  if (files.length) {
    const problems = [...secretFiles(files), ...bigFiles(files), ...secretLines()];
    if (DRY_RUN) {
      printDryRun(files, problems);
      git(['reset', '-q']);
      return;
    }
    if (problems.length) {
      git(['reset', '-q']);
      tell(
        `nothing was committed or pushed, because ${listOf(problems)}. ` +
          'Take it out, or if it is safe to publish, commit it by hand.',
      );
      return;
    }
    const commit = git([...IDENTITY, 'commit', '-q', '--file=-'], { input: commitMessage(files) });
    if (!commit.ok) {
      git(['reset', '-q']);
      tell(`"git commit" failed, so nothing was synced: ${reason(commit.err)}`);
      return;
    }
    if (MODE === 'pull') assistantNotes.push(`Committed ${plural(files.length, 'file')} changed since the last sync.`);
  } else if (DRY_RUN) {
    console.log('Nothing to commit.');
    return;
  }

  // 2. Go online at session start, or when there is something to send.
  const knowsUpstream = git(['rev-parse', '--verify', '-q', `refs/remotes/${UPSTREAM}`]).ok;
  const waiting = knowsUpstream ? count(`${UPSTREAM}..HEAD`) : 1;
  if (MODE === 'push' && waiting === 0) return;
  if (!fetchUpstream(waiting > 0)) return;

  // 3. Put local commits on top of GitHub's.
  const incoming = git(['log', '--format=%h %s', `HEAD..${UPSTREAM}`]).out.split('\n').filter(Boolean);
  if (incoming.length) {
    if (!rebaseOnUpstream()) return;
    tell(
      `got ${plural(incoming.length, 'update')} from GitHub.`,
      `Pulled ${plural(incoming.length, 'commit')} made elsewhere: ` +
        `${incoming.slice(0, 5).join('; ')}${incoming.length > 5 ? '; ...' : ''}.`,
    );
  }

  // 4. Push.
  const outgoing = count(`${UPSTREAM}..HEAD`);
  if (outgoing && pushToUpstream()) {
    tell(
      `saved to GitHub (${files.length ? plural(files.length, 'changed file') : plural(outgoing, 'waiting commit')}).`,
      null,
    );
  }
}

function finish() {
  if (DRY_RUN) {
    for (const note of new Set([...userNotes, ...assistantNotes])) console.log(note);
    return;
  }
  const output = {};
  if (userNotes.length) output.systemMessage = `Sync: ${userNotes.map(sentence).join(' ')}`;
  if (MODE === 'pull' && assistantNotes.length) {
    output.hookSpecificOutput = {
      hookEventName: 'SessionStart',
      additionalContext: `GitHub sync at session start (tools/git-sync.mjs): ${assistantNotes.map(sentence).join(' ')}`,
    };
  }
  if (Object.keys(output).length) process.stdout.write(`${JSON.stringify(output)}\n`);
}

try {
  main();
} catch (error) {
  tell(`the sync script failed: ${error.message}`);
}
finish();
