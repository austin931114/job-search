// The last step of the rebuild of the practice site (2026-12-24): the new pages take the place of the old ones.
//   node tools/switch-pages.mjs <folder with the redirect pages>            prints what it would do, and changes nothing
//   node tools/switch-pages.mjs <folder with the redirect pages> --write    does it
// 1. The text changes in <folder>/edits.txt: places outside the pages that name an old page (README.md, check-data.js, tests,
//    tools, the voice quiz). Each one replaces an exact text. One that does not fit any more is listed, to be made by hand.
// 2. site/home.html becomes site/index.html, and the scripts and pages of the site name index.html as the start page.
// 3. The old pages become small pages that open the new address (site/old-links.js), so bookmarks keep working.
// 4. Every other page loads site/old-links.js, so a link in a text opens the new page at once.
// It stops when a new page is missing. A second run finds nothing left to do. It commits nothing and deletes nothing that git
// does not have: commit the old pages first.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), SITE = path.join(ROOT, 'site');
const WRITE = process.argv.includes('--write'), FROM = process.argv.slice(2).filter((a) => a !== '--write')[0];
const OLD = ['subject.html', 'subjects.html', 'guide.html', 'interview.html', 'prepare.html', 'study.html'];
const NEW = ['ask.js', 'search.js', 'old-links.js', 'ui.css', 'learn.html', 'plan.html', 'practice.html', 'mock.html', 'case.html', 'topics.html', 'data/asked.js'];
const read = (f) => (fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null);
const isRedirect = (text) => !!text && text.includes('This page has a new address');
const stop = (msg) => { console.error(msg); process.exit(1); };
if (!FROM) stop('Name the folder with the redirect pages: node tools/switch-pages.mjs <folder> [--write]');

// ---------------------------------------------------------------- is everything there?
const home = read(path.join(SITE, 'home.html')), index = read(path.join(SITE, 'index.html')), moved = (home === null || isRedirect(home)) && /ask\.js/.test(index || '');
const missing = NEW.filter((f) => !fs.existsSync(path.join(SITE, f))).map((f) => 'site/' + f)
  .concat(moved || (home !== null && !isRedirect(home)) ? [] : ['site/home.html'], OLD.concat('home.html', 'edits.txt').filter((f) => !fs.existsSync(path.join(FROM, f))).map((f) => path.join(FROM, f)));
if (missing.length) stop('Not ready, nothing changed. Missing:\n  ' + missing.join('\n  '));

// The changes are collected here first (file -> new text), so a dry run and a real run do the same work.
const out = new Map(), says = [], byHand = [];
const now = (rel) => (out.has(rel) ? out.get(rel) : read(path.join(ROOT, rel)));
function put(rel, text, what) { if (now(rel) !== text) { out.set(rel, text); says.push(what); } }

// ---------------------------------------------------------------- 1. the text changes
// One change: "### <file>", then "<<<<<<< old", the text, "======= new", the text, ">>>>>>>".
for (const [, rel, a, b] of read(path.join(FROM, 'edits.txt')).matchAll(/^### (.+)\n<<<<<<< old\n([\s\S]*?)\n======= new\n([\s\S]*?)\n>>>>>>>$/gm)) {
  const text = now(rel), first = a.trim().split('\n')[0].slice(0, 90);
  if (text === null) { byHand.push(rel + ' does not exist: ' + first); continue; }
  const n = text.split(a).length - 1;
  // Done in an earlier run: the new text is there (it can contain the old one), or a text to take out is gone.
  if (b.trim() ? text.includes(b) && (n === 0 || b.includes(a)) : n === 0 && moved) continue;
  if (n === 1) put(rel, text.replace(a, () => b), 'change ' + rel + ': ' + first);
  else byHand.push(rel + (n ? ' has this text ' + n + ' times: ' : ' does not have this text any more: ') + first);
}

// ---------------------------------------------------------------- 2. the start page
if (!moved) {
  put('site/index.html', home, 'site/home.html becomes site/index.html');
  fs.readdirSync(SITE).filter((f) => /\.(js|html)$/.test(f) && f !== 'old-links.js' && f !== 'home.html' && !OLD.includes(f)).forEach((f) => {
    const rel = 'site/' + f, text = now(rel), n = (text.match(/\bhome\.html\b/g) || []).length;
    if (n) put(rel, text.replace(/\bhome\.html\b/g, 'index.html'), 'change ' + rel + ': home.html is now index.html (' + n + ' times)');
  });
}

// ---------------------------------------------------------------- 3. the redirect pages
OLD.concat('home.html').forEach((f) => {
  // data/moved.js exists only when questions were merged.
  const text = read(path.join(FROM, f)).split('\n').filter((l) => !/src="data\/moved\.js"/.test(l) || fs.existsSync(path.join(SITE, 'data/moved.js'))).join('\n');
  if (!isRedirect(text)) stop(path.join(FROM, f) + ' is not a redirect page. Nothing changed.');
  put('site/' + f, text, 'site/' + f + ' becomes a small page that opens the new address');
});

// ---------------------------------------------------------------- 4. the rules for old addresses
const TAG = '<script src="common.js"></script>';
fs.readdirSync(SITE).filter((f) => f.endsWith('.html') && f !== 'home.html' && !OLD.includes(f)).forEach((f) => {
  const rel = 'site/' + f, text = now(rel);
  if (!text.includes('src="old-links.js"') && text.includes(TAG)) put(rel, text.replace(TAG, () => TAG + '\n<script src="old-links.js"></script>'), 'change ' + rel + ': it loads old-links.js');
});

// ---------------------------------------------------------------- write
// An old page that git does not have in this form would be lost.
const loose = [...out.keys()].length ? execFileSync('git', ['status', '--porcelain', '--', ...out.keys()], { cwd: ROOT, encoding: 'utf8' }).trimEnd() : '';
if (WRITE && loose) stop('Nothing changed. Commit these files first, or their last changes are mixed with the switch:\n' + loose);
if (WRITE) out.forEach((text, rel) => fs.writeFileSync(path.join(ROOT, rel), text));
console.log((says.length ? (WRITE ? 'Done:' : 'It would do this (add --write to do it):') : 'Nothing left to do.') + says.map((s) => '\n  ' + s).join(''));
if (loose) console.log('\nCommit these files before a run with --write:\n' + loose);
if (byHand.length) console.log('\nTo be made by hand, see ' + path.join(FROM, 'edits.txt') + ':' + byHand.map((s) => '\n  ' + s).join(''));
if (WRITE && says.length) console.log('\nThen: node check-data.js, and every test in tests/. Commit: git commit -m "..." -- ' + [...out.keys()].map((f) => (/\s/.test(f) ? '"' + f + '"' : f)).join(' '));
process.exit(byHand.length ? 1 : 0);
