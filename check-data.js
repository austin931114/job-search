// Counts the practice data in every track folder that exists on this copy of the repository.
// Run from the repository root: node check-data.js
// A track folder that is missing is listed as missing, not as an error. A data file that does not run is an error.
// For the deeper format checks of a track, run that track's own checker, for example node pm-prep/check.js.
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const TRACKS = ['aws-support-prep', 'pm-prep', 'analyst-prep', 'solutions-prep', 'data-ai-prep', 'datacenter-ops-prep', 'technician-prep'];
let failed = false;

for (const t of TRACKS) {
  const dir = path.join(__dirname, t, 'data');
  if (!fs.existsSync(dir)) { console.log(t + ': missing'); continue; }
  const c = { window: {}, console: console };
  vm.createContext(c);
  // A track may list its data files in data/files.js (window.TRACK_FILES); otherwise every .js file in data/ is loaded.
  let files = fs.readdirSync(dir).filter((f) => f.endsWith('.js')).sort().map((f) => 'data/' + f);
  const list = path.join(dir, 'files.js');
  if (fs.existsSync(list)) {
    try {
      vm.runInContext(fs.readFileSync(list, 'utf8'), c);
      if (Array.isArray(c.window.TRACK_FILES)) files = c.window.TRACK_FILES;
    } catch (e) { console.log(t + ': data/files.js does not run: ' + e.message); failed = true; continue; }
  }
  for (const f of files) {
    const p = path.join(__dirname, t, f);
    if (!fs.existsSync(p)) { console.log(t + ': ' + f + ' is listed but missing'); failed = true; continue; }
    try { vm.runInContext(fs.readFileSync(p, 'utf8'), c, { filename: p }); } catch (e) { console.log(t + ': ' + f + ' does not run: ' + e.message); failed = true; }
  }
  const n = (x) => (Array.isArray(x) ? x.length : 0);
  const w = c.window;
  const parts = [n(w.QUESTIONS) + ' questions', n(w.SIM) + ' simulation items', n(w.GLOSSARY) + ' terms'];
  if (w.WORKSTYLES) parts.push(n(w.WORKSTYLES) + ' work style items');
  if (w.STORIES) parts.push(n(w.STORIES) + ' story prompts');
  if (w.PAIRS) parts.push(n(w.PAIRS) + ' value pairs');
  console.log(t + ': ' + parts.join(', '));
}
process.exit(failed ? 1 : 0);
